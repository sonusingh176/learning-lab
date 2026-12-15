
export async function getWeather(city) {

  // STEP 1: Find latitude and longitude of the city
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );

  if (!geoResponse.ok) {
    throw new Error("Geocoding API request failed");
  }

  const locationData = await geoResponse.json();

  if (!locationData.results?.length) {
    throw new Error("City not found");
  }

  const {
    latitude,
    longitude,
    name
  } = locationData.results[0];

  // STEP 2: Get current weather using coordinates
  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`
  );

  if (!weatherResponse.ok) {
    throw new Error("Weather API request failed");
  }

  const data = await weatherResponse.json();

  if (!data.current) {
    throw new Error("Current weather data unavailable");
  }

  // STEP 3: Return weather data
  return {
    city: name,
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m
  };
}
