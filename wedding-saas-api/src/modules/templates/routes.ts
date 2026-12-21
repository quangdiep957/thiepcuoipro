import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { parseJsonSafe } from '../../schemas/weddingData';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { category, tier } = req.query;
    const where: Record<string, unknown> = { isActive: true };
    if (typeof category === 'string' && category !== 'all') {
      where.category = category;
    }
    if (typeof tier === 'string' && tier !== 'all') {
      where.tier = tier;
    }

    const templates = await prisma.template.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });

    return res.json({
      templates: templates.map((t) => ({
        ...t,
        defaultConfig: parseJsonSafe(t.defaultConfigJson, null),
      })),
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/:code', async (req, res, next) => {
  try {
    const template = await prisma.template.findUnique({
      where: { code: req.params.code },
    });
    if (!template) {
      return res.status(404).json({ message: 'Không tìm thấy mẫu thiệp' });
    }
    return res.json({
      template: {
        ...template,
        defaultConfig: parseJsonSafe(template.defaultConfigJson, null),
      },
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
