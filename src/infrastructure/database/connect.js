// src/infrastructure/database/connect.js
import mongoose from 'mongoose';
import config from '../../config/index.js';

const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoURI);
        console.log('MongoDB Connected...');
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err.message);
        // Salir del proceso con fallo
        process.exit(1);
    }
};

export default connectDB;
