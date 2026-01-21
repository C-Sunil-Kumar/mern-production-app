import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDB = async () => {
    try {
        const con = await mongoose.connect(env.mongouri);
        console.log(`MonogoDB connected to ${con.connection.host}`)
    } catch (error) {
        console.error('MongoDB connected failed', error);
        process.exit(1);
    }
};