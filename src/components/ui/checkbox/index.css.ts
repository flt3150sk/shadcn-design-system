import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const checkbox = style({
  position: 'relative',
  display: 'inline-flex',
  width: '16px',
  height: '16px',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.small,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  color: tokens.color.text.inverse,
  cursor: 'pointer',
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,
  outline: 'none',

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

export const checkboxIndicator = style({
  display: 'grid',
  placeContent: 'center',
  color: 'currentColor',
});
