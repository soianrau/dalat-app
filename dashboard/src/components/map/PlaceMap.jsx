import { MapContainer, TileLayer } from 'react-leaflet';
import PlaceMarker from './PlaceMarker';

export default function PlaceMap({ places = [] }) {
  return (
    <div className="dlt-card" style={{ overflow: 'hidden' }}>
      <MapContainer
        center={[11.9404, 108.4583]}
        zoom={13}
        style={{ height: '68vh', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
        />
        {places.map((place) => (
          <PlaceMarker key={place.id} place={place} />
        ))}
      </MapContainer>
    </div>
  );
}