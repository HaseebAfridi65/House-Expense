import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Card, CardContent, Typography, Alert } from '@mui/material';
import ExpenseForm from '../../components/expenses/ExpenseForm';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { fetchExpenseById, updateExpense } from '../../services/expenseService';

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchExpenseById(id);
      setExpense(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSubmit(payload) {
    setSubmitting(true);
    setSubmitError('');
    try {
      await updateExpense(id, payload);
      navigate('/expenses');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading expense…" />;
  if (loadError) return <ErrorMessage message={loadError} onRetry={load} />;

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2.5 }}>
        Edit Expense
      </Typography>

      {submitError && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
          {submitError}
        </Alert>
      )}

      <Card>
        <CardContent>
          <ExpenseForm expense={expense} onSubmit={handleSubmit} submitting={submitting} />
        </CardContent>
      </Card>
    </Box>
  );
}
