"use client"
import {useMemo, useState} from 'react'
import {Search, SlidersHorizontal} from 'lucide-react'
import {ArticleCard} from './shared'
import type {ArticleCardData} from '@/data/article-types'
import styles from './article-filter.module.css'

export function ArticleFilter({items}: {items: readonly ArticleCardData[]}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const categories = useMemo(() => [...new Set(items.map(a => a.category))].sort(), [items])
  const filtered = useMemo(() => items.map((article,index) => ({article,index})).filter(({article:a}) =>
    (category === 'all' || a.category === category) &&
    [a.title, a.summary, a.category].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  ), [items,query,category])
  const reset = () => {setQuery(''); setCategory('all')}
  return <>
    <div className={`filter-bar ${styles.articleFilters}`}>
      <label className="search-field"><Search size={19}/><span className="sr-only">Search insights</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search articles by topic"/></label>
      <label><span className="sr-only">Filter by topic</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All topics</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label>
      <button type="button" className="reset-button" onClick={reset}><SlidersHorizontal size={16}/> Reset</button>
    </div>
    <p className="filter-count" role="status">Showing {filtered.length} of {items.length} articles</p>
    {filtered.length ? <div className="grid-3">{filtered.map(({article,index})=><ArticleCard key={article.slug} article={article} index={index}/>)}</div> : <div className="empty-state"><h2>No matching articles</h2><p>Try a different keyword or topic.</p><button type="button" className="button" onClick={reset}>Clear filters</button></div>}
  </>
}
