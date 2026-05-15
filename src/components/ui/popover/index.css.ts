import { keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const popIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' },
});

const popOut = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' },
});

export const positioner = style({
  isolation: 'isolate',
  zIndex: tokens.zIndex.tooltip,
});

export const popoverContent = style({
  display: 'flex',
  width: '288px',
  flexDirection: 'column',
  gap: tokens.space['150'],
  transformOrigin: 'var(--transform-origin)',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['150'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  selectors: {
    '&[data-open]': {
      animation: `${popIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${popOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },
});

export const popoverHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  fontSize: tokens.font.size['100'],
});

export const popoverTitle = style({
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const popoverDescription = style({
  color: tokens.color.text.subtle,
});
