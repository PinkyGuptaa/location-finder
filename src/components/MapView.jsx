import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MapUpdater from "./MapUpdater"; // ⬅️ import this

const MapView = ({ center }) => {
  return (
    <MapContainer center={center} zoom={13} style={{ height: "500px", width: "100%" }}>
      <MapUpdater center={center} /> {/* ⬅️ add this line */}
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={center}>
        <Popup>You're here</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapView;
