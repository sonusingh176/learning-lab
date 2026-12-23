
export async function getWeather(city) {

  // STEP 1: Find city coordinates
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );

  if (!geoResponse.ok) {
    throw new Error("Geocoding API failed");
  }

  const locationData = await geoResponse.json();

  if (!locationData.results?.length) {
    throw new Error("City not found");
  }

  const { latitude, longitude, name } = locationData.results[0];

  // STEP 2: Fetch current weather
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`
  );

  if (!response.ok) {
    throw new Error("Weather API failed");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("Weather information unavailable");
  }

  // STEP 3: Return weather information
  return {
    city: name,
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m
  };
}
