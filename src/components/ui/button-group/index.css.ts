import { globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const buttonGroup = recipe({
  base: {
    display: 'flex',
    width: 'fit-content',
    alignItems: 'stretch',

    selectors: {
      '&:has(> [data-slot="button-group"])': { gap: tokens.space['100'] },
    },
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: { flexDirection: 'column' },
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

export type ButtonGroupVariants = RecipeVariants<typeof buttonGroup>;

globalStyle('[data-slot="button-group"] > *:focus-visible', {
  position: 'relative',
  zIndex: 1,
});

// Horizontal: collapse adjacent border radii so buttons appear seamless.
globalStyle(
  '[data-slot="button-group"][data-orientation="horizontal"] > [data-slot]',
  {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
);
globalStyle(
  '[data-slot="button-group"][data-orientation="horizontal"] > [data-slot]:last-of-type',
  {
    borderTopRightRadius: tokens.radius.medium,
    borderBottomRightRadius: tokens.radius.medium,
  },
);
globalStyle(
  '[data-slot="button-group"][data-orientation="horizontal"] > [data-slot] ~ [data-slot]',
  {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderLeftWidth: 0,
  },
);

globalStyle(
  '[data-slot="button-group"][data-orientation="vertical"] > [data-slot]',
  {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
);
globalStyle(
  '[data-slot="button-group"][data-orientation="vertical"] > [data-slot]:last-of-type',
  {
    borderBottomLeftRadius: tokens.radius.medium,
    borderBottomRightRadius: tokens.radius.medium,
  },
);
globalStyle(
  '[data-slot="button-group"][data-orientation="vertical"] > [data-slot] ~ [data-slot]',
  {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderTopWidth: 0,
  },
);

export const buttonGroupText = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: tokens.space['100'],
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.default,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  paddingInline: tokens.space['150'],
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const buttonGroupSeparator = style({
  position: 'relative',
  alignSelf: 'stretch',
  backgroundColor: tokens.color.border.input,

  selectors: {
    '&[data-orientation="horizontal"]': { marginInline: '1px', width: 'auto' },
    '&[data-orientation="vertical"]': { marginBlock: '1px', height: 'auto' },
  },
});
