# Copilot Instructions for alexkates.dev

## Project Overview

This is a personal blog and portfolio site built with Next.js 16 (App Router), React 19 and Tailwind CSS 4. Bun is the package manager and test runner. All content lives in this repository: there is no CMS, no database and no code generation step.

Read `DESIGN.md` before changing how anything looks.

## Content and Data

### Blog posts

- Posts are Markdown files in `content/blog/<slug>.md`. Their images live in `public/blog/<slug>/`.
- `src/lib/blog.ts` reads the files and validates the frontmatter with zod. Use `getAllPosts()`, `getPostBySlug()` and `getAllTags()` instead of reading files elsewhere.
- Required frontmatter: `title`, `slug`, `description`, `publishedAt` (ISO datetime in UTC), `readTimeInMinutes`, `tags`, `coverImage` (path or `null`) and `draft`.
- `slug` must match the filename. A mismatch or invalid frontmatter throws and fails the build.
- Posts with `draft: true` are left out everywhere.

### Static data

- `src/data/` holds the profile, projects, open source projects and top blog posts.
- The resume is `public/resume.md`, with a PDF copy at `public/resume.pdf`.

### Markdown for agents

- Every page is also available as Markdown, through `Accept: text/markdown` or a `.md` suffix. `src/proxy.ts` negotiates the format and rewrites to `src/app/api/markdown/route.ts`.
- `src/lib/agent-markdown.ts` renders the Markdown version of each page. Keep it in step with the page's own content.
- `src/lib/agent-readiness.test.ts` covers this behavior.

## Development Workflow

```bash
bun install      # Install dependencies
bun dev          # Start the dev server
bun run test     # Run the tests
bun run lint     # Run ESLint
bun run build    # Production build
bun run format   # Run Prettier with import and Tailwind class sorting
```

Use `bun run build`, not `bun build`, which runs Bun's own bundler. Run the tests, lint and build before opening a pull request.

## Component Conventions

### UI components (shadcn/ui)

- Base components in `src/components/ui/` come from shadcn/ui (New York style). `components.json` holds the config for adding more.
- Import them from `@/components/ui/[component]`.
- `cn()` from `@/lib/utils` merges Tailwind classes.

### Feature components

- Feature components live in `src/components/`, such as `blog-post-list-item.tsx` and `project-list.tsx`.
- Blog components use the `BlogPost` and `BlogTag` types from `@/types/blog`.

### Styling

- Theme colors are CSS variables, defined in `src/app/globals.css` and mapped in `tailwind.config.ts`.
- Dark mode uses `next-themes` with a class, set up in `src/components/providers.tsx`.
- Use the `fadeIn` constant from `@/lib/utils` for fade-in animations.
- The container is at most `700px` wide at the `2xl` breakpoint.

### Markdown rendering (`src/components/mdx.tsx`)

- Uses `react-markdown` with `remark-gfm`, `rehype-raw`, `rehype-slug`, `rehype-autolink-headings` and `rehype-highlight` (GitHub Dark Dimmed theme).
- YouTube links become embedded iframes. Other links open in a new tab.

## File Organization

- `content/blog/`: blog posts
- `public/`: images, resume and `llms.txt`
- `src/app/`: pages and route handlers
- `src/components/`: feature components, with base components in `ui/`
- `src/data/`: static data
- `src/lib/`: blog loading, agent Markdown, JSON-LD and utilities, with their tests
- `src/types/`: shared TypeScript types
- `src/proxy.ts`: format negotiation for pages

## Key Patterns

1. Default to server components. Add `"use client"` only when a component needs interaction or browser state.
2. Prefer `@/*` imports.
3. Set a canonical URL in each page's `metadata`, or in `generateMetadata()` for dynamic routes such as `src/app/blog/[slug]/page.tsx`.
4. Remote images are allowed only from `avatars.githubusercontent.com`, configured in `next.config.js`. Keep other images in `public/`.
5. Vercel Analytics is the only analytics service, added in `src/components/providers.tsx`.

## Adding a Page

1. Create `src/app/[route]/page.tsx` and set its metadata.
2. Add a Markdown version in `src/lib/agent-markdown.ts`.
3. Add the path to `src/app/sitemap.ts` and `src/app/llms-full.txt/route.ts`.
4. Add it to `navLinks` in `src/components/main-nav.tsx` if it belongs in the navigation.
5. Extend `src/lib/agent-readiness.test.ts` if the page has its own Markdown version.
