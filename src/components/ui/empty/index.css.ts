import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const empty = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flex: 1,
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['200'],
  borderRadius: tokens.radius.large,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'dashed',
  borderColor: tokens.color.border.default,
  padding: tokens.space['300'],
  textAlign: 'center',
  textWrap: 'balance',
});

export const emptyHeader = style({
  display: 'flex',
  maxWidth: '24rem',
  flexDirection: 'column',
  alignItems: 'center',
  gap: tokens.space['100'],
});

export const emptyMedia = recipe({
  base: {
    marginBottom: tokens.space['100'],
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  variants: {
    variant: {
      default: { backgroundColor: 'transparent' },
      icon: {
        width: '32px',
        height: '32px',
        borderRadius: tokens.radius.medium,
        backgroundColor: tokens.color.background.neutral.subtle.default,
        color: tokens.color.text.default,
      },
    },
  },
  defaultVariants: { variant: 'default' },
});

export type EmptyMediaVariants = RecipeVariants<typeof emptyMedia>;

export const emptyTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  letterSpacing: tokens.font.letterSpacing.tight,
  color: tokens.color.text.default,
});

export const emptyDescription = style({
  fontSize: tokens.font.size['100'],
  lineHeight: tokens.font.lineHeight['300'],
  color: tokens.color.text.subtle,
});

export const emptyContent = style({
  display: 'flex',
  width: '100%',
  maxWidth: '24rem',
  minWidth: 0,
  flexDirection: 'column',
  alignItems: 'center',
  gap: tokens.space['150'],
  fontSize: tokens.font.size['100'],
  textWrap: 'balance',
});
