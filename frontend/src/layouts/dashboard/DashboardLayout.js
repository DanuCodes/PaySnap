import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import Header from './header';
import Nav from './nav';

const APP_BAR_MOBILE = 64;
const APP_BAR_DESKTOP = 92;

const StyledRoot = styled('div')({
  display: 'flex',
  minHeight: '100vh',
  overflow: 'hidden',
  position: 'relative',
  background: '#0F172A',

  // Premium subtle background
  backgroundImage: `
    radial-gradient(circle at top left, rgba(99,102,241,0.10), transparent 32%),
    radial-gradient(circle at bottom right, rgba(139,92,246,0.08), transparent 35%),
    linear-gradient(180deg, #0F172A 0%, #111827 100%)
  `,
});

const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  overflow: 'auto',
  minHeight: '100vh',
  position: 'relative',

  background: 'transparent',
  color: '#F8FAFC',

  paddingTop: APP_BAR_MOBILE + 24,
  paddingBottom: theme.spacing(6),
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),

  transition: 'all 0.25s ease',

  '&::-webkit-scrollbar': {
    width: 8,
  },

  '&::-webkit-scrollbar-track': {
    background: '#111827',
  },

  '&::-webkit-scrollbar-thumb': {
    background: 'linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)',
    borderRadius: 20,
  },

  '&::-webkit-scrollbar-thumb:hover': {
    background: 'linear-gradient(180deg, #4F46E5 0%, #7C3AED 100%)',
  },

  [theme.breakpoints.up('lg')]: {
    paddingTop: APP_BAR_DESKTOP + 28,
    paddingBottom: theme.spacing(8),
    paddingLeft: theme.spacing(4),
    paddingRight: theme.spacing(4),
  },
}));

// ----------------------------------------------------------------------

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);

  return (
    <StyledRoot>
      <Header onOpenNav={() => setOpen(true)} />

      <Nav openNav={open} onCloseNav={() => setOpen(false)} />

      <Main>
        <Outlet />
      </Main>
    </StyledRoot>
  );
}
