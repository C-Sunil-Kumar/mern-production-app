import dotenv from 'dotenv';
dotenv.config();

export const env = {
    port: process.env.PORT,
    mongouri: process.env.MONGO_URI,
    nodeEnv: process.env.NODE_ENV,
    jwtSecret:process.env.JWT_SECRET
}