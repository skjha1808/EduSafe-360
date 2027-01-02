
const mongoose = require('mongoose');
const dns = require('dns');

// DNS configuration for MongoDB Atlas resolution
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);

        return conn;
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);

        throw error;
    }
};

module.exports = connectDB;
