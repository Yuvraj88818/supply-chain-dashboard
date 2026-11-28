const prisma = require('./db');
const { resetAndSeedDemoData } = require('./seedData');

async function main() {
  console.log('Seeding showcase demo data...');
  await resetAndSeedDemoData();
  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
