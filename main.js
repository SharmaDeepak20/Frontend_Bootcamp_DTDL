document.getElementById("weather_data").addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = getCityInput();
    if (!city) return;

    showMessage("Loading...")

    try {
        const { name, latitude, longitude } = await getCoordinates(city);
        const { temperature, unit, wind_speed, wind_speed_unit } = await getTemperature(latitude, longitude);
        showTemperature(name, temperature, unit, wind_speed, wind_speed_unit);
    } catch (error) {
        showMessage(error.message);
    }
});
