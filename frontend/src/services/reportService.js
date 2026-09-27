import api from './api';

export async function fetchReport(params = {}) {
  const { data } = await api.get('/reports', { params });
  return data.data;
}
