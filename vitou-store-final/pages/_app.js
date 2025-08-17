import '../styles/globals.css'
import Navbar from '../components/Navbar'
export default function MyApp({ Component, pageProps }) {
  return (<>
    <Navbar />
    <main className="container py-6"><Component {...pageProps} /></main>
  </>)
}
