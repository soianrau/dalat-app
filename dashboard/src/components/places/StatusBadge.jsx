import Badge from '../common/Badge';

const STATUS_MAP = {
  raw: { color: 'var(--status-raw)', bg: 'var(--status-raw-bg)', label: 'Raw' },
  ai_tagged: { color: 'var(--status-ai-tagged)', bg: 'var(--status-ai-tagged-bg)', label: 'AI Tagged' },
  reviewing: { color: 'var(--status-reviewing)', bg: 'var(--status-reviewing-bg)', label: 'Reviewing' },
  approved: { color: 'var(--status-approved)', bg: 'var(--status-approved-bg)', label: 'Approved' },
  published: { color: 'var(--status-published)', bg: 'var(--status-published-bg)', label: 'Published' },
  rejected: { color: 'var(--status-rejected)', bg: 'var(--status-rejected-bg)', label: 'Rejected' },
  archived: { color: 'var(--status-archived)', bg: 'var(--status-archived-bg)', label: 'Archived' }
};

export default function StatusBadge({ status }) {
  const item = STATUS_MAP[status] || { color: 'var(--text-secondary)', bg: 'var(--bg-muted)', label: status || 'Unknown' };

  return (
    <Badge color={item.color} bg={item.bg}>
      <span style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: 'currentColor',
        flexShrink: 0,
      }} />
      {item.label}
    </Badge>
  );
}