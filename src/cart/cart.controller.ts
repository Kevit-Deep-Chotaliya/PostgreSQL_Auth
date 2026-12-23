import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { CartService } from './cart.service.js';
import { AddCartItemDto } from './dto/add-cart-item.dto.js';
import { UpdateCartItemDto } from './dto/update-cart-item.dto.js';
import { type AuthenticatedRequest } from '../auth/types/authenticated-request.type.js'
import { RateLimitGuard } from '../redis/rate-limit.guard.js';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {

    constructor(
        private readonly cartService: CartService
    ) { }

    @Get()
    getCart(@Req() req: AuthenticatedRequest) {
        return this.cartService.getCart(req.user.sub);
    }

    @Post('items')
    @UseGuards(RateLimitGuard)
    addToCart(
        @Req() req: AuthenticatedRequest,
        @Body() dto: AddCartItemDto
    ) {
        return this.cartService.addToCart(
            req.user.sub,
            dto
        )
    }

    @Patch('items/:itemId')
    @UseGuards(RateLimitGuard)
    updateQuantity(
        @Req() req: AuthenticatedRequest,
        @Param('itemId', ParseIntPipe) itemId: number,
        @Body() dto: UpdateCartItemDto
    ) {
        return this.cartService.updateQuantity(
            req.user.sub,
            itemId,
            dto
        )
    }

    @Delete('items/:itemId')
    @UseGuards(RateLimitGuard)
    removeItem(
        @Req() req: AuthenticatedRequest,
        @Param('itemId', ParseIntPipe) itemId: number,
    ) {
        return this.cartService.removeItem(
            req.user.sub,
            itemId,
        );
    }

    @Delete()
    clearCart(@Req() req: AuthenticatedRequest) {
        return this.cartService.clearCart(req.user.sub);
    }
}





