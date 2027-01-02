"use client";

import { useEffect } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import type { Coordinates } from "@/types";
import "leaflet/dist/leaflet.css";

function FitRoute({ points }: { points: { name: string; coordinates: Coordinates }[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView([points[0].coordinates.lat, points[0].coordinates.lng], 8);
      return;
    }
    const bounds = L.latLngBounds(points.map((point) => [point.coordinates.lat, point.coordinates.lng]));
    map.fitBounds(bounds, { padding: [28, 28] });
  }, [map, points]);
  return null;
}

export default function RouteMapInner({
  points,
}: {
  points: { name: string; coordinates: Coordinates }[];
}) {
  const center = points[0]?.coordinates ?? { lat: -1.29, lng: 36.82 };
  return (
    <MapContainer center={[center.lat, center.lng]} zoom={6} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FitRoute points={points} />
      {points.map((point, index) => (
        <CircleMarker
          key={`${point.name}-${index}`}
          center={[point.coordinates.lat, point.coordinates.lng]}
          radius={9}
          pathOptions={{ color: "#183C2B", fillColor: "#B99A5A", fillOpacity: 1, weight: 2 }}
        >
          <Popup>{point.name}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
