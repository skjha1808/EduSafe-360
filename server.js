
const dotenv = require('dotenv');

// Load environment variables before importing application modules
dotenv.config();

// Validate required environment variables
const requiredEnv = ['MONGO_URI', 'SESSION_SECRET'];

const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length > 0) {
    console.error(
        `Missing required environment variables: ${missingEnv.join(', ')}`
    );

    process.exit(1);
}

const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 3000;

// Start server after successful database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
