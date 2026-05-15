import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const separator = style({
  flexShrink: 0,
  backgroundColor: tokens.color.border.default,

  selectors: {
    '&[data-orientation="horizontal"]': {
      height: '1px',
      width: '100%',
    },
    '&[data-orientation="vertical"]': {
      width: '1px',
      alignSelf: 'stretch',
    },
  },
});
