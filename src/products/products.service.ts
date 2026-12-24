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

    async findAll( page = 1, limit = 10 ) {
        const [products, total] =
            await this.productRepository.findAndCount({
                order: {
                    id: 'ASC',
                },
                skip: (page - 1) * limit,
                take: limit,
            });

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
            where: { id }
        });

        if (!product) {
            throw new NotFoundException("Product not found!");
        }

        return product;
    }
}
