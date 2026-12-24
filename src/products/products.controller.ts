import { Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
    constructor(
        private readonly productsService: ProductsService,
    ) { }

    @Get()
    findAll(
        @Query('page') page = '1',
        @Query('limit') limit = '10',
        @Query('category') category?: string,
    ) {
        const currentPage = Math.max(
            1,
            Number(page) || 1,
        );

        const currentLimit = Math.min(
            50,
            Math.max(1, Number(limit) || 10),
        );

        return this.productsService.findAll(
            currentPage,
            currentLimit,
            category,
        );
    }

    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.productsService.findOne(id);
    }
}
