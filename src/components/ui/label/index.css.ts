import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const label = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['100'],
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.size['100'],
  lineHeight: 1,
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
  userSelect: 'none',

  selectors: {
    '[data-disabled="true"] &, .group[data-disabled="true"] &': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
    '&:has(+ :disabled)': {
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
    },
  },
});
