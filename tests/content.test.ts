import assert from 'node:assert/strict'
import {test} from 'node:test'
import {services,industries} from '../data/services.ts'
import {projects} from '../data/projects.ts'
import {articles,partners} from '../data/articles.ts'
import {company} from '../data/company.ts'
test('all portfolio references resolve and case studies are disclosed',()=>{assert.equal(projects.length,15);assert.equal(new Set(projects.map(p=>p.slug)).size,15);for(const p of projects){assert.ok(services.some(s=>s.slug===p.service));assert.ok(industries.some(i=>i.slug===p.industry));assert.match(p.client,/fictional/);assert.ok(p.results.length>=3);assert.ok(p.delivery.length>=3)}for(const industry of industries)for(const slug of industry.services)assert.ok(services.some(s=>s.slug===slug));assert.equal(articles.length,6);assert.equal(services.length,6);assert.equal(industries.length,6);assert.ok(partners.every(p=>/fictional/i.test(p.description)))})
test('contact links use official supplied details',()=>{assert.equal(company.email,'info@tandatechsol.com');assert.equal(company.support,'support@tandatechsol.com');assert.equal(company.sales,'sales@tandatechsol.com');assert.equal(company.phoneHref,'tel:+2349022767507');assert.equal(company.whatsapp,'https://wa.me/2349022767507');assert.match(company.address,/4 Babatope Bejide Street/);assert.equal(company.hours[2][1],'Closed')})
import {routes,pageInfo} from '../data/routes.ts'
test('all 50 content routes resolve uniquely, with invalid routes rejected',()=>{assert.equal(routes.length,50);assert.equal(new Set(routes.map(p=>p.join('/'))).size,50);for(const path of routes){const info=pageInfo(path);assert.ok(info?.title);assert.ok(info?.description)}assert.equal(pageInfo(['unknown']),undefined);assert.equal(pageInfo(['services','not-a-service']),undefined);assert.equal(pageInfo(['about','extra']),undefined)})
