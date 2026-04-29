import Select from '../common/Select';
import SearchInput from '../common/SearchInput';
import { CATEGORIES } from '../../utils/constants';

const SORT_OPTIONS = [
  { value: 'created_at', label: 'Mới nhất' },
  { value: 'rating', label: 'Đánh giá' },
  { value: 'name', label: 'Tên' },
  { value: 'review_count', label: 'Số review' }
];

const ORDER_OPTIONS = [
  { value: 'desc', label: 'Giảm dần' },
  { value: 'asc', label: 'Tăng dần' }
];

export default function PlaceFilters({ filters, onChange, hideStatus }) {
  return (
    <div className="dlt-grid" style={{ gridTemplateColumns: hideStatus ? '2fr 1fr 1fr 1fr' : '2fr 1fr 1fr 1fr 1fr', gap: '10px' }}>
      <SearchInput value={filters.search} onChange={(value) => onChange({ search: value })} />
      {!hideStatus && (
        <Select
          options={[
            { value: '', label: 'Tất cả trạng thái' },
            { value: 'raw', label: 'Raw' },
            { value: 'ai_tagged', label: 'AI Tagged' },
            { value: 'reviewing', label: 'Reviewing' },
            { value: 'approved', label: 'Approved' },
            { value: 'published', label: 'Published' },
            { value: 'rejected', label: 'Rejected' },
            { value: 'archived', label: 'Archived' },
          ]}
          value={filters.status}
          onChange={(e) => onChange({ status: e.target.value })}
        />
      )}
      <Select options={[{ value: '', label: 'Tất cả category' }, ...CATEGORIES]} value={filters.category} onChange={(e) => onChange({ category: e.target.value })} />
      <Select options={SORT_OPTIONS} value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })} />
      <Select options={ORDER_OPTIONS} value={filters.order} onChange={(e) => onChange({ order: e.target.value })} />
    </div>
  );
}