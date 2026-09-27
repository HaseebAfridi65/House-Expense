import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  TableContainer,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import StatusChip from '../common/StatusChip';
import EmptyState from '../common/EmptyState';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';

export default function RecentExpenses({ items = [] }) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Recent Expenses
          </Typography>
          <Button size="small" onClick={() => navigate('/expenses')}>
            View All
          </Button>
        </Box>

        {items.length === 0 ? (
          <EmptyState
            actionLabel="Add Expense"
            onAction={() => navigate('/expenses/new')}
          />
        ) : (
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Description</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Expense Date</TableCell>
                  <TableCell>Payment Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell>{row.description}</TableCell>
                    <TableCell align="right">{formatCurrency(row.amount)}</TableCell>
                    <TableCell>
                      <StatusChip status={row.status} />
                    </TableCell>
                    <TableCell>{formatDate(row.expense_date)}</TableCell>
                    <TableCell>{formatDate(row.payment_date)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}
