# Portfolio — CLAUDE.md

Personal design portfolio. Vanilla HTML/CSS/JS. No build tools, no framework, no bundler.

## File structure

```
css/site.css          — shared stylesheet, single source of truth for all tokens
styleguide.html       — living design reference, must stay in sync with site.css
index.html            — homepage
about.html
ai-design.html        — "AI x Design" page, live but not in the nav yet
discounts.html
onboarding.html
optik.html
support.html
lottie/               — Lottie JSON animation files
images/
```

On the `redesign` branch (not on `main` yet), the new style adds: `css/nav.css` + `js/site-nav.js` (the shared nav on every page), `css/case-study.css` + `js/case-study.js` (now used only by the redesign style guide: Motion Design moved to the case-study template on 2026-11-27; the four case studies were reverted to their live `main` versions on 2026-11-22 and then reskinned with `css/brand.css` + `css/case-study-brand.css` (loaded after `site.css`: redesign typeface and colours only, live layout and text styles kept). `css/brand.css` is the shared brand layer for any page still on `site.css` (Radio Canada, the redesign palette, old palette names mapped onto it). AI x Design loads it too, and on 2026-11-22 its `--nv-*` tokens were pointed at the brand tokens, its text classes took the redesign weights, leading and tracking, and its buttons became the redesign button plus the shared nav, and the redesigned case studies plus the colourful Support pilot are archived in `../Portfolio-archive/case-study-v3-pilot-2026-11-22/`), and `fonts/` (Radio Canada Big and Radio Canada). `js/ribbon.js` is the homepage's silk ribbon background as a reusable WebGL piece (`Ribbon.mount(canvas, {...})`), used behind About (2026-11-22). The homepage still runs its own copy of the shader in `index.html`. `js/tool-stickers.js` + `css/tool-stickers.css` are the shared tool row (flat logos that spin in as 3D stickers on scroll and lift on hover), used by AI x Design, Motion Design (2026-11-23) and Eat Me (`images/eat-me/tool-stickers/`, 2026-12-01). Each row points at its own baked set with `data-stickers` (`images/ai/tools/sticker/`, `images/motion/tool-stickers/`), built with `Brand and Motion Design Agent/work/ai-page-tools-tiles/sticker/run-set.sh` (`STICKER_IDS` picks the logos, in row order). Its TOC is the case-study one (diamond marker), shared as `js/toc.js` + `css/toc.css`. The four case studies still run their own inline copy of that script. The new tokens live in those files and inline in `index.html`, not in `site.css`, until they're merged into one shared file and the styleguide is updated.

**Redesign: build reusable styles (Deron, 2026-11-21).** A new or updated styleguide is coming for the redesign. It will list the colours and text styles in use and say how each is used, and the same styles will apply on every page (homepage Selected Work, About, the case studies, AI x Design). So while building:
- Use the colour tokens (`--ink`, `--body`, `--line`, `--accent`, `--accent-night`, `--night-body`...) and the type tokens (`--t-label` to `--t-display`). Don't add one-off hex values or sizes. If a new value is needed, add it as a named token.
- Reuse an existing text style before making a new one, and name any new one for its role so it can go in the styleguide.
- Text colours so far: `--ink` `#212121` for headings and card titles (the whole Selected Work title is ink at one weight, no bold metrics: Deron, 2026-11-22. The final numbers still count up), `--body` `#55554F` for labels and body text. Where else the softer grey goes is decided case by case.
- **Spacing must be reusable too (Deron, 2026-11-22).** About defines the spacing tokens, first: a base scale `--space-1` to `--space-8` (4, 8, 12, 16, 24, 32, 48, 64) and role tokens that rules use, `--gap-label` (title to meta, 12), `--gap-text` (title or meta to first paragraph, 16), `--gap-heading` (item title to its description, 8), `--gap-item` (between items, and before actions, 24), `--gap-group` (between groups in a section, 32), `--gap-section` (between sections, 64, 48 on phones). Screen sizes change the role tokens, not the rules. Use these for new spacing on other pages, move them into the shared token file with the colours and type, and list them in the new styleguide.

Old AI page versions (`ai-fun.html`, v2, the v3 layout prototypes) are archived outside the repo in `../Portfolio-archive/ai-page-old/`. The AI page art generators live in `Brand and Motion Design Agent/work/ai-page-art-generators/`.

## Design system

**Every page follows the styleguide (Deron, 2026-11-25):** "make sure all pages must follow these rules and styleguide. we can evolve this styleguide but we must follow it". A change to a style goes into the guide and the shared files first, then applies to every page. No page-only text styles or one-off values.

**No local overrides of a text style, colour included (Deron, 2026-11-27):** "we MUST use the text styles we've established if we change in one area that change will then need to be updated across the site. unless otherwise specficed". Use a role exactly as defined, its size, weight and colour. Never recolour or reweight it in one spot to make it stand out. If something needs to look different, ask, and if approved change the role (or add one) in `css/type.css` and the styleguide so every page follows. Approved exception: on a filled highlight (the shared needs in Discounts' Prioritizing Needs, filled with the ribbon) Body text turns white, as on dark bands (Deron, 2026-11-27). Second approved exception: on Onboarding's dark Impact band the result group names (Retention · 1 Month, Self-Service Activity · 1 Month, Label role) are white (Deron, 2026-11-27).

**Type roles (Deron, 2026-11-25).** Every text style is named by its role, never by size or description. There are twelve, and nothing outside them:

| Role | Class | What it's for |
|---|---|---|
| Display | `.display` | The large statement on a main page hero (Homepage, About, AI x Design). Never on case studies. |
| Page title | `.page-title` | Names the page (case study titles, Motion Design title). One per page. |
| Heading | `.heading` | Opens a section ("Selected Work", "Understanding Agent Workflows…"). |
| Subheading | `.subheading` | Opens a subsection inside a section. Also the case-study titles on the homepage's Selected Work cards, About's Beyond Design and What's Next (Deron, 2026-11-27), and the AI x Design project titles, to match the homepage cards (Deron, 2026-11-29). |
| Item title | `.item-title` | Names a card or list item (pain points, More Projects cards). |
| Lead | `.lead` | Intro or summary paragraph, larger than body. |
| Body | `.body` | Running text. |
| Caption title | `.caption-title` | Names an image or video, above its caption (added 2026-11-26), and each case-study meta fact (My Role, Team, Timeline, Areas: one full-width row between the page title and the lead, each value on one line with commas, two by two when the row doesn't fit, Deron 2026-11-27). |
| Caption | `.caption` | Small supporting text: image captions, case-study meta values, tool names. |
| Label | `.label` | Eyebrows, tags. |
| Stat | `.stat` | Headline numbers. |
| Quote | `.quote` | Testimonials. |

A **title names a thing** (page, card, item); a **heading introduces the content after it**. The role class sets the look; the HTML tag follows the page outline (Display can sit on an `<h1>`). Same role means same size at every breakpoint. Sizes live as tokens in `css/type.css` (`--t-display` … `--t-quote`), the single type file loaded by every page. UI text in components (nav, buttons, links, TOC) and the About page's handwritten Caveat captions are component styles, not roles.

The old names (`.h1`–`.h5`, `.body-lg`, `.overline`, `.title`, `.sub`, `t-*`, page-local classes like `.nv-h2`, `.h-section`) are retired on the redesign branch.

**Type tokens** (in `css/type.css`; use inside component rules when a role class can't be applied):
- Fonts: `--font-display` (Radio Canada Big), `--font-text` (Radio Canada), `--font-mono` (Geist Mono)
- Sizes: `--t-display` … `--t-quote`, one per role; phone sizes are set in the same file at ≤768px
- Leading and tracking: `--lh-<role>`, `--tr-<role>`
- Component text (not roles): `--t-ui`, `--t-ui-link`, `--t-ui-toc-on`, `--t-ui-menu`

**Text colours:** `--ink` #212121 (titles, headings, bold words), `--body` #55554F (paragraphs, labels), `--quiet` #6B6B65 (captions, inactive TOC items), `--accent` #4D00C0; on dark bands white, `--night-body` #A3A39D and `--accent-night` #A27BFF. No other text colours.

**Source of truth (redesign branch):** `css/type.css` and `styleguide.html` must always match. When a role, token or colour changes, update both in the same session, then every page follows.

## CSS rules

- **Never hardcode** `font-size`, `font-family`, or `font-weight` — use type classes or CSS vars.
- **Minimum font size is 14px, on every screen size (Deron, 2026-11-25; was 16px desktop).** Captions are 16px, like Caption titles (Deron, 2026-11-27). No text below 14px, including labels, chart labels and helper text.
- **No decorative shadows.** Don't add `box-shadow`, `drop-shadow`, or glow effects as a polish move. Use color, contrast, border treatments, or motion instead. Only add shadows if explicitly asked. Shadows already approved stay. Scoped exception: soft contact shading inside 3D assets (the Tactile Tiles process scenes and the 3D tools tiles) is part of their style.
- New component CSS goes in a page-level `<style>` block. Shared/reusable patterns go in `site.css`.
- Default to existing type and spacing classes before writing any new CSS rules.

## Copy rules

- **Never change user-written text** (sentences, punctuation, structure) without explicit permission. If a layout change requires touching copy, flag it first: "To do X I'd need to adjust this text — is that OK?"
- **Exception: keep copy consistent without asking (Deron, 2026-11-29).** When Deron changes a piece of copy (a title, a name, a term), carry the same change to every other place it appears on the site (page titles, `<title>` tags, link labels, aria-labels, cards) in the same session, and say what was updated. Don't ask first.
- **Always review copy with the `copywriter` skill** before it goes on a page (Deron, 2026-11-21). It must be professional and grammatically correct. The old `ux-writer` skill is gone, its rules now live in `copywriter`.
- **Load the skill, don't write from memory (Deron, 2026-12-02):** "if you are writing something that shows up in the portfolio, USE THE COPY WRITING SKILL. not you". Before drafting or editing any text that appears on a portfolio page (body, titles, captions, alt text, card copy), call the `copywriter` skill with the Skill tool in that same turn, even if it was loaded earlier in the session or before a context summary. The skill file changes often, so an earlier load may be out of date. Deron should never have to ask for it.
- Use **Canadian spelling** for colour, behaviour, centre. American -ize/-yze spellings (prioritizing, analyzing, organized) are fine and stay (Deron, 2026-11-27).
- **No em dashes (—).** Rewrite the sentence.
- No semicolons. Use a comma or conjunction instead.
- No repetitive sentence structure across bullets.
- Keep it natural and human. No filler or over-explaining.
- **Titles and headings use Title Case** (Deron said "camel case", 2026-11-18): capitalise every major word (verbs too, including "is"), keep articles, conjunctions and all prepositions lowercase unless first or last (a, an, the, and, but, or, in, on, of, to, for, with, at, by, from, through, within, over, during, via...: Deron, 2026-11-27). Examples: "I Ship in Code", "I Prototype with AI", "Selected Work". Applies to page titles, section headings, card and case-study titles, and the homepage role line. Body copy stays sentence case.

## Cross-page consistency

If a change applies to a shared element (navigation, a CSS class used across pages, a layout pattern), propagate it to all pages where it's relevant — don't leave sibling pages out of sync.

**Always keep links current (Deron, 2026-11-22).** Whenever a page is added, renamed, replaced or removed, update the nav and every link to it across the site in the same change: nav links, homepage tiles, More Projects cards, footer links, "back" links and in-page references. Then check that no internal link points at a missing or superseded page. Build new versions in the real page where possible, not in a separate `-v2` file (Deron: "don't make a new page... just correct the existing one").

## Git and workflow

- **Never commit or push without being explicitly asked.** Just edit files and leave them in the working tree.
- **Never merge branches without explicit instruction.**
- **`main` is the live site.** Two hosts publish `main`, so merging to `main` and pushing is going live on both:
  - **https://deronli.me** (Netlify) is the real public site. Test this one.
  - **https://friskygrape.github.io/portfolio/** (GitHub Pages) is a mirror.
  - Netlify ignores upper and lower case in file names and GitHub Pages doesn't, so a case slip (like `pos_` for `POS_`) breaks only the mirror. File paths in HTML must match the real file names exactly.
- **Work from `main`.** Start every change on a short branch off an up-to-date `main` (`git checkout main && git pull`, then `git checkout -b <topic>`). Keep one topic per branch (e.g. `ai-design-process-titles`, `fix-about-spacing`). Merge it back into `main` when Deron approves, push, then delete the branch.
- `ai-page` is retired. It's kept on GitHub as an archive of the AI page history and still carries old changes to index, about, `js/script.js` and the styleguide. Never merge it.

## Permissions

Read and edit any portfolio file without asking. Confirm only two kinds of change: drastic changes to a page or the site architecture, and any change to user-written copy.

## AI x Design page (ai-design.html)

- **Live and in the nav:** the page is on `main` (since 2026-11-15) and its "AI x Design" nav link shows on all 7 pages (since 2026-11-16).
- **View it locally** at http://localhost:8080/ai-design.html.
- **Widths:** the main content max width is 980px (`--nv-max`). The hero (`#overview`) is the exception: it's full screen (full width, `100svh`), and everything below it is capped at 980px. For comparison, case-study `.cs-body` is 1200px, its content column next to the TOC is 880px, and homepage featured work is 1120px.
- **Process scenes:** the "My AI Workflow" scenes use the Tactile Tiles style (`Brand and Motion Design Agent/styles/tactile-tiles.md`). Status and handoff are in `Brand and Motion Design Agent/work/portfolio-process-scenes/STATUS.md`.
- **Reduced motion:** every looping video uses a poster of its finished state (e.g. the Kept promo on its end card). The `.js-loop-video` script only plays when motion is allowed and the video is in view.

## Preview and verification

- The `portfolio` preview server (`.claude/launch.json`, port 8080) serves `/tmp/portfolio-preview`, a copy of the repo. macOS privacy blocks it from reading `~/Documents`, so don't point it at the repo.
- After every edit, sync: `rsync -a --delete --exclude '.git' --exclude '_boards' --exclude '_qa' "/Users/deronli/Documents/Claude Code/Portfolio/" /tmp/portfolio-preview/`. Then load the page with a cache-busting query (`?fresh=<timestamp>`).
- **Lint after every case-study or page edit (Deron, 2026-11-27):** run `node ~/.claude/skills/site-qa/scripts/lint-copy.mjs` (Title Case, no colons on titles, no em dashes or semicolons, Canadian spelling, titled-item lists use `grid--num`, no inline type or hex). It must be clean, or each remaining item listed for Deron, before saying a change is done. Visual audits don't cover these rules.
- **QA:** the `site-qa` skill tests the live site (https://deronli.me by default, or the local preview before a merge) in Chromium and Safari at every screen size and serves its report at http://localhost:8080/_qa/report.html. Run it before merging to `main`.
- Show work at http://localhost:8080/<page>. Don't open a new tab per revision (see `design-foundations/references/verification.md`).

## Case study videos

Videos on case studies autoplay, muted and looping, while they are in view (Deron, 2026-11-21: "the point of having videos is to have autoplay and autoloop to get people interested"). No click-to-play posters. Under reduced motion they show their finished-state poster and wait. The motion design page is the exception: its four films have sound and wait for the visitor to press play, as Deron asked for that page.

## Things to never touch without an explicit ask

- User-written copy and content (see copy rules above)
- `index.html` structural changes
- Navigation across all pages (ripples everywhere — confirm first)
- Google Analytics tags and meta/SEO tags
- Lottie animation JSON files

**Nav on this branch (Deron, 2026-11-27):** the centred glass pill nav is paused and archived in `../Portfolio-archive/glass-nav-2026-11-27/` (files, full page copies, README on how to restore). Every page uses the live nav again (`css/nav.css` + `js/site-nav.js`, markup as on `main`). On the case studies, `js/case-study-v2.js` turns on the nav's `.is-night` look over `.band--night`.

**Motion Design is a case study (Deron, 2026-11-27):** `motion-design.html` runs on the shared case-study template (`css/case-study-v2.css` + `js/case-study-v2.js`, the side TOC, numbered eyebrows, bands, type and spacing), so every case-study change applies there too. Always carry case-study changes to it and check it with the other four. Its own parts stay page-level: the tools row (stickers), the six process steps (image cards) and the four films, which keep sound and wait for play.

**Eat Me is an AI x Design case study (branch `eat-me-case-study`, 2026-12-01):** `eat-me.html` runs on the same case-study template as Motion Design, with the second card on AI x Design (moved up from third, 2026-12-02) (`images/ai/eat-me-screens.webp`, five screens that the card script slices and lifts in). Its facts come from the Eat Me session's brief, `../Eat Me/design/case-study-brief.md`. Its only page-level part is `.phones` (three screens across, and at 768px and below the case-study carousel with count and arrows, 2026-12-02). Images are in `images/eat-me/`, all mock-data captures from the Eat Me session. Its full-size source PNGs and dropped images are in `../Portfolio-archive/eat-me-sources-2026-12-02/`: only images the page uses go in the repo. The Eat Me project gives no receipt accuracy or user numbers, so don't state any.

**Lint hook:** editing any of the five case-study pages runs `~/.claude/skills/site-qa/scripts/lint-hook.sh` (in `.claude/settings.local.json`), which reports copy and component rule breaks straight back.

**Buttons: one standard size and hover (Deron, 2026-11-27):** every CTA (Visit AI x Design, LinkedIn, and any new one) is 56px tall and at least 224px wide (`--btn-min`, label and icon centred, Deron 2026-11-28), 24px side padding, 8px radius, 12px gap, Radio Canada 16px semibold, a 20px arrow icon, full width on phones. Hover fades the fill to `--accent` over 0.3s with the text and icon white, the icon's own nudge kept (an arrow slides right, an external-link arrow goes up-right). A scroll-in class on a button must not replace its hover transition.

**Subheading weight is 500** (Deron, 2026-11-27), matching the live homepage card titles.

## Case-study text motion (Deron, 2026-11-27)
"all text should have animaitons in the casestudies. basic should be fade in while moving in, as the user is scrolling to that point. for this stats they should always count up. lists should stagger in". Built once in `js/case-study-v2.js` + `css/case-study-v2.css` (TEXT REVEAL): every type-role element in `<main>` (or its whole `<li>`) fades up as it scrolls into view, units arriving together stagger, every `.stat` counts up from 0. New text gets it automatically. Images, videos and carousels (`.shot`, `.visual`, `.carousel`) fade up the same way, a little slower. `[data-dv]` charts keep their own moment. Every image opens full size in a lightbox on click, every video has a full-screen button (Deron, 2026-11-27). Reduced motion shows everything at once.

**Stats use the stat band (Deron, 2026-11-27).** `<figure class="stat-band">` in `css/case-study-v2.css`: ribbon-gradient numbers that drift, centred, each over its Item title with a Lucide icon in the accent. Three across by default, `stat-band--stack` stacks them in one centred column when they're too wide for a row (Discounts Validation). Used for every stat: Discounts (Research, Validation), Support (Impact), Onboarding (Top Call Drivers, two columns, with a Body unit line under each number). On dark bands the ribbon switches to its light end (`.band--night` sets `--g1` to `--g3`).

**Feedback and changes (Deron, 2026-11-27).** When a section pairs what people said with what we did about it, use `.changes` in `css/case-study-v2.css`: two Item title headings, numbered feedback (Body) on the left, a purple arrow, the change (Body) on the right, no rules. Used by Discounts (Things to Improve) and Optik (What We Heard / How We Approached It).

**No lines between list items or above item grids (Deron, 2026-11-27).** Plain lists use a small accent dot per item. Every number on a case study (`.rank`, `.grid--num`, `.dv-rank`, `.changes`, the eyebrow and TOC section numbers, the carousel count 01 / 05) is the same: Geist Mono, 16px, regular, no tracking, accent (Deron, 2026-11-27).

**Carousels extend past the column on every case study for now (Deron, 2026-11-27):** variant B is the default (`is-b`, set in each page's head), the slide in focus stays 980px and the next one shows beyond it. The A/B switch is gone, `?v=a` still previews the contained version.

## Case-study videos (2026-11-26)
Videos are hosted with the site on Netlify, never on Cloudinary (the free plan ran out of bandwidth). Each lives in `images/<project>/<name>.mp4`, compressed with ffmpeg (`-an -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -movflags +faststart`, same resolution and frame rate, check SSIM ≥ 0.995 on the worst frame), with a first-frame `<name>-poster.webp`. Markup: `<video class="lazy-video" data-src="images/…mp4" poster="images/…-poster.webp" width="1920" height="1080" muted loop playsinline preload="none">`. `js/lazy-video.js` loads it about 1.5 screens before it's reached, plays it in view, pauses it out of view, waits for play under reduced motion and Data Saver. Nothing downloads on page load.
