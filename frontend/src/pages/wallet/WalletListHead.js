import { TableCell, TableHead, TableRow, TableSortLabel } from '@mui/material';
import PropTypes from 'prop-types';

WalletListHead.propTypes = {
  headLabel: PropTypes.array,
};

export default function WalletListHead({ headLabel }) {
  return (
    <TableHead
      sx={{
        background: '#111827',
      }}
    >
      <TableRow>
        {headLabel.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.alignRight ? 'right' : 'left'}
            sx={{
              paddingLeft: headCell.firstColumn ? 5 : 2,
              color: '#F8FAFC',
              fontWeight: 700,
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              background: '#111827',

              '& .MuiTableSortLabel-root': {
                color: '#F8FAFC',
                fontWeight: 700,
              },

              '& .MuiTableSortLabel-root:hover': {
                color: '#6366F1',
              },

              '& .MuiTableSortLabel-icon': {
                color: '#6366F1 !important',
              },
            }}
          >
            <TableSortLabel hideSortIcon>{headCell.label}</TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
