import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const tabs = style({
  display: 'flex',
  gap: tokens.space['100'],

  selectors: {
    '&[data-orientation="horizontal"]': { flexDirection: 'column' },
  },
});

export const tabsList = recipe({
  base: {
    display: 'inline-flex',
    width: 'fit-content',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3px',
    borderRadius: tokens.radius.medium,
    color: tokens.color.text.subtle,

    selectors: {
      '[data-orientation="horizontal"] &': { height: '32px' },
      '[data-orientation="vertical"] &': { height: 'fit-content', flexDirection: 'column' },
    },
  },
  variants: {
    variant: {
      default: { backgroundColor: tokens.color.background.neutral.subtle.default },
      line: { gap: tokens.space['050'], backgroundColor: 'transparent', borderRadius: 0 },
    },
  },
  defaultVariants: { variant: 'default' },
});

export type TabsListVariants = RecipeVariants<typeof tabsList>;

export const tabsTrigger = style({
  position: 'relative',
  display: 'inline-flex',
  height: 'calc(100% - 1px)',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['075'],
  paddingInline: tokens.space['100'],
  paddingBlock: '2px',
  borderRadius: tokens.radius.small,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: 'transparent',
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  whiteSpace: 'nowrap',
  color: tokens.color.text.subtle,
  cursor: 'pointer',
  outline: 'none',
  backgroundColor: 'transparent',
  transitionProperty: 'color, background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:hover': { color: tokens.color.text.default },
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:disabled, &[aria-disabled="true"]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
    '[data-variant="default"] &[data-active]': {
      backgroundColor: tokens.elevation.surface.default,
      color: tokens.color.text.default,
      boxShadow: tokens.elevation.shadow.raised,
    },
    '[data-orientation="vertical"] &': {
      width: '100%',
      justifyContent: 'flex-start',
    },
    '[data-variant="line"] &::after': {
      content: '""',
      position: 'absolute',
      backgroundColor: tokens.color.text.default,
      opacity: 0,
      transitionProperty: 'opacity',
      transitionDuration: tokens.motion.duration.fast,
    },
    '[data-orientation="horizontal"][data-variant="line"] &::after': {
      insetInline: 0,
      bottom: '-5px',
      height: '2px',
    },
    '[data-orientation="vertical"][data-variant="line"] &::after': {
      insetBlock: 0,
      right: '-4px',
      width: '2px',
    },
    '[data-variant="line"] &[data-active]::after': { opacity: 1 },
    '[data-variant="line"] &[data-active]': {
      color: tokens.color.text.default,
    },
  },
});

export const tabsContent = style({
  flex: 1,
  fontSize: tokens.font.size['100'],
  outline: 'none',
});
