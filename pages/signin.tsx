import type { GetServerSideProps } from 'next';
import React from 'react';
import Router from 'next/router';
import { getIronSession } from 'iron-session';
import { sessionOptions, type SessionData } from '../lib/session';

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const session = await getIronSession<SessionData>(req, res, sessionOptions);
  if (session.user) {
    return { redirect: { destination: '/admin', permanent: false } };
  }
  return { props: {} };
};

export default function SignIn() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password })});
    if (res.ok) Router.push('/admin');
    else setError('Invalid credentials');
  }
  return (
    <main style={{fontFamily:'ui-sans-serif, system-ui', padding:'2rem', maxWidth:520, margin:'0 auto'}}>
      <h1 style={{fontSize:28, marginBottom:12}}>Sign in</h1>
      <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} style={{display:'block', width:'100%'}}/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{display:'block', width:'100%'}}/></label>
        <button type="submit" style={{padding:'8px 12px'}}>Sign in</button>
      </form>
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <p style={{marginTop:16, opacity:.7}}>Demo credentials via env: <code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code></p>
    </main>
  );
}
