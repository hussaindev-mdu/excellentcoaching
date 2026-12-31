import { useEffect, useRef } from "react";
import { Links, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import "@fontsource/hanken-grotesk/latin-400.css";
import "@fontsource/hanken-grotesk/latin-500.css";
import "@fontsource/hanken-grotesk/latin-600.css";
import "@fontsource/hanken-grotesk/latin-700.css";
import "@fontsource/literata/latin-500.css";
import "@fontsource/literata/latin-600.css";
import "./styles.css";
import { heroLandscapeMedia, heroMedia, heroPortraitMedia } from "./components/hero-media";
import { asset, Footer, Header, MobileActions, WhatsAppFloat } from "./components/site-shell";
import { Seo } from "./components/seo";

let motionReady = false;

export default function App() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname + hash);

  useEffect(() => {
    const current = pathname + hash;
    if (previous.current === current) return;
    previous.current = current;
    const anchor = hash && document.getElementById(hash.slice(1));
    const target = anchor || document.querySelector("main h1");
    if (target instanceof HTMLElement) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    if (anchor) anchor.scrollIntoView();
  }, [pathname, hash]);

  // Scroll motion (GSAP) loads only after the hero is ready, and is rebuilt on every route.
  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;
    const run = () => {
      if (cancelled) return;
      void import("./motion/motion").then(module => module.startMotion()).then(cleanup => {
        if (cancelled) cleanup(); else stop = cleanup;
      }).catch(() => { /* motion is optional: the page is complete without it */ });
    };
    let timer = 0;
    if (motionReady) timer = window.setTimeout(run, 30);
    else {
      const boot = () => {
        motionReady = true;
        const idle = (window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number }).requestIdleCallback;
        if (idle) idle(run, { timeout: 1200 }); else timer = window.setTimeout(run, 300);
      };
      if (document.readyState === "complete") boot(); else window.addEventListener("load", boot, { once: true });
    }
    return () => { cancelled = true; clearTimeout(timer); stop?.(); };
  }, [pathname]);

  return <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#0b121e" />
      {pathname === "/" && <>
        <link rel="preload" as="image" href={asset(heroMedia.mobile.poster)} media={heroPortraitMedia} fetchPriority="high" />
        <link rel="preload" as="image" href={asset(heroMedia.desktop.poster)} media={heroLandscapeMedia} fetchPriority="high" />
      </>}
      <Seo pathname={pathname} />
      <link rel="icon" href={asset("images/logo.webp")} type="image/webp" />
      <Links />
    </head>
    <body>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
      <MobileActions />
      <WhatsAppFloat />
      <ScrollRestoration />
      <Scripts />
    </body>
  </html>;
}
