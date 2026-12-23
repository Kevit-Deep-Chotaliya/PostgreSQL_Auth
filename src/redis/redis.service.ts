import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService
    implements OnModuleInit, OnModuleDestroy {

    private redisClient: RedisClientType;

    async onModuleInit() {
        this.redisClient = createClient({
            url: process.env.REDIS_URL,
        });

        this.redisClient.on('error', (error) => {
            console.error('Redis Error:', error);
        });

        await this.redisClient.connect();

        console.log('Redis connected successfully!');
    }

    async onModuleDestroy() {
        if (this.redisClient?.isOpen) {
            await this.redisClient.quit();
        }
    }

    // Get data from Redis
    async get<T>(key: string): Promise<T | null> {
        const value = await this.redisClient.get(key);

        if (value === null) {
            return null;
        }

        return JSON.parse(value) as T;
    }

    // Store data in Redis
    async set(
        key: string,
        value: unknown,
        ttl = 300,
    ): Promise<void> {
        await this.redisClient.set(
            key,
            JSON.stringify(value),
            {
                EX: ttl,
            },
        );
    }

    // Delete data from Redis
    async delete(key: string): Promise<void> {
        await this.redisClient.del(key);
    }

    async consumeRateLimit(
        key: string,
        windowSeconds: number,
    ): Promise<number> {
        const script = `
        local count = redis.call('INCR', KEYS[1])

        if count == 1 then
            redis.call('EXPIRE', KEYS[1], ARGV[1])
        end

        return count
    `;

        const result = await this.redisClient.eval(script, {
            keys: [key],
            arguments: [String(windowSeconds)],
        });

        return Number(result);
    }
}
