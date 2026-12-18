<!-- ops-sync:begin — synced from portolan-sdi/portolan-ops. Edit there, not here. -->
# Portolan agent norms

All agents MUST read this document before starting work, with no exceptions, ever. (Claude Code does not read `AGENTS.md` but imports this file via a one-line `CLAUDE.md`.) Most of this content is synced downstream from `portolan-ops`. Put repo-specific instructions in `AGENTS.md`, never in `CLAUDE.md`, which the sync overwrites.

## Ground rules

Before you start work, read [norms/repos.md](https://github.com/portolan-sdi/portolan-ops/blob/main/norms/repos.md). Also read each norm the task touches: [norms/ci.md](https://github.com/portolan-sdi/portolan-ops/blob/main/norms/ci.md) for a workflow or CI change, [norms/prose.md](https://github.com/portolan-sdi/portolan-ops/blob/main/norms/prose.md) for prose you publish, and [norms/docs.md](https://github.com/portolan-sdi/portolan-ops/blob/main/norms/docs.md) for docs. The [policies](https://github.com/portolan-sdi/portolan-ops/blob/main/policies/) cover contribution, conduct, AI use, and security. Read the policy a task touches. Report a vulnerability as [SECURITY.md](https://github.com/portolan-sdi/portolan-ops/blob/main/policies/SECURITY.md) says.

The [portolan-spec](https://github.com/portolan-sdi/portolan-spec) repo is the absolute ground truth for the Portolan spec. All other tools are downstream of it.

Before documenting any command, flag, or API, verify that it exists.

Use conventional commits always.

All tickets and PRs MUST follow the [templates](https://github.com/portolan-sdi/portolan-ops/blob/main/templates/).

GitHub applies issue forms only in the web UI. With `gh issue create`, write each form field as a `### <field label>` heading, in the form's order. Include each field the selected form requires. When the form has a Priority field, give one of `P0` to `P3` from the [priority rubric](https://github.com/portolan-sdi/portolan-ops/blob/main/norms/repos.md#priority). Pass the form's type label with `--label`, and pass the body with `--body-file`. The writing hook denies a body that skips its form.

To publish a pull request or issue body, write it to a file at an absolute path in its own command. Check it with `python3 .claude/hooks/writing_check.py --kind pr --stdin < /absolute/path/body.md` (use `--kind issue` for an issue), and fix every finding. Then pass that literal path: `gh pr create --body-file /absolute/path/body.md`. The hook cannot read a heredoc, `$(...)`, or a shell variable, and Codex runs no hook, so run the check yourself.

## Org-wide facts

The canonical homepage is <https://www.portolan-sdi.org/>. Canonical URLs live in [copy/urls.md](https://github.com/portolan-sdi/portolan-ops/blob/main/copy/urls.md). Do not hardcode variants.

Community discussion happens in the [Portolan Google Group](https://groups.google.com/g/portolan) and the [Portolan channel](https://cloudnativegeo.slack.com/archives/C0A1JBH9529) in Cloud-Native Geo Slack. Planning happens in [org-level GitHub projects](https://github.com/orgs/portolan-sdi/projects/1).

Files between `ops-sync` markers are synced from [portolan-ops](https://github.com/portolan-sdi/portolan-ops). They are overwritten on every sync run. To change one, edit it in portolan-ops.

One canonical home per fact. If a value like a color, URL, or policy line exists in portolan-ops, link to it rather than copying it.
<!-- ops-sync:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portolan website

Rules for this site. The org norms above apply here too.
[DESIGN.md](DESIGN.md) describes each component: the hero and solution
figures, the homepage sections, `PageHero`, the top bar, and the footer.
Before you change one of them, read its section there. This file states
the rules.

## What NOT to do

- Don't add a mission statement section to the homepage. "About" (`AboutSection`) is the last homepage section and the only one about the project.
- Don't reintroduce the install button in the header
- Don't add emoji (except Unicode marks: ↗, →, ·)
- Don't add icons to the links in the top bar. The translate mark on the locale control, the menu chevrons, and the three-line menu button are the only icons there
- Don't introduce CSS-in-JS libraries
- Don't add filler content
- Don't use arbitrary font-size values (`text-[13px]`); use the type scale
- Don't inline header/footer markup in a page or reintroduce `SiteHeader` or the side rail. The top bar and `SiteFooter` both come from `SiteShell`
- Don't reintroduce the "AI-y" look: gradient text/fills, gradient or shadowed buttons, glassy drop shadows, rounded bento cards, pill-shaped tags, circular status dots, `// EYEBROW` labels, mono capital labels and buttons, filled call-to-action blocks on the homepage, or soft alternating background bands. The solid bands under **Color fields** are the only section color.
- Don't reintroduce the second-wave "AI-y" tells: typewriter/rotating hero headlines, `NN ·` numbered section kickers, numbers on non-sequence card grids, macOS traffic-light dots on terminals, stacked big-number hero stat blocks, or a frosted translucent header.
- Don't propose or reintroduce the rhumb-line / compass-rose motif in any form. It was tried repeatedly and explicitly rejected.
- Don't reintroduce a dark theme, a theme toggle, terminal or code-session mockups, or a loop in `PipelineFigure`.

## i18n

- Default locale: English (no URL prefix)
- Spanish: `/es/` prefix · Arabic: `/ar/` prefix (RTL)
- Translation files in `messages/` (`en.json`, `es.json`, `ar.json`)
- Use `useTranslations` hook in client components

### Translation contract (required)

- Every user-facing string lives in `messages/`. Never hardcode copy in components.
  Blog posts, case studies, and tutorials are the exception (see **Blog**).
- When you add or change a string, update **all three** files (`en`, `es`, `ar`) under
  the **same key**. Key sets must stay identical across locales.
- Follow `docs/i18n/glossary.md`. Keep product and format names (Portolan, STAC,
  GeoParquet, COG, S3, ...) in Latin in every locale.
- Digits are always Latin (0-9), including in Arabic.
- No em dashes, colons, or semicolons in Spanish or Arabic copy.
- Typeable identifiers inside prose (formats like GeoParquet/COG/STAC/PMTiles, file
  names, CLI commands, `Apache-2.0`) are wrapped in `<m>…</m>` tags in `messages/*.json`
  and rendered mono via `t.rich(key, { m: monoChunk })` (`monoChunk` from `./ui`).
  Product names (Portolan, DuckDB, ...) stay sans. Tags must stay identical across all
  three locales, and any key carrying `<m>` tags must be rendered with `t.rich`, never
  plain `t()`.
- A name that links somewhere renders as a plain link, never as linked mono. On the
  homepage, format and storage names (GeoParquet, PMTiles, COG, STAC, S3) link to their
  spec sites through the `FORMAT_TAGS` tags in `home-page.tsx`, not `<m>`. The
  footer licenses are plain links too. The Slack link reads "Portolan channel",
  not `#portolan`.
- When a figure's story changes, update its `sr-only` caption in `messages/` in the
  same change.

### RTL rules (Arabic)

- Use Tailwind **logical** utilities in shared UI (`ps/pe`, `ms/me`, `text-start/end`,
  `border-s/e`, `rounded-s/e`, `inset-s/e`), never physical `pl/pr/ml/mr/left/right`.
  Prefer `gap-*` over `space-x-*`.
- Reserve `rtl:` variants for mirroring directional icons (use `<DirArrow>`).
- Never mirror the logo, the map/dither canvas, the homepage figures, or terminal/code
  blocks. Figures and code blocks stay `dir="ltr"`.
- Wrap pure-Latin standalone values (names, versions, license, repo) in `<Ltr>` so they
  stay correctly ordered inside Arabic text.
- Arabic always renders in Cairo (Hanken Grotesk has no Arabic glyphs). On RTL pages the
  `--p-sans` token re-points to Cairo in `globals.css`, so body, headings, and the
  `font-sans` utility all resolve to Cairo. Cairo is also the Arabic-glyph fallback in
  the base sans stack, so stray Arabic on an LTR page (for example the language switcher)
  still renders Cairo. Never hardcode `font-family`, rely on the tokens.
- Buttons (`Btn`) and labels take no letterspacing in any locale, so Arabic needs no override for them. Headings keep their negative tracking with `rtl:tracking-normal`, because letterspacing breaks Arabic's connected script.
- `<html lang dir>` is set per locale in `src/app/[locale]/layout.tsx` via
  `getDirection(locale)`. Do not reintroduce `<html>` into the root layout.

## Commands and checks

- `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm test:unit`, and
  `pnpm test:a11y`. `test:a11y` runs every Playwright spec, axe included,
  against `next start` on port 3117, so run `pnpm build` first.
  `A11Y_BASE_URL` points it at a server that is already running.
  `pnpm bake:hero-world` and `pnpm sync:cli-tutorials` regenerate files
  (see **Homepage figures** and **Blog**).
- CI runs unit tests, a production build, and `test:a11y` in the
  Accessibility workflow. The Accessibility check is advisory: it is not a
  required check, so a failure does not block a merge.
- **Build provenance before visual QA.** Before a review or a screenshot,
  write down the URL, the commit (`git rev-parse --short HEAD`), the
  branch, the server's working directory and PID, and the build time.
  `pnpm start` serves the last `pnpm build`, so rebuild after your last
  source edit. Confirm that the port serves your worktree. On any
  mismatch, rebuild before you capture anything. Put the same fields in a review
  subagent's brief, and have it stop on a mismatch.
- Wait for hydration, fonts, and image decode before a screenshot. Do not
  change React-owned attributes such as `loading="eager"` before
  hydration.
- **PR previews.** Vercel's GitHub app builds every pushed commit. No
  workflow in this repo does it. The "Vercel" check on the PR links the
  build, and the vercel bot comment has the preview link. To get the
  URL of one commit:
  `gh api "repos/portolan-sdi/portolan-sdi.org/deployments?sha=<sha>" --jq '.[0].statuses_url'`,
  then read `environment_url` from that statuses URL. Previews sit behind
  Vercel login, so `curl` and headless browsers get a redirect. Give the
  user the preview URL, and do your own QA on a local production build.
  The Site links workflow also uploads a static copy of the built site
  as the `built-site` artifact (`gh run download <run-id> -n built-site`).
- Review files for the user (mocks, screenshots, exports) go in a named
  folder under `~/Downloads`. The scratchpad is for intermediate files.

## Visual work

- Start a new visual direction from a mock and a stated objective. Quote
  the user's objective, state the one visual relationship to keep, and
  build one standalone mock from the exact reference asset before you
  touch the site. Use original assets such as the 1024x683 catalog
  thumbnails, never crops of compressed screenshots.
- Port the chosen mock as it is. Do not reinterpret it during the port.
- Review the full-size final frame and one transition, at desktop and
  phone width.
- When the user asks to discuss a design, stop at options. Do not build.
- Do not change an approved visual on your own taste.
- Write and check a subagent's brief and assets before you launch it.

## How Portolan is described

Identity, framing, and the words used for Portolan come from
[copy/messaging.md](https://github.com/portolan-sdi/portolan-ops/blob/main/copy/messaging.md)
in portolan-ops. Read it before writing site copy.

## Visual system

Brand values (palette, type, logos) come from
[brand/](https://github.com/portolan-sdi/portolan-ops/blob/main/brand/) in
portolan-ops. The rules below cover how this site spends them.

- **Color tokens:** Use CSS variables from the shared styles in `globals.css` and `code.css`. Never hardcode hex except in SVG and the map canvas.
- **Light mode only.** There is no `[data-theme]` switch, no `ThemeToggle`, and no dark token block. Do not reintroduce a dark theme or a theme toggle.
- **Type scale (single source of truth):** Use the named utilities generated from `--text-*` tokens in `globals.css`, never arbitrary sizes like `text-[13px]`. Eight steps, smallest first: `text-eyebrow`, `text-small`, `text-body`, `text-lead`, `text-card-title`, `text-feature`, `text-section`, `text-hero`. `text-eyebrow` (13px) is for the license line in the footer. Labels and kickers take `text-small`. Headings and lead text are fluid via `clamp()`. Do not add a step back: the removed ones (`micro`, `body-lg`, `card-title-lg`, `section-sm`, `hero-sm`) sat within 0.5px of a neighbor or inverted the heading hierarchy. `text-lead` caps at 19px so `text-card-title` outranks it at every width.
- **Corners are square, except code.** All `--p-r-*` radius tokens are `0px`, so buttons, inputs, and general content blocks have 90-degree corners. Code blocks and inline code use `--p-code-radius` (`code.css`) for small rounded corners. Nothing is pill-shaped. The only circle allowed is a loading spinner, which has to spin. A loading state (for example `MapLoading` in `src/components/registry/map-loading.tsx`) does not turn under `prefers-reduced-motion`.
- **Surfaces are flat, rules are black.** Shadow tokens render as `none` or a single rule, never a glassy drop shadow. Separate content with rules, not cards or soft background bands. Structural rules (`border-p-line`) are near-black ink and 1px. There is no `border-p-line-strong`: a color token cannot hold a weight. The rule between two homepage sections is `border-t border-p-line`, the top bar closes with the same rule, and the footer opens with it on every page. The soft tier (`border-p-line-soft`) is only for interior separators inside an already-bordered block. Do not lighten the black rules to pale hairlines.
- **Color fields:** The only full-bleed color bands are the homepage challenge, "Why Portolan", and registry sections (`--p-ink`, with a picture under "Why Portolan"), the blue footer, and the `PageHero` picture band on every route except the homepage. Case study cards are `--p-ink` on the page ground. Text on these fields is `--p-on-primary` (`--p-bg` on the cards). No other section takes a color band. `--p-bg-soft` alternating bands and gradients are banned. Credits for pictures and icons go in `README.md`, never on the page. DESIGN.md describes each field.
- **Graph-paper wash:** The class `graph-wash` in `src/app/globals.css` draws the faint blue 24px grid by mixing `--p-primary` into transparent, so it adds no token. Use it inside annotated figures and, at full width, behind the homepage hero and the homepage solution section.
- **Annotated figures are the sanctioned illustration motif.** Technical diagrams drawn as inline SVG in `--p-primary` strokes with tiny mono labels, dashed leader lines, and the `graph-wash` grid. The reference implementation is the cost scale in `src/components/home/cost-scale.tsx`, which no page renders now. `HeroFigure` and `PipelineFigure` are Canvas 2D figures, not annotated figures. A homepage figure has no `Fig. N` caption row. That row is the pattern for tutorial and case study figures (`PostFigure`). Blog posts use plain pictures (see **Blog**). Figures never mirror in RTL (`dir="ltr"`), and format and tool names inside figures stay Latin. Compass roses and rhumb lines remain banned.
- **Section kickers:** the body face, `text-small`, `text-p-ink-3`, the label string only. No mono, no `NN ·` index prefixes (numbers are reserved for real sequences like the how-it-works steps), no `// EYEBROW` punctuation, no uppercase, no wide tracking. The homepage has two eyebrows and one label: "The challenge" and "The solution" (`challenge.eyebrow`, `solution.eyebrow`), and `about.logosLabel` above the logos. The challenge eyebrow takes `--p-on-primary` on the ink band. Put no small label above any other homepage heading, card title, or figure.
- **Mono is for code only.** JetBrains Mono (`font-mono`) sets code blocks, inline code, typeable identifiers in prose (the `<m>` tags), the text inside the two homepage figures, and arrows. Everything else is the body face, in sentence case: kickers, labels, dates, captions, tags, buttons, and controls. Mono labels in capitals with wide tracking read as agent output. Do not put a label or a button back in mono.
- **Links and buttons:** A call to action is a text link over a rule, not a filled block. `Btn` (`src/components/ui/btn.tsx`) with `variant="link"` is the body face at `text-body`, weight 600, in sentence case, in `--p-ink` over a 2px `--p-line` rule. On hover the text and the rule turn `--p-primary` together. A link never changes only its rule or only its text. The homepage has no filled button. The filled variants of `Btn` are for a call to action inside a blog post (`PostCta`). On an ink card, the same link is `--p-bg` over a `--p-bg` rule.
- **Arrows:** Every link arrow comes from `DirArrow` (`src/components/ui/dir-arrow.tsx`), which sets `→` or `↗` in the mono face, in any kind of link. Do not type an arrow in the body face, whose arrow is short. Drawn arrow controls (the case study row) keep the same proportion and have no box around them.
- **No terminal mockups.** No fake-terminal blocks, no `--term-*` tokens, and no code-session mockups anywhere on the site, including inside `PipelineFigure`.
- **Logo:** Two-pennant SVG in `PortolanLogo`, rendered in a **solid** `--p-primary` fill, no gradient. One exception: on the blue footer field the logo takes a solid `--p-on-primary` fill, because a `--p-primary` mark does not show on a `--p-primary` ground. Do not mirror the logo.

## Layout and responsiveness

- **Mobile-first, always.** Start from the single-column small-screen layout, then add `sm:` / `md:` / `lg:` breakpoints. Never write a desktop-only layout.
- **Section padding:** sections use `px-[var(--p-pad-section-x)]` and `py-[var(--p-pad-section-y)]` (fluid `clamp()` tokens). Do not use the fixed `--p-pad-lg` for section padding.
- **Grids collapse:** multi-column grids start at `grid-cols-1` and step up (for example `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`).
- **Full-bleed media:** no homepage section runs media edge to edge. The case study row is the one exception: it runs past the content column to the inline-end edge of the window.
- **Homepage figures:** `HeroFigure` and `PipelineFigure` are the only two moving elements on the site. Both are plain Canvas 2D. Do not add WebGL or a dependency for them. Both read colors and the mono font from the palette tokens at runtime, show a static final frame under `prefers-reduced-motion`, pause off screen and in a hidden tab, are `dir="ltr"`, and have an `sr-only` caption from `messages/` and no visible caption. CSS reserves their height, so the page does not shift.
  - `HeroFigure`: the browser derives nothing from the land mask. `pnpm bake:hero-world` writes `public/data/hero-world.json`, and `tests/hero-world.test.ts` fails when that file is stale. Everything on the globe is `--p-primary`. Do not lengthen the globe hold. The hero does not use `GlyphMap` or `--hero-scrim`.
  - `PipelineFigure`: it plays once and stops on the finished portal. Do not reintroduce a loop. It shows no row counts, file sizes, request lines, or local folder. The portal colors and faces (City of Philadelphia standards) stay inside the figure, never elsewhere on the site. Control styles are the `pipe-` block in `globals.css`, with no hex. File names and the portal UI are Latin English in every locale. Only the controls follow the page direction. In development, `?pipe=<seconds>` holds a frame for screenshots.
- **Homepage sections:** the order is hero `#top`, `#challenge`, `#solution`, `#why`, `#cases`, `#network`, `#about`. The case study row builds its cards from `src/lib/case-studies.ts`. Do not add a fixed card. The registry section's one job is to send the reader to `/registry`. The "Join us on Slack" link in `#about` is the one call to action of the site.
- **`/quickstart`** ("Publish with an agent") is short, because the guides are the long form. Do not copy the text of a guide into it. Its commands come from the README of portolan-skills. Verify a command there before you change it. `/how-it-works` and `/ecosystem` redirect to it in `next.config.ts`.
- **Page header:** every route except the homepage opens with `PageHero` in `page-hero.tsx`. The band sets the color of every descendant, so pass children with no color change. A link in the band is underlined on hover. The header owns the page's `<h1>`, so the section below it sets no second one and opens with `pt-[clamp(28px,3.5vw,48px)]` instead of the full section padding. A two-part headline passes `subtitle`, which sets inside the `<h1>`.
- **Shared chrome:** `SiteShell` in `site-rail.tsx` wraps every page with the sticky top bar and `SiteFooter` (`site-footer.tsx`). The top bar is the one site header. Do not reintroduce `SiteHeader`, the side rail, or a second header component. A page never inlines its own `<header>` / `<footer>` markup. The top bar and the footer both read the site map in `src/lib/nav.ts`, so change navigation there only. The bar has no homepage section anchors, no scroll-spy, no tagline, no CTA, no install button, no `backdrop-blur`, and no shadow. The link for the current page and the button of its group take `aria-current="page"` and `--p-primary`. `html` sets `scroll-padding-top` to `--p-bar`. Use only real links, never dead spans.

## Blog

Blog posts are MDX. The pipeline is `@next/mdx` with no remark or rehype
plugins, because Turbopack compiles MDX in Rust and cannot receive a
JavaScript plugin function.

- **Post bodies** live at `src/content/blog/<slug>.mdx`. The route
  `src/app/[locale]/blog/[slug]/page.tsx` imports them by slug and sets
  `dynamicParams = false`, so an unknown slug is a 404.
- **Post metadata** lives in `src/lib/blog.ts`. A new post needs an entry in
  `POSTS` and a matching MDX file. The index, the sitemap, and
  `generateMetadata` all read that list. A post has one title line and no
  subtitle, and the `BlogPost` type forbids `subtitle`. Each post takes one
  or more tags from `POST_TAGS`, which name what the post does: release,
  explainer, case study, round-up, or a post in the Why Portolan series. Do not add a tag for a format or a
  tool, because those appear in almost every post.
- **Summaries** feed the blog index, the meta description, and the feed.
  Write each one for its post: say what the post covers, with its concrete
  facts. The prose hook checks every title and summary with Vale.
- **The blog index is a list of rows.** Each row shows the title and the
  summary, then a line with the date, the byline, and the reading time, then
  a line that reads "Tags:" and lists the tags in plain text, in the same
  style as the date line. Tags are not links and have no box. The type
  filter narrows the list by tag. The index shows no pictures. A post with no author is by "The Portolan team"
  (`blog.team`). The blog route counts the reading time from the MDX source
  with `readingMinutes` in `src/lib/reading-time.ts`. Above the list, a
  search box and two filters (author and type) narrow the rows. The search
  matches the title, the summary, the byline, the tags, and the text of the
  post. The filters live in the URL query, so a filtered list can be linked.
- **Posts are English only.** Post titles and summaries live in
  `src/lib/blog.ts`, not in `messages/`. This is the one exception to the rule
  that every user-facing string lives in `messages/`. A reader on `/es/` or
  `/ar/` gets the English body under a translated notice. All page chrome
  around the post stays translated in all three locales.
- **Body styling** comes from `src/mdx-components.tsx`, the element map. There
  is no `prose` class and no typography plugin. Do not add one. Style a new
  element by adding it to that map.
- **Media** in a blog post is `PostImage` in
  `src/components/blog/post-image.tsx`, as in
  `sdis-for-the-agent-era.mdx`. It sets the picture as a centered
  inset, at most `28rem` wide, with a `border-p-line` rule, and its children
  are a centered caption in `text-small text-p-ink-3`. Write the caption on
  the line of the closing tag, or MDX wraps it in a body paragraph. A meme or
  another picture with its own text takes no caption. A click opens the
  picture at full size in a dialog. A loop takes `PostLoopFigure` with
  `plain`. Do not use the framed `PostFigure`, its offset block, or its
  boxed `Fig. N` caption in a blog post.
- **Calls to action** use `PostCta` in `src/components/blog/post-cta.tsx`:
  one primary button centered in the text column, with no text around it.
  Use a few per piece, not one per section.
- **Live pages** such as a map explorer use `PostEmbed` in
  `src/components/blog/post-embed.tsx`, not a bare iframe. The page renders
  at a desktop size (1200 by 800 by default) and scales down to fit the
  frame, which has the width of the text. With `span`, the figure is as wide
  as the page column from 1024px, and the frame takes 3/4 or 2/3 of it.
  In a blog post, pass `plain`, as for a loop. DESIGN.md describes its
  controls.
- **Pull quotes** use `PostQuote` in `src/components/blog/post-quote.tsx`.
  Use one per piece. A Markdown `>` quote stays the quiet form.
- **Navigation:** the route reads the body's `##` headings with
  `extractHeadings` in `src/lib/headings.ts`, and the `h2` in
  `src/mdx-components.tsx` sets the matching id. `PostToc` pins them as an
  "In this article" list in the margin from `xl` up, and the top bar
  lists no post sections. Under the body, a previous and next pair links the
  neighboring entries in the same list.
- **Measure:** a post body runs `max-w-[68ch]`, narrower than the 1240px
  content column the rest of the site uses. A lead or intro paragraph under a
  page title takes no measure cap and runs the full column.
- **Case studies** use the same English-only MDX pipeline at `/case-studies`,
  separate from the blog feed. Each study is a set of files named for its
  slug: `src/content/case-studies/<slug>.mdx`, `<slug>.meta.ts`, and
  `<slug>.credits.md`. `src/lib/case-studies.ts` builds the list from the
  `*.meta.ts` files with `import.meta.glob`, so a new study adds files and
  edits no shared file. Keep it that way: one study is one pull request, and
  two studies must not conflict. Do not add a study to a list by hand, and do
  not put a study-specific branch in a shared component. The layout, the
  index page (`case-studies-index-page.tsx`), and the route are shared. Change
  the look there, never in one study. A study's homepage card and its links in
  the top bar and footer need no extra file. Set `inkLogo` only when the
  publisher's mark exists in white alone. The file names, the section order, the metadata
  fields, and a template are in `src/content/case-studies/README.md`. Section
  chrome lives in all three `messages/` files. A test that runs outside the
  bundler reads the folder with `fs`, because `import.meta.glob` exists only
  in Turbopack.
- **Tutorials** use the same pipeline under Docs (labelled "Guides &
  demos"). Bodies live at
  `src/content/tutorials/<slug>.mdx` and metadata in `src/lib/tutorials.ts`.
  The routes under `src/app/[locale]/tutorials/` render through the blog
  components with `section="tutorials"`. Tutorials are not in the RSS feed.
  Tutorials carry no author byline, and the `Tutorial` type forbids `author`.
- **Mirrored tutorials** copy an example README from portolan-cli, the same
  text the CLI docs site renders. `CLI_TUTORIALS` in `src/lib/cli-tutorials.ts`
  lists them. `pnpm sync:cli-tutorials` rewrites each body, and the Sync CLI
  Tutorials workflow runs it daily and on a `cli-docs-updated` dispatch, then
  opens a bot pull request that auto-merges after the checks pass. Never edit
  a mirrored body by hand. Fix the README in portolan-cli. The title,
  subtitle, and summary in `TUTORIALS` stay site-owned and do not sync.

## Tech stack

- Next.js 16+ App Router with TypeScript
- Tailwind CSS (pure utilities, no `@apply`)
- MDX via `@next/mdx` for blog post bodies
- next-intl for i18n (English default, Spanish at `/es/`, Arabic at `/ar/`, RTL)
- pnpm for package management
- Deployed on Vercel. The canonical URL is in the org block above.
