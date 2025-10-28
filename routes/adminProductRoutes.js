const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const { auth, adminOnly } = require('../middleware/authMiddleware');
const {
  validateProduct,
  validateBulkProducts,
  formatValidationError,
  getValidationSummary
} = require('../utils/productValidation');

/**
 * ADMIN PRODUCT ROUTES
 * ============================================
 * All routes require: Authentication + Admin Role
 * POST   /api/admin/products                    - Create single product
 * POST   /api/admin/products/bulk-upload        - Bulk upload with validation
 * PUT    /api/admin/products/:id                - Update product
 * DELETE /api/admin/products/:id                - Delete product
 * GET    /api/admin/products/report/failures    - Get failed uploads report
 */

// Apply auth + adminOnly middleware to all routes
router.use(auth);
router.use(adminOnly);

// ============================================
// POST - CREATE SINGLE PRODUCT (Admin Only)
// ============================================

/**
 * Create a single product
 * Body: { name, brand, category, description, price, countInStock, image, vendor }
 */
router.post('/', async (req, res) => {
  try {
    const { name, brand, category, description, price, countInStock, image, vendor } = req.body;

    // Validate product data
    const validation = validateProduct({
      name,
      brand,
      category,
      description,
      price,
      countInStock,
      image,
      vendor
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Product validation failed',
        errors: validation.errors,
        warnings: validation.warnings
      });
    }

    // Create product
    const product = await Product.create({
      name,
      brand,
      category,
      description,
      price: parseFloat(price),
      countInStock: countInStock ? parseInt(countInStock) : 0,
      image: image || 'https://via.placeholder.com/300?text=Product+Image',
      vendor
    });

    await product.populate('vendor', 'name email profileImage');

    res.status(201).json({
      success: true,
      message: '✅ Product created successfully by admin',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
});

// ============================================
// POST - BULK UPLOAD WITH VALIDATION (Admin Only)
// ============================================

/**
 * Bulk upload products with comprehensive validation
 * Body: { products: Array }
 * Returns: Detailed report of successes/failures
 */
router.post('/bulk-upload', async (req, res) => {
  try {
    const { products } = req.body;

    // Check if products array exists
    if (!products) {
      return res.status(400).json({
        success: false,
        message: 'Please provide products array in request body',
        example: {
          products: [
            {
              name: 'Product Name',
              brand: 'Brand',
              category: 'wearables',
              description: 'Description',
              price: 99.99,
              countInStock: 10,
              image: 'https://example.com/image.jpg',
              vendor: 'USER_ID'
            }
          ]
        }
      });
    }

    // Validate all products
    const validation = validateBulkProducts(products);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Bulk upload validation failed',
        summary: {
          total: validation.total,
          valid: validation.valid,
          invalid: validation.invalid,
          successRate: validation.successRate
        },
        failedProducts: validation.failedProducts,
        report: getValidationSummary(validation)
      });
    }

    // Prepare products for insertion
    const productsToInsert = validation.results
      .filter(r => r.isValid)
      .map((result, idx) => {
        const product = products[result.productIndex];
        return {
          name: product.name,
          brand: product.brand,
          category: product.category,
          description: product.description,
          price: parseFloat(product.price),
          countInStock: product.countInStock ? parseInt(product.countInStock) : 0,
          image: product.image || 'https://via.placeholder.com/300?text=Product+Image',
          vendor: product.vendor
        };
      });

    // Insert all valid products
    const insertedProducts = await Product.insertMany(productsToInsert);

    // Populate vendor details
    const populatedProducts = await Product.populate(insertedProducts, {
      path: 'vendor',
      select: 'name email profileImage'
    });

    res.status(201).json({
      success: true,
      message: `✅ Bulk upload completed! ${validation.valid} of ${validation.total} products created`,
      summary: {
        total: validation.total,
        successful: validation.valid,
        failed: validation.invalid,
        successRate: validation.successRate
      },
      insertedCount: insertedProducts.length,
      failedProducts: validation.failedProducts.length > 0 ? validation.failedProducts : null,
      report: getValidationSummary(validation),
      data: populatedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error during bulk upload',
      error: error.message
    });
  }
});

// ============================================
// PUT - UPDATE PRODUCT (Admin Only)
// ============================================

/**
 * Update an existing product
 * Params: id (product ID)
 * Body: Product fields to update
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate update data if provided
    if (updateData.name || updateData.price || updateData.countInStock) {
      const validation = validateProduct({
        ...updateData,
        vendor: updateData.vendor || 'temp' // temp for validation
      });

      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: 'Update validation failed',
          errors: validation.errors
        });
      }
    }

    // Convert price and stock if provided
    if (updateData.price !== undefined) {
      updateData.price = parseFloat(updateData.price);
    }
    if (updateData.countInStock !== undefined) {
      updateData.countInStock = parseInt(updateData.countInStock);
    }

    // Update product
    const product = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('vendor', 'name email profileImage');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: '✅ Product updated successfully by admin',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    });
  }
});

// ============================================
// DELETE - REMOVE PRODUCT (Admin Only)
// ============================================

/**
 * Delete a product
 * Params: id (product ID)
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: '✅ Product deleted successfully by admin',
      deletedProduct: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
});

// ============================================
// GET - PRODUCT STATS (Admin Only)
// ============================================

/**
 * Get product statistics
 */
router.get('/stats/overview', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const lowStockProducts = await Product.find({ countInStock: { $lt: 5 } }).limit(10);
    const outOfStockProducts = await Product.find({ countInStock: 0 });

    const stats = {
      totalProducts,
      lowStockCount: (await Product.countDocuments({ countInStock: { $lt: 5 } })),
      outOfStockCount: outOfStockProducts.length,
      lowStockProducts: lowStockProducts.map(p => ({
        id: p._id,
        name: p.name,
        stock: p.countInStock
      }))
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;


