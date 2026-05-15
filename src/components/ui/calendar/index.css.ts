import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const calendar = style({
  width: 'fit-content',
  padding: tokens.space['100'],
  backgroundColor: tokens.elevation.surface.default,
  vars: {
    '--ds-cell-radius': tokens.radius.small,
    '--ds-cell-size': '28px',
  } as Record<string, string>,
});

export const months = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['200'],

  '@media': {
    '(min-width: 768px)': { flexDirection: 'row' },
  },
});

export const month = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: tokens.space['200'],
});

export const nav = style({
  position: 'absolute',
  insetInline: 0,
  top: 0,
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.space['050'],
});

export const navButton = style({
  width: 'var(--ds-cell-size)',
  height: 'var(--ds-cell-size)',
  padding: 0,
  userSelect: 'none',

  selectors: {
    '&[aria-disabled="true"]': { opacity: tokens.opacity.disabled },
  },
});

export const monthCaption = style({
  display: 'flex',
  height: 'var(--ds-cell-size)',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: 'var(--ds-cell-size)',
});

export const dropdowns = style({
  display: 'flex',
  height: 'var(--ds-cell-size)',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  gap: tokens.space['075'],
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
});

export const dropdownRoot = style({
  position: 'relative',
  borderRadius: 'var(--ds-cell-radius)',
});

export const dropdown = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: tokens.elevation.surface.overlay,
  opacity: 0,
});

export const captionLabel = style({
  fontWeight: tokens.font.weight.medium,
  userSelect: 'none',
  fontSize: tokens.font.size['100'],
});

export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
});

export const weekdays = style({
  display: 'flex',
});

export const weekday = style({
  flex: 1,
  borderRadius: 'var(--ds-cell-radius)',
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.regular,
  color: tokens.color.text.subtle,
  userSelect: 'none',
});

export const week = style({
  marginTop: tokens.space['100'],
  display: 'flex',
  width: '100%',
});

export const weekNumber = style({
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.subtle,
  userSelect: 'none',
});

export const day = style({
  position: 'relative',
  aspectRatio: '1 / 1',
  height: '100%',
  width: '100%',
  borderRadius: 'var(--ds-cell-radius)',
  padding: 0,
  textAlign: 'center',
  userSelect: 'none',
});

export const rangeStart = style({
  position: 'relative',
  isolation: 'isolate',
  zIndex: 0,
  borderTopLeftRadius: 'var(--ds-cell-radius)',
  borderBottomLeftRadius: 'var(--ds-cell-radius)',
  backgroundColor: tokens.color.background.neutral.subtle.default,
});

export const rangeMiddle = style({
  borderRadius: 0,
});

export const rangeEnd = style({
  position: 'relative',
  isolation: 'isolate',
  zIndex: 0,
  borderTopRightRadius: 'var(--ds-cell-radius)',
  borderBottomRightRadius: 'var(--ds-cell-radius)',
  backgroundColor: tokens.color.background.neutral.subtle.default,
});

export const today = style({
  borderRadius: 'var(--ds-cell-radius)',
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.default,

  selectors: {
    '&[data-selected="true"]': { borderRadius: 0 },
  },
});

export const outside = style({
  color: tokens.color.text.subtle,
});

export const disabled = style({
  color: tokens.color.text.subtle,
  opacity: tokens.opacity.disabled,
});

export const hidden = style({
  visibility: 'hidden',
});

export const dayButton = style({
  position: 'relative',
  isolation: 'isolate',
  zIndex: 1,
  display: 'flex',
  aspectRatio: '1 / 1',
  width: '100%',
  minWidth: 'var(--ds-cell-size)',
  flexDirection: 'column',
  gap: tokens.space['050'],
  border: 0,
  lineHeight: 1,
  fontWeight: tokens.font.weight.regular,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  color: tokens.color.text.default,

  selectors: {
    '&[data-range-start="true"], &[data-range-end="true"], &[data-selected-single="true"]': {
      backgroundColor: tokens.color.background.brand.bold.default,
      color: tokens.color.text.inverse,
      borderRadius: 'var(--ds-cell-radius)',
    },
    '&[data-range-middle="true"]': {
      backgroundColor: tokens.color.background.neutral.subtle.default,
      color: tokens.color.text.default,
      borderRadius: 0,
    },
  },
});

globalStyle(`${dayButton} > span`, {
  fontSize: tokens.font.size['075'],
  opacity: 0.7,
});
