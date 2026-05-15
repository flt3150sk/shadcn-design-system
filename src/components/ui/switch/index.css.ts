import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const switchRoot = recipe({
  base: {
    position: 'relative',
    display: 'inline-flex',
    flexShrink: 0,
    alignItems: 'center',
    borderRadius: tokens.radius.full,
    borderWidth: tokens.border.width.thin,
    borderStyle: 'solid',
    borderColor: 'transparent',
    cursor: 'pointer',
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: tokens.motion.duration.fast,
    transitionTimingFunction: tokens.motion.easing.standard,
    outline: 'none',

    selectors: {
      '&[data-checked]': {
        backgroundColor: tokens.color.background.brand.bold.default,
      },
      '&[data-unchecked]': {
        backgroundColor: tokens.color.border.input,
      },
      '&[data-disabled]': {
        cursor: 'not-allowed',
        opacity: tokens.opacity.disabled,
      },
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
    size: {
      sm: { height: '14px', width: '24px' },
      default: { height: '18.4px', width: '32px' },
    },
  },

  defaultVariants: { size: 'default' },
});

export type SwitchVariants = RecipeVariants<typeof switchRoot>;

export const switchThumb = style({
  pointerEvents: 'none',
  display: 'block',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.elevation.surface.default,
  transitionProperty: 'transform',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '[data-size="sm"] &': { width: '12px', height: '12px' },
    '[data-size="default"] &': { width: '16px', height: '16px' },
    '[data-checked] &': { transform: 'translateX(calc(100% - 2px))' },
    '[data-unchecked] &': { transform: 'translateX(0)' },
  },
});
