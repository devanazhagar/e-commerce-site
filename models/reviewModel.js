const mongoose = require('mongoose');

/**
 * Review Schema
 * Defines the structure for product reviews in the marketplace
 * Each review is associated with a specific user and contains rating and feedback
 */
const reviewSchema = new mongoose.Schema(
  {
    // Reference to the User who wrote the review
    // This creates a one-to-many relationship: one user can write many reviews
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Review must belong to a user']
    },

    // Name of the reviewer (stored for display purposes)
    // Captured from the user's name at the time of review
    name: {
      type: String,
      required: [true, 'Please provide reviewer name'],
      trim: true
    },

    // Rating given by the reviewer (typically 1-5 stars)
    // This numeric value is used to calculate average product rating
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot be more than 5']
    },

    // Detailed comment/feedback from the reviewer
    // Allows users to provide written feedback about the product
    comment: {
      type: String,
      required: [true, 'Please provide a comment'],
      trim: true
    }
  },
  {
    timestamps: true // Automatically add createdAt and updatedAt fields
  }
);

// Create and export Review model
module.exports = mongoose.model('Review', reviewSchema);
