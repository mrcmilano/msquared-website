# msquared website

Source for [marcomilano.dev](https://marcomilano.dev): a personal site to share my experience and ideas.

## Stack

- [Astro 7](https://astro.build) static site; posts are Markdown files with a typed
  frontmatter schema (`src/content.config.ts`).
- No client-side framework. JavaScript is limited to small inline scripts (theme toggle,
  papers list filtering, 404 page).
- RSS (`@astrojs/rss`) and a sitemap (`@astrojs/sitemap`).
- IBM Plex Serif and IBM Plex Mono, self-hosted via Fontsource.

## Design

Terminal-flavoured, single-column and typography-first. The `/msquared/` path in the
masthead and nav (`msquared:~$`, `/msquared/blog`) is decoration only; real URLs are plain
(`/blog/`, `/about/`). Sage-green accent on cream, with a dark mode that follows the system
setting and can be toggled manually. All colours are CSS custom properties in
`src/styles/global.css`.

## Content

- Blog posts: `src/content/blog/<slug>.md`. Set `draft: true` in the frontmatter to keep
  a post out of the build.
- Papers: `src/data/papers.ts` (format and allowed tags are documented at the top of the
  file).
- Career timeline: `src/data/timeline.ts`.
