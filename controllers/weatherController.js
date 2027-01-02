const { fetchWeatherData } = require('../services/weatherService');

// Validate latitude and longitude
function validateCoordinates(lat, lon) {
    if (
        typeof lat !== 'string' ||
        typeof lon !== 'string' ||
        lat.trim() === '' ||
        lon.trim() === ''
    ) {
        return null;
    }

    const latitude = Number(lat);
    const longitude = Number(lon);

    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
    ) {
        return null;
    }

    return { latitude, longitude };
}

// Reusable handler for weather and forecast APIs
const createWeatherHandler = (endpoint, serviceName, fallbackMessage) => {
    return async (req, res) => {
        const coordinates = validateCoordinates(
            req.query.lat,
            req.query.lon
        );

        if (!coordinates) {
            return res.status(400).json({
                error: 'Valid latitude and longitude are required.'
            });
        }

        if (!process.env.OPENWEATHER_API_KEY) {
            return res.status(503).json({
                error: 'Weather service is not configured.'
            });
        }

        try {
            const { response, data } = await fetchWeatherData(
                endpoint,
                coordinates.latitude,
                coordinates.longitude
            );

            if (!response.ok) {
                return res.status(response.status).json({
                    error: data.message || fallbackMessage
                });
            }

            return res.json(data);

        } catch (error) {
            console.error(`${serviceName} API error:`, error.message);

            return res.status(502).json({
                error: serviceName === 'Weather'
                    ? 'Could not retrieve weather information. Please try again.'
                    : 'Could not retrieve forecast information. Please try again.'
            });
        }
    };
};

// Weather API controller
const getWeather = createWeatherHandler(
    'weather',
    'Weather',
    'Weather API error.'
);

// Forecast API controller
const getForecast = createWeatherHandler(
    'forecast',
    'Forecast',
    'Forecast API error.'
);

module.exports = {
    getWeather,
    getForecast
};