import { Database } from 'lucide-react';

export default function RawDataPanel({ place }) {
  const Field = ({ label, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </span>
      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', lineHeight: 1.5 }}>
        {children}
      </div>
    </div>
  );

  return (
    <div className="dlt-card" style={{ padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
      }}>
        <Database size={16} style={{ color: 'var(--text-muted)' }} />
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 600 }}>Dữ liệu gốc</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <Field label="Tên">{place.name}</Field>
        <Field label="Category raw">{place.category_raw || '--'}</Field>
        <Field label="Rating / Reviews">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#f59e0b' }}>★</span> {place.rating || 0}
            <span style={{ color: 'var(--text-muted)', margin: '0 2px' }}>·</span>
            {place.review_count || 0} đánh giá
          </span>
        </Field>
        <Field label="Giá">{place.price_range || '--'}</Field>
        <Field label="Mô tả raw">
          <div style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>
            {place.description_raw || '--'}
          </div>
        </Field>
        <Field label="Địa chỉ">{place.address || '--'}</Field>
        <Field label="Điện thoại">{place.phone || '--'}</Field>
        <Field label="Website">
          {place.website ? (
            <a
              href={place.website}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-info)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
            >
              {place.website}
            </a>
          ) : '--'}
        </Field>
        {place.google_maps_url && (
          <Field label="Google Maps">
            <a
              href={place.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-info)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
            >
              Mở trên Google Maps ↗
            </a>
          </Field>
        )}
        <Field label="Giờ mở cửa">
          <pre style={{
            margin: 0,
            overflowX: 'auto',
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-mono)',
            background: 'var(--bg-muted)',
            padding: '8px 10px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-secondary)',
          }}>
            {JSON.stringify(place.opening_hours || {}, null, 2)}
          </pre>
        </Field>
        {place.popular_times && (
          <Field label="Popular Times">
            <pre style={{
              margin: 0,
              overflowX: 'auto',
              fontSize: 'var(--text-xs)',
              fontFamily: 'var(--font-mono)',
              background: 'var(--bg-muted)',
              padding: '8px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-secondary)',
            }}>
              {JSON.stringify(place.popular_times, null, 2)}
            </pre>
          </Field>
        )}
      </div>
    </div>
  );
}