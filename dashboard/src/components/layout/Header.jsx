import { useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

const TITLES = {
  '/dashboard': 'Tổng quan',
  '/places': 'Quản lý địa điểm',
  '/map': 'Bản đồ địa điểm'
};

const DESCRIPTIONS = {
  '/dashboard': 'Theo dõi dữ liệu và hoạt động hệ thống',
  '/places': 'Duyệt, chỉnh sửa và quản lý các địa điểm',
  '/map': 'Xem vị trí các địa điểm trên bản đồ'
};

export default function Header() {
  const { pathname } = useLocation();
  const isEdit = pathname.startsWith('/places/');
  const title = isEdit ? 'Chỉnh sửa địa điểm' : TITLES[pathname] || 'Dashboard';
  const description = isEdit ? 'Xem và chỉnh sửa thông tin chi tiết' : DESCRIPTIONS[pathname] || '';

  return (
    <header
      style={{
        background: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-default)',
        padding: '0 24px',
        minHeight: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.015em' }}>
          {title}
        </h1>
        {description && (
          <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            {description}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          className="dlt-btn dlt-btn-ghost"
          style={{ borderRadius: 'var(--radius-md)', padding: '8px' }}
        >
          <Search size={16} />
        </button>
        <button
          className="dlt-btn dlt-btn-ghost"
          style={{ borderRadius: 'var(--radius-md)', padding: '8px', position: 'relative' }}
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute',
            top: 6,
            right: 6,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--accent-danger)',
            border: '1.5px solid var(--bg-primary)',
          }} />
        </button>
        <div style={{
          width: 30,
          height: 30,
          borderRadius: 'var(--radius-full)',
          background: 'var(--bg-muted)',
          border: '1px solid var(--border-default)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          marginLeft: '4px',
        }}>
          E
        </div>
      </div>
    </header>
  );
}