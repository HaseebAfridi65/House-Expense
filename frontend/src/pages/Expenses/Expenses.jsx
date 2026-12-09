import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, Grid, MenuItem, TextField, Button, Typography, Pagination } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import useExpenses from '../../hooks/useExpenses';
import SearchBar from '../../components/common/SearchBar';
import DateRangeFilter from '../../components/common/DateRangeFilter';
import ExpenseTable from '../../components/expenses/ExpenseTable';
import ExpenseDetailsDialog from '../../components/expenses/ExpenseDetailsDialog';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { deleteExpense, updateExpenseStatus } from '../../services/expenseService';
import { formatCurrency } from '../../utils/currency';

const PAGE_SIZE = 10;

export default function Expenses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('newest');
  const [dateRange, setDateRange] = useState({ preset: 'all', from: null, to: null });
  const [page, setPage] = useState(1);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filters = useMemo(
    () => ({
      search: search || undefined,
      status,
      from: dateRange.from || undefined,
      to: dateRange.to || undefined,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }),
    [search, status, dateRange, sort, page]
  );

  const { items, total, totalAmount, loading, error, reload, setItems } = useExpenses(filters);

  async function handleToggleStatus(row, nextStatus) {
    const updated = await updateExpenseStatus(row.id, nextStatus);
    setItems((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await deleteExpense(pendingDelete.id);
      setPendingDelete(null);
      reload();
    } finally {
      setDeleting(false);
    }
  }

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Expenses
        </Typography>
        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => navigate('/expenses/new')}>
          Add Expense
        </Button>
      </Box>

      <Card sx={{ mb: 2.5 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <SearchBar
                value={search}
                onChange={(v) => {
                  setPage(1);
                  setSearch(v);
                }}
              />
            </Grid>
            <Grid item xs={6} md={2.5}>
              <TextField
                select
                label="Status"
                fullWidth
                value={status}
                onChange={(e) => {
                  setPage(1);
                  setStatus(e.target.value);
                }}
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="paid">Paid</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={6} md={2.5}>
              <TextField select label="Sort" fullWidth value={sort} onChange={(e) => setSort(e.target.value)}>
                <MenuItem value="newest">Newest</MenuItem>
                <MenuItem value="oldest">Oldest</MenuItem>
                <MenuItem value="highest">Highest amount</MenuItem>
                <MenuItem value="lowest">Lowest amount</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <DateRangeFilter
                value={dateRange}
                onChange={(v) => {
                  setPage(1);
                  setDateRange(v);
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          {!loading && !error && (
            <Box
              sx={{
                mb: 2.5,
                p: 2,
                borderRadius: 2,
                bgcolor: 'primary.50',
                border: '1px solid',
                borderColor: 'primary.100',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Total amount for matching expenses
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {formatCurrency(totalAmount)}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {total} {total === 1 ? 'expense' : 'expenses'} found
              </Typography>
            </Box>
          )}
          {loading ? (
            <LoadingSpinner label="Loading expenses…" />
          ) : error ? (
            <ErrorMessage message={error} onRetry={reload} />
          ) : items.length === 0 ? (
            <EmptyState actionLabel="Add Expense" onAction={() => navigate('/expenses/new')} />
          ) : (
            <>
              <ExpenseTable
                items={items}
                onDelete={setPendingDelete}
                onToggleStatus={handleToggleStatus}
                onOpenDetails={setSelectedExpense}
              />
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2.5 }}>
                <Pagination count={pageCount} page={page} onChange={(_e, v) => setPage(v)} color="primary" />
              </Box>
            </>
          )}
        </CardContent>
      </Card>

      <ExpenseDetailsDialog
        expense={selectedExpense}
        open={Boolean(selectedExpense)}
        onClose={() => setSelectedExpense(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Expense?"
        description="Are you sure you want to delete this expense? This action cannot be undone."
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </Box>
  );
}
