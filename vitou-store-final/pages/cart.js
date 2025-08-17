import { useEffect, useState } from 'react';
import Link from 'next/link';
export default function Cart(){
  const [cart, setCart] = useState([]);
  useEffect(()=>{ setCart(JSON.parse(localStorage.getItem('cart')||'[]')); },[]);
  const update=(id,d)=>{
    const c = cart.map(i=>i._id===id?{...i, qty:Math.max(1,i.qty+d)}:i);
    setCart(c); localStorage.setItem('cart', JSON.stringify(c));
  };
  const removeIt=id=>{
    const c = cart.filter(i=>i._id!==id); setCart(c); localStorage.setItem('cart', JSON.stringify(c));
  };
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">កន្ត្រកទំនិញ</h1>
      {cart.length===0? <p>គ្មានទំនិញទេ</p> : (
        <div className="space-y-3">
          {cart.map(i=>(
            <div key={i._id} className="flex items-center gap-3 border p-3 rounded">
              <img src={i.image} className="w-16 h-16 object-cover rounded"/>
              <div className="flex-1">
                <div className="font-medium">{i.title}</div>
                <div className="text-sm opacity-70">${i.price.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>update(i._id,-1)} className="px-2 border rounded">-</button>
                <span>{i.qty}</span>
                <button onClick={()=>update(i._id,1)} className="px-2 border rounded">+</button>
              </div>
              <button onClick={()=>removeIt(i._id)} className="px-3 py-1 border rounded">លុប</button>
            </div>
          ))}
          <div className="flex justify-between items-center">
            <div className="text-lg font-semibold">សរុប: ${total.toFixed(2)}</div>
            <Link href="/checkout" className="px-4 py-2 rounded bg-green-600 text-white">បន្តទូទាត់</Link>
          </div>
        </div>
      )}
    </div>
  )
}
