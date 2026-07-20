import PropTypes from 'prop-types';
import { NavLink as RouterLink } from 'react-router-dom';
import { Box, List, ListItemText } from '@mui/material';
import { StyledNavItem, StyledNavItemIcon } from './styles';

NavSection.propTypes = {
  data: PropTypes.array,
};

export default function NavSection({ data = [], ...other }) {
  return (
    <Box {...other}>
      <List
        disablePadding
        sx={{
          p: 2,
        }}
      >
        {data.map((item) => (
          <NavItem key={item.title} item={item} />
        ))}
      </List>
    </Box>
  );
}

// ----------------------------------------------------------------------

NavItem.propTypes = {
  item: PropTypes.object,
};

function NavItem({ item }) {
  const { title, path, icon, info } = item;

  return (
    <StyledNavItem
      component={RouterLink}
      to={path}
      sx={{
        '&.active': {
          color: '#FFFFFF',
          background: 'linear-gradient(90deg,#6366F1 0%,#8B5CF6 100%)',
          fontWeight: 700,
          boxShadow: '0 12px 28px rgba(99,102,241,.35)',

          '& .MuiListItemIcon-root': {
            color: '#FFFFFF',
          },

          '& .MuiListItemText-primary': {
            color: '#FFFFFF',
          },
        },
      }}
    >
      <StyledNavItemIcon>{icon && icon}</StyledNavItemIcon>

      <ListItemText
        disableTypography
        primary={title}
        primaryTypographyProps={{
          fontWeight: 500,
        }}
      />

      {info && info}
    </StyledNavItem>
  );
}
