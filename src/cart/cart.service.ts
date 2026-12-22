import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cart } from './entities/cart.entity.js';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity.js';
import { User } from '../users/user.entity.js';
import { AddCartItemDto } from './dto/add-cart-item.dto.js';
import { UpdateCartItemDto } from './dto/update-cart-item.dto.js';

@Injectable()
export class CartService {

    constructor(
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,

        @InjectRepository(CartItem)
        private readonly cartItemRepository: Repository<CartItem>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) { }

    //Find existing cart or create a new cart
    async getOrCreateCart(userId: number) {

        let cart = await this.cartRepository.findOne({
            where: {
                user: { id: userId }
            }
        });

        if (cart) return cart;

        const user = await this.userRepository.findOne({
            where: { id: userId }
        })

        if (!user) {
            throw new NotFoundException("User Not Found");
        }

        cart = this.cartRepository.create({ user });

        return this.cartRepository.save(cart);
    }

    private async getCartResponse(cartId: number) {
        const items = await this.cartItemRepository.find({
            where: {
                cart: { id: cartId }
            },
            order: {
                id: 'ASC'
            }
        });

        return {
            cartId,
            items
        };
    }

    //get logged-in user's cart
    async getCart(userId: number) {
        const cart = await this.getOrCreateCart(userId);

        return this.getCartResponse(cart.id);
    }

    //add product to cart

    async addToCart(
        userId: number,
        addCartItemDto: AddCartItemDto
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
            [cart.id, productId, quantity]
        );

        return this.getCartResponse(cart.id);
    }


    //update product quantity
    async updateQuantity(
        userId: number,
        itemId: number,
        updateCartItemDto: UpdateCartItemDto
    ) {
        const cart = await this.getOrCreateCart(userId);
        const cartItem = await this.cartItemRepository.findOne({
            where: {
                id: itemId,
                cart: { id: cart.id }
            }
        })

        if (!cartItem) {
            throw new NotFoundException('cart item not found')
        }

        cartItem.quantity = updateCartItemDto.quantity;

        await this.cartItemRepository.save(cartItem);
        return this.getCartResponse(cart.id);
    }

    //remove one product from cart
    async removeItem(
        userId: number,
        itemId: number
    ) {
        const cart = await this.getOrCreateCart(userId);
        const cartItem = await this.cartItemRepository.findOne({
            where: {
                id: itemId,
                cart: { id: cart.id }
            }
        });

        if (!cartItem) {
            throw new NotFoundException('cart item not found');
        }

        await this.cartItemRepository.remove(cartItem);
        return this.getCartResponse(cart.id);
    }

    //Clear entire cart
    async clearCart(userId: number) {

        const cart = await this.getOrCreateCart(userId);

        await this.cartItemRepository.delete({
            cart: { id: cart.id }
        })

        return {
            message: "Cart deleted successfully!!"
        }
    }
}


