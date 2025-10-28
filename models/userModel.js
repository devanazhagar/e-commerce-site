const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

// Create User Schema
const userSchema = new mongoose.Schema(
  {
    // User's full name - required field
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true
    },

    // User's email - required, unique identifier
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email'
      ]
    },

    // Password hash - optional for OAuth users (Google signup)
    password: {
      type: String,
      select: false, // Don't include password in query results by default
      minlength: [6, 'Password must be at least 6 characters']
    },

    // Google OAuth ID - for users signing up via Google
    googleId: {
      type: String,
      unique: true,
      sparse: true // Allow multiple null values for non-Google users
    },

    // User role - determines permissions and features available
    role: {
      type: String,
      enum: ['user', 'vendor', 'admin'],
      default: 'user'
    },

    // User's profile picture
    profileImage: {
      type: String,
      default: 'https://via.placeholder.com/150?text=User+Profile'
    }
  },
  {
    timestamps: true // Automatically add createdAt and updatedAt fields
  }
);

/**
 * Pre-save middleware to hash password before saving
 * Only hashes if password field has been modified
 */
userSchema.pre('save', async function (next) {
  // Skip hashing if password hasn't been modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // Generate salt and hash password
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Instance method to compare entered password with hashed password
 * @param {string} enteredPassword - The password to compare
 * @returns {boolean} - True if passwords match, false otherwise
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Create and export User model
module.exports = mongoose.model('User', userSchema);
