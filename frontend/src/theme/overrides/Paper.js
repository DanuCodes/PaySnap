export default function Paper() {
  return {
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },

      styleOverrides: {
        root: {
          backgroundImage: 'none',

          borderRadius: 18,

          border: '1px solid rgba(255,255,255,0.06)',

          transition: 'all .3s ease',

          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',

          '&:hover': {
            boxShadow: '0 20px 50px rgba(0,0,0,.18)',
          },
        },

        rounded: {
          borderRadius: 18,
        },
      },
    },
  };
}
