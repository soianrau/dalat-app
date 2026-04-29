import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const TYPE_CONFIG = {
  success: { icon: CheckCircle, bg: '#f0fdf4', border: '#bbf7d0', color: '#16a34a' },
  error: { icon: XCircle, bg: '#fef2f2', border: '#fecaca', color: '#dc2626' },
  warning: { icon: AlertTriangle, bg: '#fffbeb', border: '#fde68a', color: '#d97706' },
  info: { icon: Info, bg: '#eff6ff', border: '#bfdbfe', color: '#2563eb' },
};

export default function Toast({ items, onClose }) {
  return (
    <div style={{
      position: 'fixed',
      right: 16,
      bottom: 16,
      zIndex: 60,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      maxWidth: 380,
    }}>
      {items.map((item) => {
        const cfg = TYPE_CONFIG[item.type] || TYPE_CONFIG.info;
        const Icon = cfg.icon;
        return (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              padding: '12px 14px',
              background: cfg.bg,
              border: `1px solid ${cfg.border}`,
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              animation: 'slideInRight 0.2s ease',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
            }}
          >
            <Icon size={16} style={{ color: cfg.color, flexShrink: 0, marginTop: 1 }} />
            <span style={{ flex: 1, lineHeight: 1.45 }}>{item.message}</span>
            <button
              onClick={() => onClose(item.id)}
              style={{
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                padding: 2,
                color: 'var(--text-muted)',
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}