import { Router } from 'express';
import { z } from 'zod';
import { env, PLAN_PRICING } from '../../config/env';
import { prisma } from '../../config/prisma';
import { AuthRequest, requireAuth } from '../../middlewares/auth';

const router = Router();

const createOrderSchema = z.object({
  weddingId: z.number().int().positive(),
  planType: z.enum(['basic', 'pro']),
});

function buildVietQrUrl(amount: number, orderCode: string) {
  const accountName = encodeURIComponent(env.paymentAccountName);
  const addInfo = encodeURIComponent(orderCode);
  return `https://img.vietqr.io/image/${env.paymentBankId}-${env.paymentAccountNo}-compact2.png?amount=${amount}&addInfo=${addInfo}&accountName=${accountName}`;
}

export async function activateOrderPaid(orderId: number) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) return null;
  if (order.status === 'paid') return order;

  const months = order.planType === 'pro' ? 12 : 6;
  const expiresAt = new Date();
  expiresAt.setMonth(expiresAt.getMonth() + months);

  const [updatedOrder] = await prisma.$transaction([
    prisma.order.update({
      where: { id: order.id },
      data: { status: 'paid', paidAt: new Date() },
    }),
    prisma.wedding.update({
      where: { id: order.weddingId },
      data: {
        planType: order.planType,
        status: 'published',
        expiresAt,
      },
    }),
  ]);

  return updatedOrder;
}

// List current user's orders
router.get('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user!.userId },
      include: {
        wedding: { select: { id: true, slug: true, planType: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ orders });
  } catch (err) {
    return next(err);
  }
});

// Create an upgrade order & generate VietQR info
router.post('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const body = createOrderSchema.parse(req.body);
    const wedding = await prisma.wedding.findUnique({ where: { id: body.weddingId } });
    if (!wedding) return res.status(404).json({ message: 'Không tìm thấy thiệp cưới' });
    if (wedding.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền thanh toán cho thiệp này' });
    }

    const plan = PLAN_PRICING[body.planType];
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const orderCode = `WC${randomSuffix}`;

    const order = await prisma.order.create({
      data: {
        orderCode,
        userId: req.user!.userId,
        weddingId: wedding.id,
        planType: body.planType,
        amount: plan.amount,
        status: 'pending',
      },
    });

    return res.status(201).json({
      order,
      payment: {
        bankId: env.paymentBankId,
        accountNo: env.paymentAccountNo,
        accountName: env.paymentAccountName,
        amount: order.amount,
        content: order.orderCode,
        qrUrl: buildVietQrUrl(order.amount, order.orderCode),
        planLabel: plan.label,
        durationMonths: plan.months,
      },
    });
  } catch (err) {
    return next(err);
  }
});

// Poll order status
router.get('/:orderCode', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const orderCode = String(req.params.orderCode);
    const order = await prisma.order.findUnique({
      where: { orderCode },
      include: {
        wedding: { select: { id: true, slug: true, planType: true, status: true, expiresAt: true } },
      },
    });
    if (!order) return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    if (order.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền xem đơn hàng này' });
    }

    return res.json({
      order,
      payment: {
        bankId: env.paymentBankId,
        accountNo: env.paymentAccountNo,
        accountName: env.paymentAccountName,
        amount: order.amount,
        content: order.orderCode,
        qrUrl: buildVietQrUrl(order.amount, order.orderCode),
      },
    });
  } catch (err) {
    return next(err);
  }
});

// Automated SePay / PayOS payment webhook
router.post('/webhook/sepay', async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader !== `Apikey ${env.sepayApiKey}`) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { content, transferAmount, transferType } = req.body;
    if (transferType !== 'in') return res.json({ ok: true });

    const match = String(content || '').match(/WC\d+/i);
    if (!match) return res.json({ ok: true });

    const orderCode = match[0].toUpperCase();
    const order = await prisma.order.findUnique({ where: { orderCode } });

    if (!order || order.status === 'paid' || Number(transferAmount) < order.amount) {
      return res.json({ ok: true });
    }

    await activateOrderPaid(order.id);
    return res.json({ success: true, orderCode });
  } catch (err) {
    return next(err);
  }
});

// Dev-mode webhook simulator so users can test instant VietQR activation locally
router.post('/:orderCode/simulate-pay', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    if (env.nodeEnv === 'production' && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Chức năng mô phỏng chỉ khả dụng trong môi trường thử nghiệm' });
    }

    const orderCode = String(req.params.orderCode);
    const order = await prisma.order.findUnique({ where: { orderCode } });
    if (!order) return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    if (order.userId !== req.user!.userId && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền thao tác đơn hàng này' });
    }

    const updated = await activateOrderPaid(order.id);
    return res.json({ success: true, order: updated });
  } catch (err) {
    return next(err);
  }
});

export default router;
