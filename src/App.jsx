import { useEffect, useState } from 'react';
import { DEFAULT_POSITION } from './utils/constants';
import { fetchCoordinates } from './services/geocoding';
import SearchBox from './components/SearchBox';
import MapView from './components/MapView';

function App() {
  const [location, setLocation] = useState(DEFAULT_POSITION);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation([pos.coords.latitude, pos.coords.longitude]),
      () => console.log("Geolocation not allowed. Using default location.")
    );
  }, []);

  const handleSearch = async (query) => {
    try {
      const coords = await fetchCoordinates(query);
      setLocation([coords.lat, coords.lng]);
    } catch (error) {
      alert(error.message || "Location not found");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>🌍 Location Finder</h2>
      <SearchBox onSearch={handleSearch} />
      <MapView center={location} />
    </div>
  );
}

export default App;
