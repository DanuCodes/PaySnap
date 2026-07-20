import { alpha } from '@mui/material/styles';

export default function Button(theme) {
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          paddingInline: 20,
          fontWeight: 600,
          letterSpacing: '0.2px',
          textTransform: 'none',

          transition: 'all .25s ease',

          '&:hover': {
            boxShadow: '0 10px 28px rgba(0,0,0,.18)',
            transform: 'translateY(-2px)',
          },
        },

        sizeLarge: {
          height: 50,
          borderRadius: 14,
        },

        sizeMedium: {
          height: 42,
        },

        sizeSmall: {
          height: 34,
        },

        containedInherit: {
          color: theme.palette.grey[800],
          boxShadow: theme.customShadows.z8,

          '&:hover': {
            backgroundColor: theme.palette.grey[400],
          },
        },

        containedPrimary: {
          boxShadow: theme.customShadows.primary,
        },

        containedSecondary: {
          boxShadow: theme.customShadows.secondary,
        },

        outlinedInherit: {
          border: `1px solid ${alpha(theme.palette.grey[500], 0.32)}`,

          '&:hover': {
            backgroundColor: theme.palette.action.hover,
          },
        },

        textInherit: {
          '&:hover': {
            backgroundColor: theme.palette.action.hover,
          },
        },
      },
    },
  };
}
