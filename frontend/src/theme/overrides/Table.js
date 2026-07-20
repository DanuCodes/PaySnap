export default function Table(theme) {
  return {
    MuiTable: {
      styleOverrides: {
        root: {
          borderCollapse: 'separate',
          borderSpacing: '0 8px',
        },
      },
    },

    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: theme.palette.background.paper,
          border: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          background: theme.palette.background.neutral,
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'all .25s ease',

          '&:hover': {
            backgroundColor: 'rgba(99,102,241,0.08)',
          },
        },

        head: {
          '&:hover': {
            backgroundColor: 'transparent',
          },
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          color: theme.palette.text.primary,
          paddingTop: 16,
          paddingBottom: 16,
        },

        head: {
          backgroundColor: theme.palette.background.neutral,
          color: theme.palette.text.primary,
          fontWeight: 700,
          fontSize: '0.9rem',
          letterSpacing: '.4px',
          textTransform: 'uppercase',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        },

        body: {
          color: theme.palette.text.primary,
          backgroundColor: 'transparent',
        },
      },
    },

    MuiTablePagination: {
      styleOverrides: {
        root: {
          color: theme.palette.text.primary,
          borderTop: '1px solid rgba(255,255,255,0.08)',
        },

        toolbar: {
          color: theme.palette.text.secondary,
        },

        selectIcon: {
          color: theme.palette.text.secondary,
        },

        displayedRows: {
          color: theme.palette.text.secondary,
        },

        selectLabel: {
          color: theme.palette.text.secondary,
        },

        actions: {
          '& .MuiIconButton-root': {
            color: theme.palette.text.primary,
            borderRadius: 10,
            transition: 'all .25s ease',

            '&:hover': {
              backgroundColor: 'rgba(99,102,241,0.10)',
            },
          },
        },
      },
    },
  };
}
