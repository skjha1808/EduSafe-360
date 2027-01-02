const express = require('express');
const router = express.Router();

const imageController = require('../controllers/imageController');

// Image analysis
router.post('/analyze-image', imageController.analyzeImageController);

module.exports = router;