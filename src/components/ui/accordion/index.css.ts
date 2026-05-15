import { globalStyle, keyframes, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

const accordionDown = keyframes({
  from: { height: 0 },
  to: { height: 'var(--accordion-panel-height)' },
});

const accordionUp = keyframes({
  from: { height: 'var(--accordion-panel-height)' },
  to: { height: 0 },
});

export const accordion = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
});

export const accordionItem = style({
  selectors: {
    '&:not(:last-child)': {
      borderBottomWidth: tokens.border.width.thin,
      borderBottomStyle: 'solid',
      borderBottomColor: tokens.color.border.default,
    },
  },
});

export const accordionHeader = style({
  display: 'flex',
  margin: 0,
});

export const accordionTrigger = style({
  position: 'relative',
  display: 'flex',
  flex: 1,
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  paddingBlock: tokens.space['150'],
  borderRadius: tokens.radius.medium,
  borderWidth: tokens.border.width.thin,
  borderStyle: 'solid',
  borderColor: 'transparent',
  textAlign: 'left',
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
  backgroundColor: 'transparent',
  cursor: 'pointer',
  outline: 'none',
  transitionProperty: 'color, border-color, box-shadow',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:hover': { textDecorationLine: 'underline' },
    '&:focus-visible': {
      borderColor: tokens.color.border.focused,
      boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
    },
    '&[aria-disabled="true"]': {
      pointerEvents: 'none',
      opacity: tokens.opacity.disabled,
    },
  },
});

globalStyle(`${accordionTrigger} [data-slot="accordion-trigger-icon"]`, {
  marginLeft: 'auto',
  width: '16px',
  height: '16px',
  flexShrink: 0,
  color: tokens.color.icon.subtle,
  pointerEvents: 'none',
});

globalStyle(
  `${accordionTrigger}[aria-expanded="true"] [data-slot="accordion-trigger-icon"][data-rotate="down"]`,
  { display: 'none' },
);

globalStyle(
  `${accordionTrigger}[aria-expanded="false"] [data-slot="accordion-trigger-icon"][data-rotate="up"]`,
  { display: 'none' },
);

export const accordionPanel = style({
  overflow: 'hidden',
  fontSize: tokens.font.size['100'],

  selectors: {
    '&[data-open]': { animation: `${accordionDown} ${tokens.motion.duration.medium} ${tokens.motion.easing.standard}` },
    '&[data-closed]': { animation: `${accordionUp} ${tokens.motion.duration.medium} ${tokens.motion.easing.standard}` },
  },
});

export const accordionContent = style({
  height: 'var(--accordion-panel-height)',
  paddingTop: 0,
  paddingBottom: tokens.space['150'],
  color: tokens.color.text.subtle,

  selectors: {
    '&[data-starting-style], &[data-ending-style]': { height: 0 },
  },
});
