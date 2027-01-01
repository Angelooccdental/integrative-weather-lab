const locationSelect = document.getElementById("location");
const fetchButton = document.getElementById("fetchButton");
const output = document.getElementById("output");

async function fetchWeather(lat, lon) {
  output.textContent = "Loading weather data...";
  output.className = "";

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Weather request failed. HTTP status: ${response.status}`);
    }

    const data = await response.json();

    if (
      !data.current_weather ||
      typeof data.current_weather.temperature !== "number" ||
      typeof data.current_weather.windspeed !== "number"
    ) {
      throw new Error("The weather service returned an unexpected data format.");
    }

    const weather = data.current_weather;
    output.className = "success";
    output.innerHTML = `
      <h2>Current Weather</h2>
      <p><strong>Temperature:</strong> ${weather.temperature} °C</p>
      <p><strong>Wind speed:</strong> ${weather.windspeed} km/h</p>
    `;
  } catch (error) {
    output.className = "error";
    output.textContent = `Unable to load weather data. ${error.message}`;
  }
}

fetchButton.addEventListener("click", () => {
  const [lat, lon] = locationSelect.value.split(",").map(Number);
  fetchWeather(lat, lon);
});
