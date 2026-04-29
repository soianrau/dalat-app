import StatusBadge from '../places/StatusBadge';
import { Eye } from 'lucide-react';

export default function PlacePreview({ form, status, place }) {
  return (
    <div className="dlt-card" style={{ padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
      }}>
        <Eye size={16} style={{ color: 'var(--text-muted)' }} />
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 600 }}>Preview</h3>
      </div>

      <div style={{
        padding: '16px',
        display: 'flex',
        gap: '14px',
        background: 'var(--bg-muted)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-default)',
      }}>
        {(form.curated_images?.[0] || place?.thumbnail) && (
          <img
            src={form.curated_images?.[0] || place?.thumbnail}
            alt="preview"
            style={{
              width: 80,
              height: 80,
              objectFit: 'cover',
              borderRadius: 'var(--radius-md)',
              flexShrink: 0,
              border: '1px solid var(--border-default)',
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
            <strong style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>
              {place?.name || 'Chưa có tên'}
            </strong>
            <StatusBadge status={status} />
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: '6px' }}>
            {form.category || '--'}
            {form.avg_price ? ` · ${Number(form.avg_price).toLocaleString('vi-VN')}đ` : ''}
          </div>
          {form.description_vi && (
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '8px' }}>
              {form.description_vi.slice(0, 100)}{form.description_vi.length > 100 ? '...' : ''}
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {(form.vibe_tags || []).map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '11px',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}