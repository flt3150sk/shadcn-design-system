import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const menubar = style({
  display: 'flex',
  height: '32px',
  alignItems: 'center',
  gap: '2px',
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.default,
  padding: '3px',
});

export const menubarTrigger = style({
  display: 'flex',
  alignItems: 'center',
  borderRadius: tokens.radius.small,
  paddingInline: tokens.space['100'],
  paddingBlock: '2px',
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  outline: 'none',
  userSelect: 'none',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  color: tokens.color.text.default,

  selectors: {
    '&:hover, &[aria-expanded="true"]': {
      backgroundColor: tokens.color.background.neutral.subtle.default,
    },
  },
});

export const menubarLabel = style({
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,

  selectors: {
    '&[data-inset]': { paddingLeft: tokens.space['500'] },
  },
});
