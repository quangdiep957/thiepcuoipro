import { prisma } from '../src/config/prisma';
import { runSeed } from '../src/scripts/seedProd';

async function main() {
  await runSeed();
  console.log('Admin login: admin@thiepcuoipro.vn / Admin@123');
  console.log('Demo login:  demo@thiepcuoipro.vn / Demo@123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
