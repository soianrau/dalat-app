export default function Badge({ children, color, bg }) {
  const bgColor = bg || (color ? `color-mix(in srgb, ${color} 12%, white 88%)` : 'var(--bg-muted)');
  const textColor = color || 'var(--text-secondary)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        borderRadius: 'var(--radius-full)',
        padding: '3px 10px',
        background: bgColor,
        color: textColor,
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.01em',
        lineHeight: 1.5,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}