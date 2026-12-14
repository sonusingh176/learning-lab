export async function getWeather(city) {
  const geo = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
  );

  const location = await geo.json();
  const { latitude, longitude } = location.results[0];

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`
  );

  const data = await response.json();

  return {
    city,
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m
  };
}