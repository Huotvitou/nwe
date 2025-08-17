import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar(){
  const [theme, setTheme] = useState('light');
  useEffect(()=>{
    const t = localStorage.getItem('theme') || 'light';
    setTheme(t);
    if (t==='dark') document.documentElement.classList.add('dark');
  },[]);
  const toggle = ()=>{
    const t = theme==='dark'?'light':'dark';
    setTheme(t); localStorage.setItem('theme', t);
    document.documentElement.classList.toggle('dark', t==='dark');
  };
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800">
      <nav className="container flex items-center justify-between py-3">
        <Link href="/" className="font-bold text-xl">Vitou Store</Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/products" className="hover:underline">Products</Link>
          <Link href="/cart" className="hover:underline">Cart</Link>
          <Link href="/auth/login" className="hover:underline">Login</Link>
          <Link href="/auth/register" className="hover:underline">Register</Link>
          <Link href="/admin" className="hover:underline">Admin</Link>
          <button onClick={toggle} className="px-3 py-1 rounded border border-gray-300 dark:border-gray-700">
            {theme==='dark'?'Light':'Dark'}
          </button>
        </div>
      </nav>
    </header>
  );
}
