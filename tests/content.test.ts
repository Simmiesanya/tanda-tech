import assert from 'node:assert/strict'
import {test} from 'node:test'
import {services,industries} from '../data/services.ts'
import {projects} from '../data/projects.ts'
import {articles,partners} from '../data/articles.ts'
import {knowledgeArticles,publishedKnowledgeArticles,publishedKnowledgeCount} from '../data/knowledge-articles.ts'
import {company} from '../data/company.ts'
test('all portfolio references resolve and case studies are disclosed',()=>{assert.equal(projects.length,15);assert.equal(new Set(projects.map(p=>p.slug)).size,15);for(const p of projects){assert.ok(services.some(s=>s.slug===p.service));assert.ok(industries.some(i=>i.slug===p.industry));assert.match(p.client,/fictional/);assert.ok(p.results.length>=3);assert.ok(p.delivery.length>=3)}for(const industry of industries)for(const slug of industry.services)assert.ok(services.some(s=>s.slug===slug));assert.equal(articles.length,6+publishedKnowledgeArticles.length);assert.equal(services.length,6);assert.equal(industries.length,6);assert.ok(partners.every(p=>/fictional/i.test(p.description)))})
test('contact links use official supplied details',()=>{assert.equal(company.email,'info@tandatechsol.com');assert.equal(company.support,'support@tandatechsol.com');assert.equal(company.sales,'sales@tandatechsol.com');assert.equal(company.phoneHref,'tel:+2349022767507');assert.equal(company.whatsapp,'https://wa.me/2349022767507');assert.match(company.address,/4 Babatope Bejide Street/);assert.equal(company.hours[2][1],'Closed')})
import {routes,pageInfo} from '../data/routes.ts'
test('all content routes resolve uniquely, with invalid routes rejected',()=>{assert.equal(routes.length,44+articles.length);assert.equal(new Set(routes.map(p=>p.join('/'))).size,routes.length);for(const path of routes){const info=pageInfo(path);assert.ok(info?.title);assert.ok(info?.description)}assert.equal(pageInfo(['unknown']),undefined);assert.equal(pageInfo(['services','not-a-service']),undefined);assert.equal(pageInfo(['about','extra']),undefined)})


test('knowledge library contains 100 unique complete guide drafts with controlled publication',()=>{
 assert.equal(knowledgeArticles.length,100)
 assert.equal(new Set(knowledgeArticles.map(a=>a.slug)).size,100)
 assert.equal(new Set(knowledgeArticles.map(a=>a.title)).size,100)
 assert.ok(Number.isInteger(publishedKnowledgeCount)&&publishedKnowledgeCount>=0&&publishedKnowledgeCount<=100)
 assert.equal(publishedKnowledgeArticles.length,publishedKnowledgeCount)
 for(const a of knowledgeArticles){
  assert.match(a.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  assert.ok(a.title.length>10&&a.summary.length>40&&a.sections.length>=4)
  assert.ok(a.sections.every(s=>s.title.length>0&&s.body.length>75))
  assert.ok(a.relatedPath&&pageInfo(a.relatedPath.slice(1).split('/')))
  for(const ref of a.references??[])assert.equal(new URL(ref.url).protocol,'https:')
  assert.equal(Boolean(pageInfo(['insights',a.slug])),publishedKnowledgeArticles.some(p=>p.slug===a.slug))
 }
})
