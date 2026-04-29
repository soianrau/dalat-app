import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, onChange }) {
  const maxPage = Math.max(totalPages || 1, 1);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: '4px',
    }}>
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
        Trang <strong style={{ color: 'var(--text-primary)' }}>{page}</strong> / {maxPage}
      </span>
      <div style={{ display: 'flex', gap: '6px' }}>
        <button
          className="dlt-btn dlt-btn-secondary"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          style={{ padding: '6px 10px' }}
        >
          <ChevronLeft size={15} />
          <span>Trước</span>
        </button>
        <button
          className="dlt-btn dlt-btn-secondary"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          style={{ padding: '6px 10px' }}
        >
          <span>Sau</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}