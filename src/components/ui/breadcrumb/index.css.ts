import { globalStyle, style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const breadcrumbList = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: tokens.space['100'],
  fontSize: tokens.font.size['075'],
  color: tokens.color.text.subtle,
  wordBreak: 'break-word',
});

export const breadcrumbItem = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: tokens.space['050'],
});

export const breadcrumbLink = style({
  color: 'inherit',
  textDecorationLine: 'none',
  transitionProperty: 'color',
  transitionDuration: tokens.motion.duration.fast,
  transitionTimingFunction: tokens.motion.easing.standard,

  selectors: {
    '&:hover': { color: tokens.color.text.default },
  },
});

export const breadcrumbPage = style({
  fontWeight: tokens.font.weight.regular,
  color: tokens.color.text.default,
});

export const breadcrumbSeparator = style({
  display: 'inline-flex',
  alignItems: 'center',
});

globalStyle(`[data-slot="breadcrumb-separator"] > svg`, {
  width: '14px',
  height: '14px',
});

export const breadcrumbEllipsis = style({
  display: 'inline-flex',
  width: '20px',
  height: '20px',
  alignItems: 'center',
  justifyContent: 'center',
});

globalStyle(`[data-slot="breadcrumb-ellipsis"] > svg`, {
  width: '16px',
  height: '16px',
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
