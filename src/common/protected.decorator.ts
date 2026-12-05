import { applyDecorators, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiKeyGuard } from './api-key.guard.js';
import { ForbiddenFilter } from './forbidden.filter.js';
import { LoggingInterceptor } from './logging.interceptor.js';

export function Protected() {
    return applyDecorators(
        UseGuards(ApiKeyGuard),
        UseFilters(ForbiddenFilter),
        UseInterceptors(LoggingInterceptor),
    );
}