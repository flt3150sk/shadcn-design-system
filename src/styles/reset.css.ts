/**
 * Modern CSS reset using vanilla-extract globalStyle.
 *
 * Replaces Tailwind's Preflight while binding sensible defaults
 * to the design tokens (`--ds-color-*`, `--ds-font-*`).
 */

import { globalStyle } from '@vanilla-extract/css';

import { tokens } from '../tokens/contract.css';

/* Universal box model + reset of margin/padding. */
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('*', {
  margin: 0,
  padding: 0,
  borderWidth: 0,
  borderStyle: 'solid',
  borderColor: tokens.color.border.default,
});

/* Document root. */
globalStyle('html', {
  lineHeight: 1.5,
  WebkitTextSizeAdjust: '100%',
  textRendering: 'optimizeLegibility',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  tabSize: 4,
});

globalStyle('body', {
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.body.medium.size,
  fontWeight: tokens.font.weight.regular,
  lineHeight: tokens.font.body.medium.lineHeight,
  color: tokens.color.text.default,
  backgroundColor: tokens.elevation.surface.default,
  minHeight: '100vh',
});

/* Typography elements inherit the document defaults but reset
   their browser-imposed margins. */
globalStyle('h1, h2, h3, h4, h5, h6, p, ul, ol, dl, blockquote, figure, pre', {
  margin: 0,
});

globalStyle('h1, h2, h3, h4, h5, h6', {
  fontFamily: tokens.font.family.heading,
  fontWeight: tokens.font.weight.semibold,
  color: tokens.color.text.default,
});

/* Lists: drop default markers where lists are used semantically
   as containers (e.g. menus). Reapply via component styles when a
   bulleted list is desired. */
globalStyle('ul, ol', {
  listStyle: 'none',
});

/* Anchors. */
globalStyle('a', {
  color: tokens.color.link.default,
  textDecorationLine: 'none',
});

globalStyle('a:hover', {
  color: tokens.color.link.hovered,
  textDecorationLine: 'underline',
});

globalStyle('a:active', {
  color: tokens.color.link.pressed,
});

globalStyle('a:visited', {
  color: tokens.color.link.visited,
});

/* Replaced elements default to block to avoid the inline-baseline
   gap and stretch within their containers. */
globalStyle('img, picture, svg, video, canvas, audio, iframe, embed, object', {
  display: 'block',
  maxWidth: '100%',
});

globalStyle('img, video', {
  height: 'auto',
});

/* Inline SVG colours follow text colour. */
globalStyle('svg', {
  fill: 'currentColor',
});

/* Form controls inherit typography. */
globalStyle('button, input, optgroup, select, textarea', {
  fontFamily: 'inherit',
  fontSize: '100%',
  fontWeight: 'inherit',
  lineHeight: 'inherit',
  letterSpacing: 'inherit',
  color: 'inherit',
});

globalStyle('button, [type="button"], [type="reset"], [type="submit"]', {
  appearance: 'button',
  cursor: 'pointer',
  backgroundColor: 'transparent',
});

globalStyle('button:disabled, [type="button"]:disabled, [type="reset"]:disabled, [type="submit"]:disabled', {
  cursor: 'not-allowed',
});

globalStyle('input, textarea', {
  backgroundColor: 'transparent',
});

globalStyle('textarea', {
  resize: 'vertical',
});

globalStyle('::placeholder', {
  color: tokens.color.text.subtlest,
  opacity: 1,
});

/* Native form control adjustments. */
globalStyle('::-webkit-search-decoration, ::-webkit-search-cancel-button', {
  WebkitAppearance: 'none',
});

globalStyle('summary', {
  display: 'list-item',
  cursor: 'pointer',
});

/* Tables. */
globalStyle('table', {
  borderCollapse: 'collapse',
  borderSpacing: 0,
});

/* Preformatted / code: keep monospace but reset margin handled
   above; ensure line-height stays consistent with body. */
globalStyle('code, kbd, samp, pre', {
  fontFamily: tokens.font.family.mono,
  fontSize: '1em',
});

/* Horizontal rule. */
globalStyle('hr', {
  height: 0,
  borderTopWidth: tokens.border.width.thin,
  borderTopColor: tokens.color.border.default,
  color: 'inherit',
});

/* Hidden / aria. */
globalStyle('[hidden]', {
  display: 'none',
});

/* Focus visible — works with native focus rings used by Base UI. */
globalStyle(':focus-visible', {
  outlineColor: tokens.color.border.focused,
  outlineStyle: 'solid',
  outlineWidth: tokens.border.width.outline,
  outlineOffset: '2px',
});

/* Reduced motion: shrink durations to near-zero. */
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animationDuration: '0.01ms !important',
      animationIterationCount: '1 !important' as unknown as string,
      transitionDuration: '0.01ms !important',
      scrollBehavior: 'auto',
    },
  },
});
