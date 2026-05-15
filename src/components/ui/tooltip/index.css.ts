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

export const tooltipContent = style({
  display: 'inline-flex',
  width: 'fit-content',
  maxWidth: '20rem',
  alignItems: 'center',
  gap: tokens.space['075'],
  transformOrigin: 'var(--transform-origin)',
  borderRadius: tokens.radius.small,
  backgroundColor: tokens.color.background.neutral.bold.default,
  paddingInline: tokens.space['150'],
  paddingBlock: tokens.space['075'],
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.inverse,

  selectors: {
    '&:has([data-slot="kbd"])': { paddingInlineEnd: tokens.space['075'] },
    '&[data-open], &[data-state="delayed-open"]': {
      animation: `${popIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${popOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },
});

export const tooltipArrow = style({
  width: '10px',
  height: '10px',
  borderRadius: '2px',
  backgroundColor: tokens.color.background.neutral.bold.default,
  transform: 'rotate(45deg)',

  selectors: {
    '&[data-side="top"]': { bottom: '-10px' },
    '&[data-side="bottom"]': { top: '4px' },
    '&[data-side="left"], &[data-side="inline-end"]': {
      top: '50%',
      right: '-4px',
      transform: 'translateY(-50%) rotate(45deg)',
    },
    '&[data-side="right"], &[data-side="inline-start"]': {
      top: '50%',
      left: '-4px',
      transform: 'translateY(-50%) rotate(45deg)',
    },
  },
});
