# Knowledge centre update — installation and editorial review

This is an additive patch for the Tanda Tech Solutions V2 ZIP with the subsequent corrections ZIP applied. It is not a complete repository. It preserves the original six Insights articles, company contacts, layout and backend. There are 100 newly authored short guide drafts, each with a summary, four or six topic-specific sections, a hypothetical example or contact resource, and practical checks. Relevant official further-reading links are included where appropriate. No claim is made that these articles have been reviewed by company staff or are verified commercial engagements.

## Import locally

1. Ensure the latest `main` is clean, then create a branch such as `feature/knowledge-centre` (`git switch -c feature/knowledge-centre`).
2. Extract this archive separately and copy its contents into the root of the existing repository. Allow matching files to be replaced. Do not remove folders, overwrite `.git` or copy a parent folder as a nested project. The archive contains no `.git`, private environment files, dependency folders or credentials.
3. Run `git status` and `git diff` to verify changes. No new npm packages are required.
4. Run `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm build`, then `pnpm start`. In a second terminal run `pnpm smoke`.
5. Open `/insights`, search and filter by topic, open some article pages, verify related resources and inspect `/sitemap.xml`. Verify draft routes return 404.
6. Read and review the guides before publishing. Do not push them to a public site before making the editorial decision.

## Publication controls

All 100 guide drafts are in `data/knowledge/`, grouped by subject. `data/knowledge-articles.ts` controls which drafts are included in the site's public routes. `publishedKnowledgeCount = 20` enables a varied first batch for local preview. Together with the six original articles, this yields 26 Insights articles and 70 registered content routes (plus the homepage and framework/API routes). The remaining 80 guides are excluded from the directory, static routes and sitemap. If you want none of the new guides enabled until reviewed, set the count to 0. To include more, review in catalogue order and change the number to the desired count, up to 100. This is a build-time setting; rebuild after editing. All 100 enabled yields 106 Insights articles and 150 registered content routes. Individual articles can be edited directly in their category files.

`docs/ARTICLE-CATALOG.md` lists the exact review order. The first 20 are expanded practical guides (roughly 225–280 words each); the remaining 80 are shorter drafts (roughly 100–135 words each). These are not long-form research articles. Expand where useful with original technical examples, verified expertise, diagrams, or references. Do not add artificial client results, fabricated author biographies, invented publication dates, or repetitive search-keyword pages. The article pages include canonical URLs, Article JSON-LD, article Open Graph type, server-generated HTML, relevant links and automatic sitemap inclusion through existing routes. The client-side filter receives card summaries; article bodies render as HTML on their individual pages.

## Important indexing limitation

The existing V2 `app/robots.ts` and `app/layout.tsx` intentionally block indexing unless `SITE_INDEXABLE=true` is set in the deployment environment. This patch does not change that policy or any deployment settings. Repository files alone are not normally crawlable as website content; the public deployment must serve the article HTML and allow indexing. Before enabling indexing, verify the canonical `NEXT_PUBLIC_SITE_URL`, check the live robots.txt and page metadata, and review the public company claims and disclosed fictional portfolio. Exclude fictional project/partner pages from public search indexing or replace them with verified work before opening the site to indexing. No Search Console or other registration is included or required to import and preview the articles.

Google's guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content and https://developers.google.com/search/docs/appearance/ai-features . Neither indexing nor inclusion in generative search results is guaranteed. Focus on useful original content and truthful company details rather than trying to manipulate search results.

## Checks performed when creating this patch

The article dataset was checked for 100 unique slugs, title and section completeness and internal resource links. All seven dependency-free unit tests passed on the merged snapshot with both 20 and 100 guides enabled. TypeScript transpilation syntax checks on the patch reported no syntax errors. Full Next.js build, TypeScript with installed project dependencies, live browser testing and deployment must be verified locally. Official further-reading links are topical resources, not a claim that every article is individually fact-checked against every source. Review technical and regulatory recommendations against current requirements before publishing.
