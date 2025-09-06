import type { GetServerSideProps } from 'next';
import React from 'react';
import { getIronSession } from 'iron-session';
import { sessionOptions, type SessionData } from '../../lib/session';

type Props = { user: { email: string } };

export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  const session = await getIronSession<SessionData>(req, res, sessionOptions);
  if (!session.user) {
    return { redirect: { destination: '/signin', permanent: false } } as const;
  }
  return { props: { user: session.user } };
};

export default function Admin({ user }: Props) {
  return (
    <main style={{fontFamily:'ui-sans-serif, system-ui', padding:'2rem', maxWidth:880, margin:'0 auto'}}>
      <h1 style={{fontSize:28, marginBottom:12}}>Admin</h1>
      <p>Signed in as <b>{user.email}</b></p>
      <form method="POST" action="/api/auth/logout">
        <button type="submit" style={{padding:'8px 12px'}}>Sign out</button>
      </form>
    </main>
  );
}
