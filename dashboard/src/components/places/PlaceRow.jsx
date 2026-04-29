import { useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function PlaceRow({ place, selected, onToggle }) {
  const navigate = useNavigate();

  return (
    <tr
      onDoubleClick={() => navigate(`/places/${place.id}`)}
      style={{ cursor: 'default' }}
    >
      <td>
        <input type="checkbox" checked={selected} onChange={() => onToggle(place.id)} />
      </td>
      <td>
        {place.thumbnail ? (
          <img
            src={place.thumbnail}
            alt={place.name}
            style={{
              width: 44,
              height: 32,
              objectFit: 'cover',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-default)',
            }}
          />
        ) : (
          <div style={{
            width: 44,
            height: 32,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-muted)',
            border: '1px solid var(--border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            color: 'var(--text-muted)',
          }}>
            N/A
          </div>
        )}
      </td>
      <td style={{ fontWeight: 500 }}>{place.name}</td>
      <td style={{ color: 'var(--text-secondary)' }}>{place.category || place.category_raw || '--'}</td>
      <td>
        <StatusBadge status={place.status} />
      </td>
      <td>
        {place.rating ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <span style={{ color: '#f59e0b', fontSize: '12px' }}>★</span>
            <span>{place.rating}</span>
          </span>
        ) : (
          <span style={{ color: 'var(--text-muted)' }}>--</span>
        )}
      </td>
      <td>
        <button
          className="dlt-btn dlt-btn-ghost"
          onClick={() => navigate(`/places/${place.id}`)}
          style={{ padding: '6px 8px' }}
        >
          <Pencil size={14} />
        </button>
      </td>
    </tr>
  );
}