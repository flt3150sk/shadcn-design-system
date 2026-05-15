import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const sliderRoot = style({
  selectors: {
    '&[data-orientation="horizontal"]': { width: '100%' },
    '&[data-orientation="vertical"]': { height: '100%' },
  },
});

export const sliderControl = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  touchAction: 'none',
  userSelect: 'none',

  selectors: {
    '&[data-orientation="vertical"]': {
      flexDirection: 'column',
      height: '100%',
      minHeight: '160px',
      width: 'auto',
    },
    '&[data-disabled]': { opacity: tokens.opacity.disabled },
  },
});

export const sliderTrack = style({
  position: 'relative',
  flexGrow: 1,
  overflow: 'hidden',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  userSelect: 'none',

  selectors: {
    '&[data-orientation="horizontal"]': { height: '4px', width: '100%' },
    '&[data-orientation="vertical"]': { width: '4px', height: '100%' },
  },
});

export const sliderRange = style({
  backgroundColor: tokens.color.background.brand.bold.default,
  userSelect: 'none',

  selectors: {
    '[data-orientation="horizontal"] &': { height: '100%' },
    '[data-orientation="vertical"] &': { width: '100%' },
  },
});

export const sliderThumb = style({
  position: 'relative',
  display: 'block',
  width: '12px',
  height: '12px',
  flexShrink: 0,
  borderRadius: tokens.radius.full,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.focused,
  backgroundColor: tokens.elevation.surface.default,
  cursor: 'pointer',
  transitionProperty: 'color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,
  userSelect: 'none',

  selectors: {
    '&:hover': {
      boxShadow: `0 0 0 ${tokens.border.width.thick} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:focus-visible': {
      outline: 'none',
      boxShadow: `0 0 0 ${tokens.border.width.thick} color-mix(in oklch, ${tokens.color.border.focused} 30%, transparent)`,
    },
    '&:active': {
      boxShadow: `0 0 0 ${tokens.border.width.thick} color-mix(in oklch, ${tokens.color.border.focused} 35%, transparent)`,
    },
    '&:disabled, &[data-disabled]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
  },
});
