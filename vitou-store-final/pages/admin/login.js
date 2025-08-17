import { useState } from 'react';
export default function AdminLogin(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit=async()=>{
    const res = await fetch('/api/auth/admin-login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
    const d = await res.json(); if(res.ok){ alert('Admin login success'); window.location.href='/admin'; } else alert(d.message||'Failed');
  };
  return (
    <div className="max-w-sm mx-auto space-y-3">
      <h1 className="text-xl font-bold">Admin Login</h1>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2 bg-transparent"/>
      <input value={password} type="password" onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2 bg-transparent"/>
      <button onClick={submit} className="w-full px-4 py-2 rounded bg-blue-600 text-white">Login</button>
    </div>
  )
}
