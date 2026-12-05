import { appendFile, mkdir } from 'node:fs/promises';
import type { Request } from 'express';

function logFileName(date = new Date()) {
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    return `logs/${dd}-${mm}-${date.getFullYear()}.log`;
}

let queue = Promise.resolve();

export function writeLog(entry: object) {
    queue = queue
        .then(() => mkdir('logs', { recursive: true }))
        .then(() => appendFile(logFileName(), JSON.stringify(entry) + '\n'))
        .catch((err) => console.error('Failed to write log:', err));
}

export function logRequest(req: Request, requestId: string) {
    writeLog({
        requestId,
        time: new Date().toISOString(),
        method: req.method,
        url: req.originalUrl,
        ...(Object.keys(req.query).length > 0 && { query: req.query }),
        ...(Object.keys(req.params).length > 0 && { params: req.params }),
        ...(req.body && Object.keys(req.body).length > 0 && { body: req.body }),
    });
}