// Match the portrait layout breakpoint in styles.css.
export const heroPortraitMedia = "(max-width: 767px), (max-width: 1199px) and (orientation: portrait)";
export const heroLandscapeMedia = "not ((max-width: 767px) or ((max-width: 1199px) and (orientation: portrait)))";

export const heroMedia = {
  mobile: { video: "media/hero-mobile.mp4", poster: "media/hero-mobile-poster.webp", width: 1080, height: 1920 },
  desktop: { video: "media/hero-desktop.mp4", poster: "media/hero-desktop-poster.webp", width: 1920, height: 1080 },
} as const;
