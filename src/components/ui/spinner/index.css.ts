import { keyframes, style } from '@vanilla-extract/css';

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const spinner = style({
  width: '16px',
  height: '16px',
  animation: `${spin} 1s linear infinite`,
});
