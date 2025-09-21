'use client'
import React from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'

export default function Navbar() {
  const { getCartItemsCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  // Handle loading state
  if (typeof window === 'undefined') {
    return (
      <div className="bg-dark text-white py-2">
        <div className="container">
          <div className="row">
            <div className="col-12 text-end">
              <span>Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Top Header */}
      <div className="bg-dark text-white py-2">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <span className="me-3">
                <i className="fas fa-phone me-2"></i>
                +20 123 456 789
              </span>
              <span>
                <i className="fas fa-envelope me-2"></i>
                info@ecommerce.com
              </span>
            </div>
            <div className="col-md-6 text-end">
              {isAuthenticated ? (
                <>
                  <span className="me-3">
                    <i className="fas fa-user me-2"></i>
                    Welcome, {user?.firstName}
                  </span>
                  <Link href="/account" className="text-white text-decoration-none me-3">
                    <i className="fas fa-cog me-2"></i>
                    Account
                  </Link>
                  <button 
                    className="btn btn-link text-white text-decoration-none p-0"
                    onClick={(e) => {
                      e.preventDefault();
                      try {
                        logout();
                      } catch (error) {
                        console.error('Logout error:', error);
                      }
                    }}
                  >
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-white text-decoration-none me-3">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Login
                  </Link>
                  <Link href="/register" className="text-white text-decoration-none">
                    <i className="fas fa-user-plus me-2"></i>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3 text-primary" href="/">
            FreshCart
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link className="nav-link fw-semibold" href="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" href="/products">Products</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" href="/categories">Categories</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold" href="/brands">Brands</Link>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <div className="position-relative me-3">
                <input 
                  type="search" 
                  className="form-control" 
                  placeholder="Search products..."
                  style={{width: '250px'}}
                />
                <button className="btn btn-outline-secondary position-absolute top-0 end-0 h-100">
                  <i className="fas fa-search"></i>
                </button>
              </div>
              
              <Link href="/cart" className="btn btn-outline-primary position-relative me-2">
                <i className="fas fa-shopping-cart"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {getCartItemsCount()}
                </span>
              </Link>
              
              <Link href="/wishlist" className="btn btn-outline-secondary">
                <i className="fas fa-heart"></i>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
