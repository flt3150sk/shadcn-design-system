import { keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

export const navigationMenu = style({
  position: 'relative',
  display: 'flex',
  maxWidth: 'max-content',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
});

export const navigationMenuList = style({
  display: 'flex',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 0,
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const navigationMenuItem = style({
  position: 'relative',
});

export const navigationMenuTrigger = style({
  display: 'inline-flex',
  height: '36px',
  width: 'max-content',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.medium,
  paddingInline: tokens.space['150'],
  paddingBlock: tokens.space['075'],
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  outline: 'none',
  transitionProperty: 'background-color, color',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:hover, &:focus': {
      backgroundColor: tokens.color.background.neutral.subtle.default,
    },
    '&:focus-visible': {
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:disabled': { pointerEvents: 'none', opacity: tokens.opacity.disabled },
    '&[data-open], &[data-popup-open]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
  },
});

export const navigationMenuChevron = style({
  position: 'relative',
  top: '1px',
  marginLeft: tokens.space['050'],
  width: '12px',
  height: '12px',
  transitionProperty: 'transform',
  transitionDuration: tokens.motion.duration.medium,

  selectors: {
    '[data-open] &, [data-popup-open] &': { transform: 'rotate(180deg)' },
  },
});

export const navigationMenuContent = style({
  height: '100%',
  width: 'auto',
  padding: tokens.space['050'],
  transitionProperty: 'opacity, transform',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  },
});

export const positioner = style({
  isolation: 'isolate',
  zIndex: tokens.zIndex.tooltip,
  height: 'var(--positioner-height)',
  width: 'var(--positioner-width)',
  maxWidth: 'var(--available-width)',
  transitionProperty: 'top, left, right, bottom',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: tokens.motion.easing.standard,
});

export const popup = style({
  position: 'relative',
  height: 'var(--popup-height)',
  width: 'var(--popup-width)',
  transformOrigin: 'var(--transform-origin)',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.elevation.surface.overlay,
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  selectors: {
    '&[data-starting-style], &[data-ending-style]': {
      transform: 'scale(0.9)',
      opacity: 0,
    },
  },
});

export const viewport = style({
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
});

export const navigationMenuLink = style({
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['100'],
  borderRadius: tokens.radius.medium,
  padding: tokens.space['100'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  textDecorationLine: 'none',
  outline: 'none',
  transitionProperty: 'background-color, color',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&:hover, &:focus': {
      backgroundColor: tokens.color.background.neutral.subtle.default,
    },
    '&[data-active]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
  },
});

export const navigationMenuIndicator = style({
  top: '100%',
  zIndex: 1,
  display: 'flex',
  height: '6px',
  alignItems: 'flex-end',
  justifyContent: 'center',
  overflow: 'hidden',

  selectors: {
    '&[data-state="hidden"]': {
      animation: `${fadeOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.standard}`,
    },
    '&[data-state="visible"]': {
      animation: `${fadeIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.standard}`,
    },
  },
});

export const navigationMenuIndicatorArrow = style({
  position: 'relative',
  top: '60%',
  height: '8px',
  width: '8px',
  transform: 'rotate(45deg)',
  borderTopLeftRadius: tokens.radius.xsmall,
  backgroundColor: tokens.elevation.surface.overlay,
  boxShadow: tokens.elevation.shadow.raised,
});
