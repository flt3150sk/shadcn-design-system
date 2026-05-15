import { style } from '@vanilla-extract/css';

import { tokens } from '@/tokens/contract.css';

export const carousel = style({
  position: 'relative',
});

export const carouselViewport = style({
  overflow: 'hidden',
});

export const carouselContent = style({
  display: 'flex',

  selectors: {
    '&[data-orientation="horizontal"]': {
      marginLeft: `calc(${tokens.space['200']} * -1)`,
    },
    '&[data-orientation="vertical"]': {
      marginTop: `calc(${tokens.space['200']} * -1)`,
      flexDirection: 'column',
    },
  },
});

export const carouselItem = style({
  minWidth: 0,
  flexShrink: 0,
  flexGrow: 0,
  flexBasis: '100%',

  selectors: {
    '[data-orientation="horizontal"] > &': { paddingLeft: tokens.space['200'] },
    '[data-orientation="vertical"] > &': { paddingTop: tokens.space['200'] },
  },
});

export const carouselNav = style({
  position: 'absolute',
  touchAction: 'manipulation',
  borderRadius: tokens.radius.full,

  selectors: {
    '&[data-direction="prev"][data-orientation="horizontal"]': {
      top: '50%',
      left: '-3rem',
      transform: 'translateY(-50%)',
    },
    '&[data-direction="next"][data-orientation="horizontal"]': {
      top: '50%',
      right: '-3rem',
      transform: 'translateY(-50%)',
    },
    '&[data-direction="prev"][data-orientation="vertical"]': {
      top: '-3rem',
      left: '50%',
      transform: 'translateX(-50%) rotate(90deg)',
    },
    '&[data-direction="next"][data-orientation="vertical"]': {
      bottom: '-3rem',
      left: '50%',
      transform: 'translateX(-50%) rotate(90deg)',
    },
  },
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
