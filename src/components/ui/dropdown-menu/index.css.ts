import { keyframes, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

const popIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' },
});

const popOut = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' },
});

export const positioner = style({
  isolation: 'isolate',
  zIndex: tokens.zIndex.tooltip,
  outline: 'none',
});

export const menuContent = style({
  maxHeight: 'var(--available-height)',
  width: 'var(--anchor-width)',
  minWidth: '128px',
  transformOrigin: 'var(--transform-origin)',
  overflowX: 'hidden',
  overflowY: 'auto',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['050'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  selectors: {
    '&[data-open]': {
      animation: `${popIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${popOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
      overflow: 'hidden',
    },
  },
});

export const menuSubContent = style({
  width: 'auto',
  minWidth: '96px',
  transformOrigin: 'var(--transform-origin)',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['050'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',
});

export const menuLabel = style({
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.subtle,

  selectors: {
    '&[data-inset]': { paddingLeft: tokens.space['500'] },
  },
});

export const menuItem = recipe({
  base: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: tokens.space['075'],
    borderRadius: tokens.radius.small,
    paddingInline: tokens.space['100'],
    paddingBlock: tokens.space['050'],
    fontSize: tokens.font.size['100'],
    cursor: 'default',
    outline: 'none',
    userSelect: 'none',

    selectors: {
      '&:focus, &[data-highlighted]': {
        backgroundColor: tokens.color.background.neutral.subtle.hovered,
        color: tokens.color.text.default,
      },
      '&[data-inset]': { paddingLeft: tokens.space['500'] },
      '&[data-disabled]': {
        pointerEvents: 'none',
        opacity: tokens.opacity.disabled,
      },
      '&[data-popup-open], &[data-open]': {
        backgroundColor: tokens.color.background.neutral.subtle.default,
      },
    },
  },
  variants: {
    variant: {
      default: { color: tokens.color.text.default },
      destructive: {
        color: tokens.color.text.danger,
        selectors: {
          '&:focus, &[data-highlighted]': {
            backgroundColor: tokens.color.background.danger.subtle.hovered,
            color: tokens.color.text.danger,
          },
        },
      },
    },
  },
  defaultVariants: { variant: 'default' },
});

export type MenuItemVariants = RecipeVariants<typeof menuItem>;

export const menuCheckOrRadioItem = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['075'],
  borderRadius: tokens.radius.small,
  paddingLeft: tokens.space['100'],
  paddingRight: tokens.space['400'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  cursor: 'default',
  outline: 'none',
  userSelect: 'none',

  selectors: {
    '&:focus, &[data-highlighted]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
    '&[data-inset]': { paddingLeft: tokens.space['500'] },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
  },
});

export const menuIndicator = style({
  pointerEvents: 'none',
  position: 'absolute',
  right: tokens.space['100'],
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const menuSeparator = style({
  marginInline: `calc(${tokens.space['050']} * -1)`,
  marginBlock: tokens.space['050'],
  height: '1px',
  backgroundColor: tokens.color.border.default,
});

export const menuShortcut = style({
  marginLeft: 'auto',
  fontSize: tokens.font.size['075'],
  letterSpacing: '0.1em',
  color: tokens.color.text.subtle,
});

export const subTriggerChevron = style({
  marginLeft: 'auto',
  color: 'currentColor',
});
