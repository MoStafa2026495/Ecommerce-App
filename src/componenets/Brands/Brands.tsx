'use client'
import React from 'react'
import Link from 'next/link'

export default function Brands() {
  const brands = [
    { id: 1, name: 'FreshMart', logo: 'fas fa-leaf' },
    { id: 2, name: 'OrganicPlus', logo: 'fas fa-seedling' },
    { id: 3, name: 'PureFresh', logo: 'fas fa-apple-alt' },
    { id: 4, name: 'GreenChoice', logo: 'fas fa-tree' },
    { id: 5, name: 'NaturalBest', logo: 'fas fa-spa' },
    { id: 6, name: 'FarmFresh', logo: 'fas fa-tractor' },
    { id: 7, name: 'HealthyLife', logo: 'fas fa-heart' },
    { id: 8, name: 'EcoFriendly', logo: 'fas fa-recycle' }
  ]

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Popular Brands</h2>
          <p className="lead text-muted">Shop from your favorite brands</p>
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
                    <p className="card-text text-muted small">Explore products</p>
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
