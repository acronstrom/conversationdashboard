import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5C2DB5', // Deep purple
      light: '#7B3DF4', // Lighter purple
      dark: '#3D1A7A', // Darker purple
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFB800', // Puzzel yellow
      contrastText: '#181C3A',
    },
    background: {
      default: '#181C3A', // Deep navy
      paper: '#FFFFFF', // Card backgrounds
    },
    text: {
      primary: '#181C3A', // For text on white
      secondary: '#FFFFFF', // For text on navy
    },
    info: {
      main: '#FFFFFF',
    },
    grey: {
      50: '#F9F9F9',
      100: '#F2F2F7',
      200: '#E5E5EA',
      300: '#D1D1D6',
      400: '#C7C7CC',
      500: '#AEAEB2',
      600: '#8E8E93',
      700: '#636366',
      800: '#48484A',
      900: '#1D1D1F',
    },
  },
  typography: {
    fontFamily: [
      'SF Pro Display',
      'Inter',
      'system-ui',
      'Segoe UI',
      'Roboto',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 700,
      color: '#FFFFFF',
    },
    h2: {
      fontWeight: 700,
      color: '#FFFFFF',
    },
    h3: {
      fontWeight: 700,
      color: '#181C3A',
    },
    h4: {
      fontWeight: 600,
      color: '#181C3A',
    },
    h5: {
      fontWeight: 600,
      color: '#181C3A',
    },
    h6: {
      fontWeight: 600,
      color: '#181C3A',
    },
    body1: {
      color: '#181C3A',
    },
    body2: {
      color: '#181C3A',
    },
    button: {
      fontWeight: 700,
      borderRadius: 24,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 20, // Rounded cards/buttons
  },
  shadows: [
    'none',
    '0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)',
    '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06)',
    '0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)',
    '0px 20px 25px rgba(0, 0, 0, 0.1), 0px 10px 10px rgba(0, 0, 0, 0.04)',
    '0px 25px 50px rgba(0, 0, 0, 0.1), 0px 10px 20px rgba(0, 0, 0, 0.04)',
    'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none'
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          fontWeight: 700,
          paddingLeft: 24,
          textTransform: 'none',
          boxShadow: 'none',
        },
        containedPrimary: {
          backgroundColor: '#5C2DB5', // Deep purple
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: '#3D1A7A', // Even deeper purple
          },
        },
        outlinedPrimary: {
          borderColor: '#5C2DB5',
          color: '#5C2DB5',
          '&:hover': {
            backgroundColor: '#F3F0FF',
            borderColor: '#3D1A7A',
            color: '#3D1A7A',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 4px 24px 0 rgba(24,28,58,0.08)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid rgba(0, 0, 0, 0.06)',
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 8,
          fontSize: '0.875rem',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#F9F9F9',
            },
            '&.Mui-focused': {
              backgroundColor: '#FFFFFF',
            },
          },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#F9F9F9',
            },
            '&.Mui-focused': {
              backgroundColor: '#FFFFFF',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(0, 0, 0, 0.06)',
          padding: '16px',
        },
        head: {
          fontWeight: 600,
          backgroundColor: '#F9F9F9',
        },
      },
    },
  },
});

export default theme; 