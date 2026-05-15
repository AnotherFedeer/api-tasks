import { Request, Response, NextFunction } from 'express';
export const loggerMiddleware = (
  req: Request, res: Response, next: NextFunction
): void => {
  const start = Date.now();
  const { method, path } = req;
  res.on('finish', () => {
    const ms = Date.now() - start;
    const s  = res.statusCode;
    const c  = s >= 500 ? '\x1b[31m' : s >= 400 ? '\x1b[33m'
             : s >= 200 ? '\x1b[32m' : '\x1b[0m';
    console.log(`${c}${method}\x1b[0m ${path} → ${s} (${ms}ms)`);
  });
  next();
};