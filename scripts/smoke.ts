import {routes} from '../data/routes.ts'
const base=(process.env.SMOKE_URL||'http://localhost:3000').replace(/\/$/,'')
let failures=0
for(const pathname of ['/',...routes.map(r=>'/'+r.join('/')),'/robots.txt','/sitemap.xml']){try{const result=await fetch(base+pathname,{signal:AbortSignal.timeout(15000),redirect:'manual'});if(!result.ok){console.error(pathname,result.status);failures++}else console.log('OK',pathname)}catch(e){console.error('FAIL',pathname,e instanceof Error?e.message:e);failures++}}
try{const r=await fetch(base+'/nonexistent-route-smoke-check',{signal:AbortSignal.timeout(15000)});if(r.status!==404){console.error('Expected 404, got',r.status);failures++}else console.log('OK branded 404 response')}catch(e){console.error('FAIL 404',e);failures++}
console.log(`${failures} failures`);process.exitCode=failures?1:0
