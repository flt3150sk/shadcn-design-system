import { style } from '@vanilla-extract/css';
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { tokens } from '@/tokens/contract.css';

export const fieldSet = style({
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['200'],
  border: 0,
  padding: 0,
  margin: 0,

  selectors: {
    '&:has(> [data-slot="checkbox-group"]), &:has(> [data-slot="radio-group"])': {
      gap: tokens.space['150'],
    },
  },
});

export const fieldLegend = style({
  marginBottom: tokens.space['075'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,

  selectors: {
    '&[data-variant="legend"]': { fontSize: tokens.font.size['200'] },
    '&[data-variant="label"]': { fontSize: tokens.font.size['100'] },
  },
});

export const fieldGroup = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: tokens.space['250'],
});

export const field = recipe({
  base: {
    display: 'flex',
    width: '100%',
    gap: tokens.space['100'],

    selectors: {
      '&[data-invalid="true"]': { color: tokens.color.text.danger },
    },
  },
  variants: {
    orientation: {
      vertical: { flexDirection: 'column' },
      horizontal: { flexDirection: 'row', alignItems: 'center' },
      responsive: { flexDirection: 'column' },
    },
  },
  defaultVariants: { orientation: 'vertical' },
});

export type FieldVariants = RecipeVariants<typeof field>;

export const fieldContent = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: '2px',
  lineHeight: tokens.font.lineHeight['200'],
});

export const fieldLabel = style({
  display: 'inline-flex',
  width: 'fit-content',
  gap: tokens.space['100'],
  lineHeight: tokens.font.lineHeight['200'],

  selectors: {
    '&:has(> [data-slot="field"])': {
      width: '100%',
      flexDirection: 'column',
      borderRadius: tokens.radius.medium,
      borderWidth: tokens.border.width.thin,
      borderStyle: 'solid',
      borderColor: tokens.color.border.default,
    },
  },
});

export const fieldTitle = style({
  display: 'inline-flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: tokens.space['100'],
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.medium,
  color: tokens.color.text.default,
});

export const fieldDescription = style({
  textAlign: 'left',
  fontSize: tokens.font.size['100'],
  lineHeight: tokens.font.lineHeight['300'],
  color: tokens.color.text.subtle,
  margin: 0,
});

export const fieldSeparator = style({
  position: 'relative',
  marginBlock: `calc(${tokens.space['100']} * -1)`,
  height: '20px',
  fontSize: tokens.font.size['100'],
});

export const fieldSeparatorContent = style({
  position: 'relative',
  display: 'block',
  width: 'fit-content',
  marginInline: 'auto',
  paddingInline: tokens.space['100'],
  backgroundColor: tokens.elevation.surface.default,
  color: tokens.color.text.subtle,
});

export const fieldError = style({
  fontSize: tokens.font.size['100'],
  fontWeight: tokens.font.weight.regular,
  color: tokens.color.text.danger,
});

export const fieldErrorList = style({
  marginLeft: tokens.space['200'],
  display: 'flex',
  flexDirection: 'column',
  gap: tokens.space['050'],
  listStyle: 'disc',
});
