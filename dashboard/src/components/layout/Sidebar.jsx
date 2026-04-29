import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, MapPin, LogOut, Mountain } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const MENU = [
  { path: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { path: '/places', label: 'Địa điểm', icon: MapPin },
  { path: '/map', label: 'Bản đồ', icon: Map }
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { logout } = useAuth();

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        background: 'linear-gradient(180deg, var(--sidebar-bg) 0%, #1a1744 100%)',
        padding: '20px 12px',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        height: '100vh',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Brand */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '0 12px',
        marginBottom: '28px',
      }}>
        <div style={{
          width: 34,
          height: 34,
          borderRadius: 'var(--radius-lg)',
          background: 'var(--sidebar-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          flexShrink: 0,
          boxShadow: '0 2px 8px rgba(99, 102, 241, 0.4)',
        }}>
          <Mountain size={18} />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: '#fff', lineHeight: 1.2 }}>
            Đà Lạt Editor
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--sidebar-text)', opacity: 0.7 }}>
            Dashboard
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--sidebar-text)', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 12px', marginBottom: '6px' }}>
          Menu
        </div>
        {MENU.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 12px',
                borderRadius: 'var(--radius-md)',
                background: active ? 'var(--sidebar-hover)' : 'transparent',
                color: active ? 'var(--sidebar-text-active)' : 'var(--sidebar-text)',
                fontWeight: active ? 500 : 400,
                fontSize: 'var(--text-sm)',
                transition: 'all var(--transition-fast)',
                textDecoration: 'none',
                borderLeft: active ? '3px solid var(--sidebar-accent)' : '3px solid transparent',
              }}
              onMouseOver={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'var(--sidebar-hover)';
                  e.currentTarget.style.color = 'var(--sidebar-text-active)';
                }
              }}
              onMouseOut={(e) => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--sidebar-text)';
                }
              }}
            >
              <Icon size={16} strokeWidth={active ? 2 : 1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(99, 102, 241, 0.15)' }}>
        <button
          className="dlt-btn"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            justifyContent: 'flex-start',
            padding: '9px 12px',
            background: 'transparent',
            color: 'var(--sidebar-text)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            opacity: 0.8,
          }}
          onClick={logout}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)';
            e.currentTarget.style.color = '#fca5a5';
            e.currentTarget.style.opacity = '1';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--sidebar-text)';
            e.currentTarget.style.opacity = '0.8';
          }}
        >
          <LogOut size={16} />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}