'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { Product } from '@/types/product'
import { getNewArrivals } from '@/data/products'
import Toast from '@/componenets/Toast/Toast'

export default function NewArrivals() {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [showToast, setShowToast] = React.useState(false)
  const [toastMessage, setToastMessage] = React.useState('')

  const products = getNewArrivals()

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
        image: product.image,
        rating: product.rating
      })
      setToastMessage(`${product.name} added to wishlist!`)
    }
    setShowToast(true)
  }

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="display-5 fw-bold">New Arrivals</h2>
            <p className="lead text-muted">Discover our latest products</p>
          </div>
          <Link href="/products?sort=newest" className="btn btn-outline-primary">
            View All New Arrivals <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
        
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
              <div className="card h-100 shadow-sm border-0 product-card">
                <div className="position-relative">
                  <div className="card-img-top" style={{
                    height: '200px', 
                    overflow: 'hidden', 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f8f9fa'
                  }}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={200}
                      height={200}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center'
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZDN0Q4RCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xOCAxMGE0IDQgMCAwIDAtNC00aC0xLjVtLTMuNSA0YTIuNSAyLjUgMCAwIDEtMi41LTIuNW0xMyAwaC0yLjU1Yy0uOTIgMC0xLjgtLjQtMi40LTEuMWwtLjQtLjZjLS42LS43LTEuNS0xLjEtMi40NS0xLjFoLTNhNCA0IDAgMCAwLTQgNHYybTAgNGgxMnY2YTIgMiAwIDAgMS0yIDJoLTExYTIgMiAwIDAgMS0yLTJ2LTZjMC0xLjEuOS0yIDItMmgyem0tNy0yaDRtMC0yaDRtLTEtMnYtNCI+PC9wYXRoPjwvc3ZnPg=';
                        target.style.objectFit = 'contain';
                        target.style.padding = '2rem';
                        target.style.backgroundColor = '#f8f9fa';
                      }}
                    />
                  </div>
                  <span className="position-absolute top-0 start-0 badge bg-success m-2">
                    New
                  </span>
                  {product.discount && (
                    <span className="position-absolute top-0 end-0 badge bg-danger m-2">
                      {product.discount}
                    </span>
                  )}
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
                      <i 
                        key={i} 
                        className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}`}
                      ></i>
                    ))}
                    <small className="text-muted ms-1">({product.rating})</small>
                  </div>
                  
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <span className="h5 text-primary fw-bold">${product.price.toFixed(2)}</span>
                      {product.originalPrice > product.price && (
                        <small className="text-muted text-decoration-line-through ms-2">
                          ${product.originalPrice.toFixed(2)}
                        </small>
                      )}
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
        type="success"
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </section>
  )
}
