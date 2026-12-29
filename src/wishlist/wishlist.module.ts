import { Module } from '@nestjs/common';
import { WishlistController } from './wishlist.controller.js';
import { WishlistService } from './wishlist.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WishlistItems } from './entities/wishlist-item.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([ WishlistItems ])
  ],
  controllers: [WishlistController],
  providers: [WishlistService]
})
export class WishlistModule {}
