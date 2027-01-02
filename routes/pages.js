
const express = require('express');
const router = express.Router();

const pageController = require('../controllers/pageController');

// Homepage
router.get('/', pageController.renderHome);

// Offline page
router.get('/offline.html', pageController.renderOfflinePage);

// Disaster-related pages
router.get('/alertprediction.html', pageController.renderAlertPrediction);
router.get('/chatbot.html', pageController.renderChatbot);
router.get('/earthquake.html', pageController.renderEarthquake);
router.get('/fire.html', pageController.renderFire);
router.get('/flood.html', pageController.renderFlood);
router.get('/realtimemonitoring.html', pageController.renderRealtimeMonitoring);
router.get('/staffandsupport.html', pageController.renderStaffAndSupport);
router.get('/disaster-tracker.html', pageController.renderDisasterTracker);
router.get('/hospital.html', pageController.renderHospital);
router.get('/emergencycontact.html', pageController.renderEmergencyContact);

module.exports = router;
