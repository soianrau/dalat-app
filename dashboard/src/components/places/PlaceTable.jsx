import PlaceRow from './PlaceRow';

export default function PlaceTable({ places, selectedIds, onToggle, onToggleAll }) {
  const allSelected = places.length > 0 && places.every((p) => selectedIds.has(p.id));

  return (
    <div className="dlt-card" style={{ overflow: 'hidden' }}>
      <table className="dlt-table">
        <thead>
          <tr>
            <th style={{ width: 40 }}>
              <input type="checkbox" checked={allSelected} onChange={onToggleAll} />
            </th>
            <th style={{ width: 64 }}>Ảnh</th>
            <th>Tên</th>
            <th>Category</th>
            <th>Status</th>
            <th>Rating</th>
            <th style={{ width: 80 }}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {places.map((place) => (
            <PlaceRow key={place.id} place={place} selected={selectedIds.has(place.id)} onToggle={onToggle} />
          ))}
        </tbody>
      </table>
    </div>
  );
}