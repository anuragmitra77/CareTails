import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

// Fix Leaflet icons (runs once at module level)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ResizeFix() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => map.invalidateSize(), 250);
  }, [map]);
  return null;
}

function MapHybrid({
  center = [12.9716, 77.5946],
  zoom = 12,
  markers = [],
  styleHeight = "100%",
}) {
  return (
    <div
      style={{ height: styleHeight, width: "100%" }}
      className="rounded-lg overflow-hidden shadow-lg"
    >
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
      >
        <ResizeFix />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {markers.map((m) => (
          <Marker key={m.id} position={m.position}>
            <Popup>
              <div className="font-semibold text-pink-600">{m.title}</div>
              <div className="text-sm text-gray-600">{m.desc}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export { MapHybrid, ResizeFix };
