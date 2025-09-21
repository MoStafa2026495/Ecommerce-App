'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCart } from '@/contexts/CartContext'

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  category?: string;
  rating?: number;
}

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleMoveToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      originalPrice: item.originalPrice,
      image: item.image,
      category: item.category
    })
    removeFromWishlist(item.id)
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">My Wishlist</h1>
      
      {wishlistItems.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-heart fa-5x text-muted mb-4"></i>
          <h3>Your wishlist is empty</h3>
          <p className="text-muted mb-4">Add some products to your wishlist</p>
          <Link href="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistItems.map((item: WishlistItem) => (
            <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
              <div className="card h-100 shadow-sm border-0 product-card">
                <div className="position-relative">
                  <div className="card-img-top" style={{height: '250px', overflow: 'hidden'}}>
                    {item.image ? (
                      <Image 
                        src={item.image} 
                        alt={item.name}
                        width={300}
                        height={250}
                        className="w-100 h-100"
                        style={{objectFit: 'cover'}}
                      />
                    ) : (
                      <div className="bg-light d-flex align-items-center justify-content-center w-100 h-100">
                        <i className="fas fa-image text-muted fa-3x"></i>
                      </div>
                    )}
                  </div>
                  <div className="position-absolute top-0 end-0 m-2">
                    <button 
                      className="btn btn-danger btn-sm rounded-circle"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                </div>
                
                <div className="card-body">
                  <h6 className="card-title fw-semibold">{item.name}</h6>
                  
                  {item.rating && (
                    <div className="mb-2">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(item.rating || 0) ? 'text-warning' : 'text-muted'}`}></i>
                      ))}
                      <small className="text-muted ms-1">({item.rating?.toFixed(1)})</small>
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <span className="h5 text-primary fw-bold">${item.price}</span>
                    {item.originalPrice && (
                      <small className="text-muted text-decoration-line-through ms-2">
                        ${item.originalPrice}
                      </small>
                    )}
                  </div>
                  
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleMoveToCart(item)}
                    >
                      <i className="fas fa-shopping-cart me-2"></i>
                      Move to Cart
                    </button>
                    <button 
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <i className="fas fa-trash me-2"></i>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
