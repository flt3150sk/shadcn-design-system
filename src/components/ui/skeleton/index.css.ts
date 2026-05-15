import { keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const pulse = keyframes({
  '0%, 100%': { opacity: 1 },
  '50%': { opacity: 0.5 },
});

export const skeleton = style({
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.color.skeleton.default,
  animation: `${pulse} 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
});
