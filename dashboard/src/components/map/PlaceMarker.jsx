import { Marker, Popup } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';

const STATUS_COLORS = {
  raw: '#3b82f6',
  ai_tagged: '#8b5cf6',
  reviewing: '#f59e0b',
  approved: '#22c55e',
  published: '#16a34a',
  rejected: '#ef4444'
};

const markerCache = {};
function getMarkerIcon(status) {
  if (!markerCache[status]) {
    const color = STATUS_COLORS[status] || '#64748b';
    markerCache[status] = L.divIcon({
      className: 'custom-marker',
      html: `<div style="width:12px;height:12px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.2)"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    });
  }
  return markerCache[status];
}

export default function PlaceMarker({ place }) {
  const navigate = useNavigate();
  if (!place.latitude || !place.longitude) return null;

  return (
    <Marker position={[Number(place.latitude), Number(place.longitude)]} icon={getMarkerIcon(place.status)}>
      <Popup>
        <div style={{ fontFamily: 'var(--font-family)', fontSize: '13px' }}>
          <strong style={{ display: 'block', marginBottom: '4px' }}>{place.name}</strong>
          <span style={{ color: '#64748b' }}>{place.category || '--'}</span>
          <button
            style={{
              display: 'block',
              marginTop: 8,
              padding: '4px 10px',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              background: '#fff',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
            }}
            onClick={() => navigate(`/places/${place.id}`)}
          >
            Mở chi tiết →
          </button>
        </div>
      </Popup>
    </Marker>
  );
}