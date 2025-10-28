# 📦 Product Upload Guide - FutureMart E-Commerce

## Overview
This guide covers **3 methods** to upload products to your e-commerce platform:
1. **Vendor Dashboard (Frontend UI)** - Easiest for individual vendors
2. **REST API (Direct HTTP Requests)** - For bulk uploads & integrations
3. **Database Seeding (Node.js Script)** - Fastest for initial setup

---

## Method 1: Vendor Dashboard (Frontend UI) ✨ **RECOMMENDED FOR DAILY USE**

### Access Point
- Navigate to: `http://localhost:3000/vendor-dashboard`
- Or integrate into your Header navigation

### Features
- ✅ Create new products with form validation
- ✅ Edit existing products
- ✅ Delete products
- ✅ Upload product images
- ✅ Real-time feedback (success/error messages)
- ✅ Beautiful, intuitive UI

### How to Use

**Step 1: Click "Add Product" button**
- A form will appear with fields for:
  - Product Name *
  - Brand *
  - Category *
  - Description *
  - Price ($) *
  - Stock Count
  - Product Image

**Step 2: Fill in the form**
```
Example:
- Name: NeuroLink Pro X
- Brand: TechFlow
- Category: wearables
- Description: Next-gen neural interface with AI-powered thought recognition
- Price: 2999.99
- Stock: 15
- Image: [Upload JPG/PNG file]
```

**Step 3: Click "Create Product"**
- Your product will be created and added to your inventory
- Success message will appear

### Adding to Navigation
Update `src/components/Header.jsx`:
```jsx
import VendorDashboard from './VendorDashboard';

// Add to Header navigation
<Link to="/vendor-dashboard">Vendor Dashboard</Link>
```

---

## Method 2: REST API (Direct Requests) 🔌 **FOR INTEGRATIONS**

### API Endpoints

#### Get All Products
```bash
GET http://localhost:5000/api/products

# Query Parameters:
# ?page=1&limit=12&category=wearables&minPrice=100&maxPrice=5000&search=NeuroLink
```

**Response:**
```json
{
  "success": true,
  "count": 12,
  "total": 50,
  "page": 1,
  "pages": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "NeuroLink Pro X",
      "brand": "TechFlow",
      "category": "wearables",
      "price": 2999.99,
      "countInStock": 15,
      "image": "https://...",
      "description": "...",
      "rating": 4.9,
      "vendor": { "name": "TechFlow Store" }
    }
  ]
}
```

---

#### Get Single Product
```bash
GET http://localhost:5000/api/products/507f1f77bcf86cd799439011
```

---

#### Create New Product ⭐ **MAIN ENDPOINT**
```bash
POST http://localhost:5000/api/products
Content-Type: application/json

{
  "name": "NeuroLink Pro X",
  "brand": "TechFlow",
  "category": "wearables",
  "description": "Next-gen neural interface device with AI-powered thought recognition",
  "price": 2999.99,
  "countInStock": 15,
  "image": "https://images.unsplash.com/...",
  "vendor": "USER_ID_HERE"
}
```

**Using cURL:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "NeuroLink Pro X",
    "brand": "TechFlow",
    "category": "wearables",
    "description": "Next-gen neural interface device",
    "price": 2999.99,
    "countInStock": 15,
    "vendor": "507f1f77bcf86cd799439012"
  }'
```

**Using Python:**
```python
import requests
import json

url = "http://localhost:5000/api/products"
product = {
    "name": "NeuroLink Pro X",
    "brand": "TechFlow",
    "category": "wearables",
    "description": "Next-gen neural interface device",
    "price": 2999.99,
    "countInStock": 15,
    "vendor": "507f1f77bcf86cd799439012"
}

response = requests.post(url, json=product)
print(response.json())
```

**Using JavaScript/Fetch:**
```javascript
const product = {
  name: "NeuroLink Pro X",
  brand: "TechFlow",
  category": "wearables",
  description: "Next-gen neural interface device",
  price: 2999.99,
  countInStock: 15,
  vendor: "507f1f77bcf86cd799439012"
};

fetch("http://localhost:5000/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(product)
})
.then(res => res.json())
.then(data => console.log(data));
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "NeuroLink Pro X",
    "brand": "TechFlow",
    "category": "wearables",
    "price": 2999.99,
    "countInStock": 15,
    "createdAt": "2025-01-15T10:30:00Z",
    "updatedAt": "2025-01-15T10:30:00Z"
  }
}
```

---

#### Update Product
```bash
PUT http://localhost:5000/api/products/507f1f77bcf86cd799439013
Content-Type: application/json

{
  "price": 2499.99,
  "countInStock": 20
}
```

**Using JavaScript:**
```javascript
fetch("http://localhost:5000/api/products/PRODUCT_ID", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ price: 2499.99, countInStock: 20 })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

#### Delete Product
```bash
DELETE http://localhost:5000/api/products/507f1f77bcf86cd799439013
```

---

## Method 3: Database Seeding (Initial Setup) ⚡ **FOR BULK UPLOADS**

### Create Seed File

Create `scripts/seedProducts.js`:

```javascript
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/productModel');
const User = require('../models/userModel');

dotenv.config();

const products = [
  {
    name: "NeuroLink Pro X",
    brand: "TechFlow",
    category: "wearables",
    description: "Next-gen neural interface device with AI-powered thought recognition",
    price: 2999.99,
    countInStock: 15,
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=800&q=80"
  },
  {
    name: "HoloDisplay 8K",
    brand: "VisuaTech",
    category: "displays",
    description: "Holographic display with 8K resolution, featuring gesture controls",
    price: 4599.99,
    countInStock: 8,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&q=80"
  },
  {
    name: "Quantum Earbuds",
    brand: "AudioMax",
    category: "audio",
    description: "Revolutionary earbuds with quantum audio processing",
    price: 899.99,
    countInStock: 42,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80"
  }
  // Add more products...
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Get first vendor (or create one)
    let vendor = await User.findOne({ role: 'vendor' });
    if (!vendor) {
      vendor = await User.create({
        name: "Default Vendor",
        email: "vendor@example.com",
        password: "password123",
        role: "vendor"
      });
      console.log("✅ Created vendor");
    }

    // Clear existing products
    await Product.deleteMany({});
    console.log("✅ Cleared existing products");

    // Add vendor ID to each product
    const productsWithVendor = products.map(p => ({
      ...p,
      vendor: vendor._id
    }));

    // Insert products
    await Product.insertMany(productsWithVendor);
    console.log(`✅ Seeded ${productsWithVendor.length} products`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
```

### Run Seed Script
```bash
node scripts/seedProducts.js
```

---

## Where to Store Product Images 🖼️

### Option 1: Cloud Storage (Recommended) ☁️

**Cloudinary (Easiest)**
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Install: `npm install cloudinary`
3. Upload images via dashboard or API
4. Get URLs for product image fields

**AWS S3**
1. Set up S3 bucket
2. Install: `npm install aws-sdk`
3. Upload images programmatically
4. Use S3 URLs for products

**Firebase Storage**
1. Set up Firebase project
2. Install: `npm install firebase`
3. Upload images via Firebase console
4. Get download URLs

### Option 2: Local Storage (Development Only)
Create `public/images/products/` folder
- Place images there
- Use relative paths: `/images/products/image-name.jpg`

### Option 3: External URLs
Use free image sources:
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)
- [Pixabay](https://pixabay.com)

---

## Categories Available

```
- wearables (⌚)
- displays (🖥️)
- audio (🎧)
- drones (🚁)
- vr (🥽)
- gaming (🎮)
- smart-home (🏠)
- accessories (🔌)
```

---

## Bulk Upload Template (Excel → CSV → JSON)

### Excel to CSV
1. Create spreadsheet with columns:
   - name
   - brand
   - category
   - description
   - price
   - countInStock
   - image

2. Save as CSV

### Convert CSV to JSON
```python
import csv
import json

csv_file = 'products.csv'
json_file = 'products.json'

data = []
with open(csv_file) as f:
    reader = csv.DictReader(f)
    for row in reader:
        data.append({
            "name": row['name'],
            "brand": row['brand'],
            "category": row['category'],
            "description": row['description'],
            "price": float(row['price']),
            "countInStock": int(row['countInStock']),
            "image": row['image']
        })

with open(json_file, 'w') as f:
    json.dump(data, f, indent=2)
```

### Bulk Upload Script
```javascript
const fs = require('fs');
const products = require('./products.json');

const uploadAll = async () => {
  for (const product of products) {
    try {
      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...product,
          vendor: "YOUR_VENDOR_ID"
        })
      });
      console.log(`✅ Created: ${product.name}`);
    } catch (error) {
      console.error(`❌ Failed: ${product.name}`, error);
    }
  }
};

uploadAll();
```

---

## Validation & Error Handling

### Required Fields
- ✅ `name` - Product name (string)
- ✅ `brand` - Brand name (string)
- ✅ `category` - Product category (string)
- ✅ `description` - Product description (string)
- ✅ `price` - Price in dollars (number)
- ✅ `vendor` - Vendor ID (ObjectId)

### Optional Fields
- `countInStock` - Stock quantity (number, default: 0)
- `image` - Product image URL (string, default: placeholder)

### Common Errors & Solutions

| Error | Solution |
|-------|----------|
| `Please provide all required fields` | Check that name, brand, category, description, price, vendor are provided |
| `Price cannot be negative` | Ensure price is a positive number |
| `Stock count cannot be negative` | Ensure countInStock is 0 or positive |
| `Product not found` | Verify product ID is correct |
| `Cannot connect to database` | Check MongoDB connection string in `.env` |

---

## Example Product Data

```json
{
  "name": "VR Infinity Pro",
  "brand": "ImmersiveTech",
  "category": "vr",
  "description": "Professional VR headset with eye-tracking, haptic feedback, and photorealistic 16K displays.",
  "price": 2499.99,
  "countInStock": 19,
  "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
  "vendor": "507f1f77bcf86cd799439012"
}
```

---

## Testing Your Upload

### Using Postman
1. Download [Postman](https://www.postman.com)
2. Create new POST request to `http://localhost:5000/api/products`
3. Set header: `Content-Type: application/json`
4. Paste product data in Body
5. Click "Send"

### Using Thunder Client (VS Code)
1. Install Thunder Client extension
2. Create new request
3. Method: POST
4. URL: `http://localhost:5000/api/products`
5. Body: JSON with product data
6. Send

---

## Next Steps

✅ Choose your upload method (Vendor Dashboard recommended)
✅ Prepare your product data
✅ Set up image storage (Cloudinary recommended)
✅ Test with 1 product first
✅ Bulk upload remaining products

**Questions?** Check API responses for error messages and refer to the troubleshooting section above.

Happy selling! 🚀


