const mongoose = require('mongoose');
const Review = require('./reviewModel');

/**
 * Product Schema
 * Defines the structure for marketplace products
 * Each product belongs to a specific vendor and can have multiple reviews
 */
const productSchema = new mongoose.Schema(
  {
    // Reference to the User (vendor) who is selling this product
    // Enforces that each product must have a vendor
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Product must belong to a vendor']
    },

    // Product name/title - what customers see in listings
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true
    },

    // Product image URL - for display in product listings and detail pages
    image: {
      type: String,
      required: [true, 'Please provide a product image'],
      default: 'https://via.placeholder.com/300?text=Product+Image'
    },

    // Brand name of the product
    brand: {
      type: String,
      required: [true, 'Please provide a brand name'],
      trim: true
    },

    // Product category for organizing and filtering products
    // Examples: Electronics, Clothing, Books, etc.
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      trim: true
    },

    // Detailed description of the product
    // Provides comprehensive information about features and specifications
    description: {
      type: String,
      required: [true, 'Please provide a product description'],
      trim: true
    },

    // Array of Review subdocuments
    // Each product can have multiple reviews from different users
    reviews: [Review.schema],

    // Average rating of the product (calculated from all reviews)
    // Stored separately for efficient querying and sorting
    rating: {
      type: Number,
      default: 0,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot be more than 5']
    },

    // Count of total reviews for this product
    // Used for averaging and statistical analysis
    numReviews: {
      type: Number,
      default: 0,
      min: [0, 'Number of reviews cannot be negative']
    },

    // Product price in the marketplace currency
    // Required and has a default of 0 (must be set when creating a product)
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      default: 0,
      min: [0, 'Price cannot be negative']
    },

    // Number of units available in stock
    // Used for inventory management and availability checks
    countInStock: {
      type: Number,
      required: [true, 'Please provide stock count'],
      default: 0,
      min: [0, 'Stock count cannot be negative']
    }
  },
  {
    timestamps: true // Automatically add createdAt and updatedAt fields
  }
);

// Create and export Product model
module.exports = mongoose.model('Product', productSchema);
