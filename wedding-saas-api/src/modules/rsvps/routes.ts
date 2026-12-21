import { Router } from 'express';
import ExcelJS from 'exceljs';
import { z } from 'zod';
import { prisma } from '../../config/prisma';
import { AuthRequest, requireAuth } from '../../middlewares/auth';
import { rsvpLimiter } from '../../middlewares/rateLimit';

const router = Router();

const createRsvpSchema = z.object({
  guestName: z.string().trim().min(1, 'Vui lòng nhập tên của bạn').max(150),
  phone: z.string().trim().max(20).optional().default(''),
  attendStatus: z.enum(['yes', 'no', 'maybe']).default('yes'),
  guestCount: z.coerce.number().int().min(1).max(20).default(1),
  wishMessage: z.string().trim().max(1000).optional().default(''),
});

// Public RSVP & Wishes submission
router.post('/public/weddings/:slug/rsvps', rsvpLimiter, async (req, res, next) => {
  try {
    const slug = String(req.params.slug);
    const wedding = await prisma.wedding.findUnique({ where: { slug } });
    if (!wedding) {
      return res.status(404).json({ message: 'Không tìm thấy thiệp cưới' });
    }

    const body = createRsvpSchema.parse(req.body);
    const rsvp = await prisma.rsvp.create({
      data: {
        weddingId: wedding.id,
        guestName: body.guestName,
        phone: body.phone || null,
        attendStatus: body.attendStatus,
        guestCount: body.attendStatus === 'no' ? 0 : body.guestCount,
        wishMessage: body.wishMessage || null,
      },
    });

    return res.status(201).json({ rsvp });
  } catch (err) {
    return next(err);
  }
});

async function assertOwner(weddingId: number, userId: number, role: string) {
  const wedding = await prisma.wedding.findUnique({ where: { id: weddingId } });
  if (!wedding) return { ok: false as const, status: 404, message: 'Không tìm thấy thiệp cưới' };
  if (wedding.userId !== userId && role !== 'admin') {
    return { ok: false as const, status: 403, message: 'Không có quyền truy cập' };
  }
  return { ok: true as const, wedding };
}

// Private: List RSVPs & Stats
router.get('/weddings/:weddingId/rsvps', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const check = await assertOwner(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    const rsvps = await prisma.rsvp.findMany({
      where: { weddingId },
      orderBy: { createdAt: 'desc' },
    });

    const stats = rsvps.reduce(
      (acc, r) => {
        acc.totalResponses += 1;
        if (r.attendStatus === 'yes') {
          acc.attendingResponses += 1;
          acc.totalAttendingGuests += r.guestCount;
        } else if (r.attendStatus === 'maybe') {
          acc.maybeResponses += 1;
        } else {
          acc.declinedResponses += 1;
        }
        if (r.wishMessage && r.wishMessage.trim()) {
          acc.totalWishes += 1;
        }
        return acc;
      },
      {
        totalResponses: 0,
        attendingResponses: 0,
        maybeResponses: 0,
        declinedResponses: 0,
        totalAttendingGuests: 0,
        totalWishes: 0,
      }
    );

    return res.json({ rsvps, stats, slug: check.wedding.slug });
  } catch (err) {
    return next(err);
  }
});

// Delete RSVP / wish
router.delete('/weddings/:weddingId/rsvps/:rsvpId', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const rsvpId = Number(req.params.rsvpId);
    const check = await assertOwner(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    await prisma.rsvp.deleteMany({ where: { id: rsvpId, weddingId } });
    return res.json({ success: true });
  } catch (err) {
    return next(err);
  }
});

// Export RSVPs to Excel (.xlsx)
router.get('/weddings/:weddingId/rsvps/export', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const weddingId = Number(req.params.weddingId);
    const check = await assertOwner(weddingId, req.user!.userId, req.user!.role);
    if (!check.ok) return res.status(check.status).json({ message: check.message });

    const rsvps = await prisma.rsvp.findMany({
      where: { weddingId },
      orderBy: { createdAt: 'desc' },
    });

    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'ThiepCuoiPro';
    const sheet = workbook.addWorksheet('Danh sách RSVP');

    sheet.columns = [
      { header: 'STT', key: 'index', width: 8 },
      { header: 'Tên khách mời', key: 'guestName', width: 28 },
      { header: 'Số điện thoại', key: 'phone', width: 18 },
      { header: 'Trạng thái tham dự', key: 'attendStatus', width: 22 },
      { header: 'Số lượng người', key: 'guestCount', width: 16 },
      { header: 'Lời chúc', key: 'wishMessage', width: 48 },
      { header: 'Thời gian gửi', key: 'createdAt', width: 22 },
    ];

    const statusLabel: Record<string, string> = {
      yes: 'Sẽ tham dự',
      maybe: 'Có thể tham dự',
      no: 'Rất tiếc không thể đến',
    };

    rsvps.forEach((r, idx) => {
      sheet.addRow({
        index: idx + 1,
        guestName: r.guestName,
        phone: r.phone || '',
        attendStatus: statusLabel[r.attendStatus] || r.attendStatus,
        guestCount: r.guestCount,
        wishMessage: r.wishMessage || '',
        createdAt: r.createdAt.toLocaleString('vi-VN'),
      });
    });

    sheet.getRow(1).font = { bold: true };

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="rsvp-${check.wedding.slug}.xlsx"`
    );

    await workbook.xlsx.write(res);
    return res.end();
  } catch (err) {
    return next(err);
  }
});

export default router;
