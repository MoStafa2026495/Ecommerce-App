'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { products, categories } from '@/data/products'
import { Product, Category } from '@/types/product'

export default function ProductsPage() {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter((product: Product) => product.category === selectedCategory)

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-3">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Filter Products</h5>
            </div>
            <div className="card-body">
              <h6>Categories</h6>
              <div className="list-group list-group-flush">
                {categories.map((category: Category) => (
                  <button
                    key={category.id}
                    className={`list-group-item list-group-item-action ${
                      selectedCategory === category.id ? 'active' : ''
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
              
              <hr />
              
              <h6>Sort By</h6>
              <select 
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Products ({filteredProducts.length})</h2>
            <div className="btn-group" role="group">
              <button type="button" className="btn btn-outline-secondary active">
                <i className="fas fa-th"></i>
              </button>
              <button type="button" className="btn btn-outline-secondary">
                <i className="fas fa-list"></i>
              </button>
            </div>
          </div>
          
          <div className="row g-4">
            {filteredProducts.map((product: Product) => (
              <div key={product.id} className="col-lg-4 col-md-6">
                <div className="card h-100 shadow-sm border-0 product-card">
                  <div className="position-relative">
                    <div className="card-img-top" style={{height: '250px', overflow: 'hidden'}}>
                      <Image 
                        src={product.image} 
                        alt={product.name}
                        width={300}
                        height={250}
                        className="w-100 h-100"
                        style={{objectFit: 'cover'}}
                      />
                    </div>
                    <span className="position-absolute top-0 start-0 badge bg-danger m-2">
                      {product.discount}
                    </span>
                    <div className="position-absolute top-0 end-0 m-2">
                      <button 
                        className={`btn btn-sm rounded-circle ${isInWishlist(product.id) ? 'btn-danger' : 'btn-light'}`}
                        onClick={() => {
                          if (isInWishlist(product.id)) {
                            removeFromWishlist(product.id)
                          } else {
                            addToWishlist({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              originalPrice: product.originalPrice,
                              category: product.category,
                              rating: product.rating,
                              image: product.image
                            })
                          }
                        }}
                      >
                        <i className={`fas fa-heart ${isInWishlist(product.id) ? 'text-white' : ''}`}></i>
                      </button>
                    </div>
                    {!product.inStock && (
                      <div className="position-absolute top-50 start-50 translate-middle">
                        <span className="badge bg-secondary fs-6">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="card-body">
                    <h6 className="card-title fw-semibold">{product.name}</h6>
                    
                    <div className="mb-2">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-warning' : 'text-muted'}`}></i>
                      ))}
                      <small className="text-muted ms-1">({product.rating})</small>
                    </div>
                    
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <span className="h5 text-primary fw-bold">${product.price}</span>
                        <small className="text-muted text-decoration-line-through ms-2">
                          ${product.originalPrice}
                        </small>
                      </div>
                      <button 
                        className={`btn btn-sm ${product.inStock ? 'btn-primary' : 'btn-secondary'}`}
                        disabled={!product.inStock}
                        onClick={() => product.inStock && addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          category: product.category,
                          image: product.image
                        })}
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
