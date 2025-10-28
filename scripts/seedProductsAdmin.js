#!/usr/bin/env node

/**
 * Enhanced Product Seeding Script
 * Usage:
 *   Single Product:  node scripts/seedProductsAdmin.js --add --file products.json
 *   Bulk Upload:     node scripts/seedProductsAdmin.js --bulk --file products.json
 *   Clear & Reload:  node scripts/seedProductsAdmin.js --reload --file products.json
 *   Show Categories: node scripts/seedProductsAdmin.js --categories
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const Product = require('../models/productModel');
const User = require('../models/userModel');
const {
  validateProduct,
  validateBulkProducts,
  getValidationSummary,
  VALID_CATEGORIES
} = require('../utils/productValidation');

// Load environment variables
dotenv.config();

// ============================================
// COLOR CONSOLE LOGS
// ============================================
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`),
  header: (msg) => console.log(`\n${colors.magenta}${'='.repeat(60)}${colors.reset}\n${colors.cyan}${msg}${colors.reset}\n${colors.magenta}${'='.repeat(60)}${colors.reset}\n`)
};

// ============================================
// PARSE COMMAND LINE ARGUMENTS
// ============================================

const args = process.argv.slice(2);
let command = 'help';
let filePath = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--add') command = 'add';
  if (args[i] === '--bulk') command = 'bulk';
  if (args[i] === '--reload') command = 'reload';
  if (args[i] === '--categories') command = 'categories';
  if (args[i] === '--file') filePath = args[i + 1];
}

// ============================================
// CONNECT TO DATABASE
// ============================================

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce');
    log.success('Connected to MongoDB');
  } catch (error) {
    log.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  }
};

// ============================================
// SEED FUNCTIONS
// ============================================

/**
 * Get or create admin user
 */
const getAdminUser = async () => {
  try {
    let admin = await User.findOne({ role: 'admin' });

    if (!admin) {
      log.warning('No admin user found. Creating default admin...');
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@ecommerce.com',
        password: 'admin123', // Will be hashed by pre-save hook
        role: 'admin',
        profileImage: 'https://via.placeholder.com/150?text=Admin'
      });
      log.success(`Admin user created: ${admin.email}`);
    }

    return admin;
  } catch (error) {
    log.error(`Error getting/creating admin: ${error.message}`);
    throw error;
  }
};

/**
 * Load products from JSON file
 */
const loadProductsFromFile = (filePath) => {
  try {
    if (!fs.existsSync(filePath)) {
      log.error(`File not found: ${filePath}`);
      process.exit(1);
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(fileContent);

    // Check if it's an array or has a products property
    const products = Array.isArray(data) ? data : data.products;

    if (!Array.isArray(products)) {
      log.error('Invalid JSON format. Expected array or { products: Array }');
      process.exit(1);
    }

    log.success(`Loaded ${products.length} products from ${filePath}`);
    return products;
  } catch (error) {
    log.error(`Error reading file: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Add single product
 */
const addSingleProduct = async (product, adminUser) => {
  try {
    log.header('ADDING SINGLE PRODUCT');

    // Validate product
    const validation = validateProduct(product);

    if (!validation.isValid) {
      log.error('Product validation failed');
      validation.errors.forEach(err => log.error(`  • ${err}`));
      process.exit(1);
    }

    if (validation.warnings.length > 0) {
      log.warning('Warnings found (but will proceed):');
      validation.warnings.forEach(warn => log.warning(`  ⚠ ${warn}`));
    }

    // Use admin user if no vendor provided
    const vendorId = product.vendor || adminUser._id;

    // Create product
    const newProduct = await Product.create({
      name: product.name,
      brand: product.brand,
      category: product.category,
      description: product.description,
      price: parseFloat(product.price),
      countInStock: product.countInStock ? parseInt(product.countInStock) : 0,
      image: product.image || 'https://via.placeholder.com/300?text=Product+Image',
      vendor: vendorId
    });

    await newProduct.populate('vendor', 'name email role');

    log.success(`Product created successfully!`);
    console.log(`
      Name: ${newProduct.name}
      Brand: ${newProduct.brand}
      Category: ${newProduct.category}
      Price: $${newProduct.price}
      Stock: ${newProduct.countInStock}
      ID: ${newProduct._id}
    `);
  } catch (error) {
    log.error(`Error adding product: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Bulk upload products
 */
const bulkUploadProducts = async (products, adminUser) => {
  try {
    log.header('BULK UPLOADING PRODUCTS');

    // Validate all products
    const validation = validateBulkProducts(products);

    console.log(getValidationSummary(validation));

    if (!validation.isValid) {
      log.error('Validation failed. Some products have errors.');
      log.warning('Continue with valid products only? (y/n)');
      
      // For automated mode, proceed with valid products
      // In interactive mode, would wait for user input
    }

    if (validation.valid === 0) {
      log.error('No valid products to upload');
      process.exit(1);
    }

    // Get valid products with admin vendor if needed
    const productsToInsert = validation.results
      .filter(r => r.isValid)
      .map(result => {
        const product = products[result.productIndex];
        return {
          name: product.name,
          brand: product.brand,
          category: product.category,
          description: product.description,
          price: parseFloat(product.price),
          countInStock: product.countInStock ? parseInt(product.countInStock) : 0,
          image: product.image || 'https://via.placeholder.com/300?text=Product+Image',
          vendor: product.vendor || adminUser._id
        };
      });

    // Insert all products
    const insertedProducts = await Product.insertMany(productsToInsert);

    // Populate vendor details
    const populatedProducts = await Product.populate(insertedProducts, {
      path: 'vendor',
      select: 'name email role'
    });

    log.success(`Successfully uploaded ${insertedProducts.length} products!`);
    log.info(`Total: ${validation.total} | Valid: ${validation.valid} | Invalid: ${validation.invalid}`);

    // Save report to file
    const reportPath = path.join(__dirname, `../upload-report-${Date.now()}.json`);
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        total: validation.total,
        successful: validation.valid,
        failed: validation.invalid,
        successRate: validation.successRate
      },
      insertedProducts: populatedProducts.map(p => ({
        id: p._id,
        name: p.name,
        price: p.price,
        stock: p.countInStock
      })),
      failedProducts: validation.failedProducts
    };

    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    log.success(`Report saved to: ${reportPath}`);
  } catch (error) {
    log.error(`Error during bulk upload: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Reload: Clear and reload all products
 */
const reloadProducts = async (products, adminUser) => {
  try {
    log.header('RELOADING PRODUCTS (CLEAR & RELOAD)');

    // Clear existing products
    log.warning('Clearing existing products...');
    const deleteResult = await Product.deleteMany({});
    log.success(`Deleted ${deleteResult.deletedCount} products`);

    // Upload new products
    await bulkUploadProducts(products, adminUser);
  } catch (error) {
    log.error(`Error reloading products: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Show available categories
 */
const showCategories = () => {
  log.header('AVAILABLE PRODUCT CATEGORIES');
  VALID_CATEGORIES.forEach((cat, idx) => {
    console.log(`  ${idx + 1}. ${cat}`);
  });
  console.log();
};

/**
 * Show usage help
 */
const showHelp = () => {
  log.header('PRODUCT SEEDING SCRIPT USAGE');
  console.log(`
  Options:
    --add <file>      Add single product from JSON file
    --bulk <file>     Bulk upload products from JSON file
    --reload <file>   Clear all products and reload from JSON
    --categories      Show available product categories
    --help            Show this help message

  JSON File Format (Single Product):
    {
      "name": "Product Name",
      "brand": "Brand",
      "category": "wearables",
      "description": "Description",
      "price": 99.99,
      "countInStock": 10,
      "image": "https://example.com/image.jpg",
      "vendor": "USER_ID (optional, will use admin if not provided)"
    }

  JSON File Format (Multiple Products):
    [
      { product1 },
      { product2 },
      ...
    ]

  Examples:
    node scripts/seedProductsAdmin.js --add --file product.json
    node scripts/seedProductsAdmin.js --bulk --file products.json
    node scripts/seedProductsAdmin.js --reload --file products.json
    node scripts/seedProductsAdmin.js --categories
  `);
};

// ============================================
// MAIN EXECUTION
// ============================================

const main = async () => {
  try {
    // Show help if requested
    if (command === 'help' || command === 'categories' && !filePath) {
      if (command === 'categories') {
        showCategories();
      } else {
        showHelp();
      }
      process.exit(0);
    }

    // Show categories
    if (command === 'categories') {
      showCategories();
      process.exit(0);
    }

    // Connect to database
    await connectDB();

    // Get or create admin user
    const adminUser = await getAdminUser();

    // Load products from file
    const products = loadProductsFromFile(filePath);

    // Execute command
    switch (command) {
      case 'add':
        await addSingleProduct(products[0] || products, adminUser);
        break;
      case 'bulk':
        await bulkUploadProducts(products, adminUser);
        break;
      case 'reload':
        await reloadProducts(products, adminUser);
        break;
      default:
        showHelp();
    }

    log.success('Operation completed successfully!');
    process.exit(0);
  } catch (error) {
    log.error(`Fatal error: ${error.message}`);
    process.exit(1);
  } finally {
    // Disconnect from database
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      log.info('Database disconnected');
    }
  }
};

// Run main function
main();


