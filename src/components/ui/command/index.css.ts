import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const command = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  overflow: 'hidden',
  borderRadius: tokens.radius.large,
  backgroundColor: tokens.elevation.surface.overlay,
  padding: tokens.space['050'],
  color: tokens.color.text.default,
});

export const commandDialog = style({
  top: '33%',
  transform: 'translate(-50%, 0)',
  overflow: 'hidden',
  borderRadius: tokens.radius.large,
  padding: 0,
});

export const commandInputWrapper = style({
  padding: tokens.space['050'],
  paddingBottom: 0,
});

export const commandInput = style({
  width: '100%',
  fontSize: tokens.font.size['100'],
  outline: 'none',
  border: 0,
  backgroundColor: 'transparent',
  color: tokens.color.text.default,

  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
    },
    '&::placeholder': { color: tokens.color.text.subtle },
  },
});

export const commandList = style({
  maxHeight: '288px',
  overflowX: 'hidden',
  overflowY: 'auto',
  outline: 'none',
});

export const commandEmpty = style({
  paddingBlock: tokens.space['300'],
  textAlign: 'center',
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.subtle,
});

export const commandGroup = style({
  overflow: 'hidden',
  padding: tokens.space['050'],
  color: tokens.color.text.default,
});

globalStyle(`${commandGroup} [cmdk-group-heading]`, {
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['075'],
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.subtle,
});

export const commandSeparator = style({
  marginInline: `calc(${tokens.space['050']} * -1)`,
  height: '1px',
  backgroundColor: tokens.color.border.default,
});

export const commandItem = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: tokens.space['100'],
  borderRadius: tokens.radius.small,
  paddingInline: tokens.space['100'],
  paddingBlock: tokens.space['075'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  cursor: 'default',
  outline: 'none',
  userSelect: 'none',

  selectors: {
    '&[data-disabled="true"]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
    '&[data-selected="true"]': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
  },
});

export const commandItemCheck = style({
  marginLeft: 'auto',
  opacity: 0,

  selectors: {
    '[data-checked="true"] &': { opacity: 1 },
  },
});

export const commandShortcut = style({
  marginLeft: 'auto',
  fontSize: tokens.font.size['075'],
  letterSpacing: '0.1em',
  color: tokens.color.text.subtle,
});
