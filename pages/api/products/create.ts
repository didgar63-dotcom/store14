import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma, ensureSchema } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { name, price } = req.body ?? {};
  if (!name || typeof price !== 'number') return res.status(400).json({ error: 'name/price required' });
  await ensureSchema();
  const item = await prisma.product.create({ data: { name, price } });
  res.status(200).json({ item });
}
