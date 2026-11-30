'use client'
import Link from 'next/link'
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <section className="section missing"><div className="container"><h1>Something went wrong.</h1><p>Please try again or return to the homepage.</p><div className="button-row"><button className="button" onClick={reset}>Try again</button><Link className="button button-outline" href="/">Back to home</Link></div></div></section>}
