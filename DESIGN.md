# DESIGN.md — AI Reels & Short Film Mastery

## Identity
Midnight cinematic product page in Mohan's reference style (earbuds/Porsche/HUMAN NEXT
references): huge mixed typography, one bold accent system, cinematic hero visual.
UG gold logo in About/Mentor section (logo-ug-gold.webp); nav/footer small logo.
No personal photo.

## Tokens
- Background: midnight black #030407 / #06090f, panel #0a0e16
- Accent: acid lime #D4FF24 (primary CTA/highlights), electric cobalt #1558C9 (secondary)
- Gold only in UG logo/character imagery as brand nod
- Ink: #f4f7ff, muted #a9b4c8

## Type
- Display: Archivo 800/900 + Cinzel, Cormorant Garamond italic accent words
- Body: Manrope; Hindi/Marathi: Mukta + Tiro Devanagari Hindi
- Hero clamp up to 7.2rem

## Motion (21 Design Sites patterns, recreated original)
- Anime.js (MIT, CDN + fallback) stagger on outcome/step/who cards
- Magic UI-style spotlight hover on cards, Aceternity-style border beam on price card,
  React Bits-style marquee + animated headline word, magnetic primary CTA (fine pointer)
- Scroll progress bar (cobalt→lime), scroll reveal (.rv, IntersectionObserver)
- prefers-reduced-motion respected everywhere

## Rules
- No fake reviews, students, income or viral guarantees
- Wording: teaches which free tools he uses; does not give tools
- Sales: DM "COURSE" to @ungraduate_aistudio, ₹299, payment details in DM
- Language toggle English/Hinglish/Hindi/Marathi must keep working
- Reels: preload="metadata", posters, lazy images, compressed WebP
- Assets ship via assets-src/*.b64 decoded by build.mjs into dist/assets
- New asset filenames on change (immutable cache headers)

## Clean premium pass (2026-12-26)
Removed marquee, duplicate outcomes section, spotlight/beam/scroll-progress/magnetic/Anime.js overload, floating hero cards.
Order: Hero (what/for whom/₹299/DM CTA) → reels proof → 6 modules → sheets+bonuses (what you get) → tools/who → about → price + 3 join steps → FAQ → final CTA.
One primary CTA everywhere: DM 'COURSE' — ₹299 (ig.me/m/ungraduate_aistudio). Gold UG logo in nav, about, footer, favicon.
Calmer midnight/acid-lime/cobalt, flat cards, generous spacing, readable type.

Sheet protection (2026-12-26): public sheets are 480px watermarked previews (img-31..38-preview.webp); the old img-31..38.webp names serve the same watermarked preview so cached URLs never expose clean originals. Clean originals are not in this repo/site.
