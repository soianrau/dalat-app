import { formatNumber } from '../../utils/formatters';
import { TrendingUp, Clock, Eye, CheckCircle, Globe, XCircle, Archive } from 'lucide-react';

const STATUS_CONFIG = [
  { key: 'raw', label: 'Raw', icon: Clock, color: '#3b82f6', bg: '#eff6ff' },
  { key: 'ai_tagged', label: 'AI Tagged', icon: TrendingUp, color: '#8b5cf6', bg: '#f5f3ff' },
  { key: 'reviewing', label: 'Reviewing', icon: Eye, color: '#f59e0b', bg: '#fffbeb' },
  { key: 'approved', label: 'Approved', icon: CheckCircle, color: '#22c55e', bg: '#f0fdf4' },
  { key: 'published', label: 'Published', icon: Globe, color: '#16a34a', bg: '#dcfce7' },
  { key: 'rejected', label: 'Rejected', icon: XCircle, color: '#ef4444', bg: '#fef2f2' },
  { key: 'archived', label: 'Archived', icon: Archive, color: '#64748b', bg: '#f1f5f9' },
];

export default function StatsCards({ stats = {} }) {
  return (
    <div className="dlt-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
      {STATUS_CONFIG.map((item) => {
        const Icon = item.icon;
        const count = stats[item.key] || 0;
        return (
          <div
            key={item.key}
            className="dlt-card"
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              transition: 'all var(--transition-base)',
              cursor: 'default',
              borderTop: `3px solid ${item.color}`,
              borderTopLeftRadius: 'var(--radius-lg)',
              borderTopRightRadius: 'var(--radius-lg)',
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}>
                {item.label}
              </span>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-md)',
                background: item.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Icon size={16} style={{ color: item.color }} />
              </div>
            </div>
            <strong style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              lineHeight: 1,
            }}>
              {formatNumber(count)}
            </strong>
          </div>
        );
      })}
    </div>
  );
}