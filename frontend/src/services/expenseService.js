import api from './api';

export async function fetchExpenses(params = {}) {
  const { data } = await api.get('/expenses', { params });
  return data.data;
}

export async function fetchExpenseById(id) {
  const { data } = await api.get(`/expenses/${id}`);
  return data.data;
}

export async function createExpense(payload) {
  const { data } = await api.post('/expenses', payload);
  return data.data;
}

export async function updateExpense(id, payload) {
  const { data } = await api.put(`/expenses/${id}`, payload);
  return data.data;
}

export async function updateExpenseStatus(id, status) {
  const { data } = await api.patch(`/expenses/${id}/status`, { status });
  return data.data;
}

export async function deleteExpense(id) {
  const { data } = await api.delete(`/expenses/${id}`);
  return data.data;
}
