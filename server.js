// ============================================
// MAIN SERVER FILE - Express.js Setup
// ============================================

// Import required dependencies
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Import database connection function
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app = express();

// ============================================
// MIDDLEWARE SETUP
// ============================================

// Enable CORS for frontend communication
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Parse incoming URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// ============================================
// DATABASE CONNECTION
// ============================================

// Connect to MongoDB
connectDB();

// ============================================
// ROUTES
// ============================================

// Health check route - Simple GET endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API is running...',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Import and use product routes
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// Import and use admin product routes (protected with auth + admin middleware)
const adminProductRoutes = require('./routes/adminProductRoutes');
app.use('/api/admin/products', adminProductRoutes);

// ============================================
// PORT CONFIGURATION & SERVER START
// ============================================

// Get port from environment variables or use default
const PORT = process.env.PORT || 5000;

// Start the server
const server = app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📍 API URL: http://localhost:${PORT}`);
});

// ============================================
// ERROR HANDLING
// ============================================

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err.message);
  server.close(() => process.exit(1));
});

// Export app for testing purposes
module.exports = app;
