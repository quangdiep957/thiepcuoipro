import { Router } from 'express';
import multer from 'multer';
import { prisma } from '../../config/prisma';
import { uploadWeddingAudio, uploadWeddingImage } from '../../config/storage';
import { AuthRequest, requireAuth } from '../../middlewares/auth';

const router = Router();

// Public persistent asset serving endpoint (backed by MySQL/SQLite MediaAsset)
router.get('/assets/:id', async (req, res, next) => {
  try {
    const id = String(req.params.id || '').trim();
    if (!id || id.length > 64 || !/^[a-zA-Z0-9._-]+$/.test(id)) {
      return res.status(400).json({ message: 'Mã tệp không hợp lệ' });
    }

    const asset = await prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) {
      return res.status(404).json({ message: 'Không tìm thấy tệp ảnh' });
    }

    res.setHeader('Content-Type', asset.mimeType || 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    return res.send(Buffer.from(asset.data));
  } catch (err) {
    return next(err);
  }
});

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

    const requestOrigin = req.get('host') ? `${req.protocol}://${req.get('host')}` : undefined;
    const targetType = String(req.body.targetType || 'wedding');

    if (targetType === 'template') {
      if (req.user!.role !== 'admin') {
        return res.status(403).json({ message: 'Chỉ quản trị viên mới có quyền thay ảnh mẫu thiệp' });
      }
      const templateId = Number(req.body.templateId || 0);
      const folder = templateId > 0 ? `templates/${templateId}` : 'templates/common';
      const url = await uploadWeddingImage(req.file.buffer, folder, requestOrigin);
      return res.status(201).json({ url });
    }

    const weddingId = Number(req.body.weddingId || 0);
    if (weddingId > 0) {
      const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } });
      if (!wedding || (wedding.userId !== req.user!.userId && req.user!.role !== 'admin')) {
        return res.status(403).json({ message: 'Không có quyền tải ảnh lên thiệp này' });
      }
    }

    const url = await uploadWeddingImage(
      req.file.buffer,
      weddingId || req.user!.userId,
      requestOrigin
    );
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

      const requestOrigin = req.get('host') ? `${req.protocol}://${req.get('host')}` : undefined;
      const weddingId = Number(req.body.weddingId || 0);
      if (weddingId > 0) {
        const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } });
        if (!wedding || (wedding.userId !== req.user!.userId && req.user!.role !== 'admin')) {
          return res.status(403).json({ message: 'Không có quyền tải nhạc lên thiệp này' });
        }
      }

      const url = await uploadWeddingAudio(
        req.file.buffer,
        weddingId || req.user!.userId,
        req.file.originalname,
        requestOrigin
      );
      return res.status(201).json({ url });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
