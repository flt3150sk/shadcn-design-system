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

export const positioner = style({
  isolation: 'isolate',
  zIndex: tokens.zIndex.tooltip,
});

export const comboboxTrigger = style({});

export const comboboxTriggerIcon = style({
  pointerEvents: 'none',
  width: '16px',
  height: '16px',
  color: tokens.color.icon.subtle,
});

export const comboboxContent = style({
  position: 'relative',
  maxHeight: 'var(--available-height)',
  width: 'var(--anchor-width)',
  maxWidth: 'var(--available-width)',
  minWidth: 'calc(var(--anchor-width) + 28px)',
  transformOrigin: 'var(--transform-origin)',
  overflow: 'hidden',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.elevation.surface.overlay,
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,

  selectors: {
    '&[data-chips="true"]': { minWidth: 'var(--anchor-width)' },
    '&[data-open]': {
      animation: `${popIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${popOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },
});

export const comboboxList = style({
  maxHeight: 'calc(var(--available-height) - 36px)',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: tokens.space['050'],

  selectors: {
    '&[data-empty]': { padding: 0 },
  },
});

export const comboboxItem = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: tokens.space['100'],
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
    '&[data-highlighted]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
  },
});

export const comboboxItemIndicator = style({
  pointerEvents: 'none',
  position: 'absolute',
  right: tokens.space['100'],
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const comboboxLabel = style({
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['075'],
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.subtle,
});

export const comboboxEmpty = style({
  display: 'none',
  width: '100%',
  justifyContent: 'center',
  paddingBlock: tokens.space['100'],
  textAlign: 'center',
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,

  selectors: {
    '[data-empty] &': { display: 'flex' },
  },
});

export const comboboxSeparator = style({
  marginInline: `calc(${tokens.space['050']} * -1)`,
  marginBlock: tokens.space['050'],
  height: '1px',
  backgroundColor: tokens.color.border.default,
});

export const comboboxChips = style({
  display: 'flex',
  minHeight: '32px',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: tokens.space['050'],
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  paddingInline: tokens.space['150'],
  paddingBlock: tokens.space['050'],
  fontSize: tokens.font.size['100'],
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&:focus-within': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:has([aria-invalid="true"])': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
  },
});

export const comboboxChip = style({
  display: 'flex',
  height: '21px',
  width: 'fit-content',
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['050'],
  borderRadius: tokens.radius.xsmall,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  paddingInline: tokens.space['100'],
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  whiteSpace: 'nowrap',
  color: tokens.color.text.default,

  selectors: {
    '&:has(:disabled)': {
      pointerEvents: 'none',
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
    },
  },
});

export const comboboxChipRemove = style({
  marginLeft: `calc(${tokens.space['050']} * -1)`,
  opacity: 0.5,

  selectors: {
    '&:hover': { opacity: 1 },
  },
});

export const comboboxChipsInput = style({
  minWidth: '64px',
  flex: 1,
  outline: 'none',
  border: 0,
  backgroundColor: 'transparent',
  fontSize: 'inherit',
  color: 'inherit',
});
