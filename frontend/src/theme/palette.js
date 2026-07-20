import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------
// PREMIUM DARK FINTECH PALETTE
// ----------------------------------------------------------------------

const GREY = {
  0: '#FFFFFF',
  100: '#F8FAFC',
  200: '#CBD5E1',
  300: '#94A3B8',
  400: '#64748B',
  500: '#475569',
  600: '#334155',
  700: '#1E293B',
  800: '#111827',
  900: '#0F172A',
};

const PRIMARY = {
  lighter: '#C7D2FE',
  light: '#818CF8',
  main: '#6366F1',
  dark: '#4F46E5',
  darker: '#4338CA',
  contrastText: '#FFFFFF',
};

const SECONDARY = {
  lighter: '#E9D5FF',
  light: '#C084FC',
  main: '#8B5CF6',
  dark: '#7C3AED',
  darker: '#6D28D9',
  contrastText: '#FFFFFF',
};

const INFO = {
  lighter: '#DBEAFE',
  light: '#60A5FA',
  main: '#3B82F6',
  dark: '#2563EB',
  darker: '#1D4ED8',
  contrastText: '#FFFFFF',
};

const SUCCESS = {
  lighter: '#DCFCE7',
  light: '#4ADE80',
  main: '#22C55E',
  dark: '#16A34A',
  darker: '#15803D',
  contrastText: '#FFFFFF',
};

const WARNING = {
  lighter: '#FEF3C7',
  light: '#FCD34D',
  main: '#F59E0B',
  dark: '#D97706',
  darker: '#B45309',
  contrastText: '#FFFFFF',
};

const ERROR = {
  lighter: '#FEE2E2',
  light: '#F87171',
  main: '#EF4444',
  dark: '#DC2626',
  darker: '#B91C1C',
  contrastText: '#FFFFFF',
};

const palette = {
  common: {
    black: '#000000',
    white: '#FFFFFF',
  },

  primary: PRIMARY,
  secondary: SECONDARY,
  info: INFO,
  success: SUCCESS,
  warning: WARNING,
  error: ERROR,

  grey: GREY,

  divider: 'rgba(255,255,255,0.08)',

  text: {
    primary: '#F8FAFC',
    secondary: '#94A3B8',
    disabled: '#64748B',
  },

  background: {
    default: '#0F172A',
    paper: '#1E293B',
    neutral: '#111827',
  },

  action: {
    active: '#F8FAFC',

    hover: alpha(PRIMARY.main, 0.08),

    selected: alpha(PRIMARY.main, 0.14),

    disabled: alpha('#FFFFFF', 0.3),

    disabledBackground: alpha('#FFFFFF', 0.08),

    focus: alpha(PRIMARY.main, 0.2),

    hoverOpacity: 0.08,

    disabledOpacity: 0.48,
  },
};

export default palette;
