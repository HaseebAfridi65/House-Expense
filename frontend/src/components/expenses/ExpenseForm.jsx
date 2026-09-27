import { useState } from 'react';
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Button,
  Stack,
  InputAdornment,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

const initialState = (expense) => ({
  description: expense?.description || '',
  amount: expense?.amount ?? '',
  expense_date: expense?.expense_date ? dayjs(expense.expense_date) : dayjs(),
  status: expense?.status || 'pending',
  payment_date: expense?.payment_date ? dayjs(expense.payment_date) : dayjs(),
});

// Shared by both /expenses/new and /expenses/:id/edit.
export default function ExpenseForm({ expense, onSubmit, submitting }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState(expense));
  const [errors, setErrors] = useState({});

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleStatusChange(value) {
    setForm((prev) => ({
      ...prev,
      status: value,
      payment_date: value === 'paid' ? prev.payment_date || dayjs() : null,
    }));
  }

  function validate() {
    const next = {};
    if (!form.description.trim()) next.description = 'Description is required.';
    if (!form.amount || Number(form.amount) <= 0) next.amount = 'Amount must be greater than 0.';
    if (!form.expense_date || !form.expense_date.isValid()) next.expense_date = 'Expense date is required.';
    if (form.status === 'paid' && (!form.payment_date || !form.payment_date.isValid())) {
      next.payment_date = 'Payment date is required when status is Paid.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      description: form.description.trim(),
      amount: Number(form.amount),
      expense_date: form.expense_date.format('YYYY-MM-DD'),
      status: form.status,
      payment_date: form.status === 'paid' ? form.payment_date.format('YYYY-MM-DD') : null,
    });
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2.5}>
        <Grid item xs={12}>
          <TextField
            label="Description"
            placeholder="e.g. 100 bags of cement"
            fullWidth
            value={form.description}
            onChange={(e) => setField('description', e.target.value)}
            error={Boolean(errors.description)}
            helperText={errors.description}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Amount"
            type="number"
            fullWidth
            value={form.amount}
            onChange={(e) => setField('amount', e.target.value)}
            error={Boolean(errors.amount)}
            helperText={errors.amount}
            InputProps={{ startAdornment: <InputAdornment position="start">Rs.</InputAdornment> }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <DatePicker
            label="Expense Date"
            value={form.expense_date}
            onChange={(v) => setField('expense_date', v)}
            slotProps={{
              textField: {
                fullWidth: true,
                error: Boolean(errors.expense_date),
                helperText: errors.expense_date,
              },
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            select
            label="Status"
            fullWidth
            value={form.status}
            onChange={(e) => handleStatusChange(e.target.value)}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="paid">Paid</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <DatePicker
            label="Payment Date"
            value={form.payment_date}
            onChange={(v) => setField('payment_date', v)}
            disabled={form.status !== 'paid'}
            slotProps={{
              textField: {
                fullWidth: true,
                error: Boolean(errors.payment_date),
                helperText: errors.payment_date || (form.status !== 'paid' ? 'Enabled once status is Paid' : ''),
              },
            }}
          />
        </Grid>

        {form.status === 'pending' && (
          <Grid item xs={12}>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              This expense will be saved as Pending with no payment date.
            </Alert>
          </Grid>
        )}
      </Grid>

      <Stack direction="row" spacing={1.5} sx={{ mt: 4 }}>
        <Button variant="contained" type="submit" disabled={submitting}>
          Save Expense
        </Button>
        <Button variant="outlined" onClick={() => navigate('/expenses')} disabled={submitting}>
          Cancel
        </Button>
      </Stack>
    </Box>
  );
}
