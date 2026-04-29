import Select from '../common/Select';
import { CATEGORIES, PLACE_STATUSES } from '../../utils/constants';
import { Filter } from 'lucide-react';

export default function MapFilters({ filters, onChange }) {
  return (
    <div className="dlt-card" style={{ padding: '12px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <Filter size={14} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Lọc
          </span>
        </div>
        <div style={{ display: 'flex', gap: '10px', flex: 1 }}>
          <Select options={PLACE_STATUSES} value={filters.status} onChange={(e) => onChange({ status: e.target.value })} />
          <Select options={[{ value: '', label: 'Tất cả category' }, ...CATEGORIES]} value={filters.category} onChange={(e) => onChange({ category: e.target.value })} />
        </div>
      </div>
    </div>
  );
}