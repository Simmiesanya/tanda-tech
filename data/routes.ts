import {services,industries} from './services.ts'
import {projects} from './projects.ts'
import {articles} from './articles.ts'
export const mainPages={
 about:{title:'About us',description:'Meet Tanda Tech Solutions — a business-focused technology consulting and engineering company based in Lagos.'},
 values:{title:'Mission, vision & values',description:'The principles that guide technology decisions, delivery and relationships.'},
 approach:{title:'Our approach',description:'A structured path from discovery and design through implementation and optimization.'},
 leadership:{title:'Leadership & governance',description:'How accountability, technical oversight and delivery governance are structured.'},
 services:{title:'Our services',description:'Six connected technology disciplines for secure, scalable and intelligent business operations.'},
 industries:{title:'Industries',description:'Technology solutions shaped around the operational needs of different sectors.'},
 projects:{title:'Our projects',description:'Explore 15 academic case studies across data, security, cloud and digital transformation.'},
 partners:{title:'Technology & partners',description:'Explore technologies and fictional collaboration scenarios represented in the academic portfolio.'},
 insights:{title:'Insights',description:'Practical technology guides on data engineering, cybersecurity, cloud, integration, AI, business strategy and industry solutions.'},
 faq:{title:'Frequently asked questions',description:'Answers to common questions about working with Tanda Tech Solutions.'},
 careers:{title:'Careers',description:'Explore our engineering culture and express interest in future opportunities.'},
 contact:{title:'Contact us',description:'Connect with our Lagos office for business, technical and partnership enquiries.'},
 'request-proposal':{title:'Request a proposal',description:'Tell us about your business priorities, requirements and proposed project scope.'},
 consultation:{title:'Request a consultation',description:'Start a discovery conversation about your technology needs.'},
 support:{title:'Technical support',description:'Contact our support team with details of a technical issue or existing engagement.'},
 privacy:{title:'Privacy policy',description:'How information submitted through this website is handled.'},
 terms:{title:'Terms of use',description:'Conditions of website use and important information about the academic demonstration.'},
} as const
export const routes=[...Object.keys(mainPages).map(s=>[s]),...services.map(s=>['services',s.slug]),...industries.map(s=>['industries',s.slug]),...projects.map(p=>['projects',p.slug]),...articles.map(a=>['insights',a.slug])]
export function pageInfo(path:string[]){if(path.length===1&&Object.prototype.hasOwnProperty.call(mainPages,path[0]))return mainPages[path[0] as keyof typeof mainPages];if(path.length!==2)return undefined;const [group,slug]=path;if(group==='services'||group==='industries'){const item=(group==='services'?services:industries).find(s=>s.slug===slug);if(item)return {title:item.title,description:item.description}}if(group==='projects'||group==='insights'){const item=(group==='projects'?projects:articles).find(s=>s.slug===slug);if(item)return {title:item.title,description:item.summary}}return undefined}
