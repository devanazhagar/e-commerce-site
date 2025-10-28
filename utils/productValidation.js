/**
 * Product Validation Utility
 * Validates product data and returns detailed error information
 */

const VALID_CATEGORIES = [
  'wearables',
  'displays',
  'audio',
  'drones',
  'vr',
  'gaming',
  'smart-home',
  'accessories'
];

/**
 * Validate a single product
 * @param {Object} product - Product data to validate
 * @param {Number} index - Index in batch (for error tracking)
 * @returns {Object} - { isValid: Boolean, errors: Array, warnings: Array }
 */
const validateProduct = (product, index = 0) => {
  const result = {
    isValid: true,
    errors: [],
    warnings: [],
    productIndex: index,
    productName: product?.name || 'Unknown'
  };

  // Check if product is object
  if (!product || typeof product !== 'object') {
    result.isValid = false;
    result.errors.push('Product must be a valid object');
    return result;
  }

  // ============================================
  // REQUIRED FIELDS VALIDATION
  // ============================================

  // Check name
  if (!product.name || String(product.name).trim() === '') {
    result.isValid = false;
    result.errors.push('Please provide product name');
  } else if (typeof product.name !== 'string') {
    result.isValid = false;
    result.errors.push('Product name must be a string');
  }

  // Check brand
  if (!product.brand || String(product.brand).trim() === '') {
    result.isValid = false;
    result.errors.push('Please provide brand name');
  } else if (typeof product.brand !== 'string') {
    result.isValid = false;
    result.errors.push('Brand must be a string');
  }

  // Check category
  if (!product.category || String(product.category).trim() === '') {
    result.isValid = false;
    result.errors.push('Please provide category');
  } else if (!VALID_CATEGORIES.includes(product.category)) {
    result.isValid = false;
    result.errors.push(
      `Invalid category: ${product.category}. Valid categories: ${VALID_CATEGORIES.join(', ')}`
    );
  }

  // Check description
  if (!product.description || String(product.description).trim() === '') {
    result.isValid = false;
    result.errors.push('Please provide product description');
  } else if (typeof product.description !== 'string') {
    result.isValid = false;
    result.errors.push('Description must be a string');
  }

  // Check price
  if (product.price === undefined || product.price === null || product.price === '') {
    result.isValid = false;
    result.errors.push('Please provide product price');
  } else {
    const priceNum = parseFloat(product.price);
    if (isNaN(priceNum)) {
      result.isValid = false;
      result.errors.push('Price must be a valid number');
    } else if (priceNum < 0) {
      result.isValid = false;
      result.errors.push('Price cannot be negative');
    }
  }

  // Check vendor
  if (!product.vendor || String(product.vendor).trim() === '') {
    result.isValid = false;
    result.errors.push('Please provide vendor ID');
  }

  // ============================================
  // OPTIONAL FIELDS VALIDATION
  // ============================================

  // Check countInStock
  if (product.countInStock !== undefined && product.countInStock !== null) {
    const stockNum = parseInt(product.countInStock, 10);
    if (isNaN(stockNum)) {
      result.isValid = false;
      result.errors.push('Stock count must be a valid number');
    } else if (stockNum < 0) {
      result.isValid = false;
      result.errors.push('Stock count cannot be negative');
    }
  } else {
    result.warnings.push('Stock count not provided, will default to 0');
  }

  // Check image URL if provided
  if (product.image) {
    if (typeof product.image !== 'string') {
      result.isValid = false;
      result.errors.push('Image must be a valid URL string');
    } else if (!isValidUrl(product.image)) {
      result.warnings.push('Image URL may be invalid. Will attempt to use it anyway.');
    }
  } else {
    result.warnings.push('No image provided, will use placeholder');
  }

  // ============================================
  // ADDITIONAL VALIDATIONS
  // ============================================

  // Check string lengths
  if (product.name && product.name.length > 200) {
    result.warnings.push('Product name is very long (>200 characters)');
  }

  if (product.description && product.description.length > 5000) {
    result.warnings.push('Description is very long (>5000 characters)');
  }

  return result;
};

/**
 * Validate multiple products (bulk)
 * @param {Array} products - Array of products to validate
 * @returns {Object} - Validation results with summary
 */
const validateBulkProducts = (products) => {
  if (!Array.isArray(products)) {
    return {
      isValid: false,
      total: 0,
      valid: 0,
      invalid: 0,
      errors: ['Products must be an array'],
      results: []
    };
  }

  const results = [];
  let validCount = 0;
  let invalidCount = 0;

  products.forEach((product, index) => {
    const validation = validateProduct(product, index);
    results.push(validation);

    if (validation.isValid) {
      validCount++;
    } else {
      invalidCount++;
    }
  });

  return {
    isValid: invalidCount === 0,
    total: products.length,
    valid: validCount,
    invalid: invalidCount,
    successRate: `${((validCount / products.length) * 100).toFixed(2)}%`,
    results: results,
    failedProducts: results.filter(r => !r.isValid)
  };
};

/**
 * Check if string is a valid URL
 * @param {String} string - URL to validate
 * @returns {Boolean}
 */
const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

/**
 * Check if MongoDB connection is available
 * Throws error if connection unavailable
 */
const checkDatabaseConnection = async (mongoose) => {
  try {
    if (!mongoose.connection.readyState) {
      throw new Error('Database not connected');
    }
    return true;
  } catch (error) {
    throw new Error(`Cannot connect to database: ${error.message}`);
  }
};

/**
 * Format validation errors for display
 * @param {Object} validation - Validation result object
 * @returns {String} - Formatted error message
 */
const formatValidationError = (validation) => {
  let message = `\n❌ Product ${validation.productIndex + 1}: "${validation.productName}"\n`;
  
  if (validation.errors.length > 0) {
    message += `Errors:\n`;
    validation.errors.forEach(err => {
      message += `  • ${err}\n`;
    });
  }

  if (validation.warnings.length > 0) {
    message += `Warnings:\n`;
    validation.warnings.forEach(warn => {
      message += `  ⚠ ${warn}\n`;
    });
  }

  return message;
};

/**
 * Get validation summary report
 * @param {Object} bulkValidation - Bulk validation result
 * @returns {String} - Formatted summary
 */
const getValidationSummary = (bulkValidation) => {
  let summary = '\n' + '='.repeat(60) + '\n';
  summary += '📊 VALIDATION SUMMARY\n';
  summary += '='.repeat(60) + '\n';
  summary += `Total Products: ${bulkValidation.total}\n`;
  summary += `✅ Valid: ${bulkValidation.valid}\n`;
  summary += `❌ Invalid: ${bulkValidation.invalid}\n`;
  summary += `Success Rate: ${bulkValidation.successRate}\n`;
  summary += '='.repeat(60) + '\n';

  if (bulkValidation.failedProducts.length > 0) {
    summary += '\n🔴 FAILED PRODUCTS:\n';
    bulkValidation.failedProducts.forEach(product => {
      summary += formatValidationError(product);
    });
  }

  return summary;
};

module.exports = {
  validateProduct,
  validateBulkProducts,
  isValidUrl,
  checkDatabaseConnection,
  formatValidationError,
  getValidationSummary,
  VALID_CATEGORIES
};


