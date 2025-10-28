/**
 * Inventory Manager Utility
 * Handles stock reduction when orders are placed
 */

const Product = require('../models/productModel');

/**
 * Reduce product inventory when order is placed
 * @param {Array} orderItems - Array of {product: ID, qty: Number}
 * @returns {Promise} - Result with updated inventory
 */
const reduceInventory = async (orderItems) => {
  const results = {
    success: [],
    errors: [],
    totalItemsProcessed: 0
  };

  try {
    for (const item of orderItems) {
      try {
        const product = await Product.findById(item.product);

        if (!product) {
          results.errors.push({
            productId: item.product,
            qty: item.qty,
            error: 'Product not found'
          });
          continue;
        }

        // Check if enough stock
        if (product.countInStock < item.qty) {
          results.errors.push({
            productId: item.product,
            productName: product.name,
            requestedQty: item.qty,
            availableQty: product.countInStock,
            error: `Insufficient stock. Available: ${product.countInStock}, Requested: ${item.qty}`
          });
          continue;
        }

        // Reduce inventory
        const oldStock = product.countInStock;
        product.countInStock -= item.qty;
        await product.save();

        results.success.push({
          productId: item.product,
          productName: product.name,
          previousStock: oldStock,
          quantitySold: item.qty,
          currentStock: product.countInStock
        });

        results.totalItemsProcessed++;
      } catch (error) {
        results.errors.push({
          productId: item.product,
          error: error.message
        });
      }
    }

    return results;
  } catch (error) {
    throw new Error(`Inventory reduction failed: ${error.message}`);
  }
};

/**
 * Increase product inventory (for order cancellations)
 * @param {Array} orderItems - Array of {product: ID, qty: Number}
 * @returns {Promise} - Result with restored inventory
 */
const increaseInventory = async (orderItems) => {
  const results = {
    success: [],
    errors: [],
    totalItemsRestored: 0
  };

  try {
    for (const item of orderItems) {
      try {
        const product = await Product.findById(item.product);

        if (!product) {
          results.errors.push({
            productId: item.product,
            qty: item.qty,
            error: 'Product not found'
          });
          continue;
        }

        // Increase inventory
        const oldStock = product.countInStock;
        product.countInStock += item.qty;
        await product.save();

        results.success.push({
          productId: item.product,
          productName: product.name,
          previousStock: oldStock,
          quantityRestored: item.qty,
          currentStock: product.countInStock
        });

        results.totalItemsRestored++;
      } catch (error) {
        results.errors.push({
          productId: item.product,
          error: error.message
        });
      }
    }

    return results;
  } catch (error) {
    throw new Error(`Inventory increase failed: ${error.message}`);
  }
};

/**
 * Get inventory status for products
 * @param {Array} productIds - Array of product IDs
 * @returns {Promise} - Inventory status for each product
 */
const getInventoryStatus = async (productIds) => {
  try {
    const products = await Product.find({ _id: { $in: productIds } });

    return products.map(product => ({
      productId: product._id,
      productName: product.name,
      currentStock: product.countInStock,
      status: product.countInStock === 0 ? 'OUT_OF_STOCK' :
              product.countInStock < 5 ? 'LOW_STOCK' : 'IN_STOCK'
    }));
  } catch (error) {
    throw new Error(`Error fetching inventory status: ${error.message}`);
  }
};

/**
 * Get low stock products
 * @param {Number} threshold - Stock level threshold (default: 5)
 * @returns {Promise} - Array of low stock products
 */
const getLowStockProducts = async (threshold = 5) => {
  try {
    const products = await Product.find({ countInStock: { $lte: threshold } })
      .select('name countInStock price')
      .sort({ countInStock: 1 });

    return products;
  } catch (error) {
    throw new Error(`Error fetching low stock products: ${error.message}`);
  }
};

/**
 * Get out of stock products
 * @returns {Promise} - Array of out of stock products
 */
const getOutOfStockProducts = async () => {
  try {
    const products = await Product.find({ countInStock: 0 })
      .select('name price')
      .sort({ updatedAt: -1 });

    return products;
  } catch (error) {
    throw new Error(`Error fetching out of stock products: ${error.message}`);
  }
};

/**
 * Check if products are in stock
 * @param {Array} items - Array of {product: ID, qty: Number}
 * @returns {Promise} - {inStock: Boolean, unavailableItems: Array}
 */
const checkStockAvailability = async (items) => {
  const unavailableItems = [];

  try {
    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        unavailableItems.push({
          product: item.product,
          qty: item.qty,
          reason: 'Product not found'
        });
      } else if (product.countInStock < item.qty) {
        unavailableItems.push({
          product: item.product,
          productName: product.name,
          requestedQty: item.qty,
          availableQty: product.countInStock,
          reason: 'Insufficient stock'
        });
      }
    }

    return {
      inStock: unavailableItems.length === 0,
      unavailableItems: unavailableItems
    };
  } catch (error) {
    throw new Error(`Stock check failed: ${error.message}`);
  }
};

module.exports = {
  reduceInventory,
  increaseInventory,
  getInventoryStatus,
  getLowStockProducts,
  getOutOfStockProducts,
  checkStockAvailability
};


