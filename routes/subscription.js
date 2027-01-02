const express = require('express');
const router = express.Router();

const subscriptionController = require('../controllers/subscriptionController');

// Subscribe to disaster alerts
router.post('/', subscriptionController.subscribe);

module.exports = router;