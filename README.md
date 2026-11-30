# Tanda Tech Solutions — Corporate Website V2

A Next.js App Router website for an academic project submission, redesigned from the original Tanda Tech repository. Includes 51 content routes (homepage + 50 static parameters), branded 404 and error/loading states, four enquiry forms and a portfolio with 15 case studies.

**Important:** the case studies, results and fictional collaborators are academic demonstration content, not verified commercial history. Real vendor names identify technologies used in those scenarios, not formal relationships or endorsements. Search engine indexing is disabled by default. Company contact details were supplied by the project owner; their operation has not been verified.

## Quick start

Requirements: Node.js 22.13+ (Node 22 recommended), pnpm 10.11.0. The dependency manifest has been reconciled to the supplied repository's lockfile. Registry access was unavailable during development, so these versions and the frozen install still need to be verified in a network-enabled environment.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` when configuring email; the pages themselves do not require a provider API key. The enquiry endpoint returns an explicit 503 when email is unconfigured, rather than reporting false success.

## Project structure

- `app/page.tsx`: homepage.
- `app/[...slug]/page.tsx`: statically generated pages, detail routes and per-page metadata.
- `app/api/contact/route.ts`: server-only enquiry delivery endpoint.
- `components/`: navigation, footer, reusable cards, visual diagrams, project filters and enquiry forms.
- `data/`: company contact details, services, industries, projects, articles and route registry.
- `lib/contact-core.ts`: validation, recipient mapping, email formatting and instance-local abuse limiting.
- `public/images/`: optimized local photographs from the original repo, preserved logo and derived mark. Project graphics are SVG architecture illustrations generated in React.
- `tests/`: dependency-free unit tests for data integrity, route registration and enquiry validation/routing.
- `.github/workflows/ci.yml`: frozen dependency installation, unit tests, type checking and production build.

The redesign retains Next.js, React and TypeScript, with custom responsive CSS and Lucide icons. Unused shadcn components, unused template assets, Tailwind tooling and redundant dependencies were removed. The original logo is preserved in `public/images/brand-original.png`. No private keys or Git history are included.

## Website map

- `/` — home
- `/about`, `/values`, `/approach`, `/leadership`, `/partners`, `/careers` — company information
- `/services` + six service details
- `/industries` + six industry details
- `/projects` + fifteen project case studies, search and two filters
- `/insights` + six articles
- `/faq` — expandable FAQ
- `/contact`, `/request-proposal`, `/consultation`, `/support` — separate enquiry flows
- `/privacy`, `/terms` — draft site policies for review before commercial launch
- `/sitemap.xml`, `/robots.txt`, `/api/contact` — metadata and endpoint

## Company details

Contact information is centralized in `data/company.ts`. The LinkedIn URL opens a company search because the exact official profile was not supplied. Replace it with the verified profile URL when available. Google Maps opens directions/search for the supplied address. Phone and WhatsApp links use the supplied number. Business hours are displayed in WAT; the site does not claim real-time open/closed status.

## Email configuration

Use a Resend account with a verified sending domain and active recipient mailboxes. Set `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_GENERAL`, `EMAIL_SALES`, `EMAIL_SUPPORT` in `.env.local` and your hosting environment. Never commit `.env.local`.

General → info; proposal and consultation → sales; support → support. The endpoint uses the Resend HTTPS API, a fixed subject, server-controlled recipient, and visitor email as reply-to. It sends plain text to minimize injection risk. A successful on-screen confirmation means the provider accepted delivery, not that the message has reached the inbox. Automated acknowledgement emails are not enabled; this prevents unsolicited replies to unverified addresses. For live use, verify domain DNS (SPF/DKIM/DMARC), real inbox receipt, provider access and failure handling.

Basic controls include required fields, consent, field length limits, origin and content-type checks, a 20 KB body limit, honeypot, per-instance IP/email throttles, timeout, error states and baseline security headers. The limiter is intentionally in-memory; a real public deployment should add a distributed rate limiter and bot protection (e.g. a hosting WAF or server-verified CAPTCHA). Do not trust forwarded IP headers unless the hosting proxy controls them. Review the CSP with your deployment; it allows inline scripts/styles for Next.js compatibility, and is not a strict nonce-based policy.

## Tests and production build

```bash
pnpm test
pnpm typecheck
pnpm build
pnpm start
# Optional full-route HTTP smoke test, with server running in another terminal:
pnpm smoke
```

See `QA.md` for what was checked offline and what remains. Do not merge or publish until the real dependency install, production build and browser tests pass.

## Deployment

Deploy to a Next.js-compatible Node host, such as Vercel. Use Node 22 and the included pnpm manifest. Add the environment variables to the deployment environment. Set `NEXT_PUBLIC_SITE_URL` to the actual canonical website URL, and leave `SITE_INDEXABLE=false` for the academic demonstration. For a real commercial site, replace fictional content, verify official information and update the legal policies before enabling search indexing.

## Integration into the existing repository

This ZIP contains the source tree, not a separate Git repository. It is intended to be imported into a new feature branch while preserving the original `.git` history. See `CHANGELOG.md` for obsolete paths to remove. Branch creation and the complete testing walkthrough can be done separately after reviewing the site.
