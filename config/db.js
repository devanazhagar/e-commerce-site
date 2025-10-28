// ============================================
// DATABASE CONFIGURATION - MongoDB Connection
// ============================================

const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose
 * 
 * This function establishes a connection to the MongoDB database
 * using the MONGO_URI from environment variables.
 * 
 * @async
 * @function connectDB
 * @returns {Promise<void>} - Resolves when connection is successful
 * @throws {Error} - Logs error if connection fails
 */
const connectDB = async () => {
  try {
    // Check if MONGO_URI is provided in environment variables
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    // Connect to MongoDB using Mongoose
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Connection options for optimal performance and compatibility
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Log successful connection
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);

    return conn;
  } catch (error) {
    // Log connection error
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    
    // Exit process with failure code if connection fails
    process.exit(1);
  }
};

// Export the connectDB function for use in server.js
module.exports = connectDB;
