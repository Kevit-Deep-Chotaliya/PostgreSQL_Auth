import { Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { WishlistService } from './wishlist.service.js';
import { type AuthenticatedRequest } from '../auth/types/authenticated-request.type.js';

@Controller('wishlist')
@UseGuards(JwtAuthGuard)
export class WishlistController {

    constructor(
        private readonly wishlistService: WishlistService
    ) { }

    //Get complete wishlist
    @Get()
    getWishlist(
        @Req() req: AuthenticatedRequest
    ) {
        return this.wishlistService.getwishlist(
            req.user.sub
        )
    }

    //Get saved product Ids
    @Get('ids')
    getWishlistIds(
        @Req() req: AuthenticatedRequest
    ) {
        return this.wishlistService.getWishlistIds(
            req.user.sub
        )
    };

    //Add product to wishlist
    @Post(':productId')
    addToWishlist(
        @Req() req: AuthenticatedRequest,
        @Param('productId', ParseIntPipe) productId: number
    ) {
        return this.wishlistService.addToWishlist(
            req.user.sub,
            productId
        );
    }

    //Clear entire wishlist
    @Delete("clear")
    clearWishlist(
        @Req() req: AuthenticatedRequest
    ) {
        return this.wishlistService.clearWishlist(req.user.sub);
    }

    //Remove product from wishlist
    @Delete(':productId')
    removeFromWishlist(
        @Req() req: AuthenticatedRequest,
        @Param('productId', ParseIntPipe) productId: number
    ) {
        return this.wishlistService.removeFromWishlist(
            req.user.sub,
            productId
        )
    };

}
