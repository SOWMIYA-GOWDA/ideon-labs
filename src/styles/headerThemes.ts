export type HeaderThemeId =
  | "hero"
  | "whatWeDo"
  | "about"
  | "services"
  | "projects"
  | "howItWorks"
  | "contact"
  | "footer";

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export interface HeaderThemePalette {
  id: HeaderThemeId;
  /** Solid header background color. */
  bg: RgbaColor;
  /** Primary navigation and interactive text color. */
  text: RgbaColor;
  /** Active navigation indicator, underline, hover, and focus accent. */
  accent: RgbaColor;
  /** Subtle bottom hairline separating the header from content. */
  border: RgbaColor;
  /** Wordmark primary ink ("ideon"). */
  logoPrimary: RgbaColor;
  /** Wordmark secondary ink ("LABS" sub-label). */
  logoSecondary: RgbaColor;
  /** Header CTA background color. */
  ctaBg: RgbaColor;
  /** Header CTA foreground text color. */
  ctaText: RgbaColor;
  /** Header CTA hover background color. */
  ctaHoverBg: RgbaColor;
  /** Header CTA hover foreground text color. */
  ctaHoverText: RgbaColor;
  /** Semantic tone polarity used for contrast-safe interpolation across dark/light bounds. */
  polarity: "light" | "dark";
}

export const HEADER_THEMES: Record<HeaderThemeId, HeaderThemePalette> = {
  hero: {
    id: "hero",
    bg: { r: 247, g: 241, b: 234 }, // #F7F1EA
    text: { r: 9, g: 6, b: 5 }, // #090605
    accent: { r: 158, g: 74, b: 36 }, // #9E4A24
    border: { r: 9, g: 6, b: 5, a: 0.1 },
    logoPrimary: { r: 9, g: 6, b: 5 }, // #090605
    logoSecondary: { r: 9, g: 6, b: 5, a: 0.8 },
    ctaBg: { r: 158, g: 74, b: 36 }, // #9E4A24
    ctaText: { r: 247, g: 241, b: 234 }, // #F7F1EA
    ctaHoverBg: { r: 212, g: 158, b: 82 }, // #D49E52
    ctaHoverText: { r: 9, g: 6, b: 5 }, // #090605
    polarity: "light",
  },
  whatWeDo: {
    id: "whatWeDo",
    bg: { r: 212, g: 158, b: 82 }, // #D49E52
    text: { r: 23, g: 16, b: 13 }, // #17100D
    accent: { r: 98, g: 42, b: 17 }, // #622A11 (~4.85:1 on #D49E52 for 13px nav text)
    border: { r: 23, g: 16, b: 13, a: 0.22 },
    logoPrimary: { r: 23, g: 16, b: 13 }, // #17100D
    logoSecondary: { r: 23, g: 16, b: 13, a: 0.86 },
    ctaBg: { r: 117, g: 52, b: 23 }, // #753417 (~8.3:1 with Soft Ivory text)
    ctaText: { r: 247, g: 241, b: 234 }, // #F7F1EA
    ctaHoverBg: { r: 23, g: 16, b: 13 }, // #17100D
    ctaHoverText: { r: 247, g: 241, b: 234 }, // #F7F1EA
    polarity: "light",
  },
  about: {
    id: "about",
    bg: { r: 23, g: 16, b: 13 }, // #17100D
    text: { r: 232, g: 206, b: 181 }, // #E8CEB5
    accent: { r: 212, g: 158, b: 82 }, // #D49E52
    border: { r: 96, g: 66, b: 47, a: 1 }, // #60422F
    logoPrimary: { r: 232, g: 206, b: 181 }, // #E8CEB5
    logoSecondary: { r: 232, g: 206, b: 181, a: 0.82 },
    ctaBg: { r: 212, g: 158, b: 82 }, // #D49E52
    ctaText: { r: 9, g: 6, b: 5 }, // #090605
    ctaHoverBg: { r: 232, g: 206, b: 181 }, // #E8CEB5
    ctaHoverText: { r: 9, g: 6, b: 5 }, // #090605
    polarity: "dark",
  },
  services: {
    id: "services",
    bg: { r: 232, g: 206, b: 181 },
    text: { r: 23, g: 16, b: 13 },
    accent: { r: 117, g: 52, b: 23 },
    border: { r: 185, g: 154, b: 124 },
    logoPrimary: { r: 23, g: 16, b: 13 },
    logoSecondary: { r: 96, g: 66, b: 47 },
    ctaBg: { r: 117, g: 52, b: 23 },
    ctaText: { r: 247, g: 241, b: 234 },
    ctaHoverBg: { r: 23, g: 16, b: 13 },
    ctaHoverText: { r: 247, g: 241, b: 234 },
    polarity: "light",
  },
  projects: {
    id: "projects",
    bg: { r: 23, g: 16, b: 13 },
    text: { r: 232, g: 206, b: 181 },
    accent: { r: 212, g: 158, b: 82 },
    border: { r: 96, g: 66, b: 47, a: 1 },
    logoPrimary: { r: 232, g: 206, b: 181 },
    logoSecondary: { r: 232, g: 206, b: 181, a: 0.82 },
    ctaBg: { r: 212, g: 158, b: 82 },
    ctaText: { r: 9, g: 6, b: 5 },
    ctaHoverBg: { r: 232, g: 206, b: 181 },
    ctaHoverText: { r: 9, g: 6, b: 5 },
    polarity: "dark",
  },
  howItWorks: {
    id: "howItWorks",
    bg: { r: 247, g: 241, b: 234 },
    text: { r: 9, g: 6, b: 5 },
    accent: { r: 158, g: 74, b: 36 },
    border: { r: 9, g: 6, b: 5, a: 0.1 },
    logoPrimary: { r: 9, g: 6, b: 5 },
    logoSecondary: { r: 9, g: 6, b: 5, a: 0.8 },
    ctaBg: { r: 158, g: 74, b: 36 },
    ctaText: { r: 247, g: 241, b: 234 },
    ctaHoverBg: { r: 212, g: 158, b: 82 },
    ctaHoverText: { r: 9, g: 6, b: 5 },
    polarity: "light",
  },
  contact: {
    id: "contact",
    bg: { r: 23, g: 16, b: 13 },
    text: { r: 232, g: 206, b: 181 },
    accent: { r: 212, g: 158, b: 82 },
    border: { r: 96, g: 66, b: 47, a: 1 },
    logoPrimary: { r: 232, g: 206, b: 181 },
    logoSecondary: { r: 232, g: 206, b: 181, a: 0.82 },
    ctaBg: { r: 212, g: 158, b: 82 },
    ctaText: { r: 9, g: 6, b: 5 },
    ctaHoverBg: { r: 232, g: 206, b: 181 },
    ctaHoverText: { r: 9, g: 6, b: 5 },
    polarity: "dark",
  },
  footer: {
    id: "footer",
    bg: { r: 9, g: 6, b: 5 },
    text: { r: 232, g: 206, b: 181 },
    accent: { r: 212, g: 158, b: 82 },
    border: { r: 96, g: 66, b: 47, a: 0.85 },
    logoPrimary: { r: 232, g: 206, b: 181 },
    logoSecondary: { r: 232, g: 206, b: 181, a: 0.82 },
    ctaBg: { r: 212, g: 158, b: 82 },
    ctaText: { r: 9, g: 6, b: 5 },
    ctaHoverBg: { r: 232, g: 206, b: 181 },
    ctaHoverText: { r: 9, g: 6, b: 5 },
    polarity: "dark",
  },
};

export interface ResolvedHeaderThemeVars {
  bg: string;
  text: string;
  accent: string;
  border: string;
  logoPrimary: string;
  logoSecondary: string;
  ctaBg: string;
  ctaText: string;
  ctaBorder: string;
  ctaHoverBg: string;
  ctaHoverText: string;
}

const ESPRESSO: RgbaColor = { r: 9, g: 6, b: 5 };
const CREAM: RgbaColor = { r: 232, g: 206, b: 181 };

const clamp01 = (v: number): number => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const lerpChannel = (a: number, b: number, t: number): number =>
  Math.round(a + (b - a) * t);

const lerpAlpha = (a: number | undefined, b: number | undefined, t: number): number => {
  const av = a ?? 1;
  const bv = b ?? 1;
  return Number((av + (bv - av) * t).toFixed(3));
};

export function mixRgba(a: RgbaColor, b: RgbaColor, t: number): RgbaColor {
  const u = clamp01(t);
  return {
    r: lerpChannel(a.r, b.r, u),
    g: lerpChannel(a.g, b.g, u),
    b: lerpChannel(a.b, b.b, u),
    a: lerpAlpha(a.a, b.a, u),
  };
}

export function formatRgba(c: RgbaColor): string {
  const alpha = c.a ?? 1;
  if (alpha >= 0.999) {
    return `rgb(${c.r}, ${c.g}, ${c.b})`;
  }
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
}

/**
 * Relative luminance for WCAG contrast gating.
 */
function relativeLuminance(c: RgbaColor): number {
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return (
    0.2126 * toLinear(c.r) +
    0.7152 * toLinear(c.g) +
    0.0722 * toLinear(c.b)
  );
}

/**
 * Interpolates between two header themes cleanly while guaranteeing legible contrast
 * across polarity inversions (e.g. Golden #D49E52 -> Deep Espresso #17100D).
 *
 * Linearly blending foreground colors across a light-to-dark background inversion
 * produces muddy low-contrast grays (~1.2:1) in the midpoint. Instead:
 * - Same polarity (Hero -> What We Do): linear interpolation preserves >= 4.5:1 contrast.
 * - Cross polarity (What We Do -> About): background glides smoothly through deep
 *   bronze into espresso, while foreground switches across the WCAG luminance inflection
 *   inside a tight high-contrast window so text, logo, and accents remain crisp at
 *   0%, 25%, 50%, 75%, and 100%.
 */
export function interpolateHeaderTheme(
  from: HeaderThemePalette,
  to: HeaderThemePalette,
  progress: number
): ResolvedHeaderThemeVars {
  const t = clamp01(progress);

  if (from.id === "about" && to.id === "services") {
    const bg = mixRgba(from.bg, to.bg, t);
    const luminance = relativeLuminance(bg);
    // White and black both clear 4.5:1 between L=.175 and L=.183.
    // Keep each CTA foreground/background pair together across the switch.
    const lightInk = luminance < .179;
    const theme = lightInk ? from : to;
    const ink = lightInk ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 };
    const reinforce = lightInk
      ? smoothstep(.008, .123, luminance)
      : 1 - smoothstep(.22, .56, luminance);
    const foreground = (color: RgbaColor) => formatRgba(mixRgba(color, ink, reinforce));
    return {
      ...resolveStaticHeaderTheme(theme.id),
      bg: formatRgba(bg),
      border: formatRgba(mixRgba(from.border, to.border, t)),
      text: foreground(theme.text),
      accent: foreground(theme.accent),
      logoPrimary: foreground(theme.logoPrimary),
      logoSecondary: foreground(theme.logoSecondary),
    };
  }

  if (from.polarity === to.polarity) {
    const bg = mixRgba(from.bg, to.bg, t);
    const text = mixRgba(from.text, to.text, t);
    const accent = mixRgba(from.accent, to.accent, t);
    const border = mixRgba(from.border, to.border, t);
    const logoPrimary = mixRgba(from.logoPrimary, to.logoPrimary, t);
    const logoSecondary = mixRgba(from.logoSecondary, to.logoSecondary, t);
    const ctaBg = mixRgba(from.ctaBg, to.ctaBg, t);
    const ctaText = mixRgba(from.ctaText, to.ctaText, t);
    const ctaHoverBg = mixRgba(from.ctaHoverBg, to.ctaHoverBg, t);
    const ctaHoverText = mixRgba(from.ctaHoverText, to.ctaHoverText, t);

    return {
      bg: formatRgba(bg),
      text: formatRgba(text),
      accent: formatRgba(accent),
      border: formatRgba(border),
      logoPrimary: formatRgba(logoPrimary),
      logoSecondary: formatRgba(logoSecondary),
      ctaBg: formatRgba(ctaBg),
      ctaText: formatRgba(ctaText),
      ctaBorder: formatRgba(ctaBg),
      ctaHoverBg: formatRgba(ctaHoverBg),
      ctaHoverText: formatRgba(ctaHoverText),
    };
  }

  // Light -> Dark (What We Do -> About) or Dark -> Light cross-polarity morph.
  const lightTheme = from.polarity === "light" ? from : to;
  const darkTheme = from.polarity === "dark" ? from : to;
  const lightToDark = from.polarity === "light" ? t : 1 - t;

  // Slightly front-load background darkening (exponent 0.72) so by 50% scroll
  // the background is already rich dark bronze (L≈0.048) where Warm Cream /
  // Golden Ochre achieve high WCAG contrast instead of sitting in the mid-gray dead zone.
  const bgProgress = Math.pow(lightToDark, 0.72);
  const bg = mixRgba(lightTheme.bg, darkTheme.bg, bgProgress);
  const border = mixRgba(lightTheme.border, darkTheme.border, bgProgress);
  const bgLum = relativeLuminance(bg);

  // When background luminance is above the contrast threshold (≈0.145), keep dark ink
  // pinned; once bg drops below 0.145, transition to high-contrast light ink.
  const isLightInk = bgLum <= 0.145;

  // Deepen light-side accent smoothly toward espresso as golden darkens so 13px active links
  // preserve >= 4.5:1 WCAG AA contrast right up to the light/dark switch; lift dark-side
  // accent toward cream right after the switch so gold stays >= 4.5:1 on intermediate bronze.
  const lightPreSwitchReinforcement = !isLightInk
    ? smoothstep(0.36, 0.18, bgLum) * 0.92
    : 0;
  const preAccent = mixRgba(
    lightTheme.accent,
    ESPRESSO,
    lightPreSwitchReinforcement
  );
  const darkPostSwitchLift = isLightInk
    ? smoothstep(0.022, 0.095, bgLum) * 0.65
    : 0;
  const postAccent = mixRgba(darkTheme.accent, CREAM, darkPostSwitchLift);

  const text = isLightInk ? darkTheme.text : lightTheme.text;
  const logoPrimary = isLightInk ? darkTheme.logoPrimary : lightTheme.logoPrimary;
  const logoSecondary = isLightInk ? darkTheme.logoSecondary : lightTheme.logoSecondary;
  const accent = isLightInk ? postAccent : preAccent;

  // Interpolate CTA pill with dark-background awareness so it remains high-contrast
  // against the header across every scroll position.
  const ctaBg = isLightInk
    ? mixRgba(darkTheme.ctaBg, lightTheme.ctaBg, smoothstep(0.02, 0.145, bgLum) * 0.25)
    : lightTheme.ctaBg;
  const ctaText = isLightInk ? darkTheme.ctaText : lightTheme.ctaText;
  const ctaHoverBg = isLightInk ? darkTheme.ctaHoverBg : lightTheme.ctaHoverBg;
  const ctaHoverText = isLightInk ? darkTheme.ctaHoverText : lightTheme.ctaHoverText;

  return {
    bg: formatRgba(bg),
    text: formatRgba(text),
    accent: formatRgba(accent),
    border: formatRgba(border),
    logoPrimary: formatRgba(logoPrimary),
    logoSecondary: formatRgba(logoSecondary),
    ctaBg: formatRgba(ctaBg),
    ctaText: formatRgba(ctaText),
    ctaBorder: formatRgba(ctaBg),
    ctaHoverBg: formatRgba(ctaHoverBg),
    ctaHoverText: formatRgba(ctaHoverText),
  };
}

export function resolveStaticHeaderTheme(id: HeaderThemeId): ResolvedHeaderThemeVars {
  const theme = HEADER_THEMES[id];
  return {
    bg: formatRgba(theme.bg),
    text: formatRgba(theme.text),
    accent: formatRgba(theme.accent),
    border: formatRgba(theme.border),
    logoPrimary: formatRgba(theme.logoPrimary),
    logoSecondary: formatRgba(theme.logoSecondary),
    ctaBg: formatRgba(theme.ctaBg),
    ctaText: formatRgba(theme.ctaText),
    ctaBorder: formatRgba(theme.ctaBg),
    ctaHoverBg: formatRgba(theme.ctaHoverBg),
    ctaHoverText: formatRgba(theme.ctaHoverText),
  };
}

export function applyHeaderThemeVars(
  root: HTMLElement,
  vars: ResolvedHeaderThemeVars
): void {
  root.style.setProperty("--header-bg", vars.bg);
  root.style.setProperty("--header-text", vars.text);
  root.style.setProperty("--header-accent", vars.accent);
  root.style.setProperty("--header-border", vars.border);
  root.style.setProperty("--header-logo-primary", vars.logoPrimary);
  root.style.setProperty("--header-logo-secondary", vars.logoSecondary);
  root.style.setProperty("--header-cta-bg", vars.ctaBg);
  root.style.setProperty("--header-cta-text", vars.ctaText);
  root.style.setProperty("--header-cta-border", vars.ctaBorder);
  root.style.setProperty("--header-cta-hover-bg", vars.ctaHoverBg);
  root.style.setProperty("--header-cta-hover-text", vars.ctaHoverText);
}

export function clearHeaderThemeVars(root: HTMLElement): void {
  root.style.removeProperty("--header-bg");
  root.style.removeProperty("--header-text");
  root.style.removeProperty("--header-accent");
  root.style.removeProperty("--header-border");
  root.style.removeProperty("--header-logo-primary");
  root.style.removeProperty("--header-logo-secondary");
  root.style.removeProperty("--header-cta-bg");
  root.style.removeProperty("--header-cta-text");
  root.style.removeProperty("--header-cta-border");
  root.style.removeProperty("--header-cta-hover-bg");
  root.style.removeProperty("--header-cta-hover-text");
}
