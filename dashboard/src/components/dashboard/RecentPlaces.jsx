import { formatDate } from '../../utils/formatters';
import StatusBadge from '../places/StatusBadge';
import { Clock } from 'lucide-react';

export default function RecentPlaces({ items = [] }) {
  return (
    <div className="dlt-card" style={{ padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
      }}>
        <div style={{
          width: 28,
          height: 28,
          borderRadius: 'var(--radius-md)',
          background: '#fff7ed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Clock size={14} style={{ color: '#f59e0b' }} />
        </div>
        <h3 style={{
          margin: 0,
          fontSize: 'var(--text-lg)',
          fontWeight: 600,
          color: 'var(--text-primary)',
        }}>
          Mới thêm gần đây
        </h3>
      </div>
      <table className="dlt-table">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Danh mục</th>
            <th>Trạng thái</th>
            <th>Tạo lúc</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ fontWeight: 500 }}>{item.name}</td>
              <td>{item.category || item.category_raw || '--'}</td>
              <td>
                <StatusBadge status={item.status} />
              </td>
              <td style={{ color: 'var(--text-secondary)' }}>{formatDate(item.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}