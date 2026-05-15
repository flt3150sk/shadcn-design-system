import { globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const itemGroup = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: tokens.space['200'],

  selectors: {
    '&:has([data-size="sm"])': { gap: tokens.space['150'] },
    '&:has([data-size="xs"])': { gap: tokens.space['100'] },
  },
});

export const itemSeparator = style({
  marginBlock: tokens.space['100'],
});

export const item = recipe({
  base: {
    display: 'flex',
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderRadius: tokens.radius.medium,
    borderWidth: tokens.border.width.thin,
    borderStyle: 'solid',
    borderColor: 'transparent',
    fontSize: tokens.font.size['100'],
    lineHeight: tokens.font.lineHeight['200'],
    color: tokens.color.text.default,
    outline: 'none',
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: tokens.motion.duration.fast,
    transitionTimingFunction: tokens.motion.easing.standard,

    selectors: {
      '&:focus-visible': {
        borderColor: tokens.color.border.focused,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
      },
    },
  },
  variants: {
    variant: {
      default: { borderColor: 'transparent' },
      outline: { borderColor: tokens.color.border.default },
      muted: {
        borderColor: 'transparent',
        backgroundColor: tokens.color.background.neutral.subtle.default,
      },
    },
    size: {
      default: { gap: tokens.space['150'], paddingInline: tokens.space['200'], paddingBlock: tokens.space['150'] },
      sm: { gap: tokens.space['150'], paddingInline: tokens.space['200'], paddingBlock: tokens.space['150'] },
      xs: { gap: tokens.space['100'], paddingInline: tokens.space['150'], paddingBlock: tokens.space['100'] },
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export type ItemVariants = RecipeVariants<typeof item>;

// Anchor children of Item should hover with neutral subtle background.
globalStyle('a[data-slot="item"]:hover', {
  backgroundColor: tokens.color.background.neutral.subtle.default,
});

export const itemMedia = recipe({
  base: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.space['100'],
  },
  variants: {
    variant: {
      default: { backgroundColor: 'transparent' },
      icon: {},
      image: {
        width: '40px',
        height: '40px',
        overflow: 'hidden',
        borderRadius: tokens.radius.xsmall,

        selectors: {
          '[data-size="sm"] &': { width: '32px', height: '32px' },
          '[data-size="xs"] &': { width: '24px', height: '24px' },
        },
      },
    },
  },
  defaultVariants: { variant: 'default' },
});

export type ItemMediaVariants = RecipeVariants<typeof itemMedia>;

globalStyle(`[data-slot="item-media"][data-variant="image"] img`, {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const itemContent = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: tokens.space['050'],

  selectors: {
    '[data-size="xs"] &': { gap: 0 },
  },
});

export const itemTitle = style({
  display: 'inline-flex',
  width: 'fit-content',
  alignItems: 'center',
  flexWrap: 'nowrap',
  gap: tokens.space['100'],
  fontSize: tokens.font.size['100'],
  lineHeight: tokens.font.lineHeight['200'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const itemDescription = style({
  fontSize: tokens.font.size['075'],
  lineHeight: tokens.font.lineHeight['200'],
  color: tokens.color.text.subtle,
  textAlign: 'left',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',

  selectors: {
    '[data-size="xs"] &': { fontSize: tokens.font.size['075'] },
  },
});

export const itemActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['100'],
});

export const itemHeader = style({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.space['100'],
});

export const itemFooter = style({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.space['100'],
});
