import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { FaDirections, FaMapMarkerAlt } from 'react-icons/fa';
import './AdmissionContacts.css';

// Editable array of admission contact towns across Tamil Nadu
const ADMISSION_PLACES = [
  { name: 'Kovilpatti', phone: '+91XXXXXXXXXX', lat: 9.17, lng: 77.87 },
  { name: 'Vellore', phone: '+91XXXXXXXXXX', lat: 12.9165, lng: 79.1325 },
  { name: 'Viluppuram', phone: '+91XXXXXXXXXX', lat: 11.9401, lng: 79.4861 },
  { name: 'Tirupattur', phone: '+91XXXXXXXXXX', lat: 12.495, lng: 78.5678 },
  { name: 'Tirunelveli', phone: '+91XXXXXXXXXX', lat: 8.7139, lng: 77.7567 },
  { name: 'Sivakasi', phone: '+91XXXXXXXXXX', lat: 9.4533, lng: 77.8024 },
  { name: 'Rajapalayam', phone: '+91XXXXXXXXXX', lat: 9.4515, lng: 77.5543 },
  { name: 'Aruppukottai', phone: '+91XXXXXXXXXX', lat: 9.5084, lng: 78.096 },
  { name: 'Thoothukudi', phone: '+91XXXXXXXXXX', lat: 8.7642, lng: 78.1348 },
  { name: 'Vilanthikulam', phone: '+91XXXXXXXXXX', lat: 9.1243, lng: 78.1656 },
];

function MapBoundsController({ useMapHook, bounds, mapRef }) {
  const map = useMapHook();

  useEffect(() => {
    mapRef.current = map;
    if (bounds) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [bounds, map, mapRef]);

  return null;
}

export default function AdmissionContacts() {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [leafletEnv, setLeafletEnv] = useState(null);
  const mapRef = useRef(null);
  const mapFrameRef = useRef(null);
  const markerRefs = useRef({});

  useEffect(() => {
    let active = true;

    Promise.all([import('leaflet'), import('react-leaflet')]).then(([leafletMod, rlMod]) => {
      if (!active) return;
      const L = leafletMod.default;

      // Fix default Leaflet marker icon paths in Vite / bundler builds
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: markerIcon2x,
        iconUrl: markerIcon,
        shadowUrl: markerShadow,
      });

      const redPinIcon = L.divIcon({
        className: 'admission-red-pin',
        html: `
          <svg width="30" height="40" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M15 0C6.716 0 0 6.716 0 15C0 25.5 15 40 15 40C15 40 30 25.5 30 15C30 6.716 23.284 0 15 0Z" fill="#dc2626"/>
            <circle cx="15" cy="14" r="5.5" fill="#ffffff"/>
          </svg>
        `,
        iconSize: [30, 40],
        iconAnchor: [15, 40],
        popupAnchor: [0, -36],
      });

      const bounds = L.latLngBounds(ADMISSION_PLACES.map((p) => [p.lat, p.lng]));

      setLeafletEnv({
        MapContainer: rlMod.MapContainer,
        TileLayer: rlMod.TileLayer,
        Marker: rlMod.Marker,
        Popup: rlMod.Popup,
        useMap: rlMod.useMap,
        redPinIcon,
        bounds,
      });
    });

    return () => {
      active = false;
    };
  }, []);

  const handleSelectPlace = (place) => {
    setSelectedPlace(place.name);
    mapFrameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const map = mapRef.current;
    if (map) {
      map.flyTo([place.lat, place.lng], 12, { duration: 0.65 });
      setTimeout(() => {
        markerRefs.current[place.name]?.openPopup();
      }, 250);
    }
  };

  const handleShowAll = () => {
    setSelectedPlace(null);
    const map = mapRef.current;
    if (map && leafletEnv?.bounds) {
      map.closePopup();
      map.fitBounds(leafletEnv.bounds, { padding: [40, 40] });
    }
  };

  return (
    <section
      id="admission-contacts"
      className="admission-contacts-section"
      aria-labelledby="admission-contacts-heading"
    >
      <div className="admission-contacts-container">
        <h2 id="admission-contacts-heading" className="admission-contacts-heading">
          Our Regional Centres
        </h2>
        <p className="admission-contacts-subtitle">
          10 centres across Tamil Nadu. Select any location to view it on the map.
        </p>

        <div className="admission-places-grid">
          {ADMISSION_PLACES.map((place) => {
            const isSelected = selectedPlace === place.name;
            const isHeadOffice = place.name === 'Kovilpatti';
            const directionsHref =
              place.directionsUrl || place.mapUrl || place.mapsUrl || place.googleMapsUrl || '';

            return (
              <div
                key={place.name}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectPlace(place)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectPlace(place);
                  }
                }}
                aria-pressed={isSelected}
                className={`admission-place-card ${isHeadOffice ? 'is-head-office' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <div className="admission-card-top">
                  <div className="admission-card-title-row">
                    <span className="admission-pin-icon" aria-hidden="true">
                      <FaMapMarkerAlt />
                    </span>
                    <span className="admission-place-name">{place.name}</span>
                    {isHeadOffice ? (
                      <span className="admission-head-badge">Head office</span>
                    ) : null}
                  </div>
                </div>

                {directionsHref ? (
                  <div className="admission-card-actions">
                    <a
                      href={directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      aria-label={`Directions to Oscar ${place.name} branch`}
                      className="admission-action-directions"
                    >
                      <FaDirections aria-hidden="true" />
                      <span>Directions</span>
                    </a>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="admission-map-toolbar">
          <span className="admission-map-hint">Tap a branch to see it on the map</span>
          <button
            type="button"
            onClick={handleShowAll}
            className="admission-show-all-btn"
          >
            Show all places
          </button>
        </div>

        <div ref={mapFrameRef} className="admission-map-frame">
          {leafletEnv ? (
            (() => {
              const { MapContainer, TileLayer, Marker, Popup, useMap, redPinIcon, bounds } = leafletEnv;
              return (
                <MapContainer
                  center={[10.5, 78.3]}
                  zoom={7}
                  scrollWheelZoom={false}
                  className="admission-leaflet-map"
                >
                  <MapBoundsController useMapHook={useMap} bounds={bounds} mapRef={mapRef} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {ADMISSION_PLACES.map((place) => (
                    <Marker
                      key={place.name}
                      position={[place.lat, place.lng]}
                      icon={redPinIcon}
                      ref={(instance) => {
                        if (instance) {
                          markerRefs.current[place.name] = instance;
                        }
                      }}
                    >
                      <Popup>
                        <div className="admission-map-popup">
                          <strong>{place.name}</strong>
                          <span>Tamil Nadu Regional Centre</span>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              );
            })()
          ) : (
            <div className="admission-map-loading">Loading Tamil Nadu admission centres map...</div>
          )}
        </div>
      </div>
    </section>
  );
}
