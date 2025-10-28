# 🚀 Deployment Guide - FutureMart

## Quick Start (Development)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Production Build

### Build the Application
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Build Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [images]
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

**Configuration** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod
```

**Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/repository-name"
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/repository-name/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Traditional Hosting

1. Build the application:
```bash
npm run build
```

2. Upload the `dist/` folder contents to your web server

3. Configure your server:
   - Point root to `dist/index.html`
   - Set up redirects for SPA routing
   - Enable HTTPS
   - Configure caching headers

**Apache (.htaccess)**:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx**:
```nginx
server {
  listen 80;
  server_name yourdomain.com;
  root /path/to/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

## 🔧 Environment Configuration

### Environment Variables

Create `.env` file (optional for future use):
```env
VITE_API_URL=https://api.yoursite.com
VITE_STRIPE_KEY=your_stripe_key
VITE_ANALYTICS_ID=your_analytics_id
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## ⚡ Performance Optimization

### Before Deployment

1. **Optimize Images**:
   - Use WebP format
   - Compress images
   - Use appropriate sizes
   - Consider CDN for images

2. **Code Splitting**:
   - Already handled by Vite
   - Dynamic imports for routes (if needed)

3. **Bundle Analysis**:
```bash
npm run build -- --mode analyze
```

4. **Lighthouse Score**:
   - Run Chrome Lighthouse
   - Aim for 90+ scores
   - Fix any issues

### Production Optimizations

```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
```

## 🔒 Security Checklist

- [ ] Enable HTTPS
- [ ] Set security headers
- [ ] Configure CORS properly
- [ ] Sanitize user inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Set up CSP headers
- [ ] Regular dependency updates

## 📊 Monitoring & Analytics

### Add Google Analytics

1. Install package:
```bash
npm install react-ga4
```

2. Initialize in `main.jsx`:
```javascript
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');
```

### Error Tracking (Sentry)

1. Install:
```bash
npm install @sentry/react
```

2. Configure:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

## 🧪 Pre-Deployment Testing

```bash
# Run linting
npm run lint

# Build for production
npm run build

# Test production build locally
npm run preview

# Open http://localhost:4173
```

### Manual Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Product search functions
- [ ] Filters work correctly
- [ ] Add to cart works
- [ ] Cart updates properly
- [ ] LocalStorage persists
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] All animations work
- [ ] No console errors
- [ ] Forms validate properly

## 🚀 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📱 PWA Configuration (Optional)

### Install PWA Plugin

```bash
npm install vite-plugin-pwa -D
```

### Configure Vite

```javascript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'FutureMart',
        short_name: 'FutureMart',
        description: 'Next-Gen E-Commerce Platform',
        theme_color: '#8b5cf6',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

## 🌍 CDN Configuration

### For Static Assets

Configure in `vite.config.js`:

```javascript
export default defineConfig({
  build: {
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  },
  // For CDN deployment
  base: 'https://cdn.yoursite.com/'
})
```

## 📈 Performance Targets

- **First Contentful Paint**: < 1.8s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.8s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🔄 Update Strategy

1. **Test locally**: Always test changes in dev mode
2. **Build and test**: Test production build locally
3. **Deploy to staging**: Deploy to test environment first
4. **QA testing**: Full testing on staging
5. **Deploy to production**: Final deployment
6. **Monitor**: Watch for errors and performance

## 📞 Support & Maintenance

- Monitor error logs
- Check analytics regularly
- Update dependencies monthly
- Review user feedback
- Optimize based on real usage data
- Regular security audits

---

**Ready to deploy your futuristic e-commerce platform!** 🚀


