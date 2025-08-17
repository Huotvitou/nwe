import { useEffect, useState } from 'react';
export default function Checkout(){
  const [cart, setCart] = useState([]);
  const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [slip,setSlip]=useState('');
  useEffect(()=>{ setCart(JSON.parse(localStorage.getItem('cart')||'[]')); },[]);
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const onFile=(e)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=()=>setSlip(r.result); r.readAsDataURL(f); };
  const submit=async()=>{
    if(!name||!phone||!slip||cart.length===0){ alert('បំពេញព័ត៌មានទាំងអស់'); return; }
    const res = await fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ name, phone, items: cart, total, slipUrl: slip }) });
    const d = await res.json();
    if(res.ok){ localStorage.removeItem('cart'); alert('បានដាក់បញ្ជាទិញ!'); window.location.href='/account'; }
    else alert(d.message||'មានបញ្ហា');
  };
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">បញ្ចូលព័ត៌មាន</h2>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="ឈ្មោះ" className="w-full border rounded px-3 py-2 bg-transparent"/>
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="លេខទូរស័ព្ទ" className="w-full border rounded px-3 py-2 bg-transparent"/>
        <div>
          <div className="mb-1">បញ្ចូល Slip</div>
          <input type="file" accept="image/*" onChange={onFile}/>
          {slip && <img src={slip} className="mt-2 w-32 h-32 object-cover rounded"/>}
        </div>
        <button onClick={submit} className="px-4 py-2 rounded bg-green-600 text-white">ដាក់បញ្ជាទិញ</button>
      </div>
      <div>
        <h2 className="font-semibold text-lg mb-2">ស្កេន ABA QR</h2>
        <img src="/aba-qr-sample.png" className="w-72 h-72 object-contain border rounded p-3 bg-white dark:bg-gray-800"/>
        <div className="mt-2">សរុបតម្លៃ: <span className="font-semibold">${total.toFixed(2)}</span></div>
      </div>
    </div>
  )
}
