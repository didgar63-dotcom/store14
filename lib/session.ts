import type { IronSessionOptions } from 'iron-session';
export type SessionUser = { email: string };
export type SessionData = { user?: SessionUser };

export const sessionOptions: IronSessionOptions = {
  password: process.env.SESSION_PASSWORD || 'change-me-change-me-change-me-change-me-123456',
  cookieName: 'luxe.session',
  cookieOptions: { secure: process.env.NODE_ENV === 'production', sameSite: 'lax', httpOnly: true },
};
