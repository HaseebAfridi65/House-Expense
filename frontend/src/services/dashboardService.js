import api from './api';

export async function fetchSummary() {
  const { data } = await api.get('/dashboard/summary');
  return data.data;
}

export async function fetchTodaysActivity() {
  const { data } = await api.get('/dashboard/today');
  return data.data;
}

export async function fetchRecentExpenses(limit = 5) {
  const { data } = await api.get('/dashboard/recent', { params: { limit } });
  return data.data;
}

export async function fetchTrend(months = 6) {
  const { data } = await api.get('/dashboard/trend', { params: { months } });
  return data.data;
}
