const apiKey = "b87652690c8849f8b9c132825252908";

document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  let cityInput = document.getElementById("cityInput").value.trim();
  const city = cityInput.toLowerCase() === "delhi" ? "Delhi, India" : cityInput;

  const resultBox = document.getElementById("weatherResult");

  if (!city) {
    resultBox.innerHTML = "<p>Please enter a city name!</p>";
    return;
  }

  try {
    // Fetch weather from WeatherAPI.com current condition endpoint
    const weatherRes = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`
    );

    if (!weatherRes.ok) throw new Error("City not found");
    const data = await weatherRes.json();

    // Extract weather data
    const condition = data.current.condition.text;
    const temp = data.current.temp_c;
    const humidity = data.current.humidity;
    const wind = data.current.wind_kph;
    const cloud = data.current.cloud;

    resultBox.innerHTML = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <p><strong>${condition}</strong></p>
      <p>🌡 Temperature: ${temp} °C</p>
      <p>💧 Humidity: ${humidity}%</p>
      <p>🌬 Wind Speed: ${wind} kph</p>
      <p>☁ Cloudiness: ${cloud}%</p>
    `;
  } catch (error) {
    resultBox.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
