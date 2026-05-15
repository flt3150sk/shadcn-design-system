import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const badge = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    gap: tokens.space['050'],
    height: '20px',
    width: 'fit-content',
    paddingInline: tokens.space['100'],
    paddingBlock: '2px',
    borderRadius: tokens.radius.full,
    borderWidth: tokens.border.width.thin,
    borderStyle: 'solid',
    borderColor: 'transparent',
    fontFamily: tokens.font.family.sans,
    fontSize: tokens.font.size['075'],
    lineHeight: tokens.font.lineHeight['100'],
    fontWeight: tokens.font.weight.medium,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: tokens.motion.duration.fast,
    transitionTimingFunction: tokens.motion.easing.standard,

    selectors: {
      '&:focus-visible': {
        borderColor: tokens.color.border.focused,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
      },
      '&[aria-invalid="true"]': {
        borderColor: tokens.color.border.danger,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
      },
    },
  },

  variants: {
    variant: {
      default: {
        backgroundColor: tokens.color.background.brand.bold.default,
        color: tokens.color.text.inverse,
      },
      secondary: {
        backgroundColor: tokens.color.background.neutral.subtle.default,
        color: tokens.color.text.default,
      },
      destructive: {
        backgroundColor: tokens.color.background.danger.subtle.default,
        color: tokens.color.text.danger,
      },
      outline: {
        borderColor: tokens.color.border.default,
        color: tokens.color.text.default,
      },
      ghost: {
        backgroundColor: 'transparent',
        color: tokens.color.text.default,
        selectors: {
          '&:hover': {
            backgroundColor: tokens.color.background.neutral.subtle.default,
          },
        },
      },
      link: {
        backgroundColor: 'transparent',
        color: tokens.color.link.default,
        textUnderlineOffset: '4px',
        selectors: {
          '&:hover': {
            textDecorationLine: 'underline',
          },
        },
      },
    },
  },

  defaultVariants: {
    variant: 'default',
  },
});

export type BadgeVariants = RecipeVariants<typeof badge>;
