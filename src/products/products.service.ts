import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {

    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>
    ) { }

    async findAll(
        page = 1,
        limit = 10,
        categorySlug?: string,
    ) {
        const queryBuilder = this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category')
            .orderBy('product.id', 'ASC')
            .skip((page - 1) * limit)
            .take(limit);

        // Apply category filter only when a category is selected
        if (categorySlug) {
            queryBuilder.where('category.slug = :categorySlug', {
                categorySlug,
            });
        }

        const [products, total] = await queryBuilder.getManyAndCount();

        return {
            products,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasMore: page * limit < total,
        };
    }

    async findOne(id: number) {
        const product = await this.productRepository.findOne({
            where: { id },
            relations: {
                category: true,
            },
        });

        if (!product) {
            throw new NotFoundException('Product not found!');
        }

        return Product;
    }
}
