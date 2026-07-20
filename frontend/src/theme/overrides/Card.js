export default function Card(theme) {
  return {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: theme.customShadows.card,
          borderRadius: 18,
          position: 'relative',
          zIndex: 0,
          overflow: 'hidden',

          border: '1px solid rgba(255,255,255,0.06)',

          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',

          transition: 'all .3s ease',

          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 24px 60px rgba(0,0,0,.28)',
          },
        },
      },
    },

    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: {
          variant: 'h6',
        },
        subheaderTypographyProps: {
          variant: 'body2',
        },
      },

      styleOverrides: {
        root: {
          padding: theme.spacing(3, 3, 1.5),
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: theme.spacing(3),

          '&:last-child': {
            paddingBottom: theme.spacing(3),
          },
        },
      },
    },
  };
}
