/**
 * Primitive tokens.
 *
 * These are the foundational, context-free values that semantic
 * tokens reference. They are emitted as global CSS variables on
 * `:root` and never change between themes.
 *
 * Variable names are stable and prefixed `--ds-` (e.g.
 * `--ds-color-blue-500`, `--ds-space-200`).
 *
 * Naming follows the common 50–1000 step scale where lower
 * numbers are lighter and higher numbers are darker on a light
 * background.
 */

import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css';

import { BLACK, HUES, NEUTRAL, WHITE, buildScale } from './_palette';

const PRIMITIVE_VALUES = {
  color: {
    white: WHITE,
    black: BLACK,
    neutral: NEUTRAL,
    red: buildScale(HUES.red),
    orange: buildScale(HUES.orange),
    yellow: buildScale(HUES.yellow, 0.85),
    lime: buildScale(HUES.lime, 0.9),
    green: buildScale(HUES.green),
    teal: buildScale(HUES.teal),
    blue: buildScale(HUES.blue),
    purple: buildScale(HUES.purple),
    magenta: buildScale(HUES.magenta),
  },
  space: {
    '0': '0px',
    '025': '2px',
    '050': '4px',
    '075': '6px',
    '100': '8px',
    '150': '12px',
    '200': '16px',
    '250': '20px',
    '300': '24px',
    '400': '32px',
    '500': '40px',
    '600': '48px',
    '800': '64px',
    '1000': '80px',
    '1200': '96px',
    '1600': '128px',
  },
  size: {
    icon: {
      xsmall: '12px',
      small: '16px',
      medium: '20px',
      large: '24px',
      xlarge: '32px',
      xxlarge: '40px',
    },
  },
  font: {
    family: {
      sans: '"Geist Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      heading: '"Geist Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    size: {
      '050': '11px',
      '075': '12px',
      '100': '14px',
      '200': '16px',
      '300': '18px',
      '400': '20px',
      '500': '24px',
      '600': '28px',
      '700': '32px',
      '800': '40px',
      '900': '48px',
      '1000': '56px',
    },
    weight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      '100': '16px',
      '200': '20px',
      '300': '24px',
      '400': '28px',
      '500': '32px',
      '600': '40px',
      '700': '48px',
      '800': '56px',
      '900': '64px',
    },
    letterSpacing: {
      tight: '-0.01em',
      normal: '0',
      wide: '0.02em',
    },
  },
  radius: {
    '0': '0',
    '050': '2px',
    '100': '4px',
    '200': '8px',
    '300': '12px',
    '400': '16px',
    '500': '24px',
    full: '9999px',
  },
  border: {
    width: {
      '0': '0',
      '100': '1px',
      '200': '2px',
      '300': '4px',
    },
  },
  shadow: {
    '050': '0 1px 2px 0 rgb(0 0 0 / 0.06)',
    '100': '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
    '200': '0 4px 6px -1px rgb(0 0 0 / 0.10), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
    '300': '0 10px 15px -3px rgb(0 0 0 / 0.10), 0 4px 6px -4px rgb(0 0 0 / 0.06)',
    '400': '0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.06)',
    '500': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.06)',
  },
  opacity: {
    '0': '0',
    '50': '0.5',
    '70': '0.7',
    '100': '1',
    disabled: '0.4',
    loading: '0.6',
    hovered: '0.92',
    pressed: '0.85',
  },
  zIndex: {
    base: '0',
    card: '10',
    navigation: '100',
    sticky: '200',
    blanket: '500',
    dialog: '600',
    flag: '700',
    spotlight: '800',
    modal: '900',
    tooltip: '1000',
  },
  motion: {
    duration: {
      instant: '100ms',
      fast: '180ms',
      medium: '260ms',
      slow: '400ms',
    },
    easing: {
      standard: 'cubic-bezier(0.2, 0, 0, 1)',
      enter: 'cubic-bezier(0, 0, 0, 1)',
      exit: 'cubic-bezier(0.4, 0, 1, 1)',
      emphasised: 'cubic-bezier(0.3, 0.7, 0, 1)',
    },
  },
} as const;

/**
 * Build a contract from `PRIMITIVE_VALUES` so the generated CSS
 * variable names mirror the object shape (e.g. `--ds-color-blue-500`).
 */
type StringTree = { [K in string]: string | StringTree };

function toNullTree<T extends StringTree>(value: T): T {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(value)) {
    const v = (value as Record<string, unknown>)[k];
    out[k] =
      typeof v === 'object' && v !== null
        ? toNullTree(v as StringTree)
        : (null as unknown as string);
  }
  return out as T;
}

const PRIMITIVE_CONTRACT = toNullTree(
  PRIMITIVE_VALUES as unknown as StringTree,
) as unknown as typeof PRIMITIVE_VALUES;

export const palette = createGlobalThemeContract(
  PRIMITIVE_CONTRACT,
  (_value, path) => `ds-palette-${path.join('-')}`,
);

createGlobalTheme(':root', palette, PRIMITIVE_VALUES);
