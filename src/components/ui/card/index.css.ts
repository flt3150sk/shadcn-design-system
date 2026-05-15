import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['200'],
  overflow: 'hidden',
  borderRadius: tokens.radius.large,
  paddingBlock: tokens.space['200'],
  backgroundColor: tokens.elevation.surface.raised,
  color: tokens.color.text.default,
  fontSize: tokens.font.size['100'],
  lineHeight: tokens.font.lineHeight['300'],
  boxShadow: `0 0 0 ${tokens.border.width.thin} color-mix(in oklch, ${tokens.color.text.default} 10%, transparent)`,

  selectors: {
    '&[data-size="sm"]': {
      gap: tokens.space['150'],
      paddingBlock: tokens.space['150'],
    },
    '&:has([data-slot="card-footer"])': { paddingBlockEnd: 0 },
    '&:has(> img:first-child)': { paddingBlockStart: 0 },
  },
});

globalStyle(`${card} > img:first-child`, {
  borderTopLeftRadius: tokens.radius.large,
  borderTopRightRadius: tokens.radius.large,
});

globalStyle(`${card} > img:last-child`, {
  borderBottomLeftRadius: tokens.radius.large,
  borderBottomRightRadius: tokens.radius.large,
});

export const cardHeader = style({
  display: 'grid',
  gridAutoRows: 'min-content',
  alignItems: 'start',
  gap: tokens.space['050'],
  paddingInline: tokens.space['200'],
  borderTopLeftRadius: tokens.radius.large,
  borderTopRightRadius: tokens.radius.large,

  selectors: {
    '[data-size="sm"] &': { paddingInline: tokens.space['150'] },
    '&:has([data-slot="card-action"])': { gridTemplateColumns: '1fr auto' },
    '&:has([data-slot="card-description"])': { gridTemplateRows: 'auto auto' },
  },
});

export const cardTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['200'],
  lineHeight: tokens.font.lineHeight['300'],
  fontWeight: tokens.font.weight.semibold,
  color: tokens.color.text.default,

  selectors: {
    '[data-size="sm"] &': {
      fontSize: tokens.font.size['100'],
    },
  },
});

export const cardDescription = style({
  fontSize: tokens.font.size['075'],
  lineHeight: tokens.font.lineHeight['200'],
  color: tokens.color.text.subtle,
});

export const cardAction = style({
  gridColumnStart: 2,
  gridRowStart: 1,
  gridRow: 'span 2 / span 2',
  alignSelf: 'start',
  justifySelf: 'end',
});

export const cardContent = style({
  paddingInline: tokens.space['200'],

  selectors: {
    '[data-size="sm"] &': { paddingInline: tokens.space['150'] },
  },
});

export const cardFooter = style({
  display: 'flex',
  alignItems: 'center',
  padding: tokens.space['200'],
  borderTopWidth: tokens.border.width.thin,
  borderTopStyle: 'solid',
  borderTopColor: tokens.color.border.default,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  borderBottomLeftRadius: tokens.radius.large,
  borderBottomRightRadius: tokens.radius.large,

  selectors: {
    '[data-size="sm"] &': { padding: tokens.space['150'] },
  },
});
