🌍 Location Finder App

A simple **React + Leaflet** project that allows users to:

* Search for a city or place
* View the location on a dynamic interactive map
* Display a marker and popup with coordinates and location name

Built using Vite, this app is fast, lightweight, and integrates the OpenCage Geocoding API** for place search.

 🛠️Packages Used

| Technology                                                                          | Purpose                                            |
| ----------------------------------------------------------------------------------- | -------------------------------------------------- |
| [React](https://reactjs.org/)                                                       | Frontend library to build UI                       |
| [Vite](https://vitejs.dev/)                                                         | Fast build tool and dev server for React           |
| [Leaflet](https://leafletjs.com/)                                                   | Open-source JS library for interactive maps        |
| [React-Leaflet](https://react-leaflet.js.org/)                                      | React bindings for Leaflet                         |
| [OpenCage API](https://opencagedata.com/)                                           | Geocoding API to convert place name to coordinates |
| [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) | To fetch user's current location                   |

---
 🚀 Features

* 🔍 Search for a city/place using input box
* 🗺️ View results on a Leaflet map with OpenStreetMap tiles
* 📌 Add a marker with a popup showing the name and coordinates
* 🔄 Automatically update the map when a new location is searched

---

## 📁 Project Structure


🧪 Setup Instructions

1. Clone the repository

--bash
git clone https://github.com/your-username/location-finder.git
cd location-finder


2. Install dependencies

bash
npm install


3. Get your OpenCage API Key

* Sign up at: [https://opencagedata.com](https://opencagedata.com)
* Get a free API key

4. Create `.env` file in root

.env
VITE_OPENCAGE_API_KEY=your_opencage_api_key_here

5. Start development server

bash
npm run dev


Then open [http://localhost:5173](http://localhost:5173)


📸 Screenshot
<img width="1920" height="576" alt="image" src="https://github.com/user-attachments/assets/cc7e69b2-c4b2-489f-bfd9-41613a3772bb" />

## 🌐 API Used

**OpenCage Geocoder API**
Converts human-readable place names (like "Kolkata") into geographic coordinates.
Docs: [https://opencagedata.com/api](https://opencagedata.com/api)

---

💡 Future Improvements

* Show full formatted address from API
* Drop multiple markers for search history
* Use debounce for search input
* Add loading and error UI
* Support dark mode



Let me know your GitHub username if you'd like me to help you push this live! Or I can generate a full working `README.md` file to download.
