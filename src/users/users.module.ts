import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/jwt-auth/roles.guard.js';

@Module({
    imports: [TypeOrmModule.forFeature([
        User
    ]),
    JwtModule.registerAsync({
        inject: [ConfigService],
        useFactory: (config: ConfigService) => {
            const secret = config.get<string>("JWT_SECRET");
            if (!secret) {
                throw new Error('JWT secret is not configure');
            }
            return {
                secret,
                signOptions: {
                    expiresIn: "15m",
                }
            }
        }
    })],
    controllers: [UsersController],
    providers: [UsersService, JwtAuthGuard, RolesGuard],
    exports: [TypeOrmModule, JwtModule, JwtAuthGuard]
})
export class UsersModule { }
