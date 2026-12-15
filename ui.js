const cityInput = document.getElementById("city");
const temperatureEl = document.getElementById("temperature");

function getCityInput() {
    return cityInput.value.trim();
}

function showMessage(message) {
    temperatureEl.textContent = message;
}


function showTemperature(cityName, temperature, unit, wind_speed, wind_speed_unit) {
    temperatureEl.textContent = `Current temperature in ${cityName}: ${temperature}${unit} and wind speed: ${wind_speed}${wind_speed_unit}`;
}
