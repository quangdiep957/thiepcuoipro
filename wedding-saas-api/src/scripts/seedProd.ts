import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma';
import { createDefaultWeddingData } from '../schemas/weddingData';
import { TEMPLATES_100 } from './templates100';

export async function runSeed() {
  const existingCount = await prisma.template.count();
  console.log(`[Seed] Current templates in DB: ${existingCount} / ${TEMPLATES_100.length}`);

  const adminPassword = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || 'Admin@123', 10);
  const demoPassword = await bcrypt.hash('Demo@123', 10);
  const studioPassword = await bcrypt.hash('Studio@123', 10);

  const [admin, demoUser] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@thiepcuoipro.vn' },
      update: {},
      create: {
        email: 'admin@thiepcuoipro.vn',
        passwordHash: adminPassword,
        fullName: 'Quản Trị Viên ThiepCuoiPro',
        phone: '0988000111',
        role: 'admin',
      },
    }),
    prisma.user.upsert({
      where: { email: 'demo@thiepcuoipro.vn' },
      update: {},
      create: {
        email: 'demo@thiepcuoipro.vn',
        passwordHash: demoPassword,
        fullName: 'Nguyễn Minh Tuấn',
        phone: '0912345678',
        role: 'user',
      },
    }),
    prisma.user.upsert({
      where: { email: 'studio@thiepcuoipro.vn' },
      update: {},
      create: {
        email: 'studio@thiepcuoipro.vn',
        passwordHash: studioPassword,
        fullName: 'Lamour Bridal Studio',
        phone: '0909888777',
        role: 'studio',
      },
    }),
  ]);

  if (existingCount >= TEMPLATES_100.length) {
    // Check if demo gallery already upgraded to 8 photos; if not, enrich once
    const sampleDemo = await prisma.wedding.findUnique({ where: { slug: 'demo-wax-seal-red' } });
    const parsedSample = sampleDemo ? JSON.parse(sampleDemo.weddingDataJson) : null;
    if ((parsedSample?.media?.gallery?.length ?? 0) >= 8) {
      console.log('[Seed] All 100 templates & 8-photo demo galleries ready — fast startup!');
      return;
    }
    console.log('[Seed] Enriching demo galleries to 8 high-res wedding photos...');
  }

  const expiresNextYear = new Date();
  expiresNextYear.setFullYear(expiresNextYear.getFullYear() + 1);

  // Upsert templates & demo weddings in parallel chunks of 10 for fast TiDB/MySQL seeding
  const CHUNK_SIZE = 10;
  for (let i = 0; i < TEMPLATES_100.length; i += CHUNK_SIZE) {
    const chunk = TEMPLATES_100.slice(i, i + CHUNK_SIZE);
    await Promise.all(
      chunk.map(async (tpl) => {
        const defaultData = createDefaultWeddingData({
          media: {
            coverImage: tpl.thumbnailUrl,
            gallery: [
              'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80',
            ],
            musicUrl: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Canon%20in%20D%20Major.mp3',
          },
          settings: {
            showCountdown: true,
            showRsvp: true,
            showWishes: true,
            showGiftQr: true,
            primaryColor: tpl.primaryColor,
            fontFamily: tpl.fontFamily,
            effectType: tpl.effectType,
          },
        });

        const template = await prisma.template.upsert({
          where: { code: tpl.code },
          update: {
            name: tpl.name,
            category: tpl.category,
            tier: tpl.tier,
            description: tpl.description,
            thumbnailUrl: tpl.thumbnailUrl,
            previewSlug: tpl.previewSlug,
            defaultConfigJson: JSON.stringify(defaultData),
            sortOrder: tpl.sortOrder,
          },
          create: {
            code: tpl.code,
            name: tpl.name,
            category: tpl.category,
            tier: tpl.tier,
            description: tpl.description,
            thumbnailUrl: tpl.thumbnailUrl,
            previewSlug: tpl.previewSlug,
            defaultConfigJson: JSON.stringify(defaultData),
            isActive: true,
            sortOrder: tpl.sortOrder,
          },
        });

        await prisma.wedding.upsert({
          where: { slug: tpl.previewSlug },
          update: {
            weddingDataJson: JSON.stringify(defaultData),
          },
          create: {
            userId: tpl.code === 'wax-seal-red' ? demoUser.id : admin.id,
            templateId: template.id,
            slug: tpl.previewSlug,
            planType: 'pro',
            status: 'published',
            expiresAt: expiresNextYear,
            weddingDataJson: JSON.stringify(defaultData),
            viewCount: 120 + tpl.sortOrder * 13,
          },
        });
      })
    );
  }

  console.log(`[Seed] Done (${TEMPLATES_100.length} templates & demo invitations ready!).`);
}

if (require.main === module) {
  runSeed()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
