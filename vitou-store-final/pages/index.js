import Link from 'next/link';
export default function Home(){
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-8 bg-gray-100 dark:bg-gray-800">
        <h1 className="text-2xl font-bold mb-2">ស្វាគមន៍មកកាន់ Vitou Store</h1>
        <p>ABA QR Checkout + Upload Slip</p>
        <Link href="/products" className="inline-block mt-4 px-4 py-2 rounded bg-blue-600 text-white">ចាប់ផ្តើមទិញទំនិញ</Link>
      </div>
    </div>
  )
}
