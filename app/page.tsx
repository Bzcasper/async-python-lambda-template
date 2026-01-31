'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  description: string
}

const products: Product[] = [
  {
    id: 1,
    name: "Diamond Solitaire Ring",
    category: "Rings",
    price: 2499,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500",
    description: "Elegant 1.5 carat diamond solitaire in 18k white gold"
  },
  {
    id: 2,
    name: "Pearl Necklace",
    category: "Necklaces",
    price: 1299,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    description: "Classic freshwater pearl strand with gold clasp"
  },
  {
    id: 3,
    name: "Sapphire Earrings",
    category: "Earrings",
    price: 1899,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
    description: "Blue sapphire drop earrings with diamond accents"
  },
  {
    id: 4,
    name: "Gold Tennis Bracelet",
    category: "Bracelets",
    price: 3299,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
    description: "Diamond tennis bracelet in 18k yellow gold"
  },
  {
    id: 5,
    name: "Emerald Pendant",
    category: "Necklaces",
    price: 2199,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
    description: "Colombian emerald pendant with white gold chain"
  },
  {
    id: 6,
    name: "Ruby Band Ring",
    category: "Rings",
    price: 1799,
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500",
    description: "Five stone ruby eternity band in platinum"
  }
]

export default function Home() {
  const [cart, setCart] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets']

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory)

  const addToCart = (product: Product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (index: number) => {
    const newCart = [...cart]
    newCart.splice(index, 1)
    setCart(newCart)
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">✨ Luxe Jewelry</h1>
            <p className="text-sm text-gray-600">Premium Fine Jewelry</p>
          </div>
          <div className="relative">
            <button
              className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition"
              onClick={() => {
                const cartEl = document.getElementById('cart-section')
                cartEl?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              🛒 Cart ({cart.length})
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-yellow-100 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Discover Timeless Elegance
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Handcrafted luxury jewelry for life's special moments
          </p>
          <button
            onClick={() => {
              const productsEl = document.getElementById('products-section')
              productsEl?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
          >
            Shop Collection
          </button>
        </div>
      </section>

      {/* Category Filter */}
      <section id="products-section" className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className="h-64 bg-gray-200 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-yellow-600 font-semibold mb-2">
                  {product.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">
                    ${product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping Cart */}
      <section id="cart-section" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h2>

          {cart.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <p className="text-xl text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-8">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-4 border-b border-gray-200"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xl font-bold text-gray-900">
                      ${item.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-600 hover:text-red-800 font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="mt-8 flex justify-between items-center">
                <div>
                  <p className="text-gray-600">Total Items: {cart.length}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    Total: ${totalPrice.toLocaleString()}
                  </p>
                </div>
                <button className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Luxe Jewelry</h3>
              <p className="text-gray-400">
                Premium fine jewelry crafted with excellence since 2024
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns</li>
                <li>Size Guide</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Our Story</li>
                <li>Craftsmanship</li>
                <li>Certifications</li>
                <li>Sustainability</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Luxe Jewelry. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
