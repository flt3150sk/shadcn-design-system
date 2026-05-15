import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const sidebarWrapper = style({
  display: 'flex',
  minHeight: '100svh',
  width: '100%',
});

export const sidebarStatic = style({
  display: 'flex',
  height: '100%',
  width: 'var(--sidebar-width, 16rem)',
  flexDirection: 'column',
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.default,
});

export const sidebarMobileContent = style({
  width: 'var(--sidebar-width, 18rem)',
  padding: 0,
  backgroundColor: tokens.color.background.neutral.subtle.default,
  color: tokens.color.text.default,
});

export const sidebarMobileInner = style({
  display: 'flex',
  height: '100%',
  width: '100%',
  flexDirection: 'column',
});

export const sidebarPeer = style({
  display: 'none',
  color: tokens.color.text.default,

  '@media': {
    '(min-width: 768px)': { display: 'block' },
  },
});

export const sidebarGap = style({
  position: 'relative',
  width: 'var(--sidebar-width, 16rem)',
  backgroundColor: 'transparent',
  transitionProperty: 'width',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: 'linear',

  selectors: {
    '[data-collapsible="offcanvas"] &': { width: 0 },
    '[data-side="right"] &': { transform: 'rotate(180deg)' },
    '[data-collapsible="icon"][data-variant="sidebar"] &': {
      width: 'var(--sidebar-width-icon, 3rem)',
    },
    '[data-collapsible="icon"][data-variant="floating"] &, [data-collapsible="icon"][data-variant="inset"] &': {
      width: 'calc(var(--sidebar-width-icon, 3rem) + 16px)',
    },
  },
});

export const sidebarContainer = style({
  position: 'fixed',
  insetBlock: 0,
  zIndex: 1,
  display: 'none',
  height: '100svh',
  width: 'var(--sidebar-width, 16rem)',
  transitionProperty: 'left, right, width',
  transitionDuration: tokens.motion.duration.medium,
  transitionTimingFunction: 'linear',

  '@media': {
    '(min-width: 768px)': { display: 'flex' },
  },

  selectors: {
    '&[data-side="left"]': { left: 0 },
    '&[data-side="right"]': { right: 0 },
    '[data-collapsible="offcanvas"] &[data-side="left"]': { left: 'calc(var(--sidebar-width, 16rem) * -1)' },
    '[data-collapsible="offcanvas"] &[data-side="right"]': { right: 'calc(var(--sidebar-width, 16rem) * -1)' },
    '[data-variant="sidebar"][data-side="left"] &': {
      borderRightWidth: tokens.border.width.thin,
      borderRightStyle: 'solid',
      borderRightColor: tokens.color.border.default,
    },
    '[data-variant="sidebar"][data-side="right"] &': {
      borderLeftWidth: tokens.border.width.thin,
      borderLeftStyle: 'solid',
      borderLeftColor: tokens.color.border.default,
    },
    '[data-variant="floating"] &, [data-variant="inset"] &': { padding: tokens.space['100'] },
    '[data-variant="sidebar"][data-collapsible="icon"] &': {
      width: 'var(--sidebar-width-icon, 3rem)',
    },
    '[data-variant="floating"][data-collapsible="icon"] &, [data-variant="inset"][data-collapsible="icon"] &': {
      width: 'calc(var(--sidebar-width-icon, 3rem) + 16px + 2px)',
    },
  },
});

export const sidebarInner = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  backgroundColor: tokens.color.background.neutral.subtle.default,

  selectors: {
    '[data-variant="floating"] &': {
      borderRadius: tokens.radius.medium,
      boxShadow: tokens.elevation.shadow.raised,
      borderWidth: tokens.border.width.thin,
      borderStyle: 'solid',
      borderColor: tokens.color.border.default,
    },
  },
});

export const sidebarRail = style({
  position: 'absolute',
  insetBlock: 0,
  zIndex: 2,
  display: 'none',
  width: '16px',
  cursor: 'col-resize',
  transitionProperty: 'all',
  transitionTimingFunction: 'linear',

  '@media': {
    '(min-width: 640px)': { display: 'flex' },
  },

  selectors: {
    '[data-side="left"] &': { right: '-16px' },
    '[data-side="right"] &': { left: 0 },
  },
});

export const sidebarInset = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  flex: 1,
  flexDirection: 'column',
  backgroundColor: tokens.elevation.surface.default,
});

export const sidebarInput = style({
  height: '32px',
  width: '100%',
  backgroundColor: tokens.color.background.input.default,
  boxShadow: 'none',
});

export const sidebarHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['100'],
  padding: tokens.space['100'],
});

export const sidebarFooter = style({
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['100'],
  padding: tokens.space['100'],
});

export const sidebarSeparator = style({
  marginInline: tokens.space['100'],
  width: 'auto',
  backgroundColor: tokens.color.border.default,
});

export const sidebarContent = style({
  display: 'flex',
  minHeight: 0,
  flex: 1,
  flexDirection: 'column',
  gap: 0,
  overflow: 'auto',

  selectors: {
    '[data-collapsible="icon"] &': { overflow: 'hidden' },
  },
});

export const sidebarGroup = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  padding: tokens.space['100'],
});

export const sidebarGroupLabel = style({
  display: 'flex',
  height: '32px',
  alignItems: 'center',
  borderRadius: tokens.radius.small,
  paddingInline: tokens.space['100'],
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.subtle,
});

export const sidebarGroupAction = style({
  position: 'absolute',
  right: tokens.space['150'],
  top: '14px',
  display: 'inline-flex',
  width: '20px',
  height: '20px',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.small,
  color: tokens.color.text.default,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 0,

  selectors: {
    '&:hover': { backgroundColor: tokens.color.background.neutral.subtle.hovered },
  },
});

export const sidebarGroupContent = style({
  width: '100%',
  fontSize: tokens.font.size['100'],
});

export const sidebarMenu = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  gap: '2px',
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const sidebarMenuItem = style({
  position: 'relative',
});

export const sidebarMenuButton = recipe({
  base: {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    gap: tokens.space['100'],
    overflow: 'hidden',
    borderRadius: tokens.radius.small,
    paddingInline: tokens.space['100'],
    textAlign: 'left',
    outline: 'none',
    cursor: 'pointer',
    backgroundColor: 'transparent',
    border: 0,
    color: tokens.color.text.default,
    transitionProperty: 'background-color, color',
    transitionDuration: tokens.motion.duration.fast,

    selectors: {
      '&:hover, &:focus': {
        backgroundColor: tokens.color.background.neutral.subtle.hovered,
      },
      '&[data-active="true"], &[aria-current="page"]': {
        backgroundColor: tokens.color.background.neutral.subtle.pressed,
        fontWeight: tokens.font.weight.medium,
      },
      '&:disabled': {
        pointerEvents: 'none',
        opacity: tokens.opacity.disabled,
      },
    },
  },
  variants: {
    variant: {
      default: {},
      outline: {
        borderWidth: tokens.border.width.thin,
        borderStyle: 'solid',
        borderColor: tokens.color.border.default,
      },
    },
    size: {
      default: { height: '32px', fontSize: tokens.font.size['100'] },
      sm: { height: '28px', fontSize: tokens.font.size['075'] },
      lg: { height: '48px', fontSize: tokens.font.size['100'] },
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export type SidebarMenuButtonVariants = RecipeVariants<typeof sidebarMenuButton>;

export const sidebarMenuAction = style({
  position: 'absolute',
  right: tokens.space['050'],
  top: '6px',
  display: 'inline-flex',
  width: '20px',
  height: '20px',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: tokens.radius.small,
  color: tokens.color.text.subtle,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 0,

  selectors: {
    '&:hover': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
      color: tokens.color.text.default,
    },
  },
});

export const sidebarMenuBadge = style({
  position: 'absolute',
  right: tokens.space['100'],
  top: '6px',
  display: 'flex',
  height: '20px',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: tokens.space['050'],
  fontSize: tokens.font.size['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.subtle,
  pointerEvents: 'none',
  userSelect: 'none',
});

export const sidebarMenuSkeleton = style({
  display: 'flex',
  height: '32px',
  alignItems: 'center',
  gap: tokens.space['100'],
  borderRadius: tokens.radius.small,
  paddingInline: tokens.space['100'],
});

export const sidebarMenuSub = style({
  display: 'flex',
  minWidth: 0,
  flexDirection: 'column',
  gap: '2px',
  marginLeft: tokens.space['200'],
  borderLeftWidth: tokens.border.width.thin,
  borderLeftStyle: 'solid',
  borderLeftColor: tokens.color.border.default,
  paddingLeft: tokens.space['100'],
  paddingInline: tokens.space['100'],
  paddingTop: '2px',
  listStyle: 'none',
});

export const sidebarMenuSubItem = style({
  position: 'relative',
});

export const sidebarMenuSubButton = style({
  display: 'flex',
  height: '28px',
  width: '100%',
  alignItems: 'center',
  gap: tokens.space['100'],
  overflow: 'hidden',
  borderRadius: tokens.radius.small,
  paddingInline: tokens.space['100'],
  fontSize: tokens.font.size['100'],
  color: tokens.color.text.default,
  outline: 'none',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 0,

  selectors: {
    '&:hover, &:focus': {
      backgroundColor: tokens.color.background.neutral.subtle.hovered,
    },
    '&[data-active="true"]': {
      backgroundColor: tokens.color.background.neutral.subtle.pressed,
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
