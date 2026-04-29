import { useState, useRef } from 'react';
import { Plus, X, Check } from 'lucide-react';

export default function TagSelector({ label, options, value = [], aiSuggested = [], onChange }) {
  const [inputValue, setInputValue] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const inputRef = useRef(null);

  function toggle(itemValue) {
    const exists = value.includes(itemValue);
    const next = exists ? value.filter((x) => x !== itemValue) : [...value, itemValue];
    onChange(next);
  }

  function handleAddCustom() {
    const trimmed = inputValue.trim().toLowerCase().replace(/\s+/g, '_');
    if (!trimmed) return;
    if (value.includes(trimmed)) {
      setInputValue('');
      setIsAdding(false);
      return;
    }
    onChange([...value, trimmed]);
    setInputValue('');
    setIsAdding(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustom();
    }
    if (e.key === 'Escape') {
      setInputValue('');
      setIsAdding(false);
    }
  }

  const knownValues = new Set(options.map((o) => o.value));
  const customTags = value.filter((v) => !knownValues.has(v));

  return (
    <div className="dlt-field">
      <span className="dlt-label">{label}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
        {/* Predefined tags */}
        {options.map((item) => {
          const active = value.includes(item.value);
          const ai = aiSuggested.includes(item.value);
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => toggle(item.value)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                borderRadius: 'var(--radius-full)',
                padding: '5px 12px',
                border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                background: active ? 'var(--accent-primary)' : 'var(--bg-primary)',
                color: active ? '#fff' : 'var(--text-secondary)',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                lineHeight: 1.2,
              }}
            >
              {item.label}
              {ai && !active && (
                <span style={{
                  fontSize: '10px',
                  color: '#8b5cf6',
                  marginLeft: '2px',
                }}>✦</span>
              )}
            </button>
          );
        })}

        {/* Custom tags */}
        {customTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              borderRadius: 'var(--radius-full)',
              padding: '5px 12px',
              border: '1px solid var(--accent-primary)',
              background: 'var(--accent-primary)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            {tag}
            <X size={12} style={{ opacity: 0.7 }} />
          </button>
        ))}

        {/* Add custom tag */}
        {isAdding ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!inputValue.trim()) setIsAdding(false);
              }}
              placeholder="Nhập tag..."
              autoFocus
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '5px 12px',
                border: '1px solid var(--accent-primary)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '12px',
                outline: 'none',
                width: 120,
              }}
            />
            <button
              type="button"
              onClick={handleAddCustom}
              style={{
                width: 28,
                height: 28,
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: 'var(--accent-primary)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Check size={13} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              borderRadius: 'var(--radius-full)',
              padding: '5px 12px',
              border: '1px dashed var(--border-default)',
              background: 'transparent',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <Plus size={13} />
            Thêm tag
          </button>
        )}
      </div>
    </div>
  );
}