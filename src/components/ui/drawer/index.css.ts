import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const drawerOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: tokens.zIndex.blanket,
  backgroundColor: tokens.color.background.blanket.default,
});

export const drawerContent = style({
  position: 'fixed',
  zIndex: tokens.zIndex.dialog,
  display: 'flex',
  height: 'auto',
  flexDirection: 'column',
  backgroundColor: tokens.elevation.surface.overlay,
  color: tokens.color.text.default,
  fontSize: tokens.font.size['100'],

  selectors: {
    '&[data-vaul-drawer-direction="bottom"]': {
      insetInline: 0,
      bottom: 0,
      marginTop: '6rem',
      maxHeight: '80vh',
      borderTopLeftRadius: tokens.radius.large,
      borderTopRightRadius: tokens.radius.large,
      borderTopWidth: tokens.border.width.thin,
      borderTopStyle: 'solid',
      borderTopColor: tokens.color.border.default,
    },
    '&[data-vaul-drawer-direction="top"]': {
      insetInline: 0,
      top: 0,
      marginBottom: '6rem',
      maxHeight: '80vh',
      borderBottomLeftRadius: tokens.radius.large,
      borderBottomRightRadius: tokens.radius.large,
      borderBottomWidth: tokens.border.width.thin,
      borderBottomStyle: 'solid',
      borderBottomColor: tokens.color.border.default,
    },
    '&[data-vaul-drawer-direction="left"]': {
      insetBlock: 0,
      left: 0,
      width: '75%',
      borderTopRightRadius: tokens.radius.large,
      borderBottomRightRadius: tokens.radius.large,
      borderRightWidth: tokens.border.width.thin,
      borderRightStyle: 'solid',
      borderRightColor: tokens.color.border.default,
    },
    '&[data-vaul-drawer-direction="right"]': {
      insetBlock: 0,
      right: 0,
      width: '75%',
      borderTopLeftRadius: tokens.radius.large,
      borderBottomLeftRadius: tokens.radius.large,
      borderLeftWidth: tokens.border.width.thin,
      borderLeftStyle: 'solid',
      borderLeftColor: tokens.color.border.default,
    },
  },

  '@media': {
    '(min-width: 640px)': {
      selectors: {
        '&[data-vaul-drawer-direction="left"], &[data-vaul-drawer-direction="right"]': {
          maxWidth: '24rem',
        },
      },
    },
  },
});

export const drawerHandle = style({
  marginInline: 'auto',
  marginTop: tokens.space['200'],
  display: 'none',
  height: '4px',
  width: '100px',
  flexShrink: 0,
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.neutral.subtle.default,

  selectors: {
    '[data-vaul-drawer-direction="bottom"] &': { display: 'block' },
  },
});

export const drawerHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  padding: tokens.space['200'],

  selectors: {
    '[data-vaul-drawer-direction="bottom"] &, [data-vaul-drawer-direction="top"] &': {
      textAlign: 'center',
    },
  },

  '@media': {
    '(min-width: 768px)': {
      textAlign: 'left',
    },
  },
});

export const drawerFooter = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['100'],
  padding: tokens.space['200'],
});

export const drawerTitle = style({
  fontFamily: tokens.font.family.heading,
  fontSize: tokens.font.size['200'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const drawerDescription = style({
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
});
