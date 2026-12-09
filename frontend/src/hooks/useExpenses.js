import { useCallback, useEffect, useState } from 'react';
import { fetchExpenses } from '../services/expenseService';

// Encapsulates the loading/error/data lifecycle for the expenses list,
// so both the Expenses page and any future consumer can reuse it.
export default function useExpenses(filters) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchExpenses(filters);
      setItems(result.items || []);
      setTotal(result.total || 0);
      setTotalAmount(Number(result.totalAmount) || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, total, totalAmount, loading, error, reload: load, setItems };
}
