'use client'
import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Toast from '@/componenets/Toast/Toast'

export default function CategoryPage() {
  const params = useParams()
  const categoryId = params.id as string
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [sortBy, setSortBy] = useState('name')

  // Category data
  const categories = {
    '1': { name: 'Fresh Fruits', icon: 'fas fa-apple-alt', color: 'bg-success' },
    '2': { name: 'Vegetables', icon: 'fas fa-carrot', color: 'bg-warning' },
    '3': { name: 'Dairy Products', icon: 'fas fa-cheese', color: 'bg-info' },
    '4': { name: 'Meat & Seafood', icon: 'fas fa-fish', color: 'bg-danger' },
    '5': { name: 'Bakery', icon: 'fas fa-bread-slice', color: 'bg-secondary' },
    '6': { name: 'Beverages', icon: 'fas fa-wine-bottle', color: 'bg-primary' },
    '7': { name: 'Snacks', icon: 'fas fa-cookie-bite', color: 'bg-dark' },
    '8': { name: 'Household', icon: 'fas fa-home', color: 'bg-success' }
  }

  // Products data organized by category
  const allProducts = {
    '1': [ // Fresh Fruits
      { id: 101, name: 'Fresh Organic Apples', price: 4.99, originalPrice: 6.99, rating: 4.5, discount: '30% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop&crop=center' },
      { id: 102, name: 'Premium Bananas', price: 2.99, originalPrice: 3.99, rating: 4.8, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&crop=center' },
      { id: 103, name: 'Fresh Strawberries', price: 5.99, originalPrice: 7.99, rating: 4.7, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop&crop=center' },
      { id: 104, name: 'Sweet Oranges', price: 3.49, originalPrice: 4.49, rating: 4.6, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=300&fit=crop&crop=center' },
      { id: 105, name: 'Fresh Grapes', price: 6.99, originalPrice: 8.99, rating: 4.4, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300&h=300&fit=crop&crop=center' },
      { id: 106, name: 'Ripe Mangoes', price: 7.99, originalPrice: 9.99, rating: 4.9, discount: '20% OFF', inStock: false, image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&h=300&fit=crop&crop=center' }
    ],
    '2': [ // Vegetables
      { id: 201, name: 'Organic Carrots', price: 3.49, originalPrice: 4.49, rating: 4.6, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop&crop=center' },
      { id: 202, name: 'Fresh Broccoli', price: 4.99, originalPrice: 6.49, rating: 4.3, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=300&fit=crop&crop=center' },
      { id: 203, name: 'Green Spinach', price: 2.99, originalPrice: 3.99, rating: 4.7, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop&crop=center' },
      { id: 204, name: 'Red Bell Peppers', price: 5.49, originalPrice: 6.99, rating: 4.5, discount: '21% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=300&fit=crop&crop=center' }
    ],
    '3': [ // Dairy Products
      { id: 301, name: 'Fresh Milk', price: 3.99, originalPrice: 4.99, rating: 4.9, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop&crop=center' },
      { id: 302, name: 'Premium Cheese', price: 8.99, originalPrice: 11.99, rating: 4.8, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop&crop=center' },
      { id: 303, name: 'Greek Yogurt', price: 5.49, originalPrice: 6.99, rating: 4.6, discount: '21% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&crop=center' },
      { id: 304, name: 'Fresh Butter', price: 4.49, originalPrice: 5.99, rating: 4.4, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop&crop=center' }
    ],
    '4': [ // Meat & Seafood
      { id: 401, name: 'Fresh Salmon', price: 15.99, originalPrice: 19.99, rating: 4.8, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=300&fit=crop&crop=center' },
      { id: 402, name: 'Chicken Breast', price: 12.99, originalPrice: 15.99, rating: 4.7, discount: '19% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop&crop=center' },
      { id: 403, name: 'Ground Beef', price: 9.99, originalPrice: 12.99, rating: 4.5, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1588347818111-c4b8e90c8f8c?w=300&h=300&fit=crop&crop=center' }
    ],
    '5': [ // Bakery
      { id: 501, name: 'Whole Grain Bread', price: 2.49, originalPrice: 3.49, rating: 4.4, discount: '29% OFF', inStock: false, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop&crop=center' },
      { id: 502, name: 'Fresh Croissants', price: 4.99, originalPrice: 6.49, rating: 4.6, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1555507036-ab794f4afe5a?w=300&h=300&fit=crop&crop=center' },
      { id: 503, name: 'Chocolate Muffins', price: 3.99, originalPrice: 5.49, rating: 4.3, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300&h=300&fit=crop&crop=center' }
    ],
    '6': [ // Beverages
      { id: 601, name: 'Fresh Orange Juice', price: 4.49, originalPrice: 5.99, rating: 4.7, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=300&fit=crop&crop=center' },
      { id: 602, name: 'Sparkling Water', price: 2.99, originalPrice: 3.99, rating: 4.5, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop&crop=center' },
      { id: 603, name: 'Green Tea', price: 6.99, originalPrice: 8.99, rating: 4.8, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop&crop=center' }
    ],
    '7': [ // Snacks
      { id: 701, name: 'Mixed Nuts', price: 7.99, originalPrice: 9.99, rating: 4.6, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop&crop=center' },
      { id: 702, name: 'Protein Bars', price: 12.99, originalPrice: 15.99, rating: 4.4, discount: '19% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center' },
      { id: 703, name: 'Organic Chips', price: 3.99, originalPrice: 5.49, rating: 4.2, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop&crop=center' }
    ],
    '8': [ // Household
      { id: 801, name: 'Dish Soap', price: 3.49, originalPrice: 4.99, rating: 4.5, discount: '30% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&h=300&fit=crop&crop=center' },
      { id: 802, name: 'Paper Towels', price: 8.99, originalPrice: 11.99, rating: 4.3, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center' },
      { id: 803, name: 'Laundry Detergent', price: 12.99, originalPrice: 16.99, rating: 4.7, discount: '24% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=300&h=300&fit=crop&crop=center' }
    ]
  }

  const currentCategory = categories[categoryId as keyof typeof categories]
  const products = allProducts[categoryId as keyof typeof allProducts] || []

  interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating?: number;
    discount?: string;
    inStock?: boolean;
  }

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image
    })
    setToastMessage(`${product.name} added to cart!`)
    setShowToast(true)
  }

  const handleWishlistToggle = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      setToastMessage(`${product.name} removed from wishlist!`)
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        rating: product.rating,
        image: product.image
      })
      setToastMessage(`${product.name} added to wishlist!`)
    }
    setShowToast(true)
  }

  if (!currentCategory) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2>Category Not Found</h2>
          <p className="text-muted">The category you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/categories" className="btn btn-primary">
            Back to Categories
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      {/* Category Header */}
      <div className="row align-items-center mb-4">
        <div className="col">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/categories">Categories</Link>
              </li>
              <li className="breadcrumb-item active">{currentCategory.name}</li>
            </ol>
          </nav>
          
          <div className="d-flex align-items-center mb-3">
            <div className={`rounded-circle ${currentCategory.color} text-white d-inline-flex align-items-center justify-content-center me-3`} 
                 style={{width: '60px', height: '60px'}}>
              <i className={`${currentCategory.icon} fa-2x`}></i>
            </div>
            <div>
              <h1 className="mb-0">{currentCategory.name}</h1>
              <p className="text-muted mb-0">{products.length} products available</p>
            </div>
          </div>
        </div>
        <div className="col-auto">
          <select 
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-box-open fa-5x text-muted mb-4"></i>
          <h3>No products available</h3>
          <p className="text-muted">Check back later for new products in this category.</p>
          <Link href="/categories" className="btn btn-primary">
            Browse Other Categories
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
              <div className="card h-100 shadow-sm border-0 product-card">
                <div className="position-relative">
                  <div className="card-img-top" style={{height: '250px', overflow: 'hidden'}}>
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      width={300}
                      height={250}
                      className="w-100 h-100"
                      style={{objectFit: 'cover'}}
                    />
                  </div>
                  <span className="position-absolute top-0 start-0 badge bg-danger m-2">
                    {product.discount}
                  </span>
                  <div className="position-absolute top-0 end-0 m-2">
                    <button 
                      className={`btn btn-sm rounded-circle ${isInWishlist(product.id) ? 'btn-danger' : 'btn-light'}`}
                      onClick={() => handleWishlistToggle(product)}
                    >
                      <i className={`fas fa-heart ${isInWishlist(product.id) ? 'text-white' : ''}`}></i>
                    </button>
                  </div>
                  {!product.inStock && (
                    <div className="position-absolute top-50 start-50 translate-middle">
                      <span className="badge bg-secondary fs-6">Out of Stock</span>
                    </div>
                  )}
                </div>
                
                <div className="card-body">
                  <h6 className="card-title fw-semibold">{product.name}</h6>
                  
                  <div className="mb-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}`}></i>
                    ))}
                    <small className="text-muted ms-1">({product.rating})</small>
                  </div>
                  
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <span className="h5 text-primary fw-bold">${product.price}</span>
                      <small className="text-muted text-decoration-line-through ms-2">
                        ${product.originalPrice}
                      </small>
                    </div>
                    <button 
                      className={`btn btn-sm ${product.inStock ? 'btn-primary' : 'btn-secondary'}`}
                      disabled={!product.inStock}
                      onClick={() => product.inStock && handleAddToCart(product)}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Toast
        message={toastMessage}
        type="success"
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}
