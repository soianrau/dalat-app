import { useCallback, useEffect, useMemo, useState } from 'react';
import { useApi } from './useApi';
import { useDebounce } from './useDebounce';

export function usePlaces({ tabStatuses = [] } = {}) {
  const api = useApi();
  const [state, setState] = useState({
    places: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    stats: {},
    loading: false,
    error: ''
  });

  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: '',
    sort: 'created_at',
    order: 'desc'
  });

  const debouncedSearch = useDebounce(filters.search, 300);
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  // If user picks a specific status within the tab, use that.
  // Otherwise send all tab statuses.
  const effectiveStatuses = filters.status ? [filters.status] : tabStatuses;

  const queryString = useMemo(() => {
    const params = new URLSearchParams({
      page: String(state.pagination.page),
      limit: String(state.pagination.limit),
      sort: filters.sort,
      order: filters.order
    });
    if (effectiveStatuses.length === 1) {
      params.set('status', effectiveStatuses[0]);
    } else if (effectiveStatuses.length > 1) {
      params.set('status', effectiveStatuses.join(','));
    }
    if (filters.category) params.set('category', filters.category);
    if (debouncedSearch) params.set('search', debouncedSearch);
    return params.toString();
  }, [effectiveStatuses.join(','), filters.category, filters.sort, filters.order, debouncedSearch, state.pagination.page, state.pagination.limit]);

  const fetchPlaces = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: '' }));
    try {
      const res = await api.get(`/admin/places?${queryString}`);
      setState((prev) => ({
        ...prev,
        places: res.data || [],
        pagination: res.pagination || prev.pagination,
        stats: res.stats || prev.stats,
        loading: false
      }));
    } catch (e) {
      setState((prev) => ({ ...prev, loading: false, error: e.message }));
    }
  }, [api, queryString]);

  useEffect(() => {
    fetchPlaces();
  }, [fetchPlaces]);

  // Reset page when tab changes
  useEffect(() => {
    setState((prev) => ({ ...prev, pagination: { ...prev.pagination, page: 1 } }));
  }, [tabStatuses.join(',')]);

  function setPage(page) {
    setState((prev) => ({ ...prev, pagination: { ...prev.pagination, page } }));
  }

  function updateFilters(next) {
    setFilters((prev) => ({ ...prev, ...next }));
    setState((prev) => ({ ...prev, pagination: { ...prev.pagination, page: 1 } }));
  }

  function toggleSelect(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAll() {
    setSelectedIds(new Set(state.places.map((item) => item.id)));
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function bulkPublish() {
    const ids = Array.from(selectedIds);
    if (!ids.length) return;
    await api.post('/admin/places/bulk-publish', { ids });
    clearSelection();
    await fetchPlaces();
  }

  async function bulkReject() {
    const ids = Array.from(selectedIds);
    if (!ids.length) return;
    await api.post('/admin/places/bulk-reject', { ids });
    clearSelection();
    await fetchPlaces();
  }

  return {
    ...state,
    filters,
    setFilters: updateFilters,
    setPage,
    selectedIds,
    toggleSelect,
    selectAll,
    clearSelection,
    bulkPublish,
    bulkReject,
    reload: fetchPlaces
  };
}