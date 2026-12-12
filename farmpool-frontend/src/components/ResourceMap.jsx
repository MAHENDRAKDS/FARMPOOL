import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { getEquipment, getStorage } from "../api/api";

const equipmentIcon = L.divIcon({
  className: "custom-map-icon",
  html: '<div style="background:#2563eb;color:white;padding:9px;border-radius:50%;border:2px solid white;">🚜</div>',
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

const storageIcon = L.divIcon({
  className: "custom-map-icon",
  html: '<div style="background:#15803d;color:white;padding:9px;border-radius:50%;border:2px solid white;">🏭</div>',
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

function ResourceMap() {
  const [equipment, setEquipment] = useState([]);
  const [storage, setStorage] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadResources() {
      try {
        const [equipmentData, storageData] = await Promise.all([
          getEquipment(),
          getStorage(),
        ]);

        setEquipment(equipmentData);
        setStorage(storageData);
      } catch (err) {
        console.error(err);
        setError("Unable to load resources. Check the backend connection.");
      }
    }

    loadResources();
  }, []);

  // Approximate city-centre positions for DEMO markers only.
  // These are not verified facility or equipment addresses.
  const cityCoordinates = {
    vijayawada: [16.5062, 80.648],
    guntur: [16.3067, 80.4365],
    mangalagiri: [16.4308, 80.5688],
  };

  function getCoordinates(item) {
  if (
    typeof item.latitude === "number" &&
    typeof item.longitude === "number"
  ) {
    return [item.latitude, item.longitude];
  }

  return cityCoordinates[item.location?.trim().toLowerCase()]
    || cityCoordinates.vijayawada;
}

  return (
    <div style={{ padding: "20px" }}>
      <h2>FARMPOOL Resource Map</h2>
      <p>Explore equipment and storage resources.</p>

      <div style={{ display: "flex", gap: "20px", marginBottom: "15px" }}>
        <span>🚜 Equipment</span>
        <span>🏭 Storage</span>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <MapContainer
        center={[16.5062, 80.648]}
        zoom={10}
        style={{ height: "500px", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {equipment.map((item) => (
          <Marker
            key={`equipment-${item.id}`}
            position={getCoordinates(item)}
            icon={equipmentIcon}
          >
            <Popup>
              <strong>{item.name}</strong>
              <br />
              Equipment: {item.category}
              <br />
              Location: {item.location}
              <br />
              Price: ₹{item.price_per_day}/day
              <br />
              Status: {item.available ? "Available" : "Unavailable"}
              <br />
              <small>Approximate demo city location</small>
            </Popup>
          </Marker>
        ))}

        {storage.map((item) => (
          <Marker
            key={`storage-${item.id}`}
            position={getCoordinates(item.location)}
            icon={storageIcon}
          >
            <Popup>
              <strong>{item.name}</strong>
              <br />
              Storage: {item.storage_type}
              <br />
              Location: {item.location}
              <br />
              Capacity: {item.capacity}
              <br />
              Crop: {item.crop_type}
              <br />
              Status: {item.available ? "Available" : "Unavailable"}
              <br />
              <small>Approximate demo city location</small>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ResourceMap;