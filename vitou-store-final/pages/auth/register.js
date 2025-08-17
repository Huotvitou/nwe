import { useState } from 'react';
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit=async()=>{
    const res = await fetch('/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
    const d = await res.json(); if(res.ok){ alert('Register success'); window.location.href='/auth/login'; } else alert(d.message||'Failed');
  };
  return (
    <div className="max-w-sm mx-auto space-y-3">
      <h1 className="text-xl font-bold">Register</h1>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full border rounded px-3 py-2 bg-transparent"/>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2 bg-transparent"/>
      <input value={password} type="password" onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2 bg-transparent"/>
      <button onClick={submit} className="w-full px-4 py-2 rounded bg-blue-600 text-white">Create Account</button>
    </div>
  )
}
