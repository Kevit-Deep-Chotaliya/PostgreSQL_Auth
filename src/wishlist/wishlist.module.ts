import { Module } from '@nestjs/common';
import { WishlistController } from './wishlist.controller.js';
import { WishlistService } from './wishlist.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WishlistItems } from './entities/wishlist-item.entity.js';
import { Product } from '../products/entities/product.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([ WishlistItems, Product ]),
    UsersModule
  ],
  controllers: [WishlistController],
  providers: [WishlistService],
  exports: [WishlistService]
})
export class WishlistModule {}
