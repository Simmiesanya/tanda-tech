import {guides as data} from './knowledge/data.ts'
import {guides as security} from './knowledge/security.ts'
import {guides as cloud} from './knowledge/cloud.ts'
import {guides as integration} from './knowledge/integration.ts'
import {guides as ai} from './knowledge/ai.ts'
import {guides as consulting} from './knowledge/consulting.ts'
import {guides as industry} from './knowledge/industry.ts'
import {guides as nigeria} from './knowledge/nigeria.ts'
import {guides as resources} from './knowledge/resources.ts'

// Editorial order: cycle through the categories so the first batch is diverse.
const groups = [data, security, cloud, integration, ai, consulting, industry, nigeria, resources]
export const knowledgeArticles = Array.from({length: Math.max(...groups.map(g => g.length))}, (_, i) => groups.flatMap(g => g[i] ? [g[i]] : [])).flat()

// The first 20 guides are enabled for preview/review. Increase only after editorial review.
// This affects the Insights directory, generated routes, related links and XML sitemap together.
export const publishedKnowledgeCount = 20
export const publishedKnowledgeArticles = knowledgeArticles.slice(0, publishedKnowledgeCount)
