"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/** Centro aproximado de la cabecera municipal de Sotuta, Yucatán. */
export const SOTUTA_CENTRO = { lat: 20.5958, lng: -89.0061 };

/** Pin con los colores de la marca (verde institucional + ámbar). */
const pinSotuta = L.divIcon({
  className: "",
  html: `<svg width="34" height="44" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 1C8.7 1 2 7.7 2 16c0 10.5 13 25 14.1 26.2.5.5 1.3.5 1.8 0C19 41 32 26.5 32 16 32 7.7 25.3 1 17 1z" fill="#0E5236" stroke="#fff" stroke-width="2"/>
    <circle cx="17" cy="16" r="6" fill="#F49C1B"/>
  </svg>`,
  iconSize: [34, 44],
  iconAnchor: [17, 44],
});

function CapturaClics({
  onPick,
}: {
  onPick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function Recentrar({ lat, lng }: { lat?: number; lng?: number }) {
  const map = useMap();
  useEffect(() => {
    if (typeof lat === "number" && typeof lng === "number") {
      map.setView([lat, lng], Math.max(map.getZoom(), 16), { animate: true });
    }
  }, [lat, lng, map]);
  return null;
}

export default function MapaUbicacion({
  value,
  onChange,
  readOnly = false,
  className = "h-64 w-full",
}: {
  value: { lat: number; lng: number } | null;
  onChange?: (lat: number, lng: number) => void;
  readOnly?: boolean;
  className?: string;
}) {
  const centro = value ?? SOTUTA_CENTRO;

  return (
    <div className={`${className} overflow-hidden rounded-xl ring-1 ring-black/10`}>
      <MapContainer
        center={[centro.lat, centro.lng]}
        zoom={value ? 16 : 14}
        scrollWheelZoom={!readOnly}
        dragging={!readOnly || true}
        style={{ height: "100%", width: "100%" }}
        attributionControl
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {!readOnly && onChange && <CapturaClics onPick={onChange} />}
        <Recentrar lat={value?.lat} lng={value?.lng} />
        {value && <Marker position={[value.lat, value.lng]} icon={pinSotuta} />}
      </MapContainer>
    </div>
  );
}
