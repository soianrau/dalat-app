import { useCallback, useEffect, useState } from 'react';
import { useApi } from './useApi';

export function useDashboard() {
  const api = useApi();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState([]);
  const [recentPlaces, setRecentPlaces] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dashboard, recent] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/places?sort=created_at&order=desc&limit=5&page=1')
      ]);

      setStats(dashboard.stats || []);
      setRecentPlaces(recent.data || []);

      // Build category stats from all places stats if available
      const catMap = {};
      for (const item of (recent.data || [])) {
        const key = item.category || item.category_raw || 'other';
        catMap[key] = (catMap[key] || 0) + 1;
      }
      setCategoryStats(Object.entries(catMap).map(([name, count]) => ({ name, count })));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { loading, error, stats, recentPlaces, categoryStats, reload: fetchData };
}