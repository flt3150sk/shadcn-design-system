import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const chart = style({
  display: 'flex',
  aspectRatio: '16 / 9',
  justifyContent: 'center',
  fontSize: tokens.font.size['075'],
});

// Recharts overrides: tame their inline styling with our tokens.
globalStyle(`${chart} .recharts-cartesian-axis-tick text`, {
  fill: tokens.color.text.subtle,
});

globalStyle(`${chart} .recharts-cartesian-grid line[stroke="#ccc"]`, {
  stroke: tokens.color.border.default,
  strokeOpacity: 0.5,
});

globalStyle(`${chart} .recharts-curve.recharts-tooltip-cursor`, {
  stroke: tokens.color.border.default,
});

globalStyle(`${chart} .recharts-dot[stroke="#fff"]`, {
  stroke: 'transparent',
});

globalStyle(`${chart} .recharts-layer`, {
  outline: 'none',
});

globalStyle(`${chart} .recharts-polar-grid [stroke="#ccc"]`, {
  stroke: tokens.color.border.default,
});

globalStyle(`${chart} .recharts-radial-bar-background-sector`, {
  fill: tokens.color.background.neutral.subtle.default,
});

globalStyle(`${chart} .recharts-rectangle.recharts-tooltip-cursor`, {
  fill: tokens.color.background.neutral.subtle.default,
});

globalStyle(`${chart} .recharts-reference-line [stroke="#ccc"]`, {
  stroke: tokens.color.border.default,
});

globalStyle(`${chart} .recharts-sector`, {
  outline: 'none',
});

globalStyle(`${chart} .recharts-sector[stroke="#fff"]`, {
  stroke: 'transparent',
});

globalStyle(`${chart} .recharts-surface`, {
  outline: 'none',
});

export const tooltipContent = style({
  display: 'grid',
  minWidth: '128px',
  alignItems: 'flex-start',
  gap: tokens.space['075'],
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.default,
  backgroundColor: tokens.elevation.surface.overlay,
  paddingInline: tokens.space['150'],
  paddingBlock: tokens.space['100'],
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
});

export const tooltipLabel = style({
  fontWeight: tokens.font.weight.medium,
});

export const tooltipRow = style({
  display: 'flex',
  width: '100%',
  alignItems: 'stretch',
  gap: tokens.space['100'],
});

export const tooltipIndicator = style({
  flexShrink: 0,
  borderRadius: '2px',

  selectors: {
    '&[data-indicator="dot"]': { width: '10px', height: '10px' },
    '&[data-indicator="line"]': { width: '4px', height: '20px' },
    '&[data-indicator="dashed"]': {
      width: '4px',
      height: '20px',
      backgroundColor: 'transparent',
      borderWidth: '0 0 0 1.5px',
      borderStyle: 'dashed',
    },
  },
});

export const tooltipValue = style({
  fontVariantNumeric: 'tabular-nums',
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const legend = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['200'],
  paddingTop: tokens.space['150'],
});

export const legendItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['075'],
});

export const legendIndicator = style({
  width: '8px',
  height: '8px',
  borderRadius: '2px',
});
