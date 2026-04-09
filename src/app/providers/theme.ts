import { createTheme } from '@mui/material/styles'

export function buildTheme(mode: 'light' | 'dark') {
  const isDark = mode === 'dark'

  return createTheme({
    palette: {
      mode,
      primary:    { main: isDark ? '#FFFFFF' : '#000000' },
      secondary:  { main: '#6E6E73' },
      background: {
        default: isDark ? '#000000' : '#FFFFFF',
        paper:   isDark ? '#1C1C1E' : '#F5F5F7',
      },
      text: {
        primary:   isDark ? '#F5F5F7' : '#1D1D1F',
        secondary: isDark ? '#86868B' : '#6E6E73',
      },
      divider: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
      error:   { main: '#FF3B30' },
      success: { main: '#30D158' },
    },
    shape: { borderRadius: 18 },
    typography: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
      h1: { fontWeight: 700, letterSpacing: '-1.5px' },
      h2: { fontWeight: 700, letterSpacing: '-1px' },
      h3: { fontWeight: 700, letterSpacing: '-0.5px' },
      h4: { fontWeight: 700, letterSpacing: '-0.5px' },
      h5: { fontWeight: 600, letterSpacing: '-0.3px' },
      h6: { fontWeight: 600, letterSpacing: '-0.2px' },
      subtitle1: { fontWeight: 600, letterSpacing: '-0.1px' },
      body1: { letterSpacing: '-0.1px' },
      body2: { letterSpacing: '-0.1px' },
      button: { textTransform: 'none', fontWeight: 500, letterSpacing: '-0.1px' },
      overline: { letterSpacing: '0.06em', fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*, *::before, *::after': { boxSizing: 'border-box' },
          body: {
            backgroundColor: isDark ? '#000000' : '#FFFFFF',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          '::selection': {
            backgroundColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark
              ? 'rgba(0,0,0,0.72)'
              : 'rgba(255,255,255,0.72)',
            backdropFilter: 'saturate(180%) blur(20px)',
            WebkitBackdropFilter: 'saturate(180%) blur(20px)',
            color: isDark ? '#F5F5F7' : '#1D1D1F',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 980,
            padding: '7px 18px',
            fontSize: '0.875rem',
            transition: 'opacity 0.2s',
            '&:active': { opacity: 0.7 },
          },
          contained: {
            backgroundColor: isDark ? '#F5F5F7' : '#1D1D1F',
            color: isDark ? '#1D1D1F' : '#F5F5F7',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: isDark ? '#FFFFFF' : '#333',
              boxShadow: 'none',
            },
          },
          outlined: {
            borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
            '&:hover': {
              borderColor: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
              backgroundColor: 'transparent',
            },
          },
          text: {
            color: '#0071E3',
            '&:hover': { backgroundColor: 'transparent', opacity: 0.8 },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? '#1C1C1E' : '#F5F5F7',
            border: 'none',
            boxShadow: 'none',
            borderRadius: 18,
            transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease',
            '&:hover': {
              transform: 'scale(1.02)',
              boxShadow: isDark
                ? '0 20px 60px rgba(0,0,0,0.6)'
                : '0 20px 60px rgba(0,0,0,0.12)',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 980,
            fontWeight: 500,
            fontSize: '0.75rem',
            height: 24,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              backgroundColor: isDark ? '#2C2C2E' : '#F5F5F7',
              '& fieldset': { border: 'none' },
              '&:hover fieldset': { border: 'none' },
              '&.Mui-focused fieldset': {
                border: `2px solid ${isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}`,
              },
            },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            borderRadius: '980px !important',
            border: 'none !important',
            padding: '5px 14px',
            fontSize: '0.82rem',
            fontWeight: 500,
            color: isDark ? '#86868B' : '#6E6E73',
            backgroundColor: 'transparent',
            '&.Mui-selected': {
              backgroundColor: isDark ? '#3A3A3C' : '#E8E8ED',
              color: isDark ? '#F5F5F7' : '#1D1D1F',
              '&:hover': {
                backgroundColor: isDark ? '#3A3A3C' : '#E8E8ED',
              },
            },
            '&:hover': {
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
            },
          },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#2C2C2E' : '#F5F5F7',
            borderRadius: 980,
            padding: '3px',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            backgroundImage: 'none',
            backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
            boxShadow: isDark
              ? '0 40px 120px rgba(0,0,0,0.8)'
              : '0 40px 120px rgba(0,0,0,0.15)',
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              backgroundColor: isDark ? '#2C2C2E' : '#F5F5F7',
              fontWeight: 600,
              fontSize: '0.8rem',
              color: isDark ? '#86868B' : '#6E6E73',
              letterSpacing: '0.02em',
            },
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            '&:hover': {
              backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
          },
        },
      },
    },
  })
}
