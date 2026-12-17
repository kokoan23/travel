import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const markerIcon = L.divIcon({ className: 'travel-map-marker', html: '<span></span>', iconSize: [26, 34], iconAnchor: [13, 30] });

export function TravelMap({ trips, onPickLocation, onSelectTrip }) {
  const host = useRef(null);
  const instance = useRef(null);
  const markers = useRef(null);
  const callbacks = useRef({ onPickLocation, onSelectTrip });
  callbacks.current = { onPickLocation, onSelectTrip };

  useEffect(() => {
    const map = L.map(host.current, { zoomControl: false, scrollWheelZoom: false, worldCopyJump: true }).setView([48, 30], 2);
    map.attributionControl.setPrefix(false);
    instance.current = map;
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    markers.current = L.featureGroup().addTo(map);
    map.on('click', (event) => callbacks.current.onPickLocation({ latitude: event.latlng.lat, longitude: event.latlng.wrap().lng }));
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(host.current);
    return () => { observer.disconnect(); map.remove(); instance.current = null; };
  }, []);

  useEffect(() => {
    const map = instance.current;
    if (!map || !markers.current) return;
    markers.current.clearLayers();
    trips.forEach((trip) => {
      const marker = L.marker([trip.latitude, trip.longitude], { icon: markerIcon, title: `${trip.city}, ${trip.country}` });
      const label = document.createElement('span');
      label.textContent = `${trip.city}, ${trip.country}`;
      marker.bindTooltip(label, { direction: 'top', offset: [0, -25] });
      marker.on('click', (event) => { L.DomEvent.stopPropagation(event); callbacks.current.onSelectTrip(trip); });
      marker.addTo(markers.current);
    });
    if (trips.length) {
      const bounds = markers.current.getBounds();
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 7, animate: false });
    }
  }, [trips]);

  return <div ref={host} className="travel-map" role="application" aria-label="Карта поездок. Нажмите на карту, чтобы добавить место." />;
}
