import { useEffect, useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import PaidRoundedIcon from '@mui/icons-material/PaidRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import TodayRoundedIcon from '@mui/icons-material/TodayRounded';
import { useAuth } from '../../context/AuthContext';
import { fetchSummary, fetchTodaysActivity, fetchRecentExpenses, fetchTrend } from '../../services/dashboardService';
import StatCard from '../../components/dashboard/StatCard';
import TodaysActivity from '../../components/dashboard/TodaysActivity';
import ExpenseTrendChart from '../../components/dashboard/ExpenseTrendChart';
import PaidVsPendingChart from '../../components/dashboard/PaidVsPendingChart';
import RecentExpenses from '../../components/dashboard/RecentExpenses';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { formatCurrency } from '../../utils/currency';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [today, setToday] = useState(null);
  const [recent, setRecent] = useState([]);
  const [trend, setTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [summaryData, todayData, recentData, trendData] = await Promise.all([
        fetchSummary(),
        fetchTodaysActivity(),
        fetchRecentExpenses(5),
        fetchTrend(6),
      ]);
      setSummary(summaryData);
      setToday(todayData);
      setRecent(recentData);
      setTrend(trendData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingSpinner label="Loading your dashboard…" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {greeting()}{user?.email ? `, ${user.email.split('@')[0]}` : ''}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          House Construction Expenses
        </Typography>
      </Box>

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard label="Total Expenses" value={formatCurrency(summary?.total)} icon={<PaidRoundedIcon />} tone="primary" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard label="Paid Expenses" value={formatCurrency(summary?.paid)} icon={<CheckCircleRoundedIcon />} tone="success" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard label="Pending Expenses" value={formatCurrency(summary?.pending)} icon={<ScheduleRoundedIcon />} tone="warning" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard label="Today's Expenses" value={formatCurrency(today?.amountToday)} icon={<TodayRoundedIcon />} tone="primary" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid item xs={12} md={5}>
          <TodaysActivity data={today} />
        </Grid>
        <Grid item xs={12} md={7}>
          <ExpenseTrendChart data={trend} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid item xs={12} md={5}>
          <PaidVsPendingChart paid={summary?.paid} pending={summary?.pending} />
        </Grid>
        <Grid item xs={12} md={7}>
          <RecentExpenses items={recent} />
        </Grid>
      </Grid>
    </Box>
  );
}
