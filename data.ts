
import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { WishlistItem } from './entities/wishlist-item.entity.js';
import { Product } from '../products/entities/product.entity.js';

@Injectable()
export class WishlistService {

    constructor(
        @InjectRepository(WishlistItem)
        private readonly wishlistRepository: Repository<WishlistItem>,

        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {}

    // Get all wishlist products for the logged-in user
    async getWishlist(userId: number) {

        const items = await this.wishlistRepository.find({
            where: {
                user: { id: userId },
            },
            relations: {
                product: true,
            },
            order: {
                createdAt: 'DESC',
            },
        });

        return {
            items,
            total: items.length,
        };
    }

    // Get only product IDs for checking heart icon state
    async getWishlistIds(userId: number) {

        const items = await this.wishlistRepository.find({
            where: {
                user: { id: userId },
            },
            select: {
                productId: true,
            },
        });

        return {
            productIds: items.map(item => item.productId),
        };
    }

    // Add product to wishlist
    async addToWishlist(
        userId: number,
        productId: number,
    ) {

        // Check whether product exists
        const product = await this.productRepository.findOne({
            where: { id: productId },
        });

        if (!product) {
            throw new NotFoundException('Product not found');
        }

        // Insert only if this user has not already saved the product.
        // The database unique constraint also protects concurrent requests.
        await this.wishlistRepository
            .createQueryBuilder()
            .insert()
            .into(WishlistItem)
            .values({
                user: { id: userId },
                productId,
            })
            .orIgnore()
            .execute();

        // Return the saved item
        const item = await this.wishlistRepository.findOne({
            where: {
                user: { id: userId },
                productId,
            },
            relations: {
                product: true,
            },
        });

        return {
            message: 'Product added to wishlist',
            item,
        };
    }

    // Remove product from wishlist
    async removeFromWishlist(
        userId: number,
        productId: number,
    ) {

        const result = await this.wishlistRepository.delete({
            user: { id: userId },
            productId,
        });

        if (result.affected === 0) {
            throw new NotFoundException(
                'Product not found in your wishlist',
            );
        }

        return {
            message: 'Product removed from wishlist',
        };
    }
}
