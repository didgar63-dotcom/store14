import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();

export async function ensureSchema() {
  // Create Product table at runtime if migrations were not applied (SQLite only).
  // This keeps demo deploys simple on serverless.
  await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS Product (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
}

export async function ensureSeed() {
  await ensureSchema();
  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        { name: 'Aurum Silk Scarf', price: 24000 },
        { name: 'Noir Edition Watch', price: 125000 },
        { name: 'Marble Leather Tote', price: 89000 },
      ]
    });
  }
}
