async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch city coordinates");
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error(`City "${city}" not found`);
    }

    const { name, latitude, longitude } = data.results[0];
    return { name, latitude, longitude };
}

async function getTemperature(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return {
        temperature: data.current.temperature_2m,
        unit: data.current_units.temperature_2m,
        wind_speed: data.current.wind_speed_10m,
        wind_speed_unit: data.current_units.wind_speed_10m
    };
}
