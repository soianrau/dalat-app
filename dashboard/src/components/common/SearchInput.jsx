import { Search, X } from 'lucide-react';

export default function SearchInput({ value, onChange, placeholder = 'Tìm kiếm...' }) {
  return (
    <div style={{
      position: 'relative',
      flex: 1,
    }}>
      <Search size={15} style={{
        position: 'absolute',
        left: 10,
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-muted)',
        pointerEvents: 'none',
      }} />
      <input
        className="dlt-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ paddingLeft: 32, paddingRight: value ? 32 : 12 }}
      />
      {value ? (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: 6,
            top: '50%',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'var(--bg-muted)',
            borderRadius: 'var(--radius-full)',
            width: 20,
            height: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-muted)',
          }}
        >
          <X size={12} />
        </button>
      ) : null}
    </div>
  );
}