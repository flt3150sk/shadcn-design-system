import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const kbd = style({
  pointerEvents: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['050'],
  height: '20px',
  minWidth: '20px',
  width: 'fit-content',
  paddingInline: tokens.space['050'],
  borderRadius: tokens.radius.xsmall,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.subtle,
  userSelect: 'none',
});

export const kbdGroup = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: tokens.space['050'],
});
