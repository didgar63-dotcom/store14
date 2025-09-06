import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions, type SessionData } from '../../../lib/session';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password } = req.body ?? {};
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234';
  if (email === adminEmail && password === adminPassword) {
    const session = await getIronSession<SessionData>(req, res, sessionOptions);
    session.user = { email };
    await session.save();
    return res.status(200).json({ ok: true });
  }
  return res.status(401).json({ ok: false, error: 'invalid' });
}
