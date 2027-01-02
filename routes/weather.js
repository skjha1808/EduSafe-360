const express = require('express');
const router = express.Router();

const weatherController = require('../controllers/weatherController');

// Current weather
router.get('/weather', weatherController.getWeather);

// Weather forecast
router.get('/forecast', weatherController.getForecast);

module.exports = router;