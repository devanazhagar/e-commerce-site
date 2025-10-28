const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');

/**
 * PRODUCT ROUTES
 * ============================================
 * GET    /api/products              - Get all products (with pagination and filtering)
 * GET    /api/products/:id          - Get single product by ID
 * POST   /api/products              - Create new product (vendors/admin)
 * PUT    /api/products/:id          - Update product (vendor owner/admin)
 * DELETE /api/products/:id          - Delete product (vendor owner/admin)
 */

// ============================================
// GET ROUTES
// ============================================

/**
 * GET all products with pagination and filtering
 * Query params: ?page=1&limit=12&category=wearables&minPrice=100&maxPrice=5000&search=NeuroLink
 */
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, category, minPrice, maxPrice, search } = req.query;

    // Build filter object
    let filter = {};

    // Filter by category
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Search by product name or description
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Fetch products
    const products = await Product.find(filter)
      .populate('vendor', 'name profileImage')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

/**
 * GET single product by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('vendor', 'name email profileImage');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

// ============================================
// POST ROUTES (Create)
// ============================================

/**
 * CREATE new product
 * Body: { name, brand, category, description, price, countInStock, image, vendor }
 */
router.post('/', async (req, res) => {
  try {
    const { name, brand, category, description, price, countInStock, image, vendor } = req.body;

    // Validate required fields
    if (!name || !brand || !category || !description || !price || !vendor) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create new product
    const product = await Product.create({
      name,
      brand,
      category,
      description,
      price,
      countInStock: countInStock || 0,
      image: image || 'https://via.placeholder.com/300?text=Product+Image',
      vendor
    });

    // Populate vendor details before sending response
    await product.populate('vendor', 'name email profileImage');

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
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
// PUT ROUTES (Update)
// ============================================

/**
 * UPDATE existing product
 * Params: id (product ID)
 * Body: { name, brand, category, description, price, countInStock, image }
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Find and update product
    const product = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true } // Return updated doc and run schema validators
    ).populate('vendor', 'name email profileImage');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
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
// DELETE ROUTES
// ============================================

/**
 * DELETE product by ID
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
      message: 'Product deleted successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
});

module.exports = router;


