import type { CSSProperties } from 'react';
import { createTheme } from '@mui/material/styles';
// Side-effect type import: registers `MuiDataGrid` in the theme's `components`.
import type {} from '@mui/x-data-grid/themeAugmentation';
import { tokens } from '@/shared/config/tokens';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    statLabel: CSSProperties;
    statCaption: CSSProperties;
  }
  interface TypographyVariantsOptions {
    statLabel?: CSSProperties;
    statCaption?: CSSProperties;
  }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    statLabel: true;
    statCaption: true;
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    pill: true;
  }
}

const FONT_FAMILY = 'var(--font-lato), var(--font-open-sans), system-ui, -apple-system, sans-serif';

// Классическая (без CSS-переменных) тема валидна в MUI v9 — `cssVariables`/`colorSchemes` не нужны.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: tokens.green.primary,
      light: tokens.green.tertiary,
      contrastText: tokens.white,
    },
    // success: бейджи «оплачено» — светло-зелёный фон (.light) + зелёный текст (.main).
    success: {
      main: tokens.green.primary,
      light: tokens.green.secondary,
      contrastText: tokens.white,
    },
    // error: отписавшиеся / отменённые строки.
    error: { main: tokens.red.primary, light: tokens.red.tertiary, contrastText: tokens.white },
    warning: { main: tokens.orange, contrastText: tokens.white },
    background: { default: tokens.background, paper: tokens.white },
    text: {
      // secondary: #4A4A4A проходит WCAG AA на почти белом фоне; прежний
      // grey.dark (#828282) выглядел блёклым. disabled остаётся приглушённым для плейсхолдеров.
      primary: tokens.black.primary,
      secondary: tokens.black.secondary,
      disabled: tokens.grey.dark,
    },
    divider: tokens.border,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: FONT_FAMILY,
    fontWeightRegular: 400,
    fontWeightMedium: 600,
    fontWeightBold: 700,
    h1: { fontWeight: 600, fontSize: '2.25rem', lineHeight: 1.15 }, // Lato Medium 36
    h2: { fontWeight: 600, fontSize: '2rem', lineHeight: 1.15 }, // 32
    h3: { fontWeight: 600, fontSize: '1.75rem', lineHeight: 1.2 }, // 28
    h4: { fontWeight: 400, fontSize: '1.5rem', lineHeight: 1.2 }, // 24 — заголовок страницы (Regular)
    h5: { fontWeight: 400, fontSize: '1.25rem', lineHeight: 1.25 }, // 20
    h6: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.3 }, // 16
    subtitle1: { fontSize: '1rem' }, // Body 16
    subtitle2: { fontSize: '0.875rem' }, // Subtitle 14
    body1: { fontSize: '1rem' },
    body2: { fontSize: '0.875rem' },
    caption: { fontSize: '0.75rem' }, // 12
    button: { textTransform: 'none', fontWeight: 600 },
    statLabel: { fontSize: '0.8125rem', color: tokens.black.secondary }, // 13
    statCaption: { fontSize: '0.75rem', color: tokens.black.secondary }, // 12
  },
  components: {
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiCard: {
      defaultProps: { elevation: 0, variant: 'outlined' },
      styleOverrides: { root: { borderRadius: 16, borderColor: tokens.border } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      // Вариант задаёт рамку явно (у голого варианта её нет), чтобы не зависеть от variant="outlined".
      variants: [
        {
          props: { variant: 'pill' },
          style: {
            border: '1px solid',
            borderColor: tokens.border,
            color: tokens.black.primary,
            backgroundColor: tokens.white,
            borderRadius: 12,
            // 7px padding + 20px line-height + 2×1px рамки = высота 36px,
            // как у поля копирования ссылки — чтобы контролы тулбара выровнялись.
            padding: '7px 16px',
            fontSize: 14,
            lineHeight: '20px',
            whiteSpace: 'nowrap',
            '&:hover': { borderColor: tokens.grey.dark, backgroundColor: tokens.white },
          },
        },
      ],
    },
    // Рендерим служебные варианты текста как инлайновый <span> — они живут внутри flex-строк.
    MuiTypography: {
      defaultProps: { variantMapping: { statLabel: 'span', statCaption: 'span' } },
    },
    // Таблица рефералов под Figma: тулбар (через стор) рулит сортировкой/фильтром,
    // грид только рендерит — отсюда выключенные меню/ресайз/выбор/футер.
    MuiDataGrid: {
      defaultProps: {
        disableColumnMenu: true,
        disableColumnResize: true,
        disableRowSelectionOnClick: true,
        hideFooter: true,
        columnHeaderHeight: 48,
        rowHeight: 64,
        slotProps: { loadingOverlay: { variant: 'skeleton', noRowsVariant: 'skeleton' } },
      },
      styleOverrides: {
        // Убираем рамки/разделители/фокус-обводки; белый фон шапки и оверлея;
        // тонкие разделители строк; плотные ячейки с вертикальным центрированием.
        root: ({ theme }) => ({
          border: 0,
          fontFamily: 'inherit',
          color: theme.palette.text.primary,
          '--DataGrid-containerBackground': theme.palette.background.paper,
          '--DataGrid-rowBorderColor': theme.palette.divider,
          '& .MuiDataGrid-columnHeader, & .MuiDataGrid-cell': {
            paddingLeft: '8px',
            paddingRight: '8px',
          },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontSize: 13,
            fontWeight: 400,
            color: theme.palette.text.secondary,
          },
          '& .MuiDataGrid-columnSeparator': { display: 'none' },
          // Ячейка — flex со stretch по умолчанию: центрируем содержимое, чтобы текст,
          // бейджи и двустрочные даты стояли на одной линии.
          '& .MuiDataGrid-cell': { fontSize: 14, display: 'flex', alignItems: 'center' },
          '& .MuiDataGrid-row:hover': { backgroundColor: theme.palette.action.hover },
          '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': { outline: 'none' },
          '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
            outline: 'none',
          },
          // Но возвращаем видимый фокус для клавиатуры: DataGrid двигает roving-фокус
          // по ячейкам, и без индикатора теряется позиция (мыши кольцо не показываем).
          '& .MuiDataGrid-cell:focus-visible, & .MuiDataGrid-columnHeader:focus-visible': {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: -2,
          },
          '& .MuiDataGrid-overlay': { backgroundColor: theme.palette.background.paper },
        }),
      },
    },
  },
});
