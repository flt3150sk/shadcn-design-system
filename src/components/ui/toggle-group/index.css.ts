import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const toggleGroup = style({
  display: 'flex',
  width: 'fit-content',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 'calc(var(--ds-toggle-group-gap, 0) * 4px)',
  borderRadius: tokens.radius.medium,

  selectors: {
    '&[data-orientation="vertical"]': {
      flexDirection: 'column',
      alignItems: 'stretch',
    },
    '&[data-size="sm"]': { borderRadius: tokens.radius.small },
  },
});

export const toggleGroupItem = style({
  flexShrink: 0,

  selectors: {
    '[data-spacing="0"] &': { borderRadius: 0 },
    '[data-orientation="horizontal"][data-spacing="0"] &:first-child': {
      borderTopLeftRadius: tokens.radius.medium,
      borderBottomLeftRadius: tokens.radius.medium,
    },
    '[data-orientation="horizontal"][data-spacing="0"] &:last-child': {
      borderTopRightRadius: tokens.radius.medium,
      borderBottomRightRadius: tokens.radius.medium,
    },
    '[data-orientation="vertical"][data-spacing="0"] &:first-child': {
      borderTopLeftRadius: tokens.radius.medium,
      borderTopRightRadius: tokens.radius.medium,
    },
    '[data-orientation="vertical"][data-spacing="0"] &:last-child': {
      borderBottomLeftRadius: tokens.radius.medium,
      borderBottomRightRadius: tokens.radius.medium,
    },
    '[data-orientation="horizontal"][data-spacing="0"][data-variant="outline"] &:not(:first-child)': {
      borderLeftWidth: 0,
    },
    '[data-orientation="vertical"][data-spacing="0"][data-variant="outline"] &:not(:first-child)': {
      borderTopWidth: 0,
    },
    '&:focus, &:focus-visible': { zIndex: 1 },
  },
});
