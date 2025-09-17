const API_KEY = "918221e7838e434795e125848251709"; // your key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");
const unitToggle = document.getElementById("unitToggle");

let isFahrenheit = false;

searchBtn.addEventListener("click", fetchWeather);
unitToggle.addEventListener("change", () => {
  isFahrenheit = unitToggle.checked;
  if (weatherCard.dataset.tempC) updateTempDisplay();
});

function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then(data => {
      errorMsg.classList.add("hidden");
      displayWeather(data);
    })
    .catch(err => {
      weatherCard.classList.add("hidden");
      errorMsg.textContent = err.message;
      errorMsg.classList.remove("hidden");
    });
}

function displayWeather(data) {
  const { name, country } = data.location;
  const { temp_c, temp_f, condition, humidity, wind_kph, air_quality } = data.current;

  document.getElementById("cityName").textContent = `${name}, ${country}`;
  document.getElementById("condition").textContent = condition.text;
  document.getElementById("weatherIcon").src = `https:${condition.icon}`;
  document.getElementById("details").textContent = `Humidity: ${humidity}% | Wind: ${wind_kph} kph`;
  document.getElementById("aqi").textContent = `Air Quality Index (PM2.5): ${Math.round(air_quality.pm2_5)}`;

  weatherCard.dataset.tempC = temp_c;
  weatherCard.dataset.tempF = temp_f;

  updateTempDisplay();
  weatherCard.classList.remove("hidden");
}

function updateTempDisplay() {
  const temp = isFahrenheit ? weatherCard.dataset.tempF : weatherCard.dataset.tempC;
  const unit = isFahrenheit ? "°F" : "°C";
  document.getElementById("temp").textContent = `${temp}${unit}`;
}
