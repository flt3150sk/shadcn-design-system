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

const zoomIn = keyframes({
  from: { opacity: 0, transform: 'translate(-50%, -50%) scale(0.95)' },
  to: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
});

const zoomOut = keyframes({
  from: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
  to: { opacity: 0, transform: 'translate(-50%, -50%) scale(0.95)' },
});

export const alertDialogOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: tokens.zIndex.blanket,
  isolation: 'isolate',
  backgroundColor: tokens.color.background.blanket.default,

  selectors: {
    '&[data-open]': {
      animation: `${fadeIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.standard}`,
    },
    '&[data-closed]': {
      animation: `${fadeOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.standard}`,
    },
  },
});

export const alertDialogContent = style({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: tokens.zIndex.dialog,
  display: 'grid',
  width: '100%',
  transform: 'translate(-50%, -50%)',
  gap: tokens.space['200'],
  borderRadius: tokens.radius.large,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['200'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  selectors: {
    '&[data-size="default"]': { maxWidth: '20rem' },
    '&[data-size="sm"]': { maxWidth: '20rem' },
    '&[data-open]': {
      animation: `${zoomIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${zoomOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },

  '@media': {
    '(min-width: 640px)': {
      maxWidth: '24rem',
    },
  },
});

export const alertDialogHeader = style({
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  placeItems: 'center',
  gap: tokens.space['075'],
  textAlign: 'center',

  selectors: {
    '&:has([data-slot="alert-dialog-media"])': {
      gridTemplateRows: 'auto auto 1fr',
      columnGap: tokens.space['200'],
    },
  },

  '@media': {
    '(min-width: 640px)': {
      placeItems: 'start',
      textAlign: 'left',
    },
  },
});

export const alertDialogFooter = style({
  marginInline: `calc(${tokens.space['200']} * -1)`,
  marginBottom: `calc(${tokens.space['200']} * -1)`,
  display: 'flex',
  flexDirection: 'column-reverse',
  gap: tokens.space['100'],
  borderBottomLeftRadius: tokens.radius.large,
  borderBottomRightRadius: tokens.radius.large,
  borderTopWidth: tokens.border.width.thin,
  borderTopStyle: 'solid',
  borderTopColor: tokens.color.border.default,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  padding: tokens.space['200'],

  '@media': {
    '(min-width: 640px)': {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
  },

  selectors: {
    '[data-size="sm"] &': {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
    },
  },
});

export const alertDialogMedia = style({
  marginBottom: tokens.space['100'],
  display: 'inline-flex',
  width: '40px',
  height: '40px',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.medium,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.default,
});

export const alertDialogTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['200'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const alertDialogDescription = style({
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
  textWrap: 'balance',
});
