import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const toggle = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.space['050'],
    borderRadius: tokens.radius.medium,
    borderWidth: tokens.border.width.thin,
    borderStyle: 'solid',
    borderColor: 'transparent',
    fontFamily: tokens.font.family.sans,
    fontWeight: tokens.font.weight.medium,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    outline: 'none',
    transitionProperty: 'color, background-color, border-color, box-shadow',
    transitionDuration: tokens.motion.duration.fast,
    transitionTimingFunction: tokens.motion.easing.standard,

    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: tokens.color.background.neutral.subtle.default,
      },
      '&:focus-visible': {
        borderColor: tokens.color.border.focused,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
      },
      '&:disabled': {
        pointerEvents: 'none',
        opacity: tokens.opacity.disabled,
      },
      '&[aria-pressed="true"], &[data-pressed]': {
        backgroundColor: tokens.color.background.neutral.subtle.pressed,
      },
      '&[aria-invalid="true"]': {
        borderColor: tokens.color.border.danger,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
      },
    },
  },

  variants: {
    variant: {
      default: { backgroundColor: 'transparent', color: tokens.color.text.default },
      outline: {
        backgroundColor: 'transparent',
        color: tokens.color.text.default,
        borderColor: tokens.color.border.input,
      },
    },
    size: {
      default: {
        height: '32px',
        minWidth: '32px',
        paddingInline: tokens.space['150'],
        fontSize: tokens.font.size['100'],
      },
      sm: {
        height: '28px',
        minWidth: '28px',
        paddingInline: tokens.space['150'],
        fontSize: tokens.font.size['075'],
      },
      lg: {
        height: '36px',
        minWidth: '36px',
        paddingInline: tokens.space['150'],
        fontSize: tokens.font.size['100'],
      },
    },
  },

  defaultVariants: { variant: 'default', size: 'default' },
});

export type ToggleVariants = RecipeVariants<typeof toggle>;
