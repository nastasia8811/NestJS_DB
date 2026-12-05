import { CallHandler, ExecutionContext, HttpException, Injectable, NestInterceptor } from '@nestjs/common';
import type { Request, Response } from 'express';
import { Observable, tap } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { logRequest, writeLog } from './request-log.js';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
        const http = context.switchToHttp();
        const req = http.getRequest<Request>();
        const res = http.getResponse<Response>();
        const requestId = uuidv4();
        let responseBody: unknown;

        logRequest(req, requestId);
        res.once('finish', () => writeLog({ requestId, status: res.statusCode, body: responseBody }));

        return next.handle().pipe(
            tap({
                next: (body) => {
                    responseBody = body;
                },
                error: (err) => {
                    responseBody = err instanceof HttpException ? err.getResponse() : { message: String(err) };
                },
            }),
        );
    }
}