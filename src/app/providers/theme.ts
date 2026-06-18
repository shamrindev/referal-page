import { createTheme } from '@mui/material/styles';

// Single source of design tokens. Component-level customization lives in the
// theme (`components`) rather than scattered `sx` props. Classic (non-CSS-vars)
// theme is valid in MUI v9 without passing `cssVariables`/`colorSchemes`.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#16A37B', contrastText: '#FFFFFF' },
    success: { main: '#16A37B' },
    error: { main: '#E5484D' },
    background: { default: '#F4F6F8', paper: '#FFFFFF' },
    text: { primary: '#1A1F2B', secondary: '#6B7280' },
    divider: '#EAECEF',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'var(--font-inter), system-ui, -apple-system, Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: { defaultProps: { elevation: 0, variant: 'outlined' } },
    MuiPaper: { defaultProps: { elevation: 0 } },
  },
});
