import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/prisma';
import { AuthRequest, requireAuth } from '../../middlewares/auth';
import { slugifyVietnamese } from '../weddings/routes';

const router = Router();

const createGuestSchema = z.object({
  guestName: z.string().trim().min(1, 'Nhập tên khách mời'),
  guestGroup: z.string().trim().optional(),
  guestCode: z.string().trim().optional(),
});

const bulkGuestsSchema = z.object({
  guests: z.array(createGuestSchema).min(1).max(200),
});

async function assertWeddingOwnership(weddingId: number, userId: number, role: string) {
  const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } });
  if (!wedding) return { ok: false as const, status: 404, message: 'Không tìm thấy thiệp cưới' };
  if (wedding.userId !== userId && role !== 'admin') {
    return { ok: false as const, status: 403, message: 'Bạn không có quyền quản lý khách mời của thiệp này' };
  }
  return { ok: true as const, wedding };
}

router.get('/:weddingId/guests', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const check = await assertWeddingOwnership(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    const guests = await prisma.guest.findMany({
      where: { weddingId },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ guests, slug: check.wedding.slug });
  } catch (err) {
    return next(err);
  }
});

router.post('/:weddingId/guests', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const check = await assertWeddingOwnership(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    const isBulk = Array.isArray(req.body?.guests);
    const items = isBulk
      ? bulkGuestsSchema.parse(req.body).guests
      : [createGuestSchema.parse(req.body)];

    const created = [];
    for (const item of items) {
      let code = slugifyVietnamese(item.guestCode || item.guestName) || `khach-${Date.now().toString(36)}`;
      const exists = await prisma.guest.findUnique({
        where: { uk_wedding_guest: { weddingId, guestCode: code } },
      });
      if (exists) {
        code = `${code}-${Math.floor(10 + Math.random() * 89)}`;
      }
      const g = await prisma.guest.create({
        data: {
          weddingId,
          guestName: item.guestName,
          guestGroup: item.guestGroup || null,
          guestCode: code,
        },
      });
      created.push(g);
    }

    return res.status(201).json(isBulk ? { guests: created } : { guest: created[0] });
  } catch (err) {
    return next(err);
  }
});

router.delete('/:weddingId/guests/:guestId', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const guestId = Number(req.params.guestId);
    const check = await assertWeddingOwnership(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    await prisma.guest.deleteMany({ where: { id: guestId, weddingId } });
    return res.json({ success: true });
  } catch (err) {
    return next(err);
  }
});

export default router;
