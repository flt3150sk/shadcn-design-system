/**
 * Generates a perceptually uniform color scale using OKLCH.
 * Steps follow the industry-standard 50–1000 progression
 * (lower = lighter, higher = darker on a light background).
 *
 * Lightness/chroma curves are deliberately tuned so all hues
 * read with similar visual weight at the same step.
 */

type Step = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '1000';

export type ColorScale = Record<Step, string>;

const LIGHTNESS: Record<Step, number> = {
  '50': 0.975,
  '100': 0.945,
  '200': 0.88,
  '300': 0.8,
  '400': 0.7,
  '500': 0.62,
  '600': 0.54,
  '700': 0.46,
  '800': 0.36,
  '900': 0.26,
  '1000': 0.17,
};

const CHROMA_CURVE: Record<Step, number> = {
  '50': 0.015,
  '100': 0.03,
  '200': 0.06,
  '300': 0.1,
  '400': 0.15,
  '500': 0.19,
  '600': 0.21,
  '700': 0.2,
  '800': 0.16,
  '900': 0.12,
  '1000': 0.07,
};

export function buildScale(hue: number, chromaScale = 1): ColorScale {
  const out = {} as ColorScale;
  (Object.keys(LIGHTNESS) as Step[]).forEach((step) => {
    const l = LIGHTNESS[step];
    const c = +(CHROMA_CURVE[step] * chromaScale).toFixed(4);
    out[step] = `oklch(${l} ${c} ${hue})`;
  });
  return out;
}

export const NEUTRAL: ColorScale = {
  '50': 'oklch(0.985 0 0)',
  '100': 'oklch(0.965 0 0)',
  '200': 'oklch(0.93 0 0)',
  '300': 'oklch(0.87 0 0)',
  '400': 'oklch(0.75 0 0)',
  '500': 'oklch(0.62 0 0)',
  '600': 'oklch(0.5 0 0)',
  '700': 'oklch(0.4 0 0)',
  '800': 'oklch(0.28 0 0)',
  '900': 'oklch(0.18 0 0)',
  '1000': 'oklch(0.1 0 0)',
};

export const WHITE = '#ffffff';
export const BLACK = '#000000';

export const HUES = {
  red: 25,
  orange: 55,
  yellow: 95,
  lime: 130,
  green: 150,
  teal: 195,
  blue: 245,
  purple: 290,
  magenta: 330,
} as const;
