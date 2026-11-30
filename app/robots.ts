import type {MetadataRoute} from 'next'
import {siteUrl} from '@/data/company'
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',...(process.env.SITE_INDEXABLE==='true'?{allow:'/',disallow:'/api/'}:{disallow:'/'})},sitemap:`${siteUrl}/sitemap.xml`}}
