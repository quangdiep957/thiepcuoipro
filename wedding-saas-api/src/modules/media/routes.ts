import { Router } from 'express';
import multer from 'multer';
import { prisma } from '../../config/prisma';
import { uploadWeddingAudio, uploadWeddingImage } from '../../config/storage';
import { AuthRequest, requireAuth } from '../../middlewares/auth';

const router = Router();

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024 }, // 12MB raw upload, compressed to WebP
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận tệp hình ảnh (JPG, PNG, WEBP, HEIC)'));
    }
  },
});

const audioUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận tệp âm thanh (MP3, M4A, OGG)'));
    }
  },
});

router.post('/upload', requireAuth, imageUpload.single('file'), async (req: AuthRequest, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Vui lòng chọn tệp ảnh để tải lên' });
    }

    const weddingId = Number(req.body.weddingId || 0);
    if (weddingId > 0) {
      const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } });
      if (!wedding || (wedding.userId !== req.user!.userId && req.user!.role !== 'admin')) {
        return res.status(403).json({ message: 'Không có quyền tải ảnh lên thiệp này' });
      }
    }

    const url = await uploadWeddingImage(req.file.buffer, weddingId || req.user!.userId);
    return res.status(201).json({ url });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/upload-audio',
  requireAuth,
  audioUpload.single('file'),
  async (req: AuthRequest, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'Vui lòng chọn tệp nhạc để tải lên' });
      }

      const weddingId = Number(req.body.weddingId || req.user!.userId);
      const url = await uploadWeddingAudio(req.file.buffer, weddingId, req.file.originalname);
      return res.status(201).json({ url });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
