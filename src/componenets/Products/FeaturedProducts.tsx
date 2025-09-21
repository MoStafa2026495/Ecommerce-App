'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Toast, { ToastType } from '@/componenets/Toast/Toast'
import { getFeaturedProducts } from '@/data/products'
import { Product } from '@/types/product'

export default function FeaturedProducts() {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<ToastType>('success')

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image
    })
    setToastMessage(`${product.name} added to cart!`)
    setToastType('success')
    setShowToast(true)
  }

  const handleWishlistToggle = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      setToastMessage(`${product.name} removed from wishlist!`)
      setToastMessage(`${product.name} removed from wishlist!`)
      setToastType('info')
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        rating: product.rating
      })
      setToastMessage(`${product.name} added to wishlist!`)
      setToastType('success')
    }
    setShowToast(true)
  }
  const products = getFeaturedProducts()

  return (
    <section className="py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="display-5 fw-bold">Featured Products</h2>
            <p className="lead text-muted">Don&apos;t miss our best deals</p>
          </div>
          <Link href="/products" className="btn btn-outline-primary">
            View All Products <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
        
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
              <div className="card h-100 shadow-sm border-0 product-card">
                <div className="position-relative">
                  <div className="card-img-top" style={{height: '250px', overflow: 'hidden', position: 'relative'}}>
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-fit-cover"
                      style={{
                        objectFit: 'cover',
                        maxWidth: '100%',
                        height: '100%'
                      }}
                      unoptimized={process.env.NODE_ENV !== 'production'}
                      priority={false}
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
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAddToCart(product)}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Toast 
        message={toastMessage}
        type={toastType}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </section>
  )
}
