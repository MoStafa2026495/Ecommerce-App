'use client'
import React from 'react'
import Link from 'next/link'

export default function OrderSuccessPage() {
  const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase()

  return (
    <div className="container py-5">
      <div className="text-center">
        <div className="mb-4">
          <i className="fas fa-check-circle text-success" style={{fontSize: '5rem'}}></i>
        </div>
        
        <h1 className="display-4 text-success mb-3">Order Successful!</h1>
        <p className="lead mb-4">Thank you for your purchase. Your order has been placed successfully.</p>
        
        <div className="card mx-auto mb-4" style={{maxWidth: '500px'}}>
          <div className="card-body">
            <h5 className="card-title">Order Details</h5>
            <div className="row text-start">
              <div className="col-6">
                <strong>Order Number:</strong>
              </div>
              <div className="col-6">
                #{orderNumber}
              </div>
              <div className="col-6">
                <strong>Order Date:</strong>
              </div>
              <div className="col-6">
                {new Date().toLocaleDateString()}
              </div>
              <div className="col-6">
                <strong>Status:</strong>
              </div>
              <div className="col-6">
                <span className="badge bg-success">Confirmed</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="alert alert-info mx-auto" style={{maxWidth: '600px'}}>
          <i className="fas fa-info-circle me-2"></i>
          You will receive an email confirmation shortly with your order details and tracking information.
        </div>
        
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link href="/products" className="btn btn-primary">
            <i className="fas fa-shopping-bag me-2"></i>
            Continue Shopping
          </Link>
          <Link href="/" className="btn btn-outline-primary">
            <i className="fas fa-home me-2"></i>
            Back to Home
          </Link>
        </div>
        
        <div className="mt-5">
          <h4>What&apos;s Next?</h4>
          <div className="row mt-4">
            <div className="col-md-4">
              <div className="text-center">
                <i className="fas fa-box text-primary fa-2x mb-3"></i>
                <h6>Order Processing</h6>
                <p className="text-muted small">We&apos;ll prepare your order for shipment</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <i className="fas fa-truck text-primary fa-2x mb-3"></i>
                <h6>Shipping</h6>
                <p className="text-muted small">Your order will be shipped within 1-2 business days</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <i className="fas fa-home text-primary fa-2x mb-3"></i>
                <h6>Delivery</h6>
                <p className="text-muted small">Delivered to your doorstep in 3-5 business days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
