# Toilet Tower Defense Website
## About
This is Toilet Tower Defense's Official Website built with Next.js!

## Local development

Use Bun 1.5.0 and Node.js 22 or newer with current security patches. Install dependencies using the committed text lockfile:

```bash
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

`BASE_URL` is the site's public URL, used in the sitemap and OpenGraph tags. `TTD_API_KEY` is only used by the disabled database.

## Blog posts

Blog posts are Markdown files in `content/posts/`, named `<slug>.md` and served at `/post/<slug>`. Each file starts with frontmatter:

```md
---
title: "Classic Update"
publishedAt: "2025-08-16T18:18:54.000+01:00"
updatedAt: "2025-08-16T18:18:53.000+01:00" # optional
author: "iamEvan" # optional
image: "/blog/images/2025/08/thumbnail.webp" # optional, falls back to the site banner
imageAlt: "..." # optional
description: "..." # optional, used for SEO/OpenGraph
tags: ["Updates"] # optional
---
```

Put post images in `public/blog/images/`. Posts keep the old Ghost theme's layout, styled with the site's theme (`components/blog/post.css`), and a few extras are supported:

- `![](/blog/images/x.webp "Caption")`: an image's title is shown as its caption.
- Images on consecutive lines (no blank line between them) form a gallery row. Separate rows with a blank line.
- `<u>Heading</u>` underlines text, as used for section headings.
- Link cards:

  ```html
  <bookmark href="https://..." title="..." description="..." author="..." publisher="...">
  </bookmark>
  ```

## Disabled pages

The database and status pages are disabled, but their code is kept. Their routes live in `app/_disabled/`, which Next.js doesn't route, and their links and sitemap entries are hidden by `DATABASE_ENABLED` and `STATUS_ENABLED` in `configuration.ts`.

To bring one back, move its folder back into `app/` and set its flag to `true`. The status page needs nothing else. The database also needs a server: it uses server actions and revalidation, which a static export doesn't support, so either rework it to fetch from the browser or go back to a server deployment (the Docker setup is in the git history).

## Checks

```bash
bun run lint
bun run typecheck
bun run build
bun audit
```

## Deployment

`bun run build` exports the site to `out/`, and Cloudflare Workers serves it as static assets, configured in `wrangler.jsonc`. There is no Worker script, so requests are free and unlimited.

```bash
bun run build && bun run preview # serve the export locally, with redirects and headers
bunx wrangler login              # once
bun run deploy                   # build with the production URL and deploy
```

To deploy on push with Workers Builds, set the build command to `bun run build:production` and the deploy command to `bunx wrangler deploy`.

Redirects go in `public/_redirects` and headers in `public/_headers`. There is no server to optimize images, so `scripts/resize-images.mjs` runs after `next build` and generates the sizes that `next/image` asks for. Images inside posts are served as they are, so compress them before adding them.

Tailwind CSS and tailwind-merge stay on v3 and v2 respectively to preserve the existing styles. The `postcss-selector-parser` override keeps Tailwind's selector parsing on the patched v7 release line.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
