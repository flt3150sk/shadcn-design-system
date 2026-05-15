import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const scrollArea = style({
  position: 'relative',
});

export const scrollAreaViewport = style({
  width: '100%',
  height: '100%',
  borderRadius: 'inherit',
  outline: 'none',
  transitionProperty: 'color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:focus-visible': {
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
  },
});

export const scrollBar = style({
  display: 'flex',
  touchAction: 'none',
  padding: '1px',
  userSelect: 'none',

  selectors: {
    '&[data-orientation="vertical"]': {
      height: '100%',
      width: '10px',
      borderLeftWidth: tokens.border.width.thin,
      borderLeftStyle: 'solid',
      borderLeftColor: 'transparent',
    },
    '&[data-orientation="horizontal"]': {
      height: '10px',
      flexDirection: 'column',
      borderTopWidth: tokens.border.width.thin,
      borderTopStyle: 'solid',
      borderTopColor: 'transparent',
    },
  },
});

export const scrollThumb = style({
  position: 'relative',
  flex: 1,
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.border.default,
});
