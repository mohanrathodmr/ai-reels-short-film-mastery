# DESIGN.md — AI Reels & Short Film Mastery

## Identity
Dark cinematic black + gold. Mythology film-poster feel, premium course product page.
UG logo only; no personal photo.

## Tokens
- Background: #070605 / #0d0b08, panel #12100b
- Gold: #d4af37, light gold #f0d98c, deep gold #9a7b24
- Ink: #f5eedd, muted #b8ab8d
- Lines: rgba(212,175,55,.22)

## Type
- Display: Cinzel (headlines), Cormorant Garamond italic accents
- Body: Manrope; Hindi/Marathi: Mukta + Tiro Devanagari Hindi
- Hero clamp(3.2rem, 10vw, 7.2rem)

## Motion
- Scroll reveal (.rv, IntersectionObserver), marquee, gold shine
- Anime.js stagger on outcome/step/who cards, CDN with fallback
- prefers-reduced-motion respected

## Rules
- No fake reviews, students, income or viral guarantees
- Wording: teaches which free tools he uses; does not give tools
- Sales: DM "COURSE" to @ungraduate_aistudio, ₹299, payment details in DM
- Language toggle English/Hinglish/Hindi/Marathi must keep working
- Reels: preload="metadata", posters, lazy images, compressed WebP
- Assets ship via assets-src/*.b64 decoded by build.mjs into dist/assets
