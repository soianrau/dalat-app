import { useCallback, useEffect, useState } from 'react';
import PlaceMap from '../components/map/PlaceMap';
import MapFilters from '../components/map/MapFilters';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { useApi } from '../hooks/useApi';

export default function MapPage() {
  const api = useApi();
  const [filters, setFilters] = useState({ status: '', category: '' });
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPlaces = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ limit: '500', page: '1' });
      if (filters.status) params.set('status', filters.status);
      if (filters.category) params.set('category', filters.category);
      const res = await api.get(`/admin/places?${params.toString()}`);
      setPlaces(res.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [api, filters.status, filters.category]);

  useEffect(() => {
    fetchPlaces();
  }, [fetchPlaces]);

  return (
    <div className="dlt-page">
      <div className="dlt-page-header">
        <h1 className="dlt-page-title">Bản đồ địa điểm</h1>
        <p className="dlt-page-subtitle">Xem vị trí các địa điểm trên bản đồ</p>
      </div>
      <MapFilters filters={filters} onChange={(next) => setFilters((prev) => ({ ...prev, ...next }))} />
      {loading ? <Spinner /> : null}
      {!loading && error ? <EmptyState title="Không tải được dữ liệu map" description={error} /> : null}
      {!loading && !error ? <PlaceMap places={places} /> : null}
    </div>
  );
}