import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const progress = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: tokens.space['150'],
});

export const progressTrack = style({
  position: 'relative',
  display: 'flex',
  height: '4px',
  width: '100%',
  alignItems: 'center',
  overflowX: 'hidden',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.neutral.subtle.default,
});

export const progressIndicator = style({
  height: '100%',
  backgroundColor: tokens.color.background.brand.bold.default,
  transitionProperty: 'transform, width',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: tokens.motion.easing.standard,
});

export const progressLabel = style({
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const progressValue = style({
  marginLeft: 'auto',
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
  fontVariantNumeric: 'tabular-nums',
});
