# 🚀 Quick Start - Upload Your First Product

## 60 Seconds Setup

### Step 1: Start Your Servers
```bash
# Terminal 1: Backend
npm start

# Terminal 2: Frontend  
npm run dev
```

### Step 2: Add VendorDashboard to App
Update `src/App.jsx`:
```jsx
import VendorDashboard from './components/VendorDashboard';

// Add to your routes/page rendering:
<Route path="/vendor" element={<VendorDashboard />} />
```

### Step 3: Go to Dashboard
Navigate to: `http://localhost:3000/vendor`

### Step 4: Click "Add Product"

Fill in the form:
- **Name:** NeuroLink Pro X
- **Brand:** TechFlow
- **Category:** wearables
- **Description:** Next-gen neural interface with AI-powered thought recognition
- **Price:** 2999.99
- **Stock:** 15
- **Image:** (upload or use URL)

### Step 5: Click "Create Product"

✅ Done! Product is now in your database.

---

## 🔗 API Alternative (If You Prefer Code)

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
    "vendor": "USER_ID_HERE"
  }'
```

---

## 📊 Bulk Upload (Many Products)

1. Create `products.json` with array of products
2. Run bulk script from PRODUCT_UPLOAD_GUIDE.md
3. All products uploaded in seconds

---

## ❓ Need Help?

- **Vendor Dashboard not working?** Check server is running on port 5000
- **Can't create product?** Fill all required fields (marked with *)
- **Product not appearing?** Refresh the page
- **More details?** See `PRODUCT_UPLOAD_GUIDE.md`

---

## 📚 Available Categories

```
wearables • displays • audio • drones • vr • gaming • smart-home • accessories
```

---

Happy uploading! 🎉


