import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    whiteSpace: 'nowrap',
    userSelect: 'none',
    cursor: 'pointer',
    fontFamily: tokens.font.family.sans,
    fontWeight: tokens.font.weight.medium,
    letterSpacing: tokens.font.letterSpacing.normal,
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundClip: 'padding-box',
    transitionProperty: 'color, background-color, border-color, box-shadow, transform',
    transitionDuration: tokens.motion.duration.fast,
    transitionTimingFunction: tokens.motion.easing.standard,
    outline: 'none',

    selectors: {
      '&:disabled': {
        pointerEvents: 'none',
        opacity: tokens.opacity.disabled,
      },
      '&:focus-visible': {
        boxShadow: `0 0 0 ${tokens.border.width.outline} ${tokens.color.border.focused}, 0 0 0 6px color-mix(in oklch, ${tokens.color.border.focused} 25%, transparent)`,
        borderColor: tokens.color.border.focused,
      },
      '&:active:not([aria-haspopup])': {
        transform: 'translateY(1px)',
      },
      '&[aria-invalid="true"]': {
        borderColor: tokens.color.border.danger,
        boxShadow: `0 0 0 ${tokens.border.width.outline} color-mix(in oklch, ${tokens.color.border.danger} 25%, transparent)`,
      },
    },
  },

  variants: {
    variant: {
      default: {
        backgroundColor: tokens.color.background.brand.bold.default,
        color: tokens.color.text.inverse,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: tokens.color.background.brand.bold.hovered,
          },
          '&:active:not(:disabled)': {
            backgroundColor: tokens.color.background.brand.bold.pressed,
          },
        },
      },
      outline: {
        backgroundColor: tokens.color.background.neutral.default,
        color: tokens.color.text.default,
        borderColor: tokens.color.border.default,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: tokens.color.background.neutral.subtle.hovered,
          },
          '&[aria-expanded="true"]': {
            backgroundColor: tokens.color.background.neutral.subtle.default,
          },
        },
      },
      secondary: {
        backgroundColor: tokens.color.background.neutral.subtle.default,
        color: tokens.color.text.default,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: tokens.color.background.neutral.subtle.hovered,
          },
          '&:active:not(:disabled)': {
            backgroundColor: tokens.color.background.neutral.subtle.pressed,
          },
          '&[aria-expanded="true"]': {
            backgroundColor: tokens.color.background.neutral.subtle.pressed,
          },
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: tokens.color.text.default,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: tokens.color.background.neutral.subtle.default,
          },
          '&:active:not(:disabled)': {
            backgroundColor: tokens.color.background.neutral.subtle.hovered,
          },
          '&[aria-expanded="true"]': {
            backgroundColor: tokens.color.background.neutral.subtle.default,
          },
        },
      },
      destructive: {
        backgroundColor: tokens.color.background.danger.subtle.default,
        color: tokens.color.text.danger,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundColor: tokens.color.background.danger.subtle.hovered,
          },
          '&:active:not(:disabled)': {
            backgroundColor: tokens.color.background.danger.subtle.pressed,
          },
        },
      },
      link: {
        backgroundColor: 'transparent',
        color: tokens.color.link.default,
        textUnderlineOffset: '4px',
        selectors: {
          '&:hover:not(:disabled)': {
            color: tokens.color.link.hovered,
            textDecorationLine: 'underline',
          },
          '&:active:not(:disabled)': {
            color: tokens.color.link.pressed,
          },
        },
      },
    },

    size: {
      default: {
        height: '32px',
        gap: tokens.space['075'],
        paddingInline: tokens.space['150'],
        fontSize: tokens.font.size['100'],
        lineHeight: tokens.font.lineHeight['200'],
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      xs: {
        height: '24px',
        gap: tokens.space['050'],
        paddingInline: tokens.space['100'],
        fontSize: tokens.font.size['075'],
        lineHeight: tokens.font.lineHeight['100'],
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      sm: {
        height: '28px',
        gap: tokens.space['050'],
        paddingInline: tokens.space['150'],
        fontSize: tokens.font.size['075'],
        lineHeight: tokens.font.lineHeight['200'],
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      lg: {
        height: '36px',
        gap: tokens.space['075'],
        paddingInline: tokens.space['200'],
        fontSize: tokens.font.size['100'],
        lineHeight: tokens.font.lineHeight['300'],
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      icon: {
        height: '32px',
        width: '32px',
        padding: 0,
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      'icon-xs': {
        height: '24px',
        width: '24px',
        padding: 0,
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      'icon-sm': {
        height: '28px',
        width: '28px',
        padding: 0,
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
      'icon-lg': {
        height: '36px',
        width: '36px',
        padding: 0,
        borderRadius: tokens.radius.small,
        borderWidth: tokens.border.width.thin,
      },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export type ButtonVariants = RecipeVariants<typeof button>;
