'use client'
import React from 'react'
import Link from 'next/link'

export default function BrandsPage() {
  const brands = [
    { 
      id: 1, 
      name: 'FreshMart', 
      logo: 'fas fa-leaf',
      description: 'Premium organic products',
      productCount: 156,
      rating: 4.8
    },
    { 
      id: 2, 
      name: 'OrganicPlus', 
      logo: 'fas fa-seedling',
      description: 'Certified organic foods',
      productCount: 89,
      rating: 4.7
    },
    { 
      id: 3, 
      name: 'PureFresh', 
      logo: 'fas fa-apple-alt',
      description: 'Farm-to-table freshness',
      productCount: 134,
      rating: 4.9
    },
    { 
      id: 4, 
      name: 'GreenChoice', 
      logo: 'fas fa-tree',
      description: 'Sustainable and eco-friendly',
      productCount: 78,
      rating: 4.6
    },
    { 
      id: 5, 
      name: 'NaturalBest', 
      logo: 'fas fa-spa',
      description: 'Natural and healthy options',
      productCount: 112,
      rating: 4.8
    },
    { 
      id: 6, 
      name: 'FarmFresh', 
      logo: 'fas fa-tractor',
      description: 'Direct from local farms',
      productCount: 95,
      rating: 4.7
    },
    { 
      id: 7, 
      name: 'HealthyLife', 
      logo: 'fas fa-heart',
      description: 'Promoting healthy lifestyle',
      productCount: 67,
      rating: 4.5
    },
    { 
      id: 8, 
      name: 'EcoFriendly', 
      logo: 'fas fa-recycle',
      description: 'Environmentally conscious products',
      productCount: 43,
      rating: 4.6
    },
    { 
      id: 9, 
      name: 'PureMilk', 
      logo: 'fas fa-glass-whiskey',
      description: 'Fresh dairy products',
      productCount: 29,
      rating: 4.9
    },
    { 
      id: 10, 
      name: 'GoldenGrain', 
      logo: 'fas fa-wheat',
      description: 'Premium grains and cereals',
      productCount: 54,
      rating: 4.4
    },
    { 
      id: 11, 
      name: 'SeaFresh', 
      logo: 'fas fa-fish',
      description: 'Fresh seafood and fish',
      productCount: 38,
      rating: 4.7
    },
    { 
      id: 12, 
      name: 'SweetTreats', 
      logo: 'fas fa-cookie',
      description: 'Delicious snacks and treats',
      productCount: 72,
      rating: 4.3
    }
  ]

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Popular Brands</h1>
        <p className="lead text-muted">Shop from your favorite trusted brands</p>
      </div>
      
      <div className="row g-4">
        {brands.map((brand) => (
          <div key={brand.id} className="col-lg-3 col-md-4 col-sm-6">
            <Link href={`/brands/${brand.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm border-0 brand-card">
                <div className="card-body text-center p-4">
                  <div className="bg-white rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '100px', height: '100px'}}>
                    <i className={`${brand.logo} fa-3x text-primary`}></i>
                  </div>
                  <h5 className="card-title fw-semibold">{brand.name}</h5>
                  <p className="card-text text-muted small mb-2">{brand.description}</p>
                  
                  <div className="mb-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < Math.floor(brand.rating) ? 'text-warning' : 'text-muted'}`}></i>
                    ))}
                    <small className="text-muted ms-1">({brand.rating})</small>
                  </div>
                  
                  <span className="badge bg-primary">{brand.productCount} products</span>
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
