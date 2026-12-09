import { createTheme } from '@mui/material/styles';

export default function createAppTheme(mode = 'light') {
  const isDark = mode === 'dark';

  const palette = {
    mode,
    primary: {
      main: isDark ? '#A3B18A' : '#52796F',
      light: isDark ? '#C1CBAF' : '#84A98C',
      dark: isDark ? '#84936E' : '#354F52',
      contrastText: isDark ? '#17211D' : '#FFFFFF',
    },
    success: { main: isDark ? '#81C995' : '#3F8F62', light: isDark ? '#A5D6B0' : '#DDF2E3', dark: isDark ? '#4F9D69' : '#276749', contrastText: '#FFFFFF' },
    warning: { main: isDark ? '#E6B566' : '#C28A36', light: isDark ? '#F2D29A' : '#F8EBD1', dark: isDark ? '#B98232' : '#8A5A18', contrastText: '#2B2115' },
    error: { main: isDark ? '#EF8B83' : '#C65D56', light: isDark ? '#F5B4AE' : '#FBE5E3', dark: isDark ? '#C65D56' : '#963F39', contrastText: '#FFFFFF' },
    background: {
      default: isDark ? '#111714' : '#F5F7F3',
      paper: isDark ? '#1B2420' : '#FFFFFF',
    },
    text: {
      primary: isDark ? '#F1F5F0' : '#202923',
      secondary: isDark ? '#A4B0A8' : '#68756C',
    },
    divider: isDark ? '#303D35' : '#E2E8E2',
  };

  return createTheme({
    palette,
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
      h1: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 800 },
      h2: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
      h3: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
      h4: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
      h5: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
      h6: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 9, paddingInline: 18, paddingBlock: 9 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${palette.divider}`,
            boxShadow: isDark ? '0 4px 18px rgba(0, 0, 0, 0.12)' : '0 2px 10px rgba(32, 41, 35, 0.035)',
            borderRadius: 16,
            backgroundImage: 'none',
          },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiTextField: { defaultProps: { size: 'small' } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 700,
            color: palette.text.secondary,
            backgroundColor: isDark ? '#25312A' : '#F0F4EF',
          },
          root: { borderColor: palette.divider },
        },
      },
    },
  });
}
