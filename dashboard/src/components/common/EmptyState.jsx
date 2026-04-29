export default function EmptyState({ title = 'Không có dữ liệu', description = '' }) {
  return (
    <div style={{
      padding: '48px 24px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
    }}>
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-muted)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '8px',
        fontSize: '20px',
      }}>
        📭
      </div>
      <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>
        {title}
      </h3>
      {description && (
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', maxWidth: 320 }}>
          {description}
        </p>
      )}
    </div>
  );
}