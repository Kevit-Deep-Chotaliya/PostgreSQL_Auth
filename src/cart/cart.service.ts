import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity.js';
import { CartItem } from './entities/cart-item.entity.js';
import { User } from '../users/user.entity.js';
import { AddCartItemDto } from './dto/add-cart-item.dto.js';
import { UpdateCartItemDto } from './dto/update-cart-item.dto.js';
import { RedisService } from '../redis/redis.service.js';

@Injectable()
export class CartService {

    private readonly logger = new Logger(CartService.name);

    constructor(
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,

        @InjectRepository(CartItem)
        private readonly cartItemRepository: Repository<CartItem>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        private readonly redisService: RedisService,
    ) { }

    // Generate unique cache key for each user
    private getCartCacheKey(userId: number): string {
        return `cart:user:${userId}`;
    }

    // Invalidate user's cart cache
    private async invalidateCartCache(userId: number) {
        try {
            await this.redisService.delete(
                this.getCartCacheKey(userId),
            );

            this.logger.log(`Cart cache invalidated for user ${userId}`);
        } catch (error) {
            this.logger.error('Redis cache invalidation failed');
        }
    }

    // Find existing cart or create a new cart
    async getOrCreateCart(userId: number) {

        let cart = await this.cartRepository.findOne({
            where: {
                user: { id: userId },
            },
        });

        if (cart) return cart;

        const user = await this.userRepository.findOne({
            where: { id: userId },
        });

        if (!user) {
            throw new NotFoundException('User Not Found');
        }

        cart = this.cartRepository.create({ user });

        return this.cartRepository.save(cart);
    }

    // Get cart items from PostgreSQL
    private async getCartResponse(cartId: number) {

        const items = await this.cartItemRepository.find({
            where: {
                cart: { id: cartId },
            },
            relations: {
                product: true,
            },
            order: {
                id: "ASC",
            },
        });

        return {
            cartId,
            items,
        };
    }


    // Get logged-in user's cart with Redis caching
    async getCart(userId: number) {
        const cacheKey = this.getCartCacheKey(userId);

        console.log('Checking Redis key:', cacheKey);

        try {
            const cachedCart = await this.redisService.get<{
                cartId: number;
                items: CartItem[];
            }>(cacheKey);

            console.log('Redis returned:', cachedCart);

            if (cachedCart !== null) {
                this.logger.log(`Cart Cache HIT: user ${userId}`);
                return cachedCart;
            }

            this.logger.log(`Cart Cache MISS: user ${userId}`);

        } catch (error) {
            console.error('Redis read error:', error);
        }

        // Fetch from PostgreSQL
        const cart = await this.getOrCreateCart(userId);

        const response = await this.getCartResponse(cart.id);

        // Store in Redis
        try {
            await this.redisService.set(cacheKey, response, 3000);

            console.log('Cart saved in Redis:', cacheKey);
        } catch (error) {
            console.error('Redis write error:', error);
        }

        return response;
    }

    // Add product to cart
    async addToCart(
        userId: number,
        addCartItemDto: AddCartItemDto,
    ) {

        const { productId, quantity } = addCartItemDto;

        const cart = await this.getOrCreateCart(userId);

        await this.cartItemRepository.query(
            `
            INSERT INTO cart_item ("cartId", "productId", quantity)
            VALUES ($1, $2, $3)

            ON CONFLICT ("cartId", "productId")
            DO UPDATE SET
                quantity = cart_item.quantity + EXCLUDED.quantity
            `,
            [cart.id, productId, quantity],
        );

        // Invalidate cache after successful insert/update
        await this.invalidateCartCache(userId);

        return this.getCartResponse(cart.id);
    }

    // Update product quantity
    async updateQuantity(
        userId: number,
        itemId: number,
        updateCartItemDto: UpdateCartItemDto,
    ) {

        const cart = await this.getOrCreateCart(userId);

        const cartItem = await this.cartItemRepository.findOne({
            where: {
                id: itemId,
                cart: { id: cart.id },
            },
        });

        if (!cartItem) {
            throw new NotFoundException('Cart item not found');
        }

        cartItem.quantity = updateCartItemDto.quantity;

        await this.cartItemRepository.save(cartItem);
        await this.invalidateCartCache(userId);
        return this.getCartResponse(cart.id);
    }

    // Remove one product from cart
    async removeItem(
        userId: number,
        itemId: number,
    ) {

        const cart = await this.getOrCreateCart(userId);

        const cartItem = await this.cartItemRepository.findOne({
            where: {
                id: itemId,
                cart: { id: cart.id },
            },
        });

        if (!cartItem) {
            throw new NotFoundException('Cart item not found');
        }

        await this.cartItemRepository.remove(cartItem);

        await this.invalidateCartCache(userId);

        return this.getCartResponse(cart.id);
    }

    // Clear entire cart
    async clearCart(userId: number) {

        const cart = await this.getOrCreateCart(userId);

        await this.cartItemRepository.delete({
            cart: { id: cart.id },
        });

        await this.invalidateCartCache(userId);

        return {
            message: 'Cart deleted successfully!!',
        };
    }
}
