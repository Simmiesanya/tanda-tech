import type {MetadataRoute} from 'next'
import {siteUrl} from '@/data/company'
import {routes} from '@/data/routes'
export default function sitemap():MetadataRoute.Sitemap{return [{url:siteUrl,priority:1},...routes.map(parts=>({url:`${siteUrl}/${parts.join('/')}`,priority:parts.length===1?.8:.6}))]}
