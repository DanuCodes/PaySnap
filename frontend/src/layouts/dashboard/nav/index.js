import { Box, Drawer } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from '../../../components/logo';
import NavSection from '../../../components/nav-section';
import Scrollbar from '../../../components/scrollbar';
import useResponsive from '../../../hooks/useResponsive';
import navConfig from './config';

const NAV_WIDTH = 280;

Nav.propTypes = {
  openNav: PropTypes.bool,
  onCloseNav: PropTypes.func,
};

export default function Nav({ openNav, onCloseNav }) {
  const { pathname } = useLocation();

  const isDesktop = useResponsive('up', 'lg');

  useEffect(() => {
    if (openNav) {
      onCloseNav();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const renderContent = (
    <Scrollbar
      sx={{
        height: 1,
        '& .simplebar-content': {
          height: 1,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 3.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Logo />
      </Box>

      <NavSection data={navConfig} />

      <Box sx={{ flexGrow: 1 }} />
    </Scrollbar>
  );

  return (
    <Box
      component="nav"
      sx={{
        flexShrink: { lg: 0 },
        width: { lg: NAV_WIDTH },
      }}
    >
      {isDesktop ? (
        <Drawer
          open
          variant="permanent"
          PaperProps={{
            sx: {
              width: NAV_WIDTH,

              background: 'linear-gradient(180deg,#111827 0%,#0F172A 100%)',

              color: '#F8FAFC',

              borderRight: '1px solid rgba(255,255,255,.06)',

              boxShadow: '10px 0 40px rgba(0,0,0,.30)',

              backdropFilter: 'blur(18px)',

              WebkitBackdropFilter: 'blur(18px)',

              overflowX: 'hidden',

              transition: 'all .3s ease',
            },
          }}
        >
          {renderContent}
        </Drawer>
      ) : (
        <Drawer
          open={openNav}
          onClose={onCloseNav}
          ModalProps={{
            keepMounted: true,
          }}
          PaperProps={{
            sx: {
              width: NAV_WIDTH,

              background: 'linear-gradient(180deg,#111827 0%,#0F172A 100%)',

              color: '#F8FAFC',

              borderRight: '1px solid rgba(255,255,255,.06)',

              boxShadow: '10px 0 40px rgba(0,0,0,.30)',

              backdropFilter: 'blur(18px)',

              WebkitBackdropFilter: 'blur(18px)',

              overflowX: 'hidden',
            },
          }}
        >
          {renderContent}
        </Drawer>
      )}
    </Box>
  );
}
