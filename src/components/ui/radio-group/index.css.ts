import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const radioGroup = style({
  display: 'grid',
  width: '100%',
  gap: tokens.space['100'],
});

export const radioItem = style({
  position: 'relative',
  display: 'inline-flex',
  width: '16px',
  height: '16px',
  flexShrink: 0,
  aspectRatio: '1 / 1',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.full,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  cursor: 'pointer',
  outline: 'none',
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&[data-checked]': {
      backgroundColor: tokens.color.background.brand.bold.default,
      borderColor: tokens.color.background.brand.bold.default,
    },
    '&:disabled, &[data-disabled]': {
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
    },
    '&[aria-invalid="true"]': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
  },
});

export const radioIndicator = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
});

export const radioDot = style({
  width: '8px',
  height: '8px',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.text.inverse,
});
