'use client'
import React from 'react'

export default function Services() {
  const services = [
    {
      id: 1,
      icon: 'fas fa-shipping-fast',
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50',
      color: 'text-primary'
    },
    {
      id: 2,
      icon: 'fas fa-undo-alt',
      title: 'Easy Returns',
      description: '30-day return policy',
      color: 'text-success'
    },
    {
      id: 3,
      icon: 'fas fa-headset',
      title: '24/7 Support',
      description: 'Customer support available 24/7',
      color: 'text-info'
    },
    {
      id: 4,
      icon: 'fas fa-shield-alt',
      title: 'Secure Payment',
      description: '100% secure payment processing',
      color: 'text-warning'
    }
  ]

  return (
    <section className="py-5 bg-primary text-white">
      <div className="container">
        <div className="row g-4">
          {services.map((service) => (
            <div key={service.id} className="col-lg-3 col-md-6">
              <div className="text-center">
                <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{width: '80px', height: '80px'}}>
                  <i className={`${service.icon} fa-2x ${service.color}`}></i>
                </div>
                <h5 className="fw-semibold">{service.title}</h5>
                <p className="text-white-50">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
