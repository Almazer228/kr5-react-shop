import { createTheme } from '@mui/material/styles';

// Единая тема Material UI. Палитра продолжает оформление магазина из КР4.
export const muiTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ff7139', contrastText: '#111214' },
    secondary: { main: '#9ca3af' },
    background: { default: '#111214', paper: '#181b20' },
    text: { primary: '#f2f3f5', secondary: '#a3aab5' },
    success: { main: '#4ade80' },
    warning: { main: '#fbbf24' },
    error: { main: '#f87171' },
    divider: '#30343b'
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    h1: { fontFamily: 'Space Grotesk, Inter, sans-serif', fontWeight: 700, letterSpacing: '-0.04em' },
    h2: { fontFamily: 'Space Grotesk, Inter, sans-serif', fontWeight: 700, letterSpacing: '-0.03em' },
    h3: { fontFamily: 'Space Grotesk, Inter, sans-serif', fontWeight: 700, letterSpacing: '-0.03em' },
    h4: { fontFamily: 'Space Grotesk, Inter, sans-serif', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { minWidth: 320, backgroundColor: '#111214' },
        '::selection': { backgroundColor: '#ff7139', color: '#111214' }
      }
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9, paddingInline: 16, minHeight: 40 } }
    },
    MuiCard: {
      styleOverrides: { root: { border: '1px solid #30343b', backgroundImage: 'none' } }
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } }
    },
    MuiOutlinedInput: {
      styleOverrides: { notchedOutline: { borderColor: '#454b55' } }
    }
  }
});
