import { useEffect, useState } from 'react';
export default function Account(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{ fetch('/api/orders/me').then(r=>r.json()).then(d=>{ if(Array.isArray(d)) setOrders(d); }); },[]);
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">បញ្ជាទិញរបស់ខ្ញុំ</h1>
      <div className="space-y-3">
        {orders.map(o=>(
          <div key={o._id} className="border rounded p-3">
            <div className="flex justify-between">
              <div>ស្ថានភាព: <span className="font-semibold">{o.status}</span></div>
              <div className="opacity-70 text-sm">{new Date(o.createdAt).toLocaleString()}</div>
            </div>
            <div className="text-sm mt-2">សរុប: ${o.total?.toFixed(2)}</div>
            {o.slipUrl && <img src={o.slipUrl} className="mt-2 w-24 h-24 object-cover rounded" />}
          </div>
        ))}
        {orders.length===0 && <div>មិនទាន់មានបញ្ជាទិញទេ</div>}
      </div>
    </div>
  )
}
