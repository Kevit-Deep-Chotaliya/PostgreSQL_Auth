import { Controller, Post, Body, UseGuards, Get, Req } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/Register.dto..js';
import { LoginDto } from './dto/Login.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/jwt-auth/roles.guard.js';
import { Roles } from '../auth/jwt-auth/roles.decorator.js';
import { RefreshTokenDto } from './dto/Refreshtoken.dto.js';


type AuthenticatedRequest = Request & {
    user: {
        sub: number,
        email: string,
        iat: number,
        exp: number,
    }
}

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) { }

    @Post('register')
    register(@Body() registerDto: RegisterDto) {
        return this.userService.register(registerDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto) {
        return this.userService.login(loginDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('Profile')
    getProfile(@Req() req: AuthenticatedRequest) {
        return {
            message: 'Authenticated Request Successfully!',
            user:{
                id: req.user.sub,
                email: req.user.email,
            }
        }
    }

    @UseGuards(JwtAuthGuard)
    @Get('Dashboard')
    getDash(@Req() req: AuthenticatedRequest) {
        return {
            message: "Welcome to your dashboard page",
            userId: req.user.sub,
        }
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    @Get('adminuser')
    getadminData() {
        return {
            message: 'Welcome Admin',
            data: 'only admin can access this'
        }
    }

    @Post('refresh')
    refresh(@Body() refreshtokenDto: RefreshTokenDto) {
        return this.userService.refresh(
            refreshtokenDto.refreshToken
        )
    }

    @UseGuards(JwtAuthGuard)
    @Post('logout')
    logout(@Req() req: AuthenticatedRequest) {
        return this.userService.logout(req.user.sub);
    }
}
