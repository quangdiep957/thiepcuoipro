import { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { ZodError } from 'zod';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Dữ liệu không hợp lệ',
      errors: err.errors.map((e) => ({
        path: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  if (err instanceof multer.MulterError) {
    const msg =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Tệp tải lên vượt quá dung lượng tối đa cho phép'
        : `Lỗi tải tệp lên: ${err.message}`;
    return res.status(400).json({ message: msg });
  }

  if (err instanceof Error) {
    console.error('[API Error]', err.message);
    return res.status(500).json({
      message: err.message || 'Lỗi máy chủ nội bộ',
    });
  }

  return res.status(500).json({ message: 'Lỗi không xác định' });
}
