import { keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const popIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.95)' },
  to: { opacity: 1, transform: 'scale(1)' },
});

const popOut = keyframes({
  from: { opacity: 1, transform: 'scale(1)' },
  to: { opacity: 0, transform: 'scale(0.95)' },
});

export const selectGroup = style({
  scrollMargin: tokens.space['050'],
  padding: tokens.space['050'],
});

export const selectValue = style({
  display: 'flex',
  flex: 1,
  textAlign: 'left',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const selectTrigger = style({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.space['075'],
  paddingBlock: tokens.space['100'],
  paddingInlineStart: tokens.space['150'],
  paddingInlineEnd: tokens.space['100'],
  borderRadius: tokens.radius.small,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  fontSize: tokens.font.size['100'],
  whiteSpace: 'nowrap',
  color: tokens.color.text.default,
  cursor: 'pointer',
  outline: 'none',
  userSelect: 'none',
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&[data-size="default"]': { height: '32px' },
    '&[data-size="sm"]': { height: '28px', borderRadius: tokens.radius.small },
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:disabled, &[data-disabled]': {
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
    },
    '&[aria-invalid="true"]': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
    '&[data-placeholder]': { color: tokens.color.text.subtle },
  },
});

export const positioner = style({
  isolation: 'isolate',
  zIndex: tokens.zIndex.tooltip,
});

export const selectContent = style({
  position: 'relative',
  maxHeight: 'var(--available-height)',
  width: 'var(--anchor-width)',
  minWidth: '144px',
  transformOrigin: 'var(--transform-origin)',
  overflowX: 'hidden',
  overflowY: 'auto',
  borderRadius: tokens.radius.small,
  backgroundColor: tokens.elevation.surface.overlay,
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  selectors: {
    '&[data-open]': {
      animation: `${popIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${popOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },
});

export const selectLabel = style({
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.subtle,
});

export const selectItem = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: tokens.space['075'],
  borderRadius: tokens.radius.small,
  paddingLeft: tokens.space['100'],
  paddingRight: tokens.space['400'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['100'],
  cursor: 'default',
  outline: 'none',
  userSelect: 'none',

  selectors: {
    '&:focus, &[data-highlighted]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
  },
});

export const selectItemText = style({
  display: 'flex',
  flex: 1,
  flexShrink: 0,
  gap: tokens.space['100'],
  whiteSpace: 'nowrap',
});

export const selectItemIndicator = style({
  pointerEvents: 'none',
  position: 'absolute',
  right: tokens.space['100'],
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const selectSeparator = style({
  pointerEvents: 'none',
  marginInline: `calc(${tokens.space['050']} * -1)`,
  marginBlock: tokens.space['050'],
  height: '1px',
  backgroundColor: tokens.color.border.default,
});

export const selectScrollButton = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  paddingBlock: tokens.space['050'],
  backgroundColor: tokens.elevation.surface.overlay,
  cursor: 'default',
  zIndex: 1,
});

export const triggerIcon = style({
  pointerEvents: 'none',
  width: '16px',
  height: '16px',
  color: tokens.color.icon.subtle,
});
