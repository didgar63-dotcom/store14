import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma, ensureSeed } from '../../../lib/db';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  await ensureSeed();
  const items = await prisma.product.findMany({ orderBy: { id: 'asc' } });
  res.status(200).json({ items });
}
