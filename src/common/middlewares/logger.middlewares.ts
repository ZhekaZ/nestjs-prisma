import type { NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

export class LoggerMiddlewares implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(`Request... ${req.method} ${req.url}`);
    next();
  }
}
