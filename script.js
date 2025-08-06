const apiKey = '362b02362a3c0917f4e0a1da93cecc95'; // <-- Replace with your OpenWeatherMap API key

const weatherForm = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');
const cityName = document.getElementById('cityName');
const description = document.getElementById('description');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
// const weatherIcon = document.getElementById('weatherIcon');
const errorDiv = document.getElementById('error');

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  weatherResult.classList.add('hidden');
  errorDiv.textContent = '';

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();

    cityName.textContent = `${data.name}, ${data.sys.country}`;
    description.textContent = data.weather[0].description.replace(/^\w/, c => c.toUpperCase());
    temperature.textContent = Math.round(data.main.temp);
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    // weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    // weatherIcon.alt = data.weather[0].description;

    weatherResult.classList.remove('hidden');
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});