import { globalStyle, keyframes, style } from '@vanilla-extract/css';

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

export const dialogOverlay = style({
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

export const dialogContent = style({
  position: 'fixed',
  top: '50%',
  left: '50%',
  zIndex: tokens.zIndex.dialog,
  display: 'grid',
  width: '100%',
  maxWidth: 'calc(100% - 32px)',
  transform: 'translate(-50%, -50%)',
  gap: tokens.space['200'],
  borderRadius: tokens.radius.large,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['200'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  boxShadow: tokens.elevation.shadow.overlay,
  outline: 'none',

  '@media': {
    '(min-width: 640px)': {
      maxWidth: '24rem',
    },
  },

  selectors: {
    '&[data-open]': {
      animation: `${zoomIn} ${tokens.motion.duration.fast} ${tokens.motion.easing.enter}`,
    },
    '&[data-closed]': {
      animation: `${zoomOut} ${tokens.motion.duration.fast} ${tokens.motion.easing.exit}`,
    },
  },
});

export const dialogCloseButton = style({
  position: 'absolute',
  top: tokens.space['100'],
  right: tokens.space['100'],
});

export const dialogHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['100'],
});

export const dialogFooter = style({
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
});

export const dialogTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['200'],
  lineHeight: 1,
  fontWeight: tokens.font.weight.medium,
});

export const dialogDescription = style({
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

globalStyle('[data-slot="dialog-content"] a', {
  textDecorationLine: 'underline',
});
