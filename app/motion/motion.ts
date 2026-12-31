/*
 * Scroll motion for the whole site, built on GSAP ScrollTrigger and SplitText.
 *
 * Rules this file keeps:
 * - It is loaded only after the hero is ready, so it never competes with the first paint.
 * - Content is complete and visible before it runs. A one-time entrance only hides an element
 *   that is still below the fold at start-up; anything already on screen or passed stays as it is.
 * - Only transform, opacity and clip-path are animated (the journey line scales through a CSS variable).
 * - prefers-reduced-motion: nothing here runs; pages show their final state.
 * - Under 768px there is nothing scroll-linked at all: no pinning, scrubbing, scaling, parallax or
 *   SplitText. Phones get only short one-time rises (transform and opacity), so scrolling stays native.
 * - The returned cleanup reverts every tween, ScrollTrigger and SplitText made here.
 */
import type { gsap as GsapType } from "gsap";

type Gsap = typeof GsapType;
type Kit = { gsap: Gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger; SplitText: typeof import("gsap/SplitText").SplitText };

let kit: Promise<Kit> | undefined;

function loadKit() {
  kit ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]).then(([core, scroll, split]) => {
    core.gsap.registerPlugin(scroll.ScrollTrigger, split.SplitText);
    scroll.ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap: core.gsap, ScrollTrigger: scroll.ScrollTrigger, SplitText: split.SplitText };
  });
  return kit;
}

const EASE = "power3.out";
const ENTRY = 0.85; // a one-time entrance starts when the element's top reaches 85% of the viewport

/** Tell the hero whether the course finder fully covers it, so the video can pause. */
const heroCovered = (covered: boolean) => window.dispatchEvent(new CustomEvent("hero:covered", { detail: covered }));

export async function startMotion(): Promise<() => void> {
  const { gsap, ScrollTrigger, SplitText } = await loadKit();
  const all = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];
  const one = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
  const below = (element: Element | null) => !!element && element.getBoundingClientRect().top > innerHeight * ENTRY;

  /** One-time fade and 16px rise, only for content that has not been seen yet. */
  const rise = (trigger: Element | null, targets: gsap.TweenTarget, vars: gsap.TweenVars = {}) => {
    if (!trigger || !below(trigger)) return;
    gsap.from(targets, {
      y: 16, opacity: 0, duration: .7, ease: EASE, stagger: .06, ...vars,
      scrollTrigger: { trigger, start: `top ${ENTRY * 100}%`, once: true },
    });
  };

  const mm = gsap.matchMedia();
  mm.add({
    motion: "(prefers-reduced-motion: no-preference)",
    wide: "(min-width: 768px)",
    desktop: "(min-width: 1024px)",
  }, context => {
    const { motion, wide, desktop } = context.conditions as { motion: boolean; wide: boolean; desktop: boolean };
    if (!motion) return;

    /* ---------- Home hero: the paper section turns over the pinned hero ---------- */
    const hero = one(".hero");
    if (hero) {
      const media = one(".hero-media", hero);
      const copy = one(".hero-copy", hero);
      if (wide) {
        gsap.timeline({
          scrollTrigger: {
            trigger: hero, start: "top top", end: "+=100%", pin: true, pinSpacing: false, scrub: true,
            onLeave: () => heroCovered(true), onEnterBack: () => heroCovered(false),
          },
        })
          .fromTo(media, { scale: 1 }, { scale: 1.08, ease: "none" }, 0)
          .fromTo(copy, { yPercent: 0, opacity: 1 }, { yPercent: -16, opacity: 0, ease: "none" }, 0);
      }
    }

    /* ---------- Course finder ---------- */
    const finder = one(".finder-section");
    if (finder) {
      rise(one(".finder-head", finder), all(".finder-head > *", finder));
      const list = one(".finder-list", finder);
      if (list && below(list) && desktop) {
        gsap.timeline({ scrollTrigger: { trigger: list, start: `top ${ENTRY * 100}%`, once: true } })
          .from(all(".finder-link", list), { y: 22, opacity: 0, duration: .6, ease: EASE, stagger: .04 }, 0)
          .from(all(".finder-rule", list), { scaleX: 0, transformOrigin: "left center", duration: .7, ease: EASE, stagger: .04 }, .05)
          .from(one(".finder-detail", finder), { y: 20, opacity: 0, duration: .7, ease: EASE }, .15);
      }
      const accordion = one(".finder-accordion", finder);
      if (accordion && !desktop) rise(accordion, all("details", accordion), { stagger: .04 });
    }

    /* ---------- How students prepare: the brass line reaches each step ---------- */
    for (const journey of all('[data-motion="journey"]')) {
      const steps = all("li", journey);
      if (!wide) {
        // Phones: the line draws once and the steps rise once; nothing follows the scroll.
        if (!below(journey)) continue;
        gsap.timeline({ scrollTrigger: { trigger: journey, start: `top ${ENTRY * 100}%`, once: true } })
          .fromTo(journey, { "--line": 0 }, { "--line": 1, duration: 1, ease: "power2.inOut" }, 0)
          .from(steps, { y: 16, opacity: 0, duration: .6, ease: EASE, stagger: .12 }, 0);
        continue;
      }
      const pinned = desktop && !!journey.closest('[aria-labelledby="prepare-heading"]');
      const section = journey.closest("section");
      const timeline = gsap.timeline({
        scrollTrigger: pinned
          ? { trigger: section, start: "top top", end: "+=100%", pin: true, scrub: true }
          : { trigger: journey, start: "top 78%", end: desktop ? "top 40%" : "bottom 55%", scrub: true },
      });
      timeline.fromTo(journey, { "--line": 0 }, { "--line": 1, ease: "none", duration: 1 }, 0);
      // Each step goes from pale to full colour as the line arrives at it.
      steps.forEach((step, index) => {
        timeline.fromTo(step, { opacity: .25 }, { opacity: 1, ease: "none", duration: .14 }, Math.max(0, index / steps.length - .02));
      });
      if (pinned) timeline.to({}, { duration: .12 }); // a short hold once all four are lit
    }

    /* ---------- Batch photo: content width with 8px corners, opening to full width ---------- */
    for (const figure of all(".batch-figure")) {
      const frame = one(".batch-frame", figure);
      const image = one("img", figure);
      if (!frame || !image || !wide) continue;
      const after = [one("figcaption", figure), one(".facts", figure.parentElement ?? document)].filter(Boolean);
      const startScale = () => Math.min(1240, innerWidth - 48) / innerWidth;
      gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 92%", end: "top 18%", scrub: true, invalidateOnRefresh: true } })
        .fromTo(frame, { scale: startScale, clipPath: "inset(0% round 8px)" }, { scale: 1, clipPath: "inset(0% round 0px)", ease: "none" }, 0)
        // Keep the caption and facts against the photo's lower edge while it grows (no gap opens up).
        .fromTo(after, { y: () => -(1 - startScale()) * frame.offsetHeight }, { y: 0, ease: "none" }, 0);
      // A very slow drift inside the frame, kept well within the space above the tallest head.
      gsap.fromTo(image, { y: 0 }, { y: -12, ease: "none", scrollTrigger: { trigger: frame, start: "top 18%", end: "bottom top", scrub: true } });
    }

    /* ---------- Facts: whole values rise from behind a mask (never counted) ---------- */
    for (const facts of all(".facts")) {
      if (!below(facts)) continue;
      gsap.from(all(".fact-mask > span", facts), {
        yPercent: 110, duration: .8, ease: EASE, stagger: .08,
        scrollTrigger: { trigger: facts, start: `top ${ENTRY * 100}%`, once: true },
      });
    }

    /* ---------- CEO: portrait uncovered bottom to top; the quote darkens word by word ---------- */
    for (const ceo of all(".ceo")) {
      const portrait = one(".ceo-portrait", ceo);
      if (!wide) {
        // Phones: one soft rise for the portrait and the text, no clip-path or word-by-word scrub.
        rise(portrait, portrait);
        rise(one(".ceo-text", ceo), all(".ceo-text blockquote p, .ceo-text .signature, .ceo-text .text-link", ceo));
        continue;
      }
      if (portrait && below(portrait)) {
        gsap.fromTo(portrait, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: .9, ease: "power2.out",
          scrollTrigger: { trigger: portrait, start: "top 80%", once: true },
        });
      }
      const quote = one(".ceo-quote", ceo);
      if (quote) {
        SplitText.create(quote, {
          type: "words",
          onSplit: self => gsap.fromTo(self.words, { opacity: .2 }, {
            opacity: 1, ease: "none", stagger: .1,
            scrollTrigger: { trigger: quote, start: "top 82%", end: "bottom 48%", scrub: true },
          }),
        });
      }
      rise(one(".ceo-text", ceo), all(".ceo-text blockquote p:not(.ceo-quote), .ceo-text .signature, .ceo-text .text-link", ceo), { delay: .1 });
    }

    /* ---------- Enquiry band: heading and rows, then the form panel ---------- */
    for (const band of all(".enquiry-band")) {
      if (!below(band)) continue;
      gsap.timeline({ scrollTrigger: { trigger: band, start: "top 75%", once: true } })
        .from(all(".enquiry-copy > *, .contact-rows > div", band), { y: 16, opacity: 0, duration: .6, ease: EASE, stagger: .06 })
        .from(one("form", band), { y: 24, opacity: 0, duration: .7, ease: EASE }, "-=.4");
    }

    /* ---------- Inner-page header: the background drifts slowly ---------- */
    const pageHero = one(".page-hero");
    if (pageHero && wide) {
      gsap.fromTo(one(".page-hero-media", pageHero), { y: 0 }, { y: 48, ease: "none", scrollTrigger: { trigger: pageHero, start: "top top", end: "bottom top", scrub: true } });
    }

    /* ---------- Remaining sections, course chapters and the footer: one soft rise each ---------- */
    for (const section of all("main > section:not(.page-hero):not(.finder-section):not(.enquiry-band):not(.ceo-section):not(.batch-section)")) {
      rise(section, one(".wrap", section) ?? section);
    }
    for (const chapter of all(".course-body .chapter")) rise(chapter, chapter);
    const footer = one(".footer-grid");
    if (footer) rise(footer, [...footer.children], { stagger: .08 });

    return () => heroCovered(false);
  });

  /* Recalculate positions once fonts and late images settle. */
  let pending = 0;
  const refresh = () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(() => ScrollTrigger.refresh()); };
  const images = all<HTMLImageElement>("main img").filter(image => !image.complete);
  images.forEach(image => image.addEventListener("load", refresh, { once: true }));
  void document.fonts?.ready.then(refresh);
  const settle = window.setTimeout(refresh, 400);

  return () => {
    clearTimeout(settle);
    cancelAnimationFrame(pending);
    images.forEach(image => image.removeEventListener("load", refresh));
    mm.revert();
    heroCovered(false);
  };
}
