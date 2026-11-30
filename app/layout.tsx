import type {Metadata} from 'next'
import {Header} from '@/components/header'
import {Footer} from '@/components/footer'
import {company,siteUrl} from '@/data/company'
import './globals.css'
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'Tanda Tech Solutions | Technology Consulting & IT Solutions',template:'%s | Tanda Tech Solutions'},description:company.description,applicationName:company.name,icons:{icon:'/favicon.ico',apple:'/images/brand-icon.png'},openGraph:{type:'website',siteName:company.name,locale:'en_NG',images:[{url:'/images/infrastructure.webp',width:1024,height:1024,alt:'Illustrative technology infrastructure'}]},twitter:{card:'summary_large_image'},robots:{index:process.env.SITE_INDEXABLE==='true',follow:process.env.SITE_INDEXABLE==='true'}}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body id="top"><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>}
