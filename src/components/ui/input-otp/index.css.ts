import { keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const caretBlink = keyframes({
  '0%, 70%, 100%': { opacity: 1 },
  '20%, 50%': { opacity: 0 },
});

export const inputOtpContainer = style({
  display: 'flex',
  alignItems: 'center',
  selectors: {
    '&:has(:disabled)': { opacity: tokens.opacity.disabled },
  },
});

export const inputOtpInput = style({
  selectors: {
    '&:disabled': { cursor: 'not-allowed' },
  },
});

export const inputOtpGroup = style({
  display: 'flex',
  alignItems: 'center',
  borderRadius: tokens.radius.medium,

  selectors: {
    '&:has([aria-invalid="true"])': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
  },
});

export const inputOtpSlot = style({
  position: 'relative',
  display: 'flex',
  width: '32px',
  height: '32px',
  alignItems: 'center',
  justifyContent: 'center',
  borderTopWidth: tokens.border.width.thin,
  borderBottomWidth: tokens.border.width.thin,
  borderRightWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  outline: 'none',
  transitionProperty: 'border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,

  selectors: {
    '&:first-child': {
      borderLeftWidth: tokens.border.width.thin,
      borderTopLeftRadius: tokens.radius.medium,
      borderBottomLeftRadius: tokens.radius.medium,
    },
    '&:last-child': {
      borderTopRightRadius: tokens.radius.medium,
      borderBottomRightRadius: tokens.radius.medium,
    },
    '&[data-active="true"]': {
      zIndex: 1,
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&[aria-invalid="true"]': {
      borderColor: tokens.color.border.danger,
    },
  },
});

export const fakeCaret = style({
  pointerEvents: 'none',
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const fakeCaretBar = style({
  height: '16px',
  width: '1px',
  backgroundColor: tokens.color.text.default,
  animation: `${caretBlink} 1000ms infinite`,
});

export const inputOtpSeparator = style({
  display: 'flex',
  alignItems: 'center',
  color: tokens.color.icon.subtle,
});
