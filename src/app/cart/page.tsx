'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'

export default function CartPage() {
  const { cartItems, updateQuantity, getCartTotal } = useCart()

  const subtotal = getCartTotal()
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="container py-5">
      <h1 className="mb-4">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-shopping-cart fa-5x text-muted mb-4"></i>
          <h3>Your cart is empty</h3>
          <p className="text-muted mb-4">Add some products to get started</p>
          <Link href="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Cart Items ({cartItems.length})</h5>
              </div>
              <div className="card-body p-0">
                {cartItems.map((item) => (
                  <div key={item.id} className="border-bottom p-4">
                    <div className="row align-items-center">
                      <div className="col-md-2">
                        <div className="rounded" style={{width: '80px', height: '80px', overflow: 'hidden', position: 'relative'}}>
                          <Image 
                            src={item.image || '/images/placeholder-product.jpg'} 
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-fit-cover"
                            style={{
                              objectFit: 'cover',
                              maxWidth: '100%',
                              height: '100%'
                            }}
                            onError={(e) => {
                              // Fallback to a placeholder if the image fails to load
                              const target = e.target as HTMLImageElement;
                              target.onerror = null;
                              target.src = '/images/placeholder-product.jpg';
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-md-4">
                        <h6 className="mb-1">{item.name}</h6>
                        <small className="text-muted">In Stock</small>
                      </div>
                      <div className="col-md-2">
                        <div className="input-group input-group-sm">
                          <button 
                            className="btn btn-outline-secondary"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <i className="fas fa-minus"></i>
                          </button>
                          <input 
                            type="text" 
                            className="form-control text-center" 
                            value={item.quantity}
                            readOnly
                          />
                          <button 
                            className="btn btn-outline-secondary"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <i className="fas fa-plus"></i>
                          </button>
                        </div>
                      </div>
                      <div className="col-md-2">
                        <span className="fw-bold">${item.price}</span>
                      </div>
                      <div className="col-md-2 text-end">
                        <span className="fw-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        <button 
                          className="btn btn-sm btn-outline-danger ms-2"
                          onClick={() => updateQuantity(item.id, 0)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-3">
              <Link href="/products" className="btn btn-outline-primary">
                <i className="fas fa-arrow-left me-2"></i>
                Continue Shopping
              </Link>
            </div>
          </div>
          
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Order Summary</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong>${total.toFixed(2)}</strong>
                </div>
                
                <Link href="/checkout" className="btn btn-primary w-100 mb-2">
                  Proceed to Checkout
                </Link>
                
                <div className="text-center">
                  <small className="text-muted">
                    <i className="fas fa-lock me-1"></i>
                    Secure checkout
                  </small>
                </div>
              </div>
            </div>
            
            <div className="card mt-3">
              <div className="card-body">
                <h6>Promo Code</h6>
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Enter code"/>
                  <button className="btn btn-outline-secondary">Apply</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
