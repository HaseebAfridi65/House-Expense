import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Box,
} from '@mui/material';
import { useState } from 'react';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import { useNavigate } from 'react-router-dom';
import StatusChip from '../common/StatusChip';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';

export default function ExpenseTable({ items, onDelete, onToggleStatus, onOpenDetails }) {
  const navigate = useNavigate();
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuRow, setMenuRow] = useState(null);

  function openMenu(event, row) {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setMenuRow(row);
  }

  function closeMenu() {
    setMenuAnchor(null);
    setMenuRow(null);
  }

  return (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Description</TableCell>
            <TableCell align="right">Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Expense Date</TableCell>
            <TableCell>Payment Date</TableCell>
            <TableCell>Created By</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((row) => (
            <TableRow key={row.id} hover sx={{ cursor: 'pointer' }} onClick={() => onOpenDetails(row)}>
              <TableCell>{row.description}</TableCell>
              <TableCell align="right">{formatCurrency(row.amount)}</TableCell>
              <TableCell>
                <StatusChip status={row.status} />
              </TableCell>
              <TableCell>{formatDate(row.expense_date)}</TableCell>
              <TableCell>{formatDate(row.payment_date)}</TableCell>
              <TableCell>{row.created_by_label || 'Family member'}</TableCell>
              <TableCell align="right">
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/expenses/${row.id}/edit`);
                      }}
                    >
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="More actions">
                    <IconButton size="small" onClick={(e) => openMenu(e, row)}>
                      <MoreVertRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={closeMenu}>
        {menuRow?.status === 'pending' ? (
          <MenuItem
            onClick={() => {
              onToggleStatus(menuRow, 'paid');
              closeMenu();
            }}
          >
            <ListItemIcon>
              <CheckCircleRoundedIcon fontSize="small" color="success" />
            </ListItemIcon>
            <ListItemText>Mark as Paid</ListItemText>
          </MenuItem>
        ) : (
          <MenuItem
            onClick={() => {
              onToggleStatus(menuRow, 'pending');
              closeMenu();
            }}
          >
            <ListItemIcon>
              <ScheduleRoundedIcon fontSize="small" color="warning" />
            </ListItemIcon>
            <ListItemText>Mark as Pending</ListItemText>
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            onDelete(menuRow);
            closeMenu();
          }}
        >
          <ListItemIcon>
            <DeleteRoundedIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </TableContainer>
  );
}
