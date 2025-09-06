import React from 'react';

export default function Catalog() {
  const [items, setItems] = React.useState<{id:number;name:string;price:number}[]>([]);
  React.useEffect(() => {
    fetch('/api/products/list').then(r=>r.json()).then(d=>setItems(d.items));
  }, []);
  return (
    <main style={{fontFamily:'ui-sans-serif, system-ui', padding:'2rem', maxWidth:880, margin:'0 auto'}}>
      <h1 style={{fontSize:28, marginBottom:12}}>Catalog</h1>
      <ul>
        {items.map(p => (
          <li key={p.id} style={{padding:'8px 0', borderBottom:'1px solid #eee'}}>
            <b>{p.name}</b> — {(p.price/100).toFixed(2)} USD
          </li>
        ))}
      </ul>
    </main>
  );
}
