import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const input = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  height: '32px',
  paddingInline: tokens.space['150'],
  paddingBlock: tokens.space['050'],
  borderRadius: tokens.radius.small,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  color: tokens.color.text.default,
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.size['100'],
  lineHeight: tokens.font.lineHeight['200'],
  transitionProperty: 'color, background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,
  outline: 'none',

  selectors: {
    '&::placeholder': {
      color: tokens.color.text.subtlest,
    },
    '&:hover:not(:disabled)': {
      backgroundColor: tokens.color.background.input.hovered,
    },
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: tokens.opacity.disabled,
      backgroundColor: tokens.color.background.disabled,
    },
    '&[aria-invalid="true"]': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
    '&[type="file"]::-webkit-file-upload-button': {
      border: 0,
      backgroundColor: 'transparent',
      color: tokens.color.text.default,
      fontFamily: 'inherit',
      fontSize: tokens.font.size['075'],
      fontWeight: tokens.font.weight.medium,
      marginInlineEnd: tokens.space['100'],
      cursor: 'pointer',
    },
  },
});
