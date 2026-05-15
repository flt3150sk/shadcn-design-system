import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const nativeSelectWrapper = style({
  position: 'relative',
  width: 'fit-content',

  selectors: {
    '&:has(select:disabled)': { opacity: tokens.opacity.disabled },
  },
});

export const nativeSelect = style({
  height: '32px',
  width: '100%',
  minWidth: 0,
  appearance: 'none',
  borderRadius: tokens.radius.small,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: tokens.color.border.input,
  backgroundColor: tokens.color.background.input.default,
  paddingBlock: tokens.space['050'],
  paddingInlineEnd: tokens.space['400'],
  paddingInlineStart: tokens.space['150'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  outline: 'none',
  transitionProperty: 'background-color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&:disabled': { pointerEvents: 'none', cursor: 'not-allowed' },
    '&[aria-invalid="true"]': {
      borderColor: tokens.color.border.danger,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
    },
    '&[data-size="sm"]': {
      height: '28px',
      borderRadius: tokens.radius.small,
      paddingBlock: '2px',
    },
  },
});

export const nativeSelectIcon = style({
  pointerEvents: 'none',
  position: 'absolute',
  top: '50%',
  right: tokens.space['150'],
  width: '16px',
  height: '16px',
  transform: 'translateY(-50%)',
  color: tokens.color.icon.subtle,
});

export const nativeSelectOption = style({
  backgroundColor: 'Canvas',
  color: 'CanvasText',
});
