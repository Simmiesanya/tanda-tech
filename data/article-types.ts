export type Article = {
  slug: string
  title: string
  category: string
  read: string
  summary: string
  visual: string
  sections: readonly { title: string; body: string }[]
  relatedPath?: string
  references?: readonly { title: string; url: string }[]
}
export type ArticleCardData = Pick<Article, 'slug' | 'title' | 'category' | 'read' | 'summary' | 'visual'>
