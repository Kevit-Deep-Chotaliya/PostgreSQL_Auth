import { CanActivate, ExecutionContext, Injectable, HttpException, HttpStatus } from '@nestjs/common';

import { RedisService } from './redis.service.js';

@Injectable()
export class RateLimitGuard implements CanActivate {

    constructor(
        private readonly redisService: RedisService,
    ) { }

    async canActivate(
        context: ExecutionContext,
    ): Promise<boolean> {

        const request = context
            .switchToHttp()
            .getRequest();

        // Identify the authenticated user
        const userId =
            request.user?.sub ?? request.user?.id;

        const identifier = userId
            ? `user:${userId}`
            : `ip:${request.ip}`;

        const key = `rate-limit:cart:${identifier}`;

        const limit = 30;
        const windowSeconds = 60;

        const requestCount =
            await this.redisService.consumeRateLimit(
                key,
                windowSeconds,
            );

        if (requestCount > limit) {
            throw new HttpException(
                'Too many requests. Please try again after some time.',
                HttpStatus.TOO_MANY_REQUESTS,
            );
        }

        return true;
    }
}