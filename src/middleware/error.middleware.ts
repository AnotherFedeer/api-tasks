import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly isOperational = true
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
export const errorHandler: ErrorRequestHandler = (
  err, _req, res, _next
): void => {
  const isDev = process.env.NODE_ENV === 'development';
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, message: err.message,
      ...(isDev && { stack: err.stack }) });
    return;
  }
  if (err.message?.includes('PGRST')) {
    res.status(400).json({ success: false, message: 'Error en la consulta DB' });
    return;
  }
  console.error('[UNHANDLED]', err);
  res.status(500).json({ success: false, message: 'Error interno del servidor',
    ...(isDev && { stack: err.stack }) });
};