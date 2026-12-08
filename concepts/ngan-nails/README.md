# NGÂN NAILS — sample homepage

Single-page homepage sample for a nail and head spa salon. Static, no build: HTML + CSS + JS,
GSAP 3.15.1 + ScrollTrigger and Lenis 1.1.13 from jsdelivr.

- `css/` fonts (self-hosted Noto Serif Display + Be Vietnam Pro, Vietnamese subsets), base, page styles
- `js/config.js` booking link, address, hours, phone, email and socials (placeholders)
- `js/core.js` menu, current-section links, accordion, lookbook viewer, smooth scroll
- `js/signature.js` before/after spotlight on the hero photo (set `data-before` on `.hero__main` to the salon's matched
  before shot), pinned Sanctuary scene (desktop), halftone lookbook (photos need CORS)
- `js/scrollbar.js` desktop scrollbar: a rail of polish swatches, one per section; the current one becomes a nail and its manicure is drawn on
- `js/main.js` headline and wordmark fit, letter-by-letter hero intro, Vietnamese→English service name roll,
  menu photo preview, scroll-read paragraph, scroll reveals; `js/core.js` also grows lookbook photos into the viewer

Prices, hours and contact details are placeholders. Photography is hotlinked from Unsplash and
temporary: replace with the salon's own images (WebP, with -800 versions) before launch.
