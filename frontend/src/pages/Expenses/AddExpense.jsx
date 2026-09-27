import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, Typography, Alert } from '@mui/material';
import ExpenseForm from '../../components/expenses/ExpenseForm';
import { createExpense } from '../../services/expenseService';

export default function AddExpense() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(payload) {
    setSubmitting(true);
    setError('');
    try {
      await createExpense(payload);
      navigate('/expenses');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2.5 }}>
        Add Expense
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <ExpenseForm onSubmit={handleSubmit} submitting={submitting} />
        </CardContent>
      </Card>
    </Box>
  );
}
