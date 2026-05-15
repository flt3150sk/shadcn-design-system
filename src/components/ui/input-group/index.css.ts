import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const inputGroup = style({
  position: 'relative',
  display: 'flex',
  height: '32px',
  width: '100%',
  minWidth: 0,
  alignItems: 'center',
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&:has(:disabled)': {
      backgroundColor: tokens.color.background.disabled,
      opacity: tokens.opacity.disabled,
    },
    '&:has([data-slot="input-group-control"]:focus-visible)': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:has([aria-invalid="true"])': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
    '&:has(> textarea), &:has(> [data-align="block-start"]), &:has(> [data-align="block-end"])': {
      height: 'auto',
      flexDirection: 'column',
    },
  },
});

export const inputGroupAddon = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.space['100'],
    paddingBlock: tokens.space['075'],
    fontSize: tokens.font.size['100'],
    fontWeight: tokens.font.weight.medium,
    color: tokens.color.text.subtle,
    cursor: 'text',
    userSelect: 'none',
  },
  variants: {
    align: {
      'inline-start': { order: -1, paddingLeft: tokens.space['100'] },
      'inline-end': { order: 1, paddingRight: tokens.space['100'] },
      'block-start': {
        order: -1,
        width: '100%',
        justifyContent: 'flex-start',
        paddingInline: tokens.space['150'],
        paddingTop: tokens.space['100'],
      },
      'block-end': {
        order: 1,
        width: '100%',
        justifyContent: 'flex-start',
        paddingInline: tokens.space['150'],
        paddingBottom: tokens.space['100'],
      },
    },
  },
  defaultVariants: { align: 'inline-start' },
});

export type InputGroupAddonVariants = RecipeVariants<typeof inputGroupAddon>;

export const inputGroupButton = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.space['100'],
    fontSize: tokens.font.size['075'],
    boxShadow: 'none',
  },
  variants: {
    size: {
      xs: {
        height: '24px',
        gap: tokens.space['050'],
        borderRadius: tokens.radius.small,
        paddingInline: tokens.space['100'],
      },
      sm: {},
      'icon-xs': {
        height: '24px',
        width: '24px',
        padding: 0,
        borderRadius: tokens.radius.small,
      },
      'icon-sm': {
        height: '32px',
        width: '32px',
        padding: 0,
      },
    },
  },
  defaultVariants: { size: 'xs' },
});

export type InputGroupButtonVariants = RecipeVariants<typeof inputGroupButton>;

export const inputGroupText = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['100'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
});

export const inputGroupControl = style({
  flex: 1,
  borderRadius: 0,
  border: 0,
  backgroundColor: 'transparent',
  boxShadow: 'none',
  outline: 'none',

  selectors: {
    '&:focus-visible': { boxShadow: 'none' },
    '&:disabled': { backgroundColor: 'transparent' },
    '&[aria-invalid="true"]': { boxShadow: 'none' },
  },
});

export const inputGroupTextareaControl = style([inputGroupControl, {
  paddingBlock: tokens.space['100'],
  resize: 'none',
}]);
