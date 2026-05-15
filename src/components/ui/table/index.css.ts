import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const tableContainer = style({
  position: 'relative',
  width: '100%',
  overflowX: 'auto',
});

export const table = style({
  width: '100%',
  captionSide: 'bottom',
  fontSize: tokens.font.size['100'],
  borderCollapse: 'collapse',
});

export const tableHeader = style({});

globalStyle(`${tableHeader} tr`, {
  borderBottomWidth: tokens.border.width.thin,
  borderBottomStyle: 'solid',
  borderBottomColor: tokens.color.border.default,
});

export const tableBody = style({});

globalStyle(`${tableBody} tr:last-child`, {
  borderBottomWidth: 0,
});

export const tableFooter = style({
  borderTopWidth: tokens.border.width.thin,
  borderTopStyle: 'solid',
  borderTopColor: tokens.color.border.default,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  fontWeight: tokens.font.weight.medium,
});

globalStyle(`${tableFooter} > tr:last-child`, {
  borderBottomWidth: 0,
});

export const tableRow = style({
  borderBottomWidth: tokens.border.width.thin,
  borderBottomStyle: 'solid',
  borderBottomColor: tokens.color.border.default,
  transitionProperty: 'background-color',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&:hover': { backgroundColor: tokens.color.background.neutral.subtle.default },
    '&[aria-expanded="true"]': { backgroundColor: tokens.color.background.neutral.subtle.default },
    '&[data-state="selected"]': { backgroundColor: tokens.color.background.selected.default },
  },
});

export const tableHead = style({
  height: '40px',
  paddingInline: tokens.space['100'],
  textAlign: 'left',
  verticalAlign: 'middle',
  fontWeight: tokens.font.weight.medium,
  whiteSpace: 'nowrap',
  color: tokens.color.text.default,
});

export const tableCell = style({
  padding: tokens.space['100'],
  verticalAlign: 'middle',
  whiteSpace: 'nowrap',
});

export const tableCaption = style({
  marginTop: tokens.space['200'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
});
