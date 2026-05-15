import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const pagination = style({
  marginInline: 'auto',
  display: 'flex',
  width: '100%',
  justifyContent: 'center',
});

export const paginationContent = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['025'],
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const paginationEllipsis = style({
  display: 'inline-flex',
  width: '32px',
  height: '32px',
  alignItems: 'center',
  justifyContent: 'center',
  color: tokens.color.text.subtle,
});

globalStyle(`[data-slot="pagination-ellipsis"] > svg`, {
  width: '16px',
  height: '16px',
});
