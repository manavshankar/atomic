import "dotenv/config";
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import resourceRoutes from './routes/resources.js';
import categoryRoutes from './routes/categories.js';
import componentRoutes from './routes/components.js';
import userRoutes from './routes/user.js'
import { clerkMiddleware } from "@clerk/express";
import uploadsRouter from "./routes/uploads.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT =  5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use(clerkMiddleware({
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
    secretKey: process.env.CLERK_SECRET_KEY,
}));
app.use("/api/uploads", uploadsRouter);

// Routes
app.use('/api/resources', resourceRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/components', componentRoutes);
app.use('/api/user',userRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('UI Resources Hub API is running');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
  });