import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity.js';
import { UsersModule } from '../users/users.module.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { Category } from '../categories/entities/category.entity.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([ Product, Category ]),
        UsersModule
    ],
    controllers: [ProductsController],
    providers: [ProductsService],
    exports: [TypeOrmModule]
})
export class ProductsModule {}
