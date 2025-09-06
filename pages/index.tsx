import Link from 'next/link';
import React from 'react';

export default function Home() {
  return (
    <main style={{fontFamily:'ui-sans-serif, system-ui', padding:'2rem', maxWidth:880, margin:'0 auto'}}>
      <h1 style={{fontSize:32, marginBottom:8}}>Luxe Boutique Demo</h1>
      <p style={{opacity:.75, marginBottom:16}}>Next.js 15 + React 19 + Prisma + SQLite</p>
      <ul style={{lineHeight:'1.9'}}>
        <li><Link href="/catalog">Catalog</Link></li>
        <li><Link href="/signin">Sign in</Link></li>
        <li><Link href="/admin">Admin (protected)</Link></li>
      </ul>
      <p style={{marginTop:24}}>
        API health: <code>/api/health</code> — Auth endpoints under <code>/api/auth/*</code>
      </p>
    </main>
  );
}
