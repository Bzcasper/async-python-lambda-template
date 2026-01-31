# Luxe Jewelry - Premium Fine Jewelry E-commerce Store

A modern, full-stack jewelry e-commerce application built with Next.js and Python serverless functions.

## Features

- **Modern E-commerce Frontend**: Built with Next.js 14, React 18, and TypeScript
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Product Catalog**: Browse jewelry by categories (Rings, Necklaces, Earrings, Bracelets)
- **Shopping Cart**: Add items to cart with real-time total calculation
- **Python Backend API**: Serverless product API with AWS Lambda support
- **Beautiful UI**: Elegant design with smooth transitions and hover effects
- **Product Details**: Comprehensive product information including metal type, gemstones, and carat weight

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - Modern state management

### Backend
- **Python 3.8+** - Serverless functions
- **AWS Lambda** - Scalable serverless compute
- **RESTful API** - Product management endpoints

## Project Structure

```
/vercel/sandbox/project/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page with product catalog
│   └── globals.css        # Global styles
├── api/                   # Backend API
│   └── products.py        # Products API Lambda function
├── package.json           # Node.js dependencies
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── next.config.js         # Next.js configuration
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+

### Installation

1. Install Node.js dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production application
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Product Catalog
- 6 premium jewelry products with detailed information
- High-quality product images
- Category filtering (Rings, Necklaces, Earrings, Bracelets)
- Responsive grid layout

### Shopping Cart
- Add/remove items from cart
- Real-time price calculation
- Cart item count badge
- Smooth scroll to cart section

### Product Details
Each product includes:
- Product name and description
- Category classification
- Price in USD
- Metal type (18k Gold, Platinum, etc.)
- Gemstone information
- Carat weight
- Stock availability

## Backend API

The Python backend provides a RESTful API for product management:

### Endpoints

**GET /products**
- Returns all products
- Supports category filtering: `/products?category=Rings`

**GET /products/{id}**
- Returns specific product by ID

### Example Response
```json
{
  "products": [
    {
      "id": 1,
      "name": "Diamond Solitaire Ring",
      "category": "Rings",
      "price": 2499,
      "metal": "18k White Gold",
      "gemstone": "Diamond",
      "carat": 1.5,
      "inStock": true
    }
  ],
  "count": 1
}
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this application is with Vercel:

```bash
npm install -g vercel
vercel
```

### Deploy Backend to AWS Lambda

1. Package the Python function:
```bash
cd api
zip -r products.zip products.py
```

2. Upload to AWS Lambda through the AWS Console or AWS CLI

3. Configure API Gateway to expose the Lambda function

## Design Features

- **Elegant Color Scheme**: Gold accent color (#d4af37) for luxury feel
- **Smooth Animations**: Hover effects and transitions
- **Responsive Layout**: Works on mobile, tablet, and desktop
- **Professional Typography**: Inter font family
- **Intuitive UX**: Easy navigation and clear call-to-actions

## Future Enhancements

- User authentication and accounts
- Order management system
- Payment integration (Stripe/PayPal)
- Product reviews and ratings
- Wishlist functionality
- Advanced filtering (price range, metal type, gemstone)
- Product search
- Admin dashboard for inventory management

## License

MIT

## Support

For questions or issues, please open an issue on the repository.
