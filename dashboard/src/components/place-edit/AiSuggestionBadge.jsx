import { Sparkles, PenLine } from 'lucide-react';

export default function AiSuggestionBadge({ active }) {
  return active ? (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '11px',
      color: '#8b5cf6',
      background: '#f5f3ff',
      padding: '3px 8px',
      borderRadius: 'var(--radius-full)',
      fontWeight: 500,
      marginBottom: 'var(--space-3)',
    }}>
      <Sparkles size={11} />
      AI gợi ý
    </span>
  ) : (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '11px',
      color: 'var(--text-secondary)',
      background: 'var(--bg-muted)',
      padding: '3px 8px',
      borderRadius: 'var(--radius-full)',
      fontWeight: 500,
      marginBottom: 'var(--space-3)',
    }}>
      <PenLine size={11} />
      Đã chỉnh sửa
    </span>
  );
}