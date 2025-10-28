const mongoose = require('mongoose');

/**
 * Order Schema
 * Defines the structure for customer purchases/orders in the marketplace
 * Tracks order items, shipping details, payment information, and delivery status
 */
const orderSchema = new mongoose.Schema(
  {
    // Reference to the User who placed the order
    // Enforces that each order must belong to a registered user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Order must belong to a user']
    },

    /**
     * Array of items ordered by the customer
     * Each item contains product information, quantity, and pricing at time of purchase
     */
    orderItems: [
      {
        // Product name at time of purchase (stored for record keeping)
        // In case the product name changes later, the order reflects what was ordered
        name: {
          type: String,
          required: [true, 'Please provide product name']
        },

        // Quantity of this product ordered
        qty: {
          type: Number,
          required: [true, 'Please provide product quantity'],
          min: [1, 'Quantity must be at least 1']
        },

        // Product image URL for order display and receipts
        image: {
          type: String,
          required: [true, 'Please provide product image']
        },

        // Price per unit at time of purchase
        // Stored separately to preserve historical pricing
        price: {
          type: Number,
          required: [true, 'Please provide product price'],
          min: [0, 'Price cannot be negative']
        },

        // Reference to the Product catalog document
        // Links this order item to the actual product for inventory/reference purposes
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: [true, 'Please provide product reference']
        }
      }
    ],

    /**
     * Shipping address details for delivery
     * Stored as a nested object for better data organization
     */
    shippingAddress: {
      // Full street address for delivery
      address: {
        type: String,
        required: [true, 'Please provide shipping address']
      },

      // City where the package will be delivered
      city: {
        type: String,
        required: [true, 'Please provide city']
      },

      // Postal/ZIP code for the delivery area
      postalCode: {
        type: String,
        required: [true, 'Please provide postal code']
      },

      // Country for international shipping support
      country: {
        type: String,
        required: [true, 'Please provide country']
      }
    },

    // Payment method selected by customer
    // Stored as string for flexibility (e.g., 'Stripe', 'PayPal', 'Credit Card')
    paymentMethod: {
      type: String,
      required: [true, 'Please provide payment method'],
      enum: ['Stripe', 'PayPal', 'Credit Card', 'Debit Card'],
      default: 'Stripe'
    },

    /**
     * Payment processing result details from Stripe
     * Stored to maintain a record of payment transaction
     * Structure matches Stripe API response format
     */
    paymentResult: {
      // Unique transaction ID from Stripe
      id: String,

      // Payment status (succeeded, requires_payment_method, etc.)
      status: String,

      // Timestamp of the payment transaction
      // ISO 8601 formatted date from Stripe
      update_time: Date
    },

    // Tax amount calculated on the order total
    // Stored separately for transparency and accounting purposes
    taxPrice: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Tax price cannot be negative']
    },

    // Shipping cost for delivery
    // Can vary based on location, weight, or shipping method selected
    shippingPrice: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Shipping price cannot be negative']
    },

    // Final order total including items, tax, and shipping
    // Calculated as: (sum of all item prices × qty) + taxPrice + shippingPrice
    totalPrice: {
      type: Number,
      required: [true, 'Please provide total price'],
      min: [0, 'Total price cannot be negative']
    },

    // Boolean flag indicating if payment has been successfully processed
    isPaid: {
      type: Boolean,
      required: true,
      default: false
    },

    // Timestamp of when payment was marked as complete
    // Set when payment is successfully processed via Stripe
    paidAt: Date,

    // Boolean flag indicating if the order has been delivered to customer
    isDelivered: {
      type: Boolean,
      required: true,
      default: false
    },

    // Timestamp of when the order was marked as delivered
    // Updated by admin/fulfillment team when customer receives package
    deliveredAt: Date
  },
  {
    timestamps: true // Automatically add createdAt and updatedAt fields
  }
);

// Create and export Order model
module.exports = mongoose.model('Order', orderSchema);



