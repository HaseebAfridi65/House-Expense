import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Grid, Typography, Box } from '@mui/material';
import StatusChip from '../common/StatusChip';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';

function Field({ label, children }) {
  return (
    <Grid item xs={12} sm={6}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Box sx={{ mt: 0.25 }}>{children}</Box>
    </Grid>
  );
}

export default function ExpenseDetailsDialog({ expense, open, onClose }) {
  if (!expense) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Expense Details</DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2.5}>
          <Field label="Description">
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {expense.description}
            </Typography>
          </Field>
          <Field label="Amount">
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {formatCurrency(expense.amount)}
            </Typography>
          </Field>
          <Field label="Status">
            <StatusChip status={expense.status} />
          </Field>
          <Field label="Expense Date">
            <Typography variant="body1">{formatDate(expense.expense_date)}</Typography>
          </Field>
          <Field label="Payment Date">
            <Typography variant="body1">{formatDate(expense.payment_date)}</Typography>
          </Field>
          <Field label="Created By">
            <Typography variant="body1">{expense.created_by_label || 'Family member'}</Typography>
          </Field>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
