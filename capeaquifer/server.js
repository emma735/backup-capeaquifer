import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import compression from 'compression';

import detailsRoutes from './routes/details.js';

//env files
const env=process.env.NODE_ENV || 'development';
dotenv.config({path: `.env.${env}`});

console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('MONGO_URI:', process.env.MONGO_URI);

const app=express();

//middleware
app.use(cors());
app.use(express.json());
app.use(compression());

//routes
app.use('/api/details', detailsRoutes);

//MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log(`MongoDB connected (${env})`))
.catch(err => console.log('MongoDB connection error:', err));

const PORT=process.env.PORT || 5000;
app.listen(PORT, () => 
    console.log(`Server is running on port ${PORT}`));
