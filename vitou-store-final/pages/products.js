import { useEffect, useState } from 'react';
export default function Products(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(setProducts); },[]);
  const add = (p)=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const idx = cart.findIndex(i=>i._id===p._id);
    if (idx>=0) cart[idx].qty+=1; else cart.push({...p, qty:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('បានបន្ថែមទៅកន្ត្រក!');
  };
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">ផលិតផល</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map(p=>(
          <div key={p._id} className="border rounded-lg overflow-hidden bg-white dark:bg-gray-800">
            <img src={p.image} alt={p.title} className="w-full h-40 object-cover"/>
            <div className="p-3 space-y-1">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm opacity-80">${(p.price||0).toFixed(2)}</div>
              <button onClick={()=>add(p)} className="mt-2 w-full px-3 py-2 rounded bg-blue-600 text-white">បន្ថែមទៅកន្ត្រក</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
