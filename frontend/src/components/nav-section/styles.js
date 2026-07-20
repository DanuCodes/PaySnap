import React from 'react';
import { styled, alpha } from '@mui/material/styles';
import { ListItemIcon, ListItemButton } from '@mui/material';

export const StyledNavItem = styled((props) => <ListItemButton disableGutters {...props} />)(({ theme }) => ({
  ...theme.typography.body2,

  height: 52,

  marginBottom: 8,

  paddingLeft: theme.spacing(2),

  paddingRight: theme.spacing(2),

  borderRadius: 14,

  color: '#CBD5E1',

  fontWeight: 500,

  transition: 'all .25s ease',

  '& .MuiListItemText-primary': {
    fontSize: '0.95rem',
    fontWeight: 500,
  },

  '&:hover': {
    color: '#FFFFFF',

    background: alpha('#6366F1', 0.12),

    transform: 'translateX(4px)',
  },

  '&.active': {
    color: '#FFFFFF',

    fontWeight: 700,

    background: 'linear-gradient(90deg,#6366F1 0%,#8B5CF6 100%)',

    boxShadow: '0 12px 28px rgba(99,102,241,.35)',

    '& .MuiListItemIcon-root': {
      color: '#FFFFFF',
    },
  },
}));

export const StyledNavItemIcon = styled(ListItemIcon)({
  width: 22,

  height: 22,

  minWidth: 22,

  marginRight: 14,

  color: '#94A3B8',

  display: 'flex',

  alignItems: 'center',

  justifyContent: 'center',

  transition: 'all .25s ease',
});
