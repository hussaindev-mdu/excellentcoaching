import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { academy } from "../content/site";
import { heroMedia, heroPortraitMedia } from "./hero-media";
import { Arrow, asset, demoPath } from "./site-shell";

type Variant = keyof typeof heroMedia;

function HeroVideo({ variant, visible, paused, onToggle }: {
  variant: Variant;
  visible: boolean;
  paused: boolean;
  onToggle: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (!visible || paused) {
      clip.pause();
      return;
    }

    let active = true;
    clip.muted = true;
    void clip.play().catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [visible, paused]);

  if (failed) return null;
  return <>
    <div className="hero-media" aria-hidden="true">
      <video ref={video} src={asset(heroMedia[variant].video)} className={revealed ? "revealed" : undefined}
        muted loop playsInline preload="auto" onPlaying={() => setRevealed(true)} onError={() => setFailed(true)} />
    </div>
    {(revealed || paused) && <button type="button" className="video-control" onClick={onToggle}
      aria-label={paused ? "Play hero video" : "Pause hero video"}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3v14H7zm7 0h3v14h-3z" />}
      </svg>
    </button>}
  </>;
}

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [variant, setVariant] = useState<Variant>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [covered, setCovered] = useState(false);

  // The motion layer reports when the course finder fully covers the pinned hero; the video then rests.
  useEffect(() => {
    const onCovered = (event: Event) => setCovered(Boolean((event as CustomEvent<boolean>).detail));
    window.addEventListener("hero:covered", onCovered);
    return () => window.removeEventListener("hero:covered", onCovered);
  }, []);

  useEffect(() => {
    const portrait = matchMedia(heroPortraitMedia);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean; effectiveType?: string } }).connection;
    const selectVideo = () => {
      setVariant(reduced.matches || connection?.saveData || /2g/.test(connection?.effectiveType ?? "") ? undefined : portrait.matches ? "mobile" : "desktop");
    };

    selectVideo();
    portrait.addEventListener("change", selectVideo);
    reduced.addEventListener("change", selectVideo);
    connection?.addEventListener("change", selectVideo);
    return () => {
      portrait.removeEventListener("change", selectVideo);
      reduced.removeEventListener("change", selectVideo);
      connection?.removeEventListener("change", selectVideo);
    };
  }, []);

  useEffect(() => {
    const element = hero.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio > 0), {
      threshold: [0, 0.05],
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { mobile, desktop } = heroMedia;
  const [firstLine, secondLine] = academy.headline;
  const lastWordStart = secondLine.lastIndexOf(" ") + 1;

  return <section className="hero" ref={hero}>
    <div className="hero-media" aria-hidden="true">
      <picture>
        <source media={heroPortraitMedia} srcSet={asset(mobile.poster)} width={mobile.width} height={mobile.height} />
        <img src={asset(desktop.poster)} width={desktop.width} height={desktop.height} fetchPriority="high" alt="" />
      </picture>
    </div>
    <div className="hero-copy">
      <p className="admission-notice">{academy.notice}</p>
      <h1><span className="hero-line"><span>{firstLine}</span></span> <span className="hero-line"><span>{secondLine.slice(0, lastWordStart)}<span className="accent">{secondLine.slice(lastWordStart)}</span></span></span></h1>
      <p className="hero-lead">{academy.heroDescription}</p>
      <div className="hero-actions">
        <Link to={demoPath} className="button gold">Book a free demo <Arrow /></Link>
        <Link to="/courses/" className="button outline">See courses</Link>
      </div>
    </div>
    {variant && <HeroVideo key={variant} variant={variant} visible={visible && !covered} paused={paused} onToggle={() => setPaused(value => !value)} />}
  </section>;
}
