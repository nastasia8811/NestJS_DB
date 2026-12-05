import { ArgumentsHost, Catch, ExceptionFilter, ForbiddenException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logRequest, writeLog } from './request-log.js';

@Catch(ForbiddenException)
export class ForbiddenFilter implements ExceptionFilter {
  catch(_exception: ForbiddenException, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const requestId = uuidv4();
    const body = {
      statusCode: 403,
      message: 'API_KEY is invalid',
      timestamp: new Date().toISOString(),
    };

    logRequest(req, requestId);
    writeLog({ requestId, status: 403, body });
    res.status(403).json(body);
  }
}