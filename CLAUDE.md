# CLAUDE.md — Noah's portfolio

Personal portfolio of Noah (Zaw Min Htut), web designer & developer, Singapore.
Live: https://noah-portfolio.pages.dev · Repo: github.com/noah-mhz/noah-portfolio (branch `main`; previous design on `v1`).
README.md has the file-by-file structure and the motion tiers; read it before larger changes.

## How Noah works

- Communication: direct and terse. Clean, professional output over explanation.
- Push finished changes straight to `main`; Noah pulls locally. Cloudflare Pages deploys on push.
- Commits are authored as `Claude <noreply@anthropic.com>` and end with the attribution
  lines the session provides (Co-Authored-By / Claude-Session).
- For design or layout changes with more than one reasonable direction, suggest options
  first and build after he picks. Clear bug fixes: just fix them.
- He reviews in Chrome desktop with DevTools; after CSS/JS changes, tell him to hard-refresh
  if something looks unchanged.

## Never

- Never put the Resend API key or Turnstile secret in code or messages (Cloudflare env vars only).
- Never publish contact details: no email or phone anywhere on the site, and nothing from the
  lecturer reference (name, phone, email).
- Never invent facts, metrics, client quotes or outcomes. Use only what Noah has stated.
- No glows or particles; gradients only where tasteful. Exception (Noah, 30 Nov 2026): the 3D cube full stop may glow. No section numbering (project counters like `01 / 04` stay).

## Facts Noah has stated (use as given)

- Every site in the portfolio was designed and built by Noah alone.
- Positioning: independent web designer & developer in Singapore who takes freelance work
  alongside an in-house role (Software Engineer at Pomar Engineering, May 2025 – now).
  Ganko is the only freelance project. Luumens, Voyagaer, Industmarine, Craftism and Evnergy are in-house
  work for Pomar Engineering's brands — never call them clients. Labels: "Freelance" /
  "In-house · Pomar Engineering" / "Concept".
- Services (homepage): New website · Redesign · Custom front-end · Ongoing improvements.
- Replies "within a day or two". The form is the only contact method for now.
- Testimonials: none yet. The "Kind words" section in index.html stays `hidden` until Noah
  supplies real quotes.
- Ganko.sg (2025): the restaurant's first website, from scratch. GoDaddy Website Builder was the
  client's choice; mix of builder layouts and custom HTML sections; Chope booking embedded.
  Hard part: GoDaddy's limits (functionality, layouts, fonts). Proudest: the story from Osaka
  to the Singapore interior. Next time: recommend a different builder.
- Luumens (2026): WordPress + Elementor, custom HTML widgets only, CSS + GSAP. Hard parts:
  responsiveness (widescreen/tablet/mobile) and a layout that represents the company. Reworked
  the homepage for flow. Proudest: the bento product page. Next time: pin down client
  expectations early.
- Voyagaer: WordPress + Elementor, custom widgets. Live site not launched yet (no outbound
  link). Hard part: content/photos arriving in pieces and planning the flow. Proudest: product
  pages with all specs in tabs. Next time: settle flow and narrative before design.
- Industmarine (industmarine.com, live, © 2026): WordPress + Elementor, custom HTML widgets, GSAP. Eight
  pages laid out like an engineering drawing sheet. Hard part: responsiveness. Proudest: the
  engineering-sheet grid. Next time: a lighter build (fewer page-level overrides, a shared widget library).
- Craftism and Evnergy: real projects, sites and case studies not live yet ("In progress" list,
  no links). No brand colours yet.
- No metrics and no client quotes are available.
- Concepts page (v3, 11 Dec 2026): a type index (`concepts/index.html`, `css/cx.css`, `js/cx.js`, chrome from cs.css/cs.js).
  Featured, under real names (Noah's call, 11 Dec 2026): NGÂN NAILS (`concepts/ngan-nails/`), UOHARU 魚治 (`concepts/uoharu/`,
  his single-file build; the restaurant's phone and map embed removed), Cloud & Coat (`concepts/cloud-and-coat/`, three directions
  copied from noah-mhz/cloud-and-coat without READMEs; labelled Concept). These three carry a fixed "Design concept by Noah · not an
  official site" chip and noindex. More: Hippopotato (`concepts/hippopotato/`, real name, real photos/address/IG from Noah's draft; replaced Little Rösti, Noah 11 Dec 2026),
  Pixel Pull, Mochi's Card Nook, Afterpace (`concepts/afterpace/`, anonymised social running club; Unsplash stand-in photos; the real club's
  name, partners and handles must never appear), Common Table, Crumb & Kin. Little Rösti's files stay, unlinked (The Other Side uses them).
  Stand-in photos (Unsplash) are self-hosted since 11 Dec 2026: `concepts/<slug>/assets/img/photo-<id>-w<w>[-h<h>].webp` (WebP q80,
  downloaded at the width the page asked for). Cloud & Coat's `U(id, w)` in each direction's `js/content.js` and UOHARU's `IMG` prefix
  point there; a new `U("id", w)` needs its file added. No page loads from images.unsplash.com.
  Hover = live iframe preview (1440×900 scaled, made on first hover); click = viewer with Desktop / Phone.
  Homepage Concepts section: the three featured as posters in each concept's own palette/type (`.cfeat`; fonts loaded from the
  concepts' own files), live iframe on hover (fine pointers, motion allowed); the anonymised ones follow under "More concepts".
- Concepts (`/concepts/`): homepages Noah designed and built to pitch small businesses (two card
  shops, a rösti café, a restaurant, a bakery). Pitched, not commissioned. Shown only anonymised (Pixel Pull, Mochi's Card
  Nook, Little Rösti, Common Table, Crumb & Kin in `concepts/<slug>/`, noindex). The real names, logos, photos, posters,
  addresses and handles must never appear on the site; originals, decks and recordings live in
  the private repo noah-mhz/portfolio-concepts. Design notes on the page come from Noah's own
  notes and code comments only. Mochi's Card Nook is hidden from the page for now (its section
  is in git history, commit 5bbe15a); its files stay in `concepts/mochi-card-nook/`, unlinked. The restaurant's real name
  must never appear, not even in file names or URLs.

## Versions

- **v3 (live, 2026-12-09)**: homepage (`index.html`) and the four case studies (`work/<slug>/`) in the editorial system
  built on /sample/: light = warm white `#F4F1E9` + ultramarine `#3449D8`, dark = near-black `#11130F` + acid lime `#C5F36A`;
  Space Grotesk (variable 300–700), Instrument Serif italic accents, JetBrains Mono labels (Google Fonts). Theme key `noah-theme`
  (light/dark, falls back to the system preference). Homepage CSS/JS are inline in index.html; homepage images in `assets/images/home/`.
  Case studies: portfolio chrome (header, footer, theme toggle; `css/cs.css` + `js/cs.js`) around a body themed after each
  project's own site. `css/cs.css` tokens are redefined inside `<main>` by `css/cs-<slug>.css` (light + dark variants), so shared
  parts (facts, scores, before/after, phones, screens + lightbox) take the project's look. Per-project layouts:
  Ganko story-led (washi cream / charcoal / Ganko red, Montserrat; chapters with a red thread), Luumens bento (light grey, white
  rounded cards, coral, Poppins; before/after slider), Voyagaer tabs (deep teal #003d4c / teal #48bda9, thin lowercase Hanken Grotesk
  standing in for Artifakt; `[data-tabs]` built by cs.js, sections read in order without JS), Industmarine drawing sheet (white /
  navy / blue #186090, Source Sans 3 standing in for Myriad Pro; ruled frame with ticks, outlined 4-column cells, blue rules).
  Colours were sampled from Noah's screenshots of the live sites; fonts are close substitutes except where noted. Pages are generated
  by hand-edited HTML now (no build step); keep facts identical to the case-study facts above. Contact form: contact.js + contact.css,
  restyled by the alias tokens at the end of cs.css / inline in index.html (`--pink` etc. map to the accent).
  Logo (Noah, 11 Dec 2026): the Shutter lockup N◐AH (files in `assets/brand/`; the shutter replaces the O, two blades). Header markup is
  inline SVG (`.lgo`, `.lg-n/.lg-s/.lg-a/.lg-h`, CSS in index.html and cs.css): shutter in the accent (`--copper`), letters in the text colour;
  blades settle on load and part on hover. Past 120px the JS only toggles `.brand.is-folded`; CSS does the rest: N, A, H (`.lf-n/.lf-a/.lf-h`)
  slide into the shutter's centre, shrinking and fading (H first), the `.logo__rest` widths collapse (em widths .784 / 1.648), the shutter
  turns half a turn and scales 1.15, then the blades click shut. Unfold reverses (O moves first, letters follow). Offsets are in em from the
  lockup geometry (1 unit = .04em); change them if the letter widths change. Homepage shrinks the brand with `scale`, not font-size
  (a font-size transition restarts the em width transitions every frame).
  Favicon / apple-touch-icon: lime shutter on #11130F. Colophon and 404 (v2) keep the old `noah■` logo.
  Custom cursor (homepage + case studies, fine pointers with motion allowed): `.vc` hides the native cursor everywhere; the
  `.vcur` is the logo's shutter, built by `js/cursor.js` (`NoahCursor.init()` from index.html / cs.js; pages only toggle is-link /
  is-text and call label/clear). One self-stopping rAF loop: the gap tilts to the direction of travel and the blades part with speed
  (`.vcur__tilt` rotate + `--sp`). Click = capture (blades snap shut via registered `--bo`, ring `.vcur__r` expands). Labels = viewfinder
  (`.vcur__vf`: a thin 1.5px split ring, `--vw` wide, turns in from -90°; the label is a solid chip in `--cc` with `--oc` text; the blades hide). Colour by what's under it: #3449D8 on light, #C5F36A on dark, white + difference over media
  (re-checked on pointerover and after scroll). Middle-button scroll (Noah, 11 Dec 2026): middle press + drag, or a middle click then move,
  scrolls by distance from the press point (through `window.lenis.scrollTo(…, { immediate: true })`; the homepage's `html{scroll-behavior:smooth}`
  is off under Lenis, it made every programmatic scroll animate and stutter); the split slides up or down with the direction (`--gy`: both blades are the whole ring,
  clipped above / below the split at 53.75% ± --gy);
  release after a drag, any click or Esc stops; middle-clicks on links keep the browser default.
  More (Noah, 11 Dec 2026, all in cursor.js): ordinary scrolling slides the split from the scroll velocity (the loop stays awake 200 ms
  after the last scroll event); `.ba` sliders turn the O 90° with ‹ › beside it (`.vcur__ar`); `[data-cur-halves]` (the case-study
  lightbox, which now steps through the page's `.shot`s by clicking either half or ←/→) shows ‹ or › inside it (`.vcur__g`); links to
  other origins or target=_blank rotate it to 135° with ↗ inside (`is-ext`); `NoahCursor.busy()` (called by iris.js) spins it until the page
  changes; leaving the window closes the blades and shrinks it; idle 2.5 s parts the blades, 8 s fades it (`is-idle` / `is-asleep`);
  Tab shows `.vfocus`, a split frame that travels to the focused element (native outline hidden under `html.kbf`; pointer movement ends it);
  touch screens get a small shutter tap flash (`.vtap`) instead of a cursor. Over a link or button whose text is close to the
  cursor's colour (rgb distance < 110) the cursor takes the ink for that ground instead (`is-clash`, `--ic`: #11130F on light, #F4F1E9 on dark). CSS inline in index.html and in cs.css (identical blocks). Reduced motion or no GSAP
  keeps the native cursor.
  Text selection (`::selection`, index.html + cs.css): lime #C5F36A with #11130F text in dark, ultramarine #3449D8 with #F4F1E9 in light.
  Section dots (Noah, 11 Dec 2026; `js/dots.js`, CSS in index.html + cs.css): on fine pointers at 1024px+ the scrollbar is hidden
  (`html.sdots-on`) and a column of dots down the right edge stands in, one per `[data-dot="Name"]` (homepage: Intro, the four projects, Evnergy,
  Services, Concepts, Experience, Contact; case studies: Intro + their sections + Next; concepts: Intro, Featured, More, About, Next).
  The current one becomes an accent pill and shows its name while scrolling (`.is-moving`, 1.2 s); hover shows all names; click scrolls
  there via Lenis (Voyagaer's closed tab panels open through their tab first; closed panels never count as current). New pages: add
  `data-dot` to their sections and the dots.js tag.
  Navigation bar (Noah, 11 Dec 2026; `js/navbar.js`, `header.masthead.hb`, CSS block in index.html + cs.css): at the top a studio bar
  (logo left; links in an outlined capsule in the middle, no slashes; `.hb-clock` "Singapore HH:MM" with a pulsing accent dot and the
  accent "Start a project →" button `.hb-cta` on the right, which opens the project form via data-pf-open). Past 120px at 1024px+
  (`.hb-cap`) it condenses into one floating capsule: navbar.js measures offsets and sets `--hb-b/--hb-n/--hb-r` (translateX for
  logo, links, right group) and `--hb-l/--hb-w` (the `.hb-bg` capsule); the clock fades; the bar background is dropped. Link text rolls
  into an accent copy on hover (`.hb-t` / `.hb-t2`, wrapped by navbar.js); the accent `.hb-pill` slides to the link with `.is-active`
  (homepage: the section script; case studies: Work; concepts: Concepts). Homepage links: Work, Services, Concepts, Experience, Résumé ↗
  (Contact is the button; case studies and concepts have the same five). In the capsule `.hb-right` ignores pointer events (only the button takes them): its box, where the faded clock was, covered Résumé. In the capsule, hovering the logo no longer reopens the lockup (fold JS: `!held || capW.matches`). Below 1024px: links hidden, button + (homepage) the Menu pill; the clock hides below 1180px.
  Project previews (Noah, 11 Dec 2026): `previews/<slug>/` hold copies of the real homepages built from the Elementor/HTML code Noah
  supplied (noindex; assets self-hosted in `previews/<slug>/assets/`, images WebP; licensed fonts swapped for the case-study stand-ins:
  Luumens Aptos/Archia → Poppins; links and forms inert; a "Preview copy · built by Noah" chip only when opened directly; phone numbers and
  emails removed). Homepage: `.project[data-live]` loads the copy into the primary plate on hover (1440×900 scaled, made once, `.pj-live`
  chip), like the concept posters. All four with code are live: Luumens, Voyagaer, Industmarine (primary plate = the spec plate), and
  Evnergy (Noah, 11 Dec 2026: in progress, not live; `.project--evnergy.pj-ip` card after Industmarine with "Status // In progress · Not
  live", still `assets/images/home/evnergy(-800).webp` captured from the copy, no case-study link, dot "Evnergy"). Fonts: Voyagaer
  Artifakt/Aptos → Hanken Grotesk, Industmarine Myriad Pro → Source Sans 3, Evnergy Poppins self-hosted. Videos re-encoded to 1280w
  H.264 CRF 30 (1.3–1.8 MB). Industmarine: phone/fax/email removed; region-map.jpg and services.jpg don't exist under those names on the
  server, so offshore-1 / industrial-1 stand in. Ganko: no code (GoDaddy), screenshot only. Builder scripts live in /tmp (not in repo).
  The iframe is 1440 wide and as tall as the plate's own proportion (1440 × plateH/plateW), so each page sits whole in its frame
  (Voyagaer's 2.35:1 plate included); the `.pj-live` tag sits bottom-right. Scrollbars are hidden inside every preview iframe (project
  copies, concept posters, the concepts-page hover preview): the parent injects a scrollbar-hiding style on load (same origin), and
  the copies also hide it themselves when framed. Luumens's copy has the live site's header bar (logo + Products, Solutions, Currents,
  Discover, Find Us), since the Elementor code Noah sent is the page body only.
  Iris page change (`js/iris.js`, v3 pages, motion allowed): internal link clicks grow the accent from the pointer to cover the screen;
  sessionStorage `noah-iris` + the head snippet (`html.iris-in::after`) keep the cover at first paint, then the page opens out of the
  header shutter (mask hole on registered `--ir`). Skips hash links, new tabs, `[data-pf-open]`, `[data-no-iris]`, files and
  defaultPrevented clicks (the concepts viewer). Only v3 targets get the arrival flag. New v3 pages need the head snippet + both scripts.
  Still in the v2 design: /colophon/, /404.html (base.css/site.css).
- **v2**: the peach / deep teal / apricot design, kept on branch `v2`. Its notes below (Design system (v2), hero, travelling stop,
  page transitions, gallery engine) describe that branch and the pages still on it.
- **v1**: the previous site (Darkroom / Daylight, mint accent) is kept on branch `v1`. To revert the live
  site, reset `main` to `v2` or `v1` (or redeploy that commit from Cloudflare Pages → Deployments). Never delete `v1` or `v2`.
- /sample/ (noindex, unlinked) keeps the working copy of the v3 homepage and the three Luumens layout options (`/sample/work/luumens/a|b|c/`).

## Stack and conventions

- Static HTML/CSS/JS, no build step, no modules. GSAP 3.15.1 (jsdelivr `npm/gsap@3.15.1/dist/`, all plugins free) + Lenis 1.1.13.
  Plugins per page: homepage ScrollTrigger + SplitText (`splitChars` in base.js) + MorphSVGPlugin (dot.js marks);
  case studies and /concepts/ Flip (gallery.js detail view); Industmarine DrawSVGPlugin (case.js `[data-dim]` dimension line);
  colophon ScrollTrigger. The concept homepages in `concepts/<slug>/` keep their own GSAP 3.12.5 tags; leave them.
- Native motion: inner-page footer rise runs on a CSS scroll-driven `view()` timeline where supported (`.nx-sd`, JS fallback);
  The Other Side's world-to-world switch uses the View Transitions API (`viewSwap` in app.js, `.os-vt` in shared.css).
- All paths are absolute (`/css/…`, `/assets/…`), so every page works at any depth (404 included).
- CSS: `css/base.css` (fonts, tokens, resets), `css/home.css` (homepage), `css/site.css` (inner pages),
  `css/contact.css` (project form).
- JS: `js/base.js` (homepage Lenis + helpers), `js/home.js` (homepage), `js/theme.js` (theme + blinds; also the inner-page footer slide-up, styles at the end of `css/site.css`),
  `js/gallery.js` (gallery engine: coverflow, fan, stack, helix, grid, staircase, list + detail view),
  `js/case.js` (case-study galleries; each page lists its screens in `<script type="application/json" id="screens">`),
  `js/concepts.js`, `js/colophon.js`, `js/contact.js` (project form), `js/dot.js` (period portal).
- Travelling full stop (homepage, `js/home.js`, styles at the end of `css/home.css`): one `.stop` button travels to the
  full stop of the current section's title (`.case__title .dotp`, `.h2s .dotp`, `.press .sq`), docks at the end of the
  nav status line (`.tw-caret`) while you read, and at the wordmark dot at the top; it opens `#stop-index`, a list of
  sections. Titles it isn't at show an outlined stop (`.has-stop .dotp .dotp__sq`). Replaced the rail and progress ticks.
  The old world marks (Fable/Neon/Hollow) are kept, unloaded, in `js/dot-worlds.js`. On the hero the stop belongs to the cube
  (the button hides until the cube's stop has landed in INTENTION).
- Hero (homepage, `.hx`, `css/hero.css` + `js/hero.js`, Noah's 1:1 of the Gemini render; hero rules were relaxed for it):
  Newsreader serif headline (self-hosted `newsreader.woff2`), glass cube with the full stop suspended in it, three project
  windows wired to the cube, Selected Work strip. Hero is dark in both themes. The 3D (`js/cube.js`, ES module, three.js r170
  via the importmap in index.html) loads after `load` + idle on capable devices only (WebGL2, 4+ GB, 4+ cores, no Save-Data;
  `?cube=1` forces it); everyone else keeps the still `assets/images/hero-cube.webp`. Never remove the still. On scroll the
  stop flies out (`.hx-fly`) and lands as INTENTION's full stop (`#slot`). Selection state: `window.__cube` / `.hx[data-sel]`.
- Page transitions (`js/transition.js`, every page, styles at the end of `css/base.css`): an internal link click grows an
  apricot square from the pointer to cover the screen, then navigates (sessionStorage `stop-go`); the next page's head
  script adds `.stop-arrive` and the square shrinks into that page's full stop (`[data-stop-target]`, `.head h1 i`, `#slot`,
  `.logo i`…). Reduced motion: plain links. Any new page needs the head script and the transition.js tag.
- Case-study travelling stop (`js/stop.js`, styles in `css/site.css`): every section h2 gets an outlined `.cs-slot`; one
  `.cs-stop` square travels to the section you're reading, waits on the wordmark dot otherwise, and opens a section list.
- 404: the full stop is missing (outlined) and drops in.
- Case-study exhibits: each case study has a `.sec.ex` section (its proudest part, large) with a Blueprint switch
  (`[data-bp]` JSON in image pixels: grid lines, labelled boxes, notes; built by `js/case.js`, styles at the end of
  `css/site.css`). Labels must be true to the build: Industmarine's come from its saved stylesheet (Myriad Pro; rail ·
  4 columns · rail; breakpoints 1023/639, widening at 1680/2200). State is shared across case studies (localStorage `noah-blueprint`).
- Per-project compositions (`<body class="cs cs--<slug>">`, styles near the end of `css/site.css`): Ganko story-led (exhibit
  first, decisions as chapter rows); Luumens bento (exhibit first, `.cols` as cards); Voyagaer tabs (`[data-tabs]` wrapper,
  each section's `data-tab` becomes a tab, built in `js/case.js`; without JS the sections read in order); Industmarine a drawing
  sheet (ruled frame with ticks, outlined cells).
- Phone screenshots (`assets/images/<slug>-phone-*.webp`, 780×1688, Noah's captures of the live sites): two per case study in
  the Hard part section (`.hard` / `.hard__pair`, end of `css/site.css`) on Ganko, Luumens and Industmarine. Voyagaer has none yet.
- Measured proof (Outcome sections): Google PageSpeed Insights mobile on the live sites, 30 Nov 2026, from Noah:
  Ganko 97/91/96/92 (Core Web Vitals passed on real-visitor data), Industmarine 96/100/96/92, Luumens 99/96/100/100.
  Re-measure before changing them; never round up.
- Pages: `/`, `/work/{ganko,luumens,voyagaer,industmarine}/`, `/concepts/` (+ the concept homepages,
  self-contained), `/colophon/`, `/404.html`. Case studies run 01 / 04 Ganko → Luumens → Voyagaer →
  Industmarine; the homepage deck (`WORK` in `js/home.js`) and the "Next project" footers follow that order.
- Contact: any `[data-pf-open]` link opens the form in place (base.js's Lenis anchor scroll skips them), which `js/contact.js` builds on the page. It posts to
  `functions/api/contact.js` (Turnstile + Resend). Field names must match the function.
- Images are WebP. `_headers` sets caching (CSS/JS always revalidate) and security headers.
- Every repo file deploys. `functions/_middleware.js` returns the 404 page for working files
  (CLAUDE.md, READMEs, .gitignore); `_routes.json` limits which paths run functions. Add any new
  function route (e.g. `/api/*`) and any new private file to both.
- Search: titles name "Noah Zaw Min Htut"; Person/WebSite JSON-LD on the homepage; canonical
  URLs on every page; update `sitemap.xml` lastmod when pages change.

## The Other Side (switched off: `_redirects` sends /other-side/ to the homepage)

- Self-contained page in `other-side/` (own css/js/fonts/assets, absolute paths, no GSAP/Lenis): a selector and three
  worlds on hash routes (#fable, #neon, #hollow). The Fable: Little Rösti, Common Table, Crumb & Kin. Neon District:
  Pixel Pull + build notes. The Hollow: three studies made for the page + an honest "opening" note. No invented projects.
- Neon building: `other-side/js/district.js` (ES module, Three.js r170 self-hosted in `other-side/vendor/`), loaded by app.js
  when Neon opens and WebGL2 exists; GLSL floor material; talks to app.js via `data-on` and `floor` events; CSS floors are the fallback.
  Its entrance is a Theatre.js sequence (`district.theatre.js`, state JSON inline; `vendor/theatre-core.mjs` is an esbuild ESM bundle
  of @theatre/core 0.7.2). `/other-side/?studio#neon` loads `vendor/theatre-studio.mjs` (core + studio in one bundle) to edit it.
- Hollow Study 3 "Ink": `other-side/js/ink.js`, raw WebGL2 fragment shader (exported `FRAG` is shown on the page).
- Screens in `other-side/assets/` are captures of the anonymised concept builds; each project links to `/concepts/<slug>/`.
- Portal handshake kept: reads `os-from` on arrival, writes `os-return` on "Back to the portfolio" / Esc on the selector.
- Switched off 2026-11-30 so the main site can be refined first. The homepage periods are decorative `span.dotp`
  (marks still cycle; no link, no tag). To bring it back: delete `_redirects` lines, turn the spans back into
  `<a class="dotp" href="/other-side/" aria-label="To the other side">`, re-add it to sitemap.xml.

## Pitfalls already hit (don't repeat)

- The Ganko pin (`stageIn` / `stageOut` / `total` and `end: '+=160%'` in `js/home.js`) keeps its last stage
  on screen; don't add an exit or the section ends on an empty screen.
- The hero headline is measured at its resting width (`fit()` includes margins); measure after fonts load.
- Industmarine screenshots: hero, catalogue and drawer are real captures of the live site (lowercase headings, 30 Nov 2026);
  the other five screens and the menu are renders of saved pages (those parts use line drawings, no photos). The hero Blueprint
  lines match the capture; re-check them if the hero image is replaced.
- Homepage performance: never read layout (getBoundingClientRect, scrollHeight, scrollY) after writing
  styles in a ticker or scroll handler. Use `sy()` (Lenis scroll), cached measurements refreshed on
  ScrollTrigger refresh, and transforms only for anything that moves every frame (the reel flyer).
  Videos play only while on screen. No backdrop-filter on moving elements.
- Intro (homepage, first visit per session, motion allowed, `intro()` at the end of `js/hero.js`): the full stop appears
  mid-screen and drops into the cube while the cube fades in. Text is never hidden (LCP). The old loader was removed (git history).
- The nav links hide below 1024px (homepage shows the Menu pill there); the clock hides below 1180px.
- Test scripts must not write files into the repo.
- Homepage Lighthouse (11 Dec 2026, local run, simulated mobile, fonts served locally): mobile 66–74, desktop 94–98; case studies
  94–99, concepts 95–96; CLS 0. Mobile is held back by Lantern counting the hero images, fonts and the large inline document before
  first paint (observed FCP/LCP ≈ 0.33 s unthrottled). Homepage fonts are self-hosted (`assets/fonts/space-grotesk.woff2`,
  `instrument-serif-italic.woff2`, `jetbrains-mono.woff2`, Fontsource latin subsets, OFL) with metric-matched fallbacks
  ('SG Fallback', 'IS Fallback'); keep them, the Google swap caused CLS 0.16. On phones (≤760px) the hero text is never hidden or
  split (it is the LCP); only the frame and screenshots animate. The motion setup is async with `yieldTask()` between sections
  (phones yield right after the intro; desktop keeps the hero→work pin in the first task).
- (v2 note) Homepage load performance (Lighthouse mobile 95–98): home.js setup is split with `await yieldTask()` between
  sections (services, case, deck, timeline, closing reveals). Keep the hero, nav, loader and hero→case pin in the
  first task (moving the pin later caused layout shift). The loader never hides `.hero__intro` (only moves it),
  so the lede counts as the first paint (LCP). Large images on the homepage have `-800.webp` versions with srcset;
  add one for any new large image. `contact.css` loads non-blocking (media=print swap) on every page.

## Testing before pushing

- Serve locally: `python3 -m http.server 8766` in the repo root.
- Playwright (Chromium is preinstalled). Route the CDN scripts to local copies of the same
  versions if the CDNs are unreachable.
- Check 2560, 1920, 1440, 1280, 1024 (touch), 820 (touch), 390 and 360; both themes; reduced
  motion. Look for console errors, horizontal overflow (`scrollWidth - innerWidth`), nav
  collisions, and compare screenshots scrolling down vs up for scroll-driven work.
- `node --check` every changed JS file.
