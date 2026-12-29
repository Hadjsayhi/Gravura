# GRAVURA v2
Development scaffold — not the approved final visual implementation.
Next.js App Router, React, TypeScript, SCSS. Node.js 22+.
Run npm ci, npm run dev; verify with npm run typecheck and npm run build.
Routes: / redirects to /en; /en and /el each have about and contact.
Existing HTML/CSS/JS and img assets are retained unchanged in this branch.
No final media, email or deployment yet. Language links currently go to locale home.
Dependency lockfile committed; CI uses npm ci.
Design: Cinematic First, Analog Ivory, Bodoni Moda + Inter, centered portrait video desktop, fullscreen portrait mobile.
Greek display glyphs use serif fallback where Bodoni Moda lacks coverage; visual approval pending.
Design system: shared color, spacing, typography, breakpoint and motion tokens. Reduced motion supported.
No commerce, CMS or backend.

## Motion design — approved Hybrid A + B
Home cinematic film fade, editorial scroll reveals; About soft reveals; Contact soft entry; navigation hover transitions. Native CSS and IntersectionObserver only. Content remains visible without JavaScript; reduced-motion disables effects. Route entries animate independently, without blocking navigation. Live preview: https://gravura-preview.netlify.app (gravura-v2). Visual review pending.

## Responsive refinement
CSS refinements for narrow phones (320–479px), tablets (768–1023px), laptops and wide desktops. Desktop campaign retains 9:16 geometry; short landscape screens use a minimum hero height. Mobile remains full-width with cover cropping. Touch controls, grid shrink behavior, Greek contact headline and footer wrapping improved. Browser/device validation pending; no additional dependencies or hosting changes.

## Performance & media — first pass
Original assets retained byte-for-byte. Hero uses preload none, skips automatic playback when reduced motion or supported Save-Data preference is active, and uses the smaller original campaign 002 rather than the 31.84 MB legacy video on error. Manual playback remains available. No image transcoding or paid image service enabled. Browser network and visual measurements pending. Phase 04 implementation and CI passed (run 49874155891); visual QA remains open.

## Lossless media
Production prebuild generates four WebP derivatives using the already locked Next.js sharp dependency, retains PNG originals, and checks decoded RGBA pixel equality before build. Picture sources retain PNG compatibility. MP4 originals remain unchanged; H.264/AAC already used. No paid image transformation service. Build logs provide actual byte counts.

## SEO and accessibility
Build #13 verified lossless pixels: 3052993 -> 1737004 bytes. Localized page metadata, canonical and hreflang, social previews using authentic imagery, sitemap and robots routes. Preview intentionally noindex until final launch; robots permits crawling so noindex can be read. Final domain and indexing approval pending. Skip target focusable, video controls labeled. Manual accessibility and browser audits pending.

## Approved redesign — implementation pass 1
Cinematic Identity across Home, Lookbook, About and Contact; Hybrid Editorial & Collection for Lookbook. Eight desktop/mobile mockups approved. Added bilingual Lookbook routes, navigation, Home link and metadata/sitemap integration. Existing authentic media used temporarily while new source ZIP derivatives are prepared. Final logo, new media, full layout matching and browser QA remain pending. No commerce or new dependencies. Do not enable preview hosting or paid services.

## Approved assets integration
All 14 uploaded assets organized in public/gravura using original Git blobs. Authentic logo, campaign stills, collection and community photos integrated across the redesigned dark Home, Lookbook and About. Founder story adapted bilingually. New video files not yet supplied to repository; still hero intentionally temporary. Contact uses shared dark shell and logo. Browser visual QA pending.

## Collection refinement
Restored original campaign video above new editorial stills. Renamed Lookbook to Collection with legacy redirect, bilingual metadata, categorized gallery and native fullscreen-style modal with keyboard navigation. Contact header logo trial Soft Lilac. Gallery uses all 13 uploaded derivatives; additional original photos and separate brand symbol still require asset transfer. No new dependencies.

## Collection layout revision
Lilac vector wordmark on all pages; three-image editorial collage followed by aligned 3:4 cards, category filters and scoped photo viewers. Currently one verified product photo per category; additional product-specific shots must be uploaded and grouped before multi-angle viewing is complete.
