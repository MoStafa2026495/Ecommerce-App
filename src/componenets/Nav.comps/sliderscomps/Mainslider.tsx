"use client"
import React from 'react'
import Image from 'next/image';

export default function Mainslider() {
  return (
    <div className="container-fluid p-0">
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3"></button>
        </div>
        
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="position-relative" style={{height: '500px'}}>
              <div className="w-100 h-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <h1 className="display-4 fw-bold text-white mb-4">
                        Fresh Groceries Delivered to Your Door
                      </h1>
                      <p className="lead text-white mb-4">
                        Get the freshest produce, pantry staples, and household essentials delivered right to your doorstep.
                      </p>
                      <button className="btn btn-light btn-lg px-4 py-2">
                        Shop Now <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                    <div className="col-lg-6">
                      <div className="text-center">
                        <i className="fas fa-shopping-basket text-white" style={{fontSize: '200px', opacity: 0.3}}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="carousel-item">
            <div className="position-relative" style={{height: '500px'}}>
              <div className="w-100 h-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <h1 className="display-4 fw-bold text-white mb-4">
                        Premium Quality Products
                      </h1>
                      <p className="lead text-white mb-4">
                        Discover our wide range of premium quality products at unbeatable prices.
                      </p>
                      <button className="btn btn-light btn-lg px-4 py-2">
                        Explore Products <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                    <div className="col-lg-6">
                      <div className="text-center">
                        <i className="fas fa-star text-white" style={{fontSize: '200px', opacity: 0.3}}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="carousel-item">
            <div className="position-relative" style={{height: '500px'}}>
              <div className="w-100 h-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <h1 className="display-4 fw-bold text-white mb-4">
                        Fast & Free Delivery
                      </h1>
                      <p className="lead text-white mb-4">
                        Enjoy fast and free delivery on orders over $50. Same-day delivery available.
                      </p>
                      <button className="btn btn-light btn-lg px-4 py-2">
                        Order Now <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                    <div className="col-lg-6">
                      <div className="text-center">
                        <i className="fas fa-truck text-white" style={{fontSize: '200px', opacity: 0.3}}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="carousel-item">
            <div className="position-relative" style={{height: '500px'}}>
              <div className="w-100 h-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <h1 className="display-4 fw-bold text-white mb-4">
                        New Arrivals!
                      </h1>
                      <p className="lead text-white mb-4">
                        Discover our latest collection of premium products, now with special launch discounts.
                      </p>
                      <div className="d-flex gap-2">
                        <span className="badge bg-white text-success fs-6 mb-3">Fresh Seafood</span>
                        <span className="badge bg-white text-success fs-6 mb-3">Organic Snacks</span>
                        <span className="badge bg-white text-success fs-6 mb-3">Premium Meats</span>
                      </div>
                      <button className="btn btn-light btn-lg px-4 py-2">
                        Shop New Arrivals <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                    <div className="col-lg-6">
                      <div className="position-relative" style={{height: '300px'}}>
                        <div className="position-absolute" style={{top: '20px', left: '20px', zIndex: 2}}>
                          <div className="bg-white p-2 rounded shadow-sm" style={{width: '100px', height: '100px'}}>
                            <div className="w-100 h-100 bg-cover" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=300&fit=crop&crop=center)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
                          </div>
                        </div>
                        <div className="position-absolute" style={{top: '80px', right: '40px', zIndex: 1}}>
                          <div className="bg-white p-2 rounded shadow-sm" style={{width: '120px', height: '120px'}}>
                            <div className="w-100 h-100 bg-cover" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300&h=300&fit=crop&crop=center)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
                          </div>
                        </div>
                        <div className="position-absolute" style={{bottom: '20px', left: '40%', zIndex: 3}}>
                          <div className="bg-white p-2 rounded shadow-sm" style={{width: '130px', height: '130px'}}>
                            <div className="w-100 h-100 bg-cover" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=300&fit=crop&crop=center)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  )
}
