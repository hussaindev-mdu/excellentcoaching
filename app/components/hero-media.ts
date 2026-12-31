// Match the portrait layout breakpoint in styles.css.
export const heroPortraitMedia = "(max-width: 767px), (max-width: 1199px) and (orientation: portrait)";
export const heroLandscapeMedia = "not ((max-width: 767px) or ((max-width: 1199px) and (orientation: portrait)))";

export const heroMedia = {
  // The phone clip is 720p with the watermark mask baked into the frames, so phones decode less and never mask video per frame.
  mobile: { video: "media/hero-mobile-720.mp4", poster: "media/hero-mobile-poster.webp", width: 1080, height: 1920 },
  desktop: { video: "media/hero-desktop.mp4", poster: "media/hero-desktop-poster.webp", width: 1920, height: 1080 },
} as const;
