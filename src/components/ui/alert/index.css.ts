import { globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const alert = recipe({
  base: {
    position: 'relative',
    display: 'grid',
    width: '100%',
    gap: '2px',
    paddingInline: tokens.space['150'],
    paddingBlock: tokens.space['100'],
    borderRadius: tokens.radius.medium,
    borderWidth: tokens.border.width.thin,
    borderStyle: 'solid',
    borderColor: tokens.color.border.default,
    textAlign: 'left',
    fontSize: tokens.font.size['100'],
    lineHeight: tokens.font.lineHeight['200'],

    selectors: {
      '&:has([data-slot="alert-action"])': {
        paddingInlineEnd: tokens.space['600'],
      },
      '&:has(> svg)': {
        gridTemplateColumns: 'auto 1fr',
        columnGap: tokens.space['100'],
      },
    },
  },

  variants: {
    variant: {
      default: {
        backgroundColor: tokens.elevation.surface.raised,
        color: tokens.color.text.default,
      },
      destructive: {
        backgroundColor: tokens.elevation.surface.raised,
        color: tokens.color.text.danger,
        borderColor: tokens.color.border.danger,
      },
    },
  },

  defaultVariants: { variant: 'default' },
});

export type AlertVariants = RecipeVariants<typeof alert>;

globalStyle('[data-slot="alert"] > svg', {
  gridRow: 'span 2',
  transform: 'translateY(2px)',
  color: 'currentColor',
  width: '16px',
  height: '16px',
});

export const alertTitle = style({
  fontWeight: tokens.font.weight.medium,

  selectors: {
    '[data-slot="alert"]:has(> svg) > &': { gridColumnStart: 2 },
  },
});

export const alertDescription = style({
  fontSize: tokens.font.size['075'],
  lineHeight: tokens.font.lineHeight['200'],
  color: tokens.color.text.subtle,
  textWrap: 'balance',

  selectors: {
    '[data-variant="destructive"] &': {
      color: tokens.color.text.danger,
    },
  },
});

export const alertAction = style({
  position: 'absolute',
  top: tokens.space['100'],
  right: tokens.space['100'],
});
