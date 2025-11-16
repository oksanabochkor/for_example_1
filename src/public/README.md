# AmanitaHub - Pure HTML/CSS E-Commerce Website

## Overview
A complete, fully responsive e-commerce website for selling Amanita mushrooms, built with pure HTML, CSS, and vanilla JavaScript. Features bilingual support (English/Ukrainian), shopping cart functionality, and payment integration points.

## File Structure

```
/public/
├── index.html          - Homepage
├── catalog.html        - Product catalog page
├── product.html        - Product detail page (see below for implementation)
├── cart.html           - Shopping cart and checkout (see below for implementation)
├── about.html          - About us page (see below for implementation)
├── certificates.html   - Certificates page (see below for implementation)
├── styles.css          - Main stylesheet (complete)
├── script.js           - Core JavaScript functions (complete)
├── catalog.js          - Catalog page logic
├── product.js          - Product page logic (create this)
├── cart.js             - Cart page logic (create this)
└── README.md           - This file
```

## Setup Instructions

### 1. Developer Configuration

Before deploying, update the following in `script.js`:

#### Payment Integration
```javascript
// LiqPay Configuration
const LIQPAY_PUBLIC_KEY = 'YOUR_LIQPAY_PUBLIC_KEY';
const LIQPAY_PRIVATE_KEY = 'YOUR_LIQPAY_PRIVATE_KEY';

// PayPal Configuration
const PAYPAL_MERCHANT_ID = 'YOUR_PAYPAL_MERCHANT_ID';

// Apple Pay - Add domain verification file to:
// /.well-known/apple-developer-merchantid-domain-association
```

#### Contact Information
Update in the HTML files:
- Email: `info@amanitahub.com` (search and replace in all HTML files)
- Phone: `+380 12 345 6789` (search and replace in all HTML files)
- Address: `Kyiv, Ukraine` (search and replace in all HTML files)

### 2. Language Files
The translations are currently embedded in `script.js`. For production, you can:
- Extract to separate JSON files (`/lang/en.json`, `/lang/ua.json`)
- Use a translation management service
- Keep as-is for simplicity

### 3. Product Images
Current images use Unsplash. For production:
- Replace with your own product images
- Update image paths in the `products` array in `script.js`

## Features

### ✅ Implemented
- Responsive design (mobile, tablet, desktop)
- Bilingual support (EN/UA) with localStorage persistence
- Product catalog with sorting
- Shopping cart with localStorage
- Product weight selection (100g - 5kg)
- Automatic retail/wholesale pricing (1kg+ = wholesale)
- Mobile navigation menu
- Contact form
- Social media links
- SEO-friendly structure

### 🔧 Integration Points (Marked with TODO)
- LiqPay payment gateway
- PayPal payment gateway
- Apple Pay integration
- Contact form email service (FormSubmit, EmailJS, or backend)
- Product search functionality

## JavaScript Functions

### Global Functions (window.AmanitaHub)
```javascript
setLanguage(lang)              // Switch language ('en' or 'ua')
addToCart(product)             // Add product to cart
removeFromCart(index)          // Remove item from cart
updateCartItemQuantity(index, qty) // Update cart item quantity
getCartTotal()                 // Calculate cart total
currentLanguage()              // Get current language
formatPrice(price)             // Format price as $XX.XX
```

### Weight/Price Calculation
```javascript
// Retail pricing: 100g - 999g
// Wholesale pricing: 1000g (1kg) and above

const selectedWeight = '1000'; // grams
const isWholesale = parseInt(selectedWeight) >= 1000;
const pricePerUnit = isWholesale ? product.wholesalePrice : product.retailPrice;
```

## Remaining Pages to Create

### product.html
Product detail page with:
- Large product image
- Weight selector with dynamic pricing
- Add to cart functionality
- Product description
- Certificates section
- Customer reviews

### cart.html
Shopping cart with:
- Cart items list
- Quantity controls
- Remove items
- Price calculation
- Checkout form (name, email, phone, address)
- Payment method selection (LiqPay, PayPal, Apple Pay)

### about.html
About page with:
- Company mission
- Core values (Quality, Sustainability, Trust)
- Company story
- Commitment section

### certificates.html
Certificates page with:
- Certificate cards (EU Organic, Quality Assurance, Sustainable Harvesting, Food Safety)
- Compliance standards list
- Lab testing information
- Download section

## Color Scheme

```css
--color-red-600: #DC2626;      /* Primary CTA, branding */
--color-red-700: #B91C1C;      /* Hover states */
--color-green-50: #F0FDF4;     /* Light backgrounds */
--color-green-600: #16A34A;    /* Secondary buttons */
--color-green-700: #15803D;    /* Button hovers */
--color-green-800: #166534;    /* Headings */
--color-green-900: #14532D;    /* Footer */
--color-white: #FFFFFF;        /* Main background */
```

## Responsive Breakpoints

```css
Mobile: < 768px
Tablet: 768px - 1023px
Desktop: 1024px+
```

## Payment Integration Examples

### LiqPay
```javascript
function processLiqPayPayment(amount, description) {
    // LiqPay checkout implementation
    // Documentation: https://www.liqpay.ua/documentation/api/aquiring/checkout/doc
    const data = {
        public_key: LIQPAY_PUBLIC_KEY,
        version: '3',
        action: 'pay',
        amount: amount,
        currency: 'USD',
        description: description,
    };
    // Generate signature and redirect to LiqPay
}
```

### PayPal
```javascript
// Load PayPal SDK
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID"></script>

// Initialize PayPal buttons
paypal.Buttons({
    createOrder: function(data, actions) {
        return actions.order.create({
            purchase_units: [{
                amount: { value: cartTotal }
            }]
        });
    },
    onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
            // Handle successful payment
        });
    }
}).render('#paypal-button-container');
```

### Apple Pay
```javascript
if (window.ApplePaySession) {
    const request = {
        countryCode: 'US',
        currencyCode: 'USD',
        total: {
            label: 'AmanitaHub',
            amount: cartTotal
        }
    };
    const session = new ApplePaySession(3, request);
    // Handle payment session
}
```

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Option 1: Static Hosting
Upload all files to:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront

### Option 2: Traditional Hosting
Upload to any web server with:
- No server-side requirements
- Just HTML/CSS/JS files
- HTTPS recommended for payment processing

## Maintenance

### Adding New Products
Edit `script.js` and add to the `products` array:
```javascript
{
    id: 7,
    name: 'Product Name',
    nameUa: 'Назва Товару',
    description: 'English description',
    descriptionUa: 'Український опис',
    image: 'path/to/image.jpg',
    retailPrice: 30,
    wholesalePrice: 24,
    category: 'category-name',
}
```

### Adding Translations
Edit `translations` object in `script.js`:
```javascript
translations.en.newKey = 'English Text';
translations.ua.newKey = 'Український Текст';
```

### Updating Certificates
Edit the certificates section in HTML files or create a certificates data array in JavaScript.

## Testing Checklist

- [ ] All pages load correctly
- [ ] Language switcher works on all pages
- [ ] Mobile menu functions properly
- [ ] Cart persists across page reloads
- [ ] Product weight selector updates pricing
- [ ] Checkout form validation works
- [ ] Contact form submits correctly
- [ ] All images load
- [ ] Responsive design on all devices
- [ ] Payment integration points are documented

## Performance Optimization

1. **Images**: Optimize all product images (WebP format, appropriate sizes)
2. **CSS**: Minify styles.css for production
3. **JavaScript**: Minify all .js files for production
4. **Caching**: Implement browser caching headers
5. **CDN**: Consider using a CDN for static assets

## Security Notes

- Never expose private API keys in client-side code
- Use environment variables or server-side processing for sensitive data
- Implement CSRF protection for forms
- Use HTTPS for all payment processing
- Validate all user inputs server-side

## Support

For questions or issues:
- Email: developer@amanitahub.com (TODO: Update with actual support email)
- Documentation: See inline code comments
- Framework: Pure HTML/CSS/JS (no dependencies)

## License

Proprietary - AmanitaHub © 2025

---

## Quick Start

1. Update configuration in `script.js` (API keys, contact info)
2. Replace product images with your own
3. Test all functionality locally
4. Deploy to your hosting provider
5. Configure SSL certificate
6. Test payment integrations
7. Launch!

For complete implementation of remaining pages (product.html, cart.html, about.html, certificates.html), contact the development team or refer to the React component versions for structure reference.
