import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { createDefaultWeddingData, parseJsonSafe, WeddingData } from '../../schemas/weddingData';

const router = Router();

// Public invitation endpoint: GET /api/public/weddings/:slug?g=guest-code
router.get('/weddings/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const guestCode = typeof req.query.g === 'string' ? req.query.g.trim() : '';

    const wedding = await prisma.wedding.findUnique({
      where: { slug },
      include: {
        template: {
          select: { id: true, code: true, name: true, category: true, tier: true },
        },
        rsvps: {
          where: { wishMessage: { not: null } },
          orderBy: { createdAt: 'desc' },
          take: 50,
          select: {
            id: true,
            guestName: true,
            attendStatus: true,
            wishMessage: true,
            createdAt: true,
          },
        },
      },
    });

    if (!wedding) {
      return res.status(404).json({ message: 'Thiệp cưới không tồn tại hoặc đã bị gỡ bỏ' });
    }

    // Check expiration
    const isExpired =
      wedding.status === 'expired' ||
      (wedding.expiresAt !== null && wedding.expiresAt.getTime() < Date.now());

    // Increment view counter asynchronously (ignore errors)
    prisma.wedding
      .update({ where: { id: wedding.id }, data: { viewCount: { increment: 1 } } })
      .catch(() => {});

    let guest: { guestName: string; guestGroup: string | null; guestCode: string } | null = null;
    if (guestCode) {
      const foundGuest = await prisma.guest.findUnique({
        where: {
          uk_wedding_guest: {
            weddingId: wedding.id,
            guestCode,
          },
        },
        select: { guestName: true, guestGroup: true, guestCode: true },
      });

      if (foundGuest) {
        guest = foundGuest;
      } else {
        // Fallback: prettify raw ?g=anh-nam into "Anh Nam" for quick ad-hoc links
        const prettyName = decodeURIComponent(guestCode)
          .replace(/[-_+]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        guest = { guestName: prettyName, guestGroup: null, guestCode };
      }
    }

    const weddingData = parseJsonSafe<WeddingData>(
      wedding.weddingDataJson,
      createDefaultWeddingData()
    );

    const showWatermark = wedding.planType === 'trial';

    return res.json({
      wedding: {
        id: wedding.id,
        slug: wedding.slug,
        planType: wedding.planType,
        status: isExpired ? 'expired' : wedding.status,
        expiresAt: wedding.expiresAt,
        viewCount: wedding.viewCount + 1,
        showWatermark,
        createdAt: wedding.createdAt,
        updatedAt: wedding.updatedAt,
        template: wedding.template,
        weddingData,
      },
      guest,
      wishes: wedding.rsvps.filter((r) => r.wishMessage && r.wishMessage.trim().length > 0),
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
