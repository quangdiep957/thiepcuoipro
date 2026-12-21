import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/prisma';
import { requireAdmin, requireAuth } from '../../middlewares/auth';
import { activateOrderPaid } from '../orders/routes';

const router = Router();

router.use(requireAuth, requireAdmin);

router.get('/stats', async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalWeddings,
      paidWeddings,
      totalRsvps,
      pendingOrders,
      paidOrdersAgg,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.wedding.count(),
      prisma.wedding.count({ where: { planType: { in: ['basic', 'pro'] } } }),
      prisma.rsvp.count(),
      prisma.order.count({ where: { status: 'pending' } }),
      prisma.order.aggregate({
        where: { status: 'paid' },
        _sum: { amount: true },
        _count: { id: true },
      }),
    ]);

    return res.json({
      stats: {
        totalUsers,
        totalWeddings,
        paidWeddings,
        totalRsvps,
        pendingOrders,
        paidOrdersCount: paidOrdersAgg._count.id,
        totalRevenue: paidOrdersAgg._sum.amount || 0,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/orders', async (_req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, email: true, fullName: true, phone: true } },
        wedding: { select: { id: true, slug: true, planType: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ orders });
  } catch (err) {
    return next(err);
  }
});

router.post('/orders/:id/approve', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updated = await activateOrderPaid(id);
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    return res.json({ order: updated });
  } catch (err) {
    return next(err);
  }
});

router.post('/orders/:id/cancel', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updated = await prisma.order.update({
      where: { id },
      data: { status: 'cancelled' },
    });
    return res.json({ order: updated });
  } catch (err) {
    return next(err);
  }
});

router.get('/weddings', async (_req, res, next) => {
  try {
    const weddings = await prisma.wedding.findMany({
      include: {
        user: { select: { id: true, email: true, fullName: true } },
        template: { select: { id: true, code: true, name: true } },
        _count: { select: { guests: true, rsvps: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ weddings });
  } catch (err) {
    return next(err);
  }
});

const adminUpdateWeddingSchema = z.object({
  planType: z.enum(['trial', 'basic', 'pro']).optional(),
  status: z.enum(['draft', 'published', 'expired']).optional(),
  extendMonths: z.number().int().min(1).max(60).optional(),
  expiresAt: z.string().nullable().optional(),
  removeExpiry: z.boolean().optional(),
  unlockFull: z.boolean().optional(),
});

router.patch('/weddings/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const body = adminUpdateWeddingSchema.parse(req.body);
    const existing = await prisma.wedding.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: 'Không tìm thấy thiệp' });

    const data: Record<string, unknown> = {};
    if (body.planType) data.planType = body.planType;
    if (body.status) data.status = body.status;
    if (body.expiresAt !== undefined) {
      if (body.expiresAt === null || body.expiresAt === '') {
        data.expiresAt = null;
      } else {
        const parsedDate = new Date(body.expiresAt);
        if (!Number.isNaN(parsedDate.getTime())) {
          data.expiresAt = parsedDate;
        }
      }
    }
    if (body.extendMonths) {
      const base = existing.expiresAt && existing.expiresAt > new Date() ? new Date(existing.expiresAt) : new Date();
      base.setMonth(base.getMonth() + body.extendMonths);
      data.expiresAt = base;
      data.status = 'published';
    }
    if (body.removeExpiry) {
      data.expiresAt = null;
      if (existing.status === 'expired' && !body.status) {
        data.status = 'published';
      }
    }
    if (body.unlockFull) {
      data.planType = 'pro';
      data.status = 'published';
      data.expiresAt = null;
    }

    const wedding = await prisma.wedding.update({ where: { id }, data });
    return res.json({ wedding });
  } catch (err) {
    return next(err);
  }
});

router.get('/templates', async (_req, res, next) => {
  try {
    const templates = await prisma.template.findMany({
      include: { _count: { select: { weddings: true } } },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    return res.json({ templates });
  } catch (err) {
    return next(err);
  }
});

const adminUpdateTemplateSchema = z.object({
  isActive: z.boolean().optional(),
  tier: z.enum(['free', 'basic', 'pro']).optional(),
  sortOrder: z.number().int().optional(),
  name: z.string().trim().min(1).optional(),
  description: z.string().trim().optional(),
  thumbnailUrl: z
    .string()
    .trim()
    .min(1)
    .refine((v) => /^https?:\/\//i.test(v) || v.startsWith('/'), {
      message: 'URL ảnh không hợp lệ',
    })
    .optional(),
});

router.patch('/templates/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const body = adminUpdateTemplateSchema.parse(req.body);
    const template = await prisma.template.update({
      where: { id },
      data: body,
    });
    return res.json({ template });
  } catch (err) {
    return next(err);
  }
});

export default router;
