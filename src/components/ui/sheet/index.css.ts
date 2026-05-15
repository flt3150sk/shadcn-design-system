import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const sheetOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: tokens.zIndex.blanket,
  backgroundColor: tokens.color.background.blanket.default,
  transitionProperty: 'opacity',
  transitionDuration: tokens.motion.duration.medium,

  selectors: {
    '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
  },
});

export const sheetContent = style({
  position: 'fixed',
  zIndex: tokens.zIndex.dialog,
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['200'],
  backgroundColor: tokens.elevation.surface.overlay,
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  transitionProperty: 'transform, opacity',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
    '&[data-side="bottom"]': {
      insetInline: 0,
      bottom: 0,
      height: 'auto',
      borderTopWidth: tokens.border.width.thin,
      borderTopStyle: 'solid',
      borderTopColor: tokens.color.border.default,
    },
    '&[data-side="bottom"][data-starting-style], &[data-side="bottom"][data-ending-style]': {
      transform: 'translateY(2.5rem)',
    },
    '&[data-side="top"]': {
      insetInline: 0,
      top: 0,
      height: 'auto',
      borderBottomWidth: tokens.border.width.thin,
      borderBottomStyle: 'solid',
      borderBottomColor: tokens.color.border.default,
    },
    '&[data-side="top"][data-starting-style], &[data-side="top"][data-ending-style]': {
      transform: 'translateY(-2.5rem)',
    },
    '&[data-side="left"]': {
      insetBlock: 0,
      left: 0,
      height: '100%',
      width: '75%',
      borderRightWidth: tokens.border.width.thin,
      borderRightStyle: 'solid',
      borderRightColor: tokens.color.border.default,
    },
    '&[data-side="left"][data-starting-style], &[data-side="left"][data-ending-style]': {
      transform: 'translateX(-2.5rem)',
    },
    '&[data-side="right"]': {
      insetBlock: 0,
      right: 0,
      height: '100%',
      width: '75%',
      borderLeftWidth: tokens.border.width.thin,
      borderLeftStyle: 'solid',
      borderLeftColor: tokens.color.border.default,
    },
    '&[data-side="right"][data-starting-style], &[data-side="right"][data-ending-style]': {
      transform: 'translateX(2.5rem)',
    },
  },

  '@media': {
    '(min-width: 640px)': {
      selectors: {
        '&[data-side="left"], &[data-side="right"]': { maxWidth: '24rem' },
      },
    },
  },
});

export const sheetCloseButton = style({
  position: 'absolute',
  top: tokens.space['150'],
  right: tokens.space['150'],
});

export const sheetHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  padding: tokens.space['200'],
});

export const sheetFooter = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['100'],
  padding: tokens.space['200'],
});

export const sheetTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['200'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const sheetDescription = style({
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
});

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
});
