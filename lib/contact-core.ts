// Dependency-free core so routing and validation can be unit-tested without Next.js.
import {company} from "../data/company.ts"
export const enquiryKinds=['general','proposal','consultation','support'] as const
export type EnquiryKind=typeof enquiryKinds[number]
export const destinations:Record<EnquiryKind,string>={general:company.email,proposal:company.sales,consultation:company.sales,support:company.support}
const fields={name:100,email:254,company:120,phone:40,topic:100,service:100,industry:100,timeline:100,budget:100,preferredTime:100,priority:100,reference:100,message:4000,website:200} as const
type Field=keyof typeof fields
export type Enquiry=Record<Field,string>&{kind:EnquiryKind;consent:true}
export function validateEnquiry(input:unknown):{ok:true;data:Enquiry}|{ok:false;message:string}{
 if(typeof input!=='object'||input===null||Array.isArray(input))return {ok:false,message:'Invalid request.'}
 const raw=input as Record<string,unknown>;if(typeof raw.kind!=='string'||!enquiryKinds.includes(raw.kind as EnquiryKind))return {ok:false,message:'Select a valid enquiry type.'}
 if(raw.consent!==true)return {ok:false,message:'Please acknowledge the privacy policy.'}
 const data={} as Record<Field,string>
 for(const [key,max] of Object.entries(fields) as [Field,number][]){const val=raw[key]??'';if(typeof val!=='string'||val.length>max)return {ok:false,message:`Please check the ${key} field.`};data[key]=val.trim();if(key!=='message'&&/[\r\n\x00-\x1f\x7f]/.test(data[key]))return {ok:false,message:`Please check the ${key} field.`}}
 if(data.website)return {ok:false,message:'Unable to accept this submission.'}
 if(data.name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.message.length<15)return {ok:false,message:'Enter a valid name, email and message (at least 15 characters).'}
 const kind=raw.kind as EnquiryKind
 if(kind==='proposal'&&!data.company)return {ok:false,message:'Enter your company name.'}
 if((kind==='proposal'||kind==='consultation')&&!data.service)return {ok:false,message:'Select a service.'}
 if((kind==='general'||kind==='support')&&!data.topic)return {ok:false,message:'Select an enquiry topic.'}
 return {ok:true,data:{...data,kind,consent:true}}
}
export function mailText(data:Enquiry){return [`Enquiry type: ${data.kind}`,`Name: ${data.name}`,`Email: ${data.email}`, ...(['company','phone','topic','service','industry','timeline','budget','preferredTime','priority','reference'] as Field[]).filter(k=>data[k]).map(k=>`${k}: ${data[k]}`),'','Message:',data.message,'','Privacy policy acknowledged: yes'].join('\n')}
// In-memory protection is per running instance, not a distributed rate limit.
export function createLimiter(max=5,windowMs=600_000,maxKeys=5000){const entries=new Map<string,{count:number;expires:number}>();return (key:string,now=Date.now())=>{for(const [id,e] of entries){if(e.expires<=now)entries.delete(id)}let e=entries.get(key);if(!e){if(entries.size>=maxKeys)return false;e={count:0,expires:now+windowMs};entries.set(key,e)}if(e.count>=max)return false;e.count++;return true}}
