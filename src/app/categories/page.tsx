'use client'
import React from 'react'
import Link from 'next/link'

export default function CategoriesPage() {
  const categories = [
    { 
      id: 1, 
      name: 'Fresh Fruits', 
      icon: 'fas fa-apple-alt', 
      color: 'bg-success',
      description: 'Fresh and organic fruits from local farms',
      productCount: 45
    },
    { 
      id: 2, 
      name: 'Vegetables', 
      icon: 'fas fa-carrot', 
      color: 'bg-warning',
      description: 'Farm-fresh vegetables and leafy greens',
      productCount: 38
    },
    { 
      id: 3, 
      name: 'Dairy Products', 
      icon: 'fas fa-cheese', 
      color: 'bg-info',
      description: 'Fresh milk, cheese, and dairy products',
      productCount: 22
    },
    { 
      id: 4, 
      name: 'Meat & Seafood', 
      icon: 'fas fa-fish', 
      color: 'bg-danger',
      description: 'Premium quality meat and fresh seafood',
      productCount: 31
    },
    { 
      id: 5, 
      name: 'Bakery', 
      icon: 'fas fa-bread-slice', 
      color: 'bg-secondary',
      description: 'Fresh bread, pastries, and baked goods',
      productCount: 18
    },
    { 
      id: 6, 
      name: 'Beverages', 
      icon: 'fas fa-wine-bottle', 
      color: 'bg-primary',
      description: 'Refreshing drinks and beverages',
      productCount: 27
    },
    { 
      id: 7, 
      name: 'Snacks', 
      icon: 'fas fa-cookie-bite', 
      color: 'bg-dark',
      description: 'Healthy snacks and treats',
      productCount: 33
    },
    { 
      id: 8, 
      name: 'Household', 
      icon: 'fas fa-home', 
      color: 'bg-success',
      description: 'Essential household and cleaning items',
      productCount: 41
    },
    { 
      id: 9, 
      name: 'Personal Care', 
      icon: 'fas fa-heart', 
      color: 'bg-pink',
      description: 'Personal care and beauty products',
      productCount: 29
    },
    { 
      id: 10, 
      name: 'Baby Care', 
      icon: 'fas fa-baby', 
      color: 'bg-light',
      description: 'Baby food, diapers, and care products',
      productCount: 15
    },
    { 
      id: 11, 
      name: 'Pet Supplies', 
      icon: 'fas fa-paw', 
      color: 'bg-warning',
      description: 'Food and supplies for your pets',
      productCount: 24
    },
    { 
      id: 12, 
      name: 'Frozen Foods', 
      icon: 'fas fa-snowflake', 
      color: 'bg-info',
      description: 'Frozen meals and ice cream',
      productCount: 19
    }
  ]

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Shop by Category</h1>
        <p className="lead text-muted">Browse our wide range of product categories</p>
      </div>
      
      <div className="row g-4">
        {categories.map((category) => (
          <div key={category.id} className="col-lg-3 col-md-4 col-sm-6">
            <Link href={`/categories/${category.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm border-0 category-card">
                <div className="card-body text-center p-4">
                  <div className={`rounded-circle ${category.color} text-white d-inline-flex align-items-center justify-content-center mb-3`} 
                       style={{width: '80px', height: '80px'}}>
                    <i className={`${category.icon} fa-2x`}></i>
                  </div>
                  <h5 className="card-title fw-semibold">{category.name}</h5>
                  <p className="card-text text-muted small mb-2">{category.description}</p>
                  <span className="badge bg-primary">{category.productCount} products</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-5">
        <Link href="/products" className="btn btn-primary btn-lg">
          View All Products <i className="fas fa-arrow-right ms-2"></i>
        </Link>
      </div>
    </div>
  )
}
