import { useEffect, useState } from 'react';
export default function Admin(){
  const [orders,setOrders]=useState([]);
  const load=async()=>{ const r=await fetch('/api/admin/orders'); const d=await r.json(); if(Array.isArray(d)) setOrders(d); };
  useEffect(()=>{ load(); },[]);
  const updateStatus=async(id,status)=>{
    const r=await fetch('/api/admin/orders',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,status})});
    if(r.ok) load();
  };
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Admin Orders</h1>
      <div className="space-y-3">
        {orders.map(o=>(
          <div key={o._id} className="border rounded p-3">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">#{o._id.slice(-6)} - {o.name} ({o.phone})</div>
                <div className="text-sm opacity-70">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div className="flex items-center gap-2">
                <select value={o.status} onChange={e=>updateStatus(o._id, e.target.value)} className="border rounded px-2 py-1 bg-transparent">
                  <option>Pending</option>
                  <option>Verified</option>
                  <option>Complete</option>
                </select>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                {o.items.map((it,idx)=>(
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <img src={it.image} className="w-10 h-10 object-cover rounded"/>
                    <div className="flex-1">{it.title} × {it.qty}</div>
                    <div>${(it.price*it.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div>
                <div>Slip:</div>
                {o.slipUrl ? <img src={o.slipUrl} className="w-24 h-24 object-cover rounded border"/> : <div className="text-sm">No slip</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
