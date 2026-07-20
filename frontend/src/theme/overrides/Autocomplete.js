export default function Autocomplete(theme) {
  return {
    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          boxShadow: '0 12px 30px rgba(0,0,0,.30)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        },

        listbox: {
          padding: 8,

          '& .MuiAutocomplete-option': {
            minHeight: 46,
            borderRadius: 10,
            color: theme.palette.text.primary,
            transition: 'all .25s ease',

            '&[aria-selected="true"]': {
              backgroundColor: 'rgba(99,102,241,.18)',

              '&:hover': {
                backgroundColor: 'rgba(99,102,241,.25)',
              },
            },

            '&.Mui-focused': {
              backgroundColor: 'rgba(99,102,241,.10)',
            },

            '&:hover': {
              backgroundColor: 'rgba(99,102,241,.12)',
            },
          },
        },

        noOptions: {
          color: theme.palette.text.secondary,
          padding: theme.spacing(2),
        },

        loading: {
          color: theme.palette.text.secondary,
          padding: theme.spacing(2),
        },

        popupIndicator: {
          color: theme.palette.text.secondary,

          '&:hover': {
            backgroundColor: 'rgba(99,102,241,.08)',
          },
        },

        clearIndicator: {
          color: theme.palette.text.secondary,

          '&:hover': {
            backgroundColor: 'rgba(99,102,241,.08)',
          },
        },
      },
    },
  };
}
