import { ConflictException, HttpStatus, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import { RegisterDto } from './dto/Register.dto..js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/Login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { SignOptions } from 'jsonwebtoken';
import { STATUS_CODES } from 'http';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) { }

    //register a new user using name, email & password
    async register(registerDto: RegisterDto) {
        const existingUser = await this.userRepository.findOne({
            where: { email: registerDto.email }
        })

        if (existingUser) {
            throw new ConflictException("Email already registered");
        }

        const hashedPassword = await bcrypt.hash(
            registerDto.password, 10
        )

        const user = this.userRepository.create({
            name: registerDto.name,
            email: registerDto.email,
            password: hashedPassword
        })

        const savedUser = await this.userRepository.save(user);
        const { password, ...result } = savedUser;

        return {
            message: "User registered Successfully!",
            user: result
        }
    }


    //generte both access & refresh tokens
    private async generateTokens(payload: {
        sub: number;
        email: string;
        role: string;
    }) {
        const accessToken = await this.jwtService.signAsync(payload);

        const refresh_secret = this.configService.get<string>('REFRESH_TOKEN_SECRET');
        const refresh_expiry = this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN');

        if (!refresh_secret || !refresh_expiry) {
            throw new Error("Refresh token configuration is missing");
        }

        const refreshToken = await this.jwtService.signAsync(payload, {
            secret: refresh_secret,
            expiresIn: refresh_expiry as SignOptions ['expiresIn'],
        });

        return {
            accessToken,
            refreshToken,
        };
    }


    //user login method 
    async login(loginDto: LoginDto) {
        const user = await this.userRepository.createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', {
                email: loginDto.email
            }).getOne()

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(
            loginDto.password,
            user.password
        )

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        }

        const { accessToken, refreshToken } = await this.generateTokens(payload);

        user.lastLoginAt = new Date();

        user.refreshToken = await bcrypt.hash(refreshToken, 10);

        await this.userRepository.save(user);

        return {
            message: 'Login Successfull.!!',
            access_token: accessToken,
            refresh_token: refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    }


    //To generate new tokens using Refresh Token
    async refresh(refreshToken: string) {

        let payload;

        try {
            payload = await this.jwtService.verifyAsync(refreshToken, {
                secret: this.configService.get<string>('REFRESH_TOKEN_SECRET')
            });
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }

        const user = await this.userRepository
            .createQueryBuilder('user')
            .addSelect('user.refreshToken')
            .where('user.id = :id', { id: payload.sub })
            .getOne();

        if (!user || !user.refreshToken) {
            throw new UnauthorizedException('Refresh token revoked');
        }

        const isValid = await bcrypt.compare(
            refreshToken,
            user.refreshToken
        );

        if (!isValid) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const newPayload = {
            sub: user.id,
            email: user.email,
            role: user.role
        };

        // Generate new access and refresh tokens
        const tokens = await this.generateTokens(newPayload);

        // Replace old refresh token with new hashed refresh token
        user.refreshToken = await bcrypt.hash(tokens.refreshToken, 10);

        await this.userRepository.save(user);

        return {
            message: 'Token refreshed successfully!',
            access_token: tokens.accessToken,
            refresh_token: tokens.refreshToken
        };
    }


    //logout method
    async logout(userId: number) {
        const user = await this.userRepository.findOne({
            where: {id: userId}
        })

        if (!user) {
            throw new NotFoundException('User not found.')
        }

        user.refreshToken = null;

        await this.userRepository.save(user);

        return {
            message: "Logout Successfull!!"
        }
    }
}