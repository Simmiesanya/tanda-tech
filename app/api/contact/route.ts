import {NextResponse} from 'next/server'
import {createLimiter,destinations,mailText,validateEnquiry} from '@/lib/contact-core'
export const runtime='nodejs'
const allow=createLimiter()
const maxBytes=20_000
function reply(message:string,status:number){return NextResponse.json({message},{status,headers:{'Cache-Control':'no-store'}})}
export async function POST(request:Request){
 const origin=request.headers.get('origin');const host=request.headers.get('host');const configured=process.env.NEXT_PUBLIC_SITE_URL;const allowedOrigins=new Set([new URL(request.url).origin]);if(configured){try{allowedOrigins.add(new URL(configured).origin)}catch{/* invalid configured URL is not trusted */}}if(host){const proto=request.headers.get('x-forwarded-proto')==='http'?'http':'https';allowedOrigins.add(`${proto}://${host}`)}
 if(origin&&!allowedOrigins.has(origin))return reply('This request is not allowed.',403)
 if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return reply('Expected a JSON request.',415)
 const length=Number(request.headers.get('content-length')||0);if(length>maxBytes)return reply('Message is too large.',413)
 const reader=request.body?.getReader();if(!reader)return reply('Invalid request.',400)
 let total=0;const decoder=new TextDecoder();let text='';try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>maxBytes){await reader.cancel();return reply('Message is too large.',413)}text+=decoder.decode(value,{stream:true})}text+=decoder.decode()}catch{return reply('Could not read the request.',400)}
 let raw:unknown;try{raw=JSON.parse(text)}catch{return reply('Invalid request.',400)}
 const validated=validateEnquiry(raw);if(!validated.ok)return reply(validated.message,400)
 const data=validated.data;const key=request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()||request.headers.get('x-real-ip')||'unknown';if(!allow(`ip:${key}`)||!allow(`email:${data.email.toLowerCase()}`))return reply('Too many enquiries. Please try again later or email us directly.',429)
 const apiKey=process.env.RESEND_API_KEY;const from=process.env.EMAIL_FROM;if(!apiKey||!from)return reply('Online email delivery is not configured yet. Please use the direct email link below.',503)
 const to=({general:process.env.EMAIL_GENERAL,proposal:process.env.EMAIL_SALES,consultation:process.env.EMAIL_SALES,support:process.env.EMAIL_SUPPORT}[data.kind]||destinations[data.kind]);const subject=`Tanda Tech website — ${data.kind} enquiry`
 try{const provider=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],reply_to:data.email,subject,text:mailText(data)}),signal:AbortSignal.timeout(12_000)});if(!provider.ok){console.error('Email provider rejected enquiry',provider.status);return reply('Email delivery is temporarily unavailable. Please email us directly.',502)}const result=await provider.json();if(typeof result.id!=='string')return reply('The email provider did not confirm acceptance. Please email us directly.',502);return reply('Thank you. Your enquiry was accepted for email delivery. Our team will respond during business hours.',200)}catch{console.error('Email provider request failed');return reply('Email delivery is temporarily unavailable. Please email us directly.',502)}
}
