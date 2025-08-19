import { OPENCAGE_BASE_URL } from "../utils/constants";

export const fetchCoordinates = async (query) => {
  const apiKey = import.meta.env.VITE_OPENCAGE_API_KEY;

  console.log("Using API Key:", apiKey); // 🔍 check this
  const url = `${OPENCAGE_BASE_URL}?q=${encodeURIComponent(query)}&key=${apiKey}&limit=1`;
  console.log("Fetching URL:", url);

  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log("API response:", data);

    if (data?.results?.length > 0) {
      const { lat, lng } = data.results[0].geometry;
      return { lat, lng };
    } else {
      throw new Error("No results found.");
    }
  } catch (err) {
    console.error("Fetch error:", err.message);
    throw new Error("API error");
  }
};
