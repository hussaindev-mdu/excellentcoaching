# Excellent NEET & IAS Academy

## Direction
After the dark hero, the site turns into a bright, confident editorial layout: large type, real photographs, generous space and precise alignment. It uses no card grids.

## Colour
- Section grounds are paper #f7f4ed or white #ffffff. Navy #0b121e is used only for the hero, the enquiry/form band and the footer. There is no beige band.
- Ink is #17202e. Secondary text is #474e5b, which passes 7:1 on paper and white.
- Brass is reserved for small details: active states, thin rules (#b08a52) and main buttons. On paper and white, use deep brass #735021 (white text on it reads 7.2:1; hover #5c3f17). Gold #e3b768 is used only on navy.

## Type
- Headings use Literata 500, with letter-spacing no tighter than -0.015em. Body and interface text use Hanken Grotesk 400/600/700, with an 18px body.
- No heading carries a gold or italic accent word. The only exception is the hero, which keeps its brass "Dream." and its Literata 600 headline at -0.035em.

## Grid and spacing
- One 12-column grid, 1240px wide (`.wrap`, 24px gutters), with the same left edge in every section.
- Section spacing is 72px on mobile and 128px on desktop (`clamp(72px, 10vw, 128px)`).
- The batch photograph is the one deliberate full-bleed element.

## Header
- The header sits on the same 1240px grid as the content.
- Brand: a 52px logo (44px on phones), then "Excellent" in Literata 24px over "NEET & IAS ACADEMY" in 11px Hanken, spaced at 0.16em. The link's accessible name is the full academy name.
- Home, at the top: 92px tall and transparent over a soft navy gradient, with no border. After scrolling it becomes a 68px solid navy bar with a brass hairline at 25% opacity. The shrink is done with transforms only: the bar moves up 24px and its contents move down 12px. Every other page has a sticky 68px navy bar.
- Links are 16px Hanken 500 at 0.02em. A 1px gold underline draws left to right on hover and stays under the current page.
- "Book a free demo" is a 44px gold button whose arrow moves 4px on hover.
- Courses menu:
  - A navy panel on the grid, with the 11 courses in three columns of Literata 24px, each with a one-line description (aria-hidden, so each link's name stays exactly the course name).
  - The right column holds "Not sure which course?", the phone number, WhatsApp and "All courses".
  - It stays a `<details>` element. It opens on hover (mouse only), click or Enter, and Escape closes it and returns focus to "Courses". It opens in 250ms with a short stagger.
- Mobile:
  - A 68px header with the logo, the name and a two-line icon that becomes a cross.
  - The full-screen navy menu has 32px links that rise in one by one, with Call and WhatsApp buttons at the bottom.
  - The page behind it can't scroll, and Tab stays inside the menu.

## Home, in order
1. **Hero:** approved, unchanged.
2. **Course finder (paper):**
   - Desktop: columns 1–5 list all 11 courses as 34px Literata links with thin dividers. Columns 7–12 hold a sticky detail panel showing a one-sentence summary, programmes offered, subjects, a "View course" button and an "Enquire" link.
   - NEET is selected first. Hover never changes the selection, only a pointer click or keyboard focus does. A second click on the selected course, or Enter, opens its page. Changes use a short masked fade.
   - All 11 detail panels share one grid cell, so the panel's height never changes.
   - The finder sits on one paper surface with no second tone. The selected row is marked by ink text, its arrow and the brass line beneath it. A thin vertical rule separates the list from the detail panel, which holds the name, a brass "N programmes · N subjects" line, the summary in ink, and the programmes and subjects as 18px ink lists with brass bullets.
   - Below 1024px the list becomes a native exclusive `<details name>` accordion, so one item is open at a time even without JS.
   - Every course is a real link in the pre-rendered HTML.
3. **How students prepare (white):**
   - Learn, Practise, Test and Improve sit in one row with large numerals (no circles or boxes), joined by a thin brass line that draws in once.
   - Tablet: a 2×2 grid with a rule under each numeral. Mobile: a vertical line.
4. **NEET 2026 batch (white):**
   - The real photo runs full width, cropped 125px from the top to remove its printed title, with no head cut (`batch-800/1412.webp`).
   - It is capped at 640px high and anchored to the top.
   - The HTML caption reads "NEET 2026 batch, Tirupattur". Below it, one row shows the final values: 11 Courses, 25+ Faculty members, 1000+ Students. There is no counter animation.
5. **CEO (paper):**
   - A 4:5 portrait sits in columns 1–5, in natural colour, from `ceo.jpeg` (`ceo-400/612.webp`) and never shown larger than 612px.
   - Columns 7–12 hold the quote "Competitive examinations require more than memorising lessons." set large, then the rest of the message as body text, then name, role and "About the academy".
6. **Book a free demo (navy):**
   - Left: heading and text, then phone, WhatsApp and address as plain text rows. Right: the form.
   - The course field and the submit button are full width. There is no duplicate call link inside the form.
   - On mobile the order is copy, form, rows.
7. **Visit us (white):** address and a "Get directions" button on the left; phone, WhatsApp and email rows on the right. No map embed on any page (see CLIENT-TODO.md).

## Inner pages
- Page header:
  - 420–460px tall on desktop over `hero-desktop-poster.webp`, drawn at least 1440px wide, anchored right and shifted up 6%. This keeps the cap, pen and certificate on the right and the watermark out of frame. A navy gradient on the left carries the text.
  - Phones: about 300px over `hero-mobile-poster.webp` at 30% strength, with a brass bottom line. Course pages run taller because of their two buttons.
  - Content: breadcrumb, a large title, one short sentence, buttons on course pages only, and on course pages a single line "N programmes · subjects". There is no facts card.
- Course pages:
  - A sticky side menu (Overview, Programmes, Subjects, Teaching, FAQ, Enquire) whose brass marker follows the section being read.
  - One reading column of spacious ruled lists, then the navy enquiry band and related courses.
  - On phones the menu is a horizontal row that sticks under the header.
- /courses/: a plain list (name, one line, arrow) with no group titles.
- About: CEO, batch photo, then mission, vision and values as rows.
- Faculty: departments as rows, then the four steps.
- Results: batch photo, then the progress rows and an enquiry button.
- Unpublished results and testimonials stay hidden.

## Components
- Buttons are 48px tall (52px in forms) with a 3px radius: deep brass on light grounds, gold on navy.
- Lists use 1px rules (#d9d0bf); section heads may use a brass rule.
- The WhatsApp float is a 60px WhatsApp-green (#25d366) circle with the white mark. On hover it turns teal (#128c7e) and expands to "Chat on WhatsApp". On phones it sits above the action bar.

## Motion
Character: calm, smooth and precise. Ease-out curves (power3.out / cubic-bezier(.16,1,.3,1)), 250–900ms, with no bounce, spin or flash. Only transform, opacity and clip-path are animated. The journey line scales through a CSS variable.

- **Stack:**
  - CSS handles entrances that must not wait for JavaScript: the hero lines, inner-page titles, menus, hover states and the finder's detail changes.
  - GSAP 3.15 with ScrollTrigger and SplitText handles scroll work, in `app/motion/motion.ts`. It is imported only after `load` and an idle callback, so it never touches LCP. It is rebuilt on every route.
  - Normal browser scrolling: no smooth-scroll library.
- **Safety:**
  - Content is complete in the pre-rendered HTML. A one-time entrance only hides an element that is still below 85% of the viewport when motion starts, so nothing goes blank after a fast scroll, an anchor jump or Back.
  - `gsap.matchMedia` reverts every tween, ScrollTrigger and SplitText on route change. Positions refresh after fonts and late images load.
  - Pinned sections sit inside React-owned `.pin-host` wrappers, so GSAP's pin wrapper never breaks React's unmount.
- **Reduced motion:** no pinning, scrubbing, parallax or slides. Everything shows its final state.
- **Under 768px:** nothing follows the scroll: no pinning, scrubbing, scaling, parallax, clip-path reveals or SplitText. Phones get only short one-time rises (the journey line draws once), and the finder drops its large shadow.
- **Home:**
  1. Hero lines slide up from behind masks on load, then the sentence and buttons, all within 1.2s.
  2. On desktop the hero is pinned for one screen. The paper course finder slides over it while the video scales from 1 to 1.08 and the text rises and fades. When the finder covers the hero, the hero gets a `hero:covered` event and the video pauses.
  3. Finder: names rise with a 40ms stagger and the dividers draw across. One brass marker slides between rows. The detail panel changes with a masked title slide and a short list stagger, under 350ms.
  4. Steps: on desktop the section is pinned for one screen and the brass line draws across, each step going from 25% to full opacity as the line reaches it. On tablet and phones there is no pin, and phones use a vertical line.
  5. Batch photo: it starts at content width with 8px corners (scale and clip-path, so no head is ever cut) and opens to full width. The caption and facts stay against its lower edge, then the photo drifts 12px inside its frame.
  6. Facts: 11, 25+ and 1000+ rise whole from behind masks, with no counting.
  7. CEO: the portrait is uncovered from bottom to top, and the quote darkens word by word with scroll.
  8. Form band: the heading and rows rise, then the form panel. Fields show a brass focus line.
  9. Footer: the columns rise once.
- **Everywhere:**
  - A 250ms view-transition crossfade between pages, with a normal page change where unsupported.
  - Inner-page backgrounds drift 48px on scroll, and their titles slide up once.
  - FAQs and accordions ease open.
  - The WhatsApp button pulses once after 6 seconds, then stays still.

## Interaction
- Controls are at least 44px, focus is always visible, and transitions are quiet and short.
- Phones play `hero-mobile-720.mp4`, a 720p copy of the portrait clip with the watermark mask baked into its frames (0.7 MB, no per-frame CSS mask). The 1080p original stays in `public/media`. No video on Save-Data or 2G.
- The hero loops its clips muted, stops when out of view and respects a manual pause. A first-frame poster is shown for reduced motion, data saving or blocked autoplay.
