const subscriptionRoutes = require('./routes/subscription');
const imageRoutes = require('./routes/image');
const weatherRoutes = require('./routes/weather');
const pageRoutes = require('./routes/pages');
const express = require('express');
const path = require('path');
const sessionMiddleware = require('./config/session');

const authRoutes = require('./routes/auth');


const app = express();

// --- View Engine Configuration ---

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Middleware Configuration ---

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({
    extended: true,
    limit: '10mb'
}));

// --- Session Configuration ---

if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

app.use(sessionMiddleware);

// --- Custom Middleware ---

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// --- Authentication Routes ---

app.use('/', authRoutes);

// --- Page Routes ---

app.use('/', pageRoutes);

// --- Weather API Routes ---
app.use('/api', weatherRoutes);

// --- Image Analysis API Routes ---
app.use('/api', imageRoutes);

// --- Disaster Alert Subscription Routes ---
app.use('/subscribe', subscriptionRoutes);

module.exports = app;
