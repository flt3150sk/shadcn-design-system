import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const panelGroup = style({
  display: 'flex',
  height: '100%',
  width: '100%',

  selectors: {
    '&[data-panel-group-direction="vertical"]': { flexDirection: 'column' },
  },
});

export const handle = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '1px',
  backgroundColor: tokens.color.border.default,

  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      insetInline: 'auto',
      left: '50%',
      width: '4px',
      transform: 'translateX(-50%)',
    },
    '&:focus-visible': {
      outline: `${tokens.border.width.thin} solid ${tokens.color.border.focused}`,
    },
    '&[aria-orientation="horizontal"]': {
      height: '1px',
      width: '100%',
    },
    '&[aria-orientation="horizontal"]::after': {
      left: 0,
      height: '4px',
      width: '100%',
      transform: 'translateY(-50%)',
    },
  },
});

export const handleGrip = style({
  zIndex: 1,
  display: 'flex',
  height: '24px',
  width: '4px',
  flexShrink: 0,
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.color.border.default,

  selectors: {
    '[aria-orientation="horizontal"] &': { transform: 'rotate(90deg)' },
  },
});
