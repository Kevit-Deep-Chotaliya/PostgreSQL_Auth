import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WishlistItems } from './entities/wishlist-item.entity.js';
import { Repository } from 'typeorm';
import { Product } from '../products/entities/product.entity.js';

@Injectable()
export class WishlistService {

    constructor(
        @InjectRepository(WishlistItems)
        private readonly wishlistRespositoy: Repository<WishlistItems>,

        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>
    ) { }

    //Get all wishlist products for the logged-in users
    async getwishlist(userId: number) {
        const items = await this.wishlistRespositoy.find({
            where: {
                user: {
                    id: userId
                }
            },
            relations: {
                product: true
            },
            order: {
                createdAt: 'DESC'
            }
        });
        return {
            items,
            Total: items.length
        }
    }

    //Get only ProductIds for chechking heart icon state
    async getWishlistIds(userId: number) {
        const items = await this.wishlistRespositoy.find({
            where: {
                user: {
                    id: userId
                }
            },
            select: {
                productId: true
            }
        });
        return {
            productIds: items.map(item => item.productId)
        };
    }

    //Add product to wishlist
    async addToWishlist(
        userId: number,
        productId: number
    ) {

        //check whether product exists
        const product = await this.productRepository.findOne({
            where: { id: productId }
        })

        if (!product) {
            throw new NotFoundException("Product not found")
        }

        //Insert only if this user has not already saved the product.
        //The database unique constraint also protects concurrent requests.
        await this.wishlistRespositoy
            .createQueryBuilder()
            .insert()
            .into(WishlistItems)
            .values({
                user: {id: userId},
                productId
            })
            .orIgnore()
            .execute();

        const item = await this.wishlistRespositoy.findOne({
            where: {
                user: {id: userId},
                productId
            },
            relations: {
                product: true
            }
        });

        return {
            message: "Product added to Wishlist",
            item,
        }
    }

    //Remove Product from wishlist
    async removeFromWishlist(
        userId: number,
        productId: number
    ) {
        const result = await this.wishlistRespositoy.delete({
            user: {id: userId},
            productId
        });

        if (result.affected === 0) {
            throw new NotFoundException(
                "Prodct not found in your Wishlist"
            );
        };

        return {
            message: "Product removed from wishlist"
        };
    }

    //Clear entire wishlist
    async clearWishlist( userId: number ) {
        const result = await this.wishlistRespositoy
            .createQueryBuilder()
            .delete()
            .from(WishlistItems)
            .where('"userId" = :userId', { userId })
            .execute();

        return {
            message: "Wishlist cleared successfully!",
            deletedCount: result.affected ?? 0,
        }
    }
}
