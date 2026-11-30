import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
export default function NotFound(){return <section className="section missing"><div className="container"><span className="error-code">404</span><h1>That page isn’t available.</h1><p>The address may have changed. Explore our services or return to the homepage.</p><div className="button-row"><Link href="/" className="button">Back to home <ArrowRight size={18}/></Link><Link href="/services" className="button button-outline">Explore services</Link></div></div></section>}
