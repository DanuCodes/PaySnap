import { GlobalStyles as MUIGlobalStyles } from '@mui/material';

export default function GlobalStyles() {
  const inputGlobalStyles = (
    <MUIGlobalStyles
      styles={{
        '*': {
          boxSizing: 'border-box',
        },

        '*::-webkit-scrollbar': {
          width: 10,
          height: 10,
        },

        '*::-webkit-scrollbar-track': {
          background: '#111827',
        },

        '*::-webkit-scrollbar-thumb': {
          background: 'linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)',
          borderRadius: 20,
          border: '2px solid #111827',
        },

        '*::-webkit-scrollbar-thumb:hover': {
          background: 'linear-gradient(180deg, #4F46E5 0%, #7C3AED 100%)',
        },

        html: {
          margin: 0,
          padding: 0,
          width: '100%',
          height: '100%',
          WebkitOverflowScrolling: 'touch',
          scrollBehavior: 'smooth',
        },

        body: {
          margin: 0,
          padding: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#0F172A',
          color: '#F8FAFC',
          overflowX: 'hidden',
          fontFeatureSettings: '"cv11","ss01"',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },

        '#root': {
          width: '100%',
          height: '100%',
          backgroundColor: '#0F172A',
        },

        '::selection': {
          background: 'rgba(99,102,241,.35)',
          color: '#FFFFFF',
        },

        a: {
          color: 'inherit',
          textDecoration: 'none',
          transition: 'all .25s ease',
        },

        input: {
          '&[type=number]': {
            MozAppearance: 'textfield',

            '&::-webkit-outer-spin-button': {
              margin: 0,
              WebkitAppearance: 'none',
            },

            '&::-webkit-inner-spin-button': {
              margin: 0,
              WebkitAppearance: 'none',
            },
          },
        },

        img: {
          display: 'block',
          maxWidth: '100%',
        },

        ul: {
          margin: 0,
          padding: 0,
        },
      }}
    />
  );

  return inputGlobalStyles;
}
