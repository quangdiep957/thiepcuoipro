import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/prisma';
import { AuthRequest, requireAuth } from '../../middlewares/auth';
import {
  createDefaultWeddingData,
  parseJsonSafe,
  WeddingData,
  weddingDataSchema,
} from '../../schemas/weddingData';

const router = Router();

const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'builder',
  'checkout',
  'dashboard',
  'login',
  'register',
  'templates',
  'weddings',
  'uploads',
  'pricing',
  'mau-thiep',
  'huong-dan',
  'sitemap.xml',
  'robots.txt',
]);

export function slugifyVietnamese(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const createWeddingSchema = z.object({
  templateCode: z.string().trim().min(1),
  slug: z.string().trim().optional(),
  groomName: z.string().trim().optional(),
  brideName: z.string().trim().optional(),
});

const updateWeddingSchema = z.object({
  templateId: z.number().int().positive().optional(),
  templateCode: z.string().trim().optional(),
  slug: z
    .string()
    .trim()
    .min(3, 'Đường dẫn tối thiểu 3 ký tự')
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Đường dẫn chỉ gồm chữ thường, số và dấu gạch ngang')
    .optional(),
  status: z.enum(['draft', 'published', 'expired']).optional(),
  planType: z.enum(['trial', 'basic', 'pro']).optional(),
  expiresAt: z.string().nullable().optional(),
  extendMonths: z.number().int().min(1).max(60).optional(),
  removeExpiry: z.boolean().optional(),
  unlockFull: z.boolean().optional(),
  weddingData: weddingDataSchema.optional(),
  customTheme: z.record(z.any()).optional(),
});

function serializeWedding(w: {
  id: number;
  userId: number;
  templateId: number;
  slug: string;
  planType: string;
  status: string;
  expiresAt: Date | null;
  weddingDataJson: string;
  customThemeJson: string | null;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
  template?: unknown;
  _count?: { guests?: number; rsvps?: number };
}) {
  return {
    id: w.id,
    userId: w.userId,
    templateId: w.templateId,
    slug: w.slug,
    planType: w.planType,
    status: w.status,
    expiresAt: w.expiresAt,
    weddingData: parseJsonSafe<WeddingData>(w.weddingDataJson, createDefaultWeddingData()),
    customTheme: parseJsonSafe(w.customThemeJson, null),
    viewCount: w.viewCount,
    createdAt: w.createdAt,
    updatedAt: w.updatedAt,
    template: w.template,
    counts: w._count,
  };
}

// List authenticated user's weddings
router.get('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddings = await prisma.wedding.findMany({
      where: { userId: req.user!.userId },
      include: {
        template: {
          select: { id: true, code: true, name: true, category: true, tier: true, thumbnailUrl: true },
        },
        _count: {
          select: { guests: true, rsvps: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return res.json({ weddings: weddings.map(serializeWedding) });
  } catch (err) {
    return next(err);
  }
});

// Check slug availability
router.get('/check-slug/:slug', async (req, res, next) => {
  try {
    const normalized = slugifyVietnamese(req.params.slug);
    if (!normalized || normalized.length < 3 || RESERVED_SLUGS.has(normalized)) {
      return res.json({ available: false, normalized, reason: 'Đường dẫn không hợp lệ hoặc đã được hệ thống sử dụng' });
    }
    const existing = await prisma.wedding.findUnique({ where: { slug: normalized }, select: { id: true } });
    return res.json({ available: !existing, normalized });
  } catch (err) {
    return next(err);
  }
});

// Create new wedding
router.post('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const body = createWeddingSchema.parse(req.body);
    const isAdmin = req.user!.role === 'admin';
    const template = await prisma.template.findUnique({ where: { code: body.templateCode } });
    if (!template || (!template.isActive && !isAdmin)) {
      return res.status(404).json({ message: 'Mẫu thiệp không tồn tại hoặc đã tạm ẩn' });
    }

    const baseData = parseJsonSafe<WeddingData>(
      template.defaultConfigJson,
      createDefaultWeddingData()
    );

    if (body.groomName) {
      baseData.couple.groom.fullName = body.groomName;
      baseData.couple.groom.shortName = body.groomName.split(' ').slice(-2).join(' ');
    }
    if (body.brideName) {
      baseData.couple.bride.fullName = body.brideName;
      baseData.couple.bride.shortName = body.brideName.split(' ').slice(-2).join(' ');
    }

    let candidateSlug = slugifyVietnamese(
      body.slug || `${baseData.couple.groom.shortName}-${baseData.couple.bride.shortName}`
    );
    if (!candidateSlug || candidateSlug.length < 3 || RESERVED_SLUGS.has(candidateSlug)) {
      candidateSlug = `thiep-cuoi-${Date.now().toString(36)}`;
    }

    const existing = await prisma.wedding.findUnique({ where: { slug: candidateSlug } });
    if (existing) {
      candidateSlug = `${candidateSlug}-${Math.floor(100 + Math.random() * 900)}`;
    }

    const wedding = await prisma.wedding.create({
      data: {
        userId: req.user!.userId,
        templateId: template.id,
        slug: candidateSlug,
        planType: isAdmin ? 'pro' : 'trial',
        status: 'published', // Admin starts unlocked (Pro, no watermark, no expiry); users start trial
        expiresAt: null,
        weddingDataJson: JSON.stringify(baseData),
      },
      include: {
        template: true,
        _count: { select: { guests: true, rsvps: true } },
      },
    });

    return res.status(201).json({ wedding: serializeWedding(wedding) });
  } catch (err) {
    return next(err);
  }
});

// Get single wedding for editing
router.get('/:id', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'ID không hợp lệ' });

    const wedding = await prisma.wedding.findUnique({
      where: { id },
      include: {
        template: true,
        _count: { select: { guests: true, rsvps: true } },
      },
    });

    if (!wedding) return res.status(404).json({ message: 'Không tìm thấy thiệp cưới' });
    if (wedding.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Bạn không có quyền truy cập thiệp này' });
    }

    return res.json({ wedding: serializeWedding(wedding) });
  } catch (err) {
    return next(err);
  }
});

// Update wedding
router.patch('/:id', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'ID không hợp lệ' });

    const existing = await prisma.wedding.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Không tìm thấy thiệp cưới' });
    if (existing.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Bạn không có quyền chỉnh sửa thiệp này' });
    }

    const isAdmin = req.user!.role === 'admin';
    const body = updateWeddingSchema.parse(req.body);
    const updateData: Record<string, unknown> = {};

    if (body.slug && body.slug !== existing.slug) {
      if (RESERVED_SLUGS.has(body.slug)) {
        return res.status(400).json({ message: 'Đường dẫn này được hệ thống bảo lưu, vui lòng chọn tên khác' });
      }
      const slugTaken = await prisma.wedding.findUnique({ where: { slug: body.slug } });
      if (slugTaken) {
        return res.status(409).json({ message: 'Đường dẫn thiệp này đã có người sử dụng' });
      }
      updateData.slug = body.slug;
    }

    if (body.templateCode) {
      const tpl = await prisma.template.findUnique({ where: { code: body.templateCode } });
      if (!tpl || (!tpl.isActive && !isAdmin)) {
        return res.status(404).json({ message: 'Mẫu thiệp không tồn tại' });
      }
      updateData.templateId = tpl.id;
    } else if (body.templateId) {
      updateData.templateId = body.templateId;
    }

    if (body.status) {
      if (body.status !== 'expired' || isAdmin) {
        updateData.status = body.status;
      }
    }

    if (isAdmin) {
      if (body.planType) {
        updateData.planType = body.planType;
      }
      if (body.expiresAt !== undefined) {
        if (body.expiresAt === null || body.expiresAt === '') {
          updateData.expiresAt = null;
        } else {
          const parsedDate = new Date(body.expiresAt);
          if (!Number.isNaN(parsedDate.getTime())) {
            updateData.expiresAt = parsedDate;
          }
        }
      }
      if (body.extendMonths) {
        const base =
          existing.expiresAt && existing.expiresAt > new Date()
            ? new Date(existing.expiresAt)
            : new Date();
        base.setMonth(base.getMonth() + body.extendMonths);
        updateData.expiresAt = base;
        updateData.status = 'published';
      }
      if (body.removeExpiry) {
        updateData.expiresAt = null;
        if (existing.status === 'expired' && !body.status) {
          updateData.status = 'published';
        }
      }
      if (body.unlockFull) {
        updateData.planType = 'pro';
        updateData.status = 'published';
        updateData.expiresAt = null;
      }
    }

    if (body.weddingData) {
      updateData.weddingDataJson = JSON.stringify(body.weddingData);
    }

    if (body.customTheme) {
      updateData.customThemeJson = JSON.stringify(body.customTheme);
    }

    const updated = await prisma.wedding.update({
      where: { id },
      data: updateData,
      include: {
        template: true,
        _count: { select: { guests: true, rsvps: true } },
      },
    });

    return res.json({ wedding: serializeWedding(updated) });
  } catch (err) {
    return next(err);
  }
});

// Delete wedding
router.delete('/:id', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'ID không hợp lệ' });

    const existing = await prisma.wedding.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Không tìm thấy thiệp cưới' });
    if (existing.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Bạn không có quyền xóa thiệp này' });
    }

    await prisma.order.deleteMany({ where: { weddingId: id } });
    await prisma.wedding.delete({ where: { id } });

    return res.json({ success: true });
  } catch (err) {
    return next(err);
  }
});

export default router;
