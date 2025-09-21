'use client'
import React from 'react'
import Link from 'next/link'

interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export default function Categories() {
  const categories: Category[] = [
    { 
      id: 1, 
      name: 'Fresh Fruits', 
      icon: 'fas fa-apple-alt', 
      color: 'bg-success',
      description: 'Juicy and nutritious fruits from local farms'
    },
    { 
      id: 2, 
      name: 'Vegetables', 
      icon: 'fas fa-carrot', 
      color: 'bg-warning',
      description: 'Fresh and organic vegetables for healthy living'
    },
    { 
      id: 3, 
      name: 'Dairy Products', 
      icon: 'fas fa-cheese', 
      color: 'bg-info',
      description: 'Fresh milk, cheese, and other dairy essentials'
    },
    { 
      id: 4, 
      name: 'Meat & Seafood', 
      icon: 'fas fa-fish', 
      color: 'bg-danger',
      description: 'Premium quality meat and fresh seafood'
    },
    { 
      id: 5, 
      name: 'Bakery', 
      icon: 'fas fa-bread-slice', 
      color: 'bg-secondary',
      description: 'Freshly baked bread and pastries'
    },
    { 
      id: 6, 
      name: 'Beverages', 
      icon: 'fas fa-wine-bottle', 
      color: 'bg-primary',
      description: 'Refreshing drinks for every occasion'
    },
    { 
      id: 7, 
      name: 'Snacks', 
      icon: 'fas fa-cookie-bite', 
      color: 'bg-dark',
      description: 'Delicious snacks for your cravings'
    },
    { 
      id: 8, 
      name: 'Household', 
      icon: 'fas fa-home', 
      color: 'bg-success',
      description: 'Essential items for your home'
    }
  ]

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Shop by Category</h2>
          <p className="lead text-muted">Browse our wide range of product categories</p>
        </div>
        
        <div className="row g-4">
          {categories.map((category) => (
            <div key={category.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <Link href={`/categories/${category.id}`} className="text-decoration-none">
                <div className="card h-100 text-center border-0 shadow-sm category-card hover-shadow">
                  <div className="card-body p-4">
                    <div className={`rounded-circle ${category.color} text-white d-inline-flex align-items-center justify-content-center mb-3 category-icon`} 
                         style={{width: '80px', height: '80px'}}>
                      <i className={`${category.icon} fa-2x`}></i>
                    </div>
                    <h5 className="card-title fw-semibold">{category.name}</h5>
                    <p className="card-text text-muted small">{category.description}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
