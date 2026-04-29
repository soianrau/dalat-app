import { Check } from 'lucide-react';

export default function ImageGallery({ images = [], selected = [], onChange }) {
  function toggle(url) {
    const exists = selected.includes(url);
    const next = exists ? selected.filter((x) => x !== url) : [...selected, url];
    onChange(next);
  }

  return (
    <div className="dlt-field">
      <span className="dlt-label">Chọn ảnh curated</span>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: 8 }}>
        {images.map((img, idx) => {
          const url = img.image || img;
          const active = selected.includes(url);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggle(url)}
              style={{
                position: 'relative',
                border: `2px solid ${active ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                borderRadius: 'var(--radius-md)',
                padding: 0,
                background: 'transparent',
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'all var(--transition-fast)',
              }}
            >
              <img src={url} alt="place" style={{ width: '100%', height: 84, objectFit: 'cover', display: 'block' }} />
              {active && (
                <div style={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  width: 20,
                  height: 20,
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Check size={12} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}