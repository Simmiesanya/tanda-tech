# V2 — Corporate redevelopment

- Replaced the original single-page dark landing page with a 51-route responsive corporate site.
- Reused the original brand and technology imagery, with local optimized WebP photos and architecture illustrations.
- Added six service areas, six industries, 15 academic case studies, six technical articles, FAQs, company governance, technology and partner information, careers, privacy and terms.
- Added real navigation, mobile menu, project search and filters, cross-linked detail pages, accessible contact links and four enquiry forms.
- Replaced simulated email success with Resend API delivery, validation and explicit failure states.
- Added page metadata, sitemap, robots, baseline security headers, dependency-free tests and CI.
- Removed TypeScript error suppression and disabled remote font dependencies. Custom CSS replaces unused Tailwind/shadcn template UI. The supplied lockfile was pruned and its importer reconciled with the package manifest; install/build validation remains pending.

## Obsolete original files to remove during branch integration

These paths are not required by V2. Delete only tracked copies of these paths from the feature branch, not your `.git` or personal environment files.

- `app/actions.ts`
- `components/ui/`, `components/theme-provider.tsx`, `components/hero-section.tsx`, `components/features-section.tsx`, `components/services-section.tsx`, `components/contact-section.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`
- `hooks/`, `styles/`, `lib/utils.ts`, `components.json`, `postcss.config.mjs`
- `public/placeholder*`, `public/icon.svg`, `public/icon-dark-32x32.png`, `public/icon-light-32x32.png`, `public/apple-icon.png`, `public/professional-headshot.png`, `public/modern-server-room-data-center-blue-lighting.jpg`, `public/team-of-engineers-working-on-code.jpg`, `public/tanda-tech-logo.png` (the original logo and used photos have been preserved in `public/images/`)

The main branch is not modified by this ZIP.
