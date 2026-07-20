import { alpha } from '@mui/material/styles';

export default function Input(theme) {
  return {
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: 14,

          '&.Mui-disabled': {
            '& svg': {
              color: theme.palette.text.disabled,
            },
          },
        },

        input: {
          '&::placeholder': {
            opacity: 1,
            color: alpha(theme.palette.text.secondary, 0.75),
          },
        },
      },
    },

    MuiInput: {
      styleOverrides: {
        underline: {
          '&:before': {
            borderBottomColor: alpha(theme.palette.grey[500], 0.35),
          },

          '&:hover:not(.Mui-disabled):before': {
            borderBottomColor: theme.palette.primary.main,
          },
        },
      },
    },

    MuiFilledInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,

          backgroundColor: alpha(theme.palette.grey[500], 0.08),

          transition: 'all .25s ease',

          '&:hover': {
            backgroundColor: alpha(theme.palette.grey[500], 0.12),
          },

          '&.Mui-focused': {
            backgroundColor: alpha(theme.palette.primary.main, 0.06),
          },

          '&.Mui-disabled': {
            backgroundColor: theme.palette.action.disabledBackground,
          },
        },

        underline: {
          '&:before': {
            borderBottomColor: alpha(theme.palette.grey[500], 0.35),
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,

          transition: 'all .25s ease',

          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: alpha(theme.palette.grey[500], 0.24),
          },

          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.primary.main,
          },

          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: 2,
            borderColor: theme.palette.primary.main,
          },

          '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.action.disabledBackground,
          },
        },
      },
    },
  };
}
