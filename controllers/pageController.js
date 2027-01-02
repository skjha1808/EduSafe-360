
const path = require('path');

// Render the main homepage
const renderHome = (req, res) => {
    res.render('project');
};

// Serve offline fallback page
const renderOfflinePage = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'offline.html'));
};

// Serve disaster-related pages
const renderAlertPrediction = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'alertprediction.html'));
};

const renderChatbot = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'chatbot.html'));
};

const renderEarthquake = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'earthquake.html'));
};

const renderFire = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'fire.html'));
};

const renderFlood = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'flood.html'));
};

const renderRealtimeMonitoring = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'realtimemonitoring.html'));
};

const renderStaffAndSupport = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'staffandsupport.html'));
};

const renderDisasterTracker = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'disaster-tracker.html'));
};

const renderHospital = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'hospital.html'));
};

const renderEmergencyContact = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'emergencycontact.html'));
};

module.exports = {
    renderHome,
    renderOfflinePage,
    renderAlertPrediction,
    renderChatbot,
    renderEarthquake,
    renderFire,
    renderFlood,
    renderRealtimeMonitoring,
    renderStaffAndSupport,
    renderDisasterTracker,
    renderHospital,
    renderEmergencyContact
};
