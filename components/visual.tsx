import { Database, ShieldCheck, Cloud, Network, BrainCircuit, MonitorCog } from 'lucide-react'
export function ServiceIcon({name, size=26}:{name:string;size?:number}) {
 const Icon = ({database:Database,shield:ShieldCheck,cloud:Cloud,network:Network,brain:BrainCircuit,monitor:MonitorCog} as Record<string,typeof Database>)[name] || MonitorCog
 return <Icon size={size} strokeWidth={1.65} aria-hidden="true"/>
}
const config:Record<string,{title:string;nodes:string[];color:string;code:string}> = {
 data:{title:'DATA / INTELLIGENCE',nodes:['INGEST','TRANSFORM','SERVE'],color:'#4fe2e4',code:'01'},security:{title:'SECURITY / RESILIENCE',nodes:['IDENTIFY','DETECT','RESPOND'],color:'#78c9ff',code:'02'},cloud:{title:'CLOUD / DELIVERY',nodes:['BUILD','DEPLOY','MONITOR'],color:'#91adff',code:'03'},integration:{title:'SYSTEMS / CONNECTIVITY',nodes:['CONNECT','VALIDATE','SYNC'],color:'#61e0bb',code:'04'},automation:{title:'AI / AUTOMATION',nodes:['CAPTURE','PROCESS','REVIEW'],color:'#c1acff',code:'05'},consulting:{title:'STRATEGY / OPERATIONS',nodes:['ASSESS','DESIGN','DELIVER'],color:'#f0c88f',code:'06'},
}
export function Visual({kind='data',variant=0}:{kind?:string;variant?:number}) {
 const c=config[kind]||config.data
 const v=variant%3
 return <div className={`visual visual-${kind}`} aria-hidden="true"><svg viewBox="0 0 440 250" fill="none" preserveAspectRatio="xMidYMid slice">
 <defs><pattern id={`grid-${kind}-${variant}`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#92b7d1" strokeOpacity=".09"/></pattern></defs>
 <rect width="440" height="250" fill={`url(#grid-${kind}-${variant})`}/><circle cx="340" cy="100" r="116" stroke={c.color} strokeOpacity=".09"/><circle cx="340" cy="100" r="88" stroke={c.color} strokeOpacity=".12"/>
 <text x="24" y="31" fill={c.color} fontSize="10" letterSpacing="2" fontFamily="monospace">{c.title}</text><text x="416" y="31" fill="#93b2cc" fontSize="10" textAnchor="end" fontFamily="monospace">TTS / {c.code}</text>
 {v===0?<g>{[0,1,2].map((n)=><g key={n}><rect x={25+n*137} y="83" width="116" height="86" rx="9" fill="#112d43" stroke={c.color} strokeOpacity=".65"/><rect x={37+n*137} y="97" width="92" height="29" rx="4" fill={c.color} fillOpacity=".1"/><path d={`M${49+n*137} 116l10 -8 12 5 14 -11 17 12 14 -7`} stroke={c.color} strokeWidth="1.5"/><text x={83+n*137} y="151" fill="#e0f1fc" textAnchor="middle" fontSize="10" fontFamily="monospace">{c.nodes[n]}</text>{n<2&&<path d={`M${141+n*137} 126h21m-5 -5 5 5-5 5`} stroke={c.color}/>}</g>)}</g>:v===1?<g><rect x="32" y="63" width="376" height="129" rx="10" fill="#112d43" stroke={c.color} strokeOpacity=".55"/>{[0,1,2,3,4,5,6,7,8,9].map((n)=><rect key={n} x={50+n*34} y={161-((n*23+variant*17)%75+15)} width="16" height={(n*23+variant*17)%75+15} rx="2" fill={c.color} fillOpacity={.22+n*.06}/>)}<path d="M48 151L89 129 123 139 157 103 191 111 225 81 259 96 293 76 327 86 361 68" stroke={c.color} strokeWidth="2"/><path d="M49 172H390" stroke="#96b6cc" strokeOpacity=".5"/></g>:<g>{[[220,120],[85,80],[355,80],[85,177],[355,177]].map(([x,y],n)=><g key={n}>{n>0&&<path d={`M220 120L${x} ${y}`} stroke={c.color} strokeOpacity=".6" strokeDasharray="4 4"/>}<circle cx={x} cy={y} r={n===0?43:24} fill="#12364b" stroke={c.color} strokeOpacity=".8"/><circle cx={x} cy={y} r={n===0?25:9} fill={c.color} fillOpacity=".25"/><circle cx={x} cy={y} r="4" fill={c.color}/></g>)}</g>}
 <path d="M24 216H416" stroke="#9ebbd0" strokeOpacity=".2"/><circle cx="28" cy="230" r="3" fill={c.color}/><text x="39" y="234" fill="#a8c3d8" fontSize="9" fontFamily="monospace" letterSpacing="1">ARCHITECTURE / CONCEPT</text><path d="M382 230h34" stroke={c.color} strokeWidth="2"/>
 </svg></div>
}
