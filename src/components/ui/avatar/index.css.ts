import { globalStyle, style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const avatar = recipe({
  base: {
    position: 'relative',
    display: 'flex',
    flexShrink: 0,
    borderRadius: tokens.radius.full,
    userSelect: 'none',

    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        borderRadius: tokens.radius.full,
        borderWidth: tokens.border.width.thin,
        borderStyle: 'solid',
        borderColor: tokens.color.border.default,
        mixBlendMode: 'darken',
        pointerEvents: 'none',
      },
    },
  },

  variants: {
    size: {
      sm: { width: '24px', height: '24px' },
      default: { width: '32px', height: '32px' },
      lg: { width: '40px', height: '40px' },
    },
  },

  defaultVariants: { size: 'default' },
});

export type AvatarVariants = RecipeVariants<typeof avatar>;

export const avatarImage = style({
  aspectRatio: '1 / 1',
  width: '100%',
  height: '100%',
  borderRadius: tokens.radius.full,
  objectFit: 'cover',
});

export const avatarFallback = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.subtle,
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.size['100'],

  selectors: {
    '[data-size="sm"] &': {
      fontSize: tokens.font.size['075'],
    },
  },
});

export const avatarBadge = style({
  position: 'absolute',
  right: 0,
  bottom: 0,
  zIndex: 1,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.brand.bold.default,
  color: tokens.color.text.inverse,
  boxShadow: `0 0 0 ${tokens.border.width.thick} ${tokens.elevation.surface.default}`,
  userSelect: 'none',

  selectors: {
    '[data-size="sm"] &': { width: '8px', height: '8px' },
    '[data-size="default"] &': { width: '10px', height: '10px' },
    '[data-size="lg"] &': { width: '12px', height: '12px' },
  },
});

globalStyle(`[data-size="sm"] ${avatarBadge} > svg`, {
  display: 'none',
});

globalStyle(
  `[data-size="default"] ${avatarBadge} > svg, [data-size="lg"] ${avatarBadge} > svg`,
  { width: '8px', height: '8px' },
);

export const avatarGroup = style({
  display: 'flex',
});

globalStyle(`${avatarGroup} > *`, {
  marginInlineStart: `calc(${tokens.space['100']} * -1)`,
  boxShadow: `0 0 0 ${tokens.border.width.thick} ${tokens.elevation.surface.default}`,
});

globalStyle(`${avatarGroup} > *:first-child`, {
  marginInlineStart: 0,
});

export const avatarGroupCount = style({
  position: 'relative',
  display: 'flex',
  width: '32px',
  height: '32px',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.full,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.subtle,
  fontFamily: tokens.font.family.sans,
  fontSize: tokens.font.size['100'],
  boxShadow: `0 0 0 ${tokens.border.width.thick} ${tokens.elevation.surface.default}`,
});
