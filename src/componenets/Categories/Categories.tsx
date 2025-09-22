'use client'
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchCategories } from '@/lib/api';

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  icon?: string;
  color?: string;
  description?: string;
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
        setLoading(false);
      } catch (err) {
        console.error('Error loading categories:', err);
        setError('Failed to load categories');
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  if (loading) {
    return (
      <div className="container my-5">
        <h2 className="mb-4">Categories</h2>
        <div className="row">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="col-md-3 col-6 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <div className="placeholder-glow">
                    <div className="placeholder bg-secondary" style={{ width: '50px', height: '50px', borderRadius: '50%', margin: '0 auto 10px' }}></div>
                    <h5 className="card-title placeholder-glow">
                      <span className="placeholder col-8"></span>
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  // Fallback categories in case the API doesn't return any data
  const displayCategories = categories.length > 0 ? categories : [
    { 
      _id: '1', 
      name: 'Electronics', 
      slug: 'electronics',
      image: '/images/electronics.jpg',
      icon: 'fas fa-laptop',
      color: 'bg-primary',
      description: 'Latest gadgets and electronics'
    },
    { 
      _id: '2', 
      name: 'Clothing', 
      slug: 'clothing',
      image: '/images/clothing.jpg',
      icon: 'fas fa-tshirt',
      color: 'bg-success',
      description: 'Fashion for everyone'
    },
    { 
      _id: '3', 
      name: 'Home & Living', 
      slug: 'home-living',
      image: '/images/home.jpg',
      icon: 'fas fa-home',
      color: 'bg-warning',
      description: 'Everything for your home'
    },
    { 
      _id: '4', 
      name: 'Beauty', 
      slug: 'beauty',
      image: '/images/beauty.jpg',
      icon: 'fas fa-spa',
      color: 'bg-danger',
      description: 'Beauty and personal care'
    }
  ];

  // Color classes for category cards
  const colorClasses = ['bg-primary', 'bg-success', 'bg-warning', 'bg-danger', 'bg-info', 'bg-secondary', 'bg-dark'];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Shop by Category</h2>
          <p className="lead text-muted">Browse our wide range of product categories</p>
        </div>
        
        <div className="row g-4">
          {displayCategories.map((category, index) => {
            const colorClass = category.color || colorClasses[index % colorClasses.length];
            const icon = category.icon || 'fas fa-box';
            
            return (
              <div key={category._id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <Link href={`/categories/${category.slug || category._id}`} className="text-decoration-none">
                  <div className="card h-100 text-center border-0 shadow-sm category-card hover-shadow">
                    <div className="card-body p-4">
                      <div 
                        className={`rounded-circle ${colorClass} text-white d-inline-flex align-items-center justify-content-center mb-3 category-icon`} 
                        style={{width: '80px', height: '80px'}}
                      >
                        <i className={`${icon} fa-2x`}></i>
                      </div>
                      <h5 className="card-title fw-semibold">{category.name}</h5>
                      {category.description && (
                        <p className="card-text text-muted small">{category.description}</p>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}
