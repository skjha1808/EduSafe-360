const fetchWeatherData = async (endpoint, latitude, longitude) => {
    const url = new URL(
        `https://api.openweathermap.org/data/2.5/${endpoint}`
    );

    url.search = new URLSearchParams({
        lat: String(latitude),
        lon: String(longitude),
        units: 'metric',
        appid: process.env.OPENWEATHER_API_KEY
    });

    const response = await fetch(url, {
        signal: AbortSignal.timeout(10000)
    });

    const data = await response.json();

    return { response, data };
};

module.exports = { fetchWeatherData };