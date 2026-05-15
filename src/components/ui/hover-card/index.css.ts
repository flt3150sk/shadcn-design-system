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

export const hoverCardContent = style({
  width: '256px',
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
