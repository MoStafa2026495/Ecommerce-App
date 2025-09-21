'use client'
import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Toast from '@/componenets/Toast/Toast'

export default function BrandPage() {
  const params = useParams()
  const brandId = params.id as string
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [sortBy, setSortBy] = useState('name')

  // Brand data - should match the brands in the main brands page
  const brands = {
    '1': { name: 'FreshMart', logo: 'fas fa-leaf', description: 'Premium organic products', rating: 4.8 },
    '2': { name: 'OrganicPlus', logo: 'fas fa-seedling', description: 'Certified organic foods', rating: 4.7 },
    '3': { name: 'PureFresh', logo: 'fas fa-apple-alt', description: 'Farm-to-table freshness', rating: 4.9 },
    '4': { name: 'GreenChoice', logo: 'fas fa-tree', description: 'Sustainable and eco-friendly', rating: 4.6 },
    '5': { name: 'NaturalBest', logo: 'fas fa-spa', description: 'Natural and healthy options', rating: 4.8 },
    '6': { name: 'FarmFresh', logo: 'fas fa-tractor', description: 'Direct from local farms', rating: 4.7 },
    '7': { name: 'HealthyLife', logo: 'fas fa-heart', description: 'Promoting healthy lifestyle', rating: 4.5 },
    '8': { name: 'EcoFriendly', logo: 'fas fa-recycle', description: 'Environmentally conscious products', rating: 4.6 },
    '9': { name: 'PureMilk', logo: 'fas fa-glass-whiskey', description: 'Fresh dairy products', rating: 4.9 },
    '10': { name: 'GoldenGrain', logo: 'fas fa-wheat', description: 'Premium grains and cereals', rating: 4.4 },
    '11': { name: 'SeaFresh', logo: 'fas fa-fish', description: 'Fresh seafood and fish', rating: 4.7 },
    '12': { name: 'SweetTreats', logo: 'fas fa-cookie', description: 'Delicious snacks and treats', rating: 4.3 }
  }

  // Products data organized by brand
  const allProducts = {
    '1': [ // FreshMart
      { id: 1001, name: 'FreshMart Organic Apples', price: 5.99, originalPrice: 7.99, rating: 4.8, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop&crop=center' },
      { id: 1002, name: 'FreshMart Premium Bananas', price: 3.49, originalPrice: 4.49, rating: 4.7, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop&crop=center' },
      { id: 1003, name: 'FreshMart Fresh Milk', price: 4.49, originalPrice: 5.99, rating: 4.9, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop&crop=center' },
      { id: 1004, name: 'FreshMart Whole Grain Bread', price: 3.99, originalPrice: 5.49, rating: 4.5, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop&crop=center' }
    ],
    '2': [ // OrganicPlus
      { id: 2001, name: 'OrganicPlus Carrots', price: 4.99, originalPrice: 6.49, rating: 4.6, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop&crop=center' },
      { id: 2002, name: 'OrganicPlus Spinach', price: 3.99, originalPrice: 5.49, rating: 4.8, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop&crop=center' },
      { id: 2003, name: 'OrganicPlus Greek Yogurt', price: 6.99, originalPrice: 8.99, rating: 4.7, discount: '22% OFF', inStock: false, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&crop=center' }
    ],
    '3': [ // PureFresh
      { id: 3001, name: 'PureFresh Strawberries', price: 7.99, originalPrice: 9.99, rating: 4.9, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop&crop=center' },
      { id: 3002, name: 'PureFresh Orange Juice', price: 5.49, originalPrice: 6.99, rating: 4.8, discount: '21% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=300&fit=crop&crop=center' },
      { id: 3003, name: 'PureFresh Salmon', price: 18.99, originalPrice: 22.99, rating: 4.9, discount: '17% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=300&fit=crop&crop=center' }
    ],
    '4': [ // GreenChoice
      { id: 4001, name: 'GreenChoice Mixed Nuts', price: 9.99, originalPrice: 12.99, rating: 4.5, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop&crop=center' },
      { id: 4002, name: 'GreenChoice Eco Detergent', price: 8.99, originalPrice: 11.99, rating: 4.6, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=300&h=300&fit=crop&crop=center' }
    ],
    '5': [ // NaturalBest
      { id: 5001, name: 'NaturalBest Honey', price: 12.99, originalPrice: 15.99, rating: 4.8, discount: '19% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&h=300&fit=crop&crop=center' },
      { id: 5002, name: 'NaturalBest Green Tea', price: 8.99, originalPrice: 11.99, rating: 4.7, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop&crop=center' }
    ],
    '6': [ // FarmFresh
      { id: 6001, name: 'FarmFresh Chicken Breast', price: 14.99, originalPrice: 18.99, rating: 4.7, discount: '21% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop&crop=center' },
      { id: 6002, name: 'FarmFresh Free-Range Eggs', price: 5.99, originalPrice: 7.49, rating: 4.8, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop&crop=center' }
    ],
    '7': [ // HealthyLife
      { id: 7001, name: 'HealthyLife Protein Bars', price: 15.99, originalPrice: 19.99, rating: 4.4, discount: '20% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center' },
      { id: 7002, name: 'HealthyLife Vitamin Water', price: 3.99, originalPrice: 5.49, rating: 4.3, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop&crop=center' }
    ],
    '8': [ // EcoFriendly
      { id: 8001, name: 'EcoFriendly Paper Towels', price: 7.99, originalPrice: 10.99, rating: 4.5, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center' },
      { id: 8002, name: 'EcoFriendly Bamboo Plates', price: 12.99, originalPrice: 16.99, rating: 4.6, discount: '24% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=300&fit=crop&crop=center' }
    ],
    '9': [ // PureMilk
      { id: 9001, name: 'PureMilk Organic Milk', price: 4.99, originalPrice: 6.49, rating: 4.9, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop&crop=center' },
      { id: 9002, name: 'PureMilk Greek Yogurt', price: 5.99, originalPrice: 7.99, rating: 4.8, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop&crop=center' },
      { id: 9003, name: 'PureMilk Cheese Selection', price: 8.99, originalPrice: 11.99, rating: 4.7, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop&crop=center' }
    ],
    '10': [ // GoldenGrain
      { id: 10001, name: 'GoldenGrain Premium Rice', price: 6.99, originalPrice: 8.99, rating: 4.4, discount: '22% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop&crop=center' },
      { id: 10002, name: 'GoldenGrain Whole Wheat Flour', price: 4.99, originalPrice: 6.49, rating: 4.5, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop&crop=center' },
      { id: 10003, name: 'GoldenGrain Oats', price: 5.49, originalPrice: 7.99, rating: 4.3, discount: '31% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center' }
    ],
    '11': [ // SeaFresh
      { id: 11001, name: 'SeaFresh Salmon Fillet', price: 16.99, originalPrice: 21.99, rating: 4.7, discount: '23% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=300&fit=crop&crop=center' },
      { id: 11002, name: 'SeaFresh Tuna Steak', price: 14.99, originalPrice: 18.99, rating: 4.8, discount: '21% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=300&h=300&fit=crop&crop=center' },
      { id: 11003, name: 'SeaFresh Shrimp', price: 12.99, originalPrice: 15.99, rating: 4.6, discount: '19% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=300&h=300&fit=crop&crop=center' }
    ],
    '12': [ // SweetTreats
      { id: 12001, name: 'SweetTreats Chocolate Cookies', price: 4.99, originalPrice: 6.99, rating: 4.3, discount: '29% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop&crop=center' },
      { id: 12002, name: 'SweetTreats Caramel Popcorn', price: 3.99, originalPrice: 5.49, rating: 4.2, discount: '27% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center' },
      { id: 12003, name: 'SweetTreats Gourmet Candies', price: 8.99, originalPrice: 11.99, rating: 4.4, discount: '25% OFF', inStock: true, image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300&h=300&fit=crop&crop=center' }
    ]
  }

  const currentBrand = brands[brandId as keyof typeof brands]
  const products = allProducts[brandId as keyof typeof allProducts] || []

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
    });
    setToastMessage(`${product.name} added to cart!`);
    setShowToast(true);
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

  if (!currentBrand) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2>Brand Not Found</h2>
          <p className="text-muted">The brand you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/brands" className="btn btn-primary">
            Back to Brands
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      {/* Brand Header */}
      <div className="row align-items-center mb-4">
        <div className="col">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/brands">Brands</Link>
              </li>
              <li className="breadcrumb-item active">{currentBrand.name}</li>
            </ol>
          </nav>
          
          <div className="d-flex align-items-center mb-3">
            <div className="bg-white rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center me-3" 
                 style={{width: '80px', height: '80px'}}>
              <i className={`${currentBrand.logo} fa-3x text-primary`}></i>
            </div>
            <div>
              <h1 className="mb-1">{currentBrand.name}</h1>
              <p className="text-muted mb-2">{currentBrand.description}</p>
              <div className="d-flex align-items-center">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fas fa-star ${i < Math.floor(currentBrand.rating) ? 'text-warning' : 'text-muted'}`}></i>
                ))}
                <small className="text-muted ms-2">({currentBrand.rating}) • {products.length} products</small>
              </div>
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
          <p className="text-muted">Check back later for new products from this brand.</p>
          <Link href="/brands" className="btn btn-primary">
            Browse Other Brands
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
