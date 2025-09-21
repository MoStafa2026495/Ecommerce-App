'use client'
import React from 'react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">FreshCart</h5>
            <p className="text-muted">
              Your trusted partner for fresh groceries and household essentials. 
              We deliver quality products right to your doorstep.
            </p>
            <div className="d-flex gap-3">
              <Link href="#" className="text-white">
                <i className="fab fa-facebook-f"></i>
              </Link>
              <Link href="#" className="text-white">
                <i className="fab fa-twitter"></i>
              </Link>
              <Link href="#" className="text-white">
                <i className="fab fa-instagram"></i>
              </Link>
              <Link href="#" className="text-white">
                <i className="fab fa-linkedin-in"></i>
              </Link>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link href="/products" className="text-muted text-decoration-none">Products</Link>
              </li>
              <li className="mb-2">
                <Link href="/categories" className="text-muted text-decoration-none">Categories</Link>
              </li>
              <li className="mb-2">
                <Link href="/brands" className="text-muted text-decoration-none">Brands</Link>
              </li>
              <li className="mb-2">
                <Link href="/about" className="text-muted text-decoration-none">About Us</Link>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold mb-3">Customer Service</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/contact" className="text-muted text-decoration-none">Contact Us</Link>
              </li>
              <li className="mb-2">
                <Link href="/faq" className="text-muted text-decoration-none">FAQ</Link>
              </li>
              <li className="mb-2">
                <Link href="/shipping" className="text-muted text-decoration-none">Shipping Info</Link>
              </li>
              <li className="mb-2">
                <Link href="/returns" className="text-muted text-decoration-none">Returns</Link>
              </li>
              <li className="mb-2">
                <Link href="/support" className="text-muted text-decoration-none">Support</Link>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-semibold mb-3">Contact Info</h6>
            <div className="text-muted">
              <div className="mb-2">
                <i className="fas fa-map-marker-alt me-2"></i>
                123 Fresh Street, City, State 12345
              </div>
              <div className="mb-2">
                <i className="fas fa-phone me-2"></i>
                +20 123 456 789
              </div>
              <div className="mb-2">
                <i className="fas fa-envelope me-2"></i>
                info@freshcart.com
              </div>
              <div className="mb-3">
                <i className="fas fa-clock me-2"></i>
                Mon - Fri: 9:00 AM - 8:00 PM
              </div>
            </div>
            
            <h6 className="fw-semibold mb-3">Newsletter</h6>
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Your email"/>
              <button className="btn btn-primary">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        
        <hr className="my-4"/>
        
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">
              &copy; 2024 FreshCart. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex justify-content-md-end gap-3">
              <Link href="/privacy" className="text-muted text-decoration-none">Privacy Policy</Link>
              <Link href="/terms" className="text-muted text-decoration-none">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
