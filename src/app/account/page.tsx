'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Toast from '@/componenets/Toast/Toast'

export default function AccountPage() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth()
  const { getCartItemsCount } = useCart()
  const { getWishlistCount } = useWishlist()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        zipCode: user.zipCode || ''
      })
    }
  }, [isAuthenticated, user, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveProfile = () => {
    updateProfile(formData)
    setIsEditing(false)
    setToastMessage('Profile updated successfully!')
    setShowToast(true)
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-3">
          <div className="card">
            <div className="card-body text-center">
              <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                   style={{width: '80px', height: '80px'}}>
                <i className="fas fa-user fa-2x text-white"></i>
              </div>
              <h5 className="card-title">{user.firstName} {user.lastName}</h5>
              <p className="card-text text-muted">{user.email}</p>
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-body">
              <h6 className="card-title">Quick Stats</h6>
              <div className="d-flex justify-content-between mb-2">
                <span>Cart Items:</span>
                <span className="badge bg-primary">{getCartItemsCount()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Wishlist:</span>
                <span className="badge bg-danger">{getWishlistCount()}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Orders:</span>
                <span className="badge bg-success">0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-9">
          <div className="card">
            <div className="card-header">
              <ul className="nav nav-tabs card-header-tabs">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}
                  >
                    <i className="fas fa-user me-2"></i>Profile
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                  >
                    <i className="fas fa-shopping-bag me-2"></i>Orders
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('settings')}
                  >
                    <i className="fas fa-cog me-2"></i>Settings
                  </button>
                </li>
              </ul>
            </div>

            <div className="card-body">
              {activeTab === 'profile' && (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5>Profile Information</h5>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => setIsEditing(!isEditing)}
                    >
                      <i className={`fas ${isEditing ? 'fa-times' : 'fa-edit'} me-2`}></i>
                      {isEditing ? 'Cancel' : 'Edit'}
                    </button>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Address</label>
                      <input
                        type="text"
                        className="form-control"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">ZIP Code</label>
                      <input
                        type="text"
                        className="form-control"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="mt-3">
                      <button
                        className="btn btn-primary me-2"
                        onClick={handleSaveProfile}
                      >
                        <i className="fas fa-save me-2"></i>Save Changes
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h5 className="mb-4">Order History</h5>
                  <div className="text-center py-5">
                    <i className="fas fa-shopping-bag fa-3x text-muted mb-3"></i>
                    <h6>No orders yet</h6>
                    <p className="text-muted">When you place orders, they will appear here.</p>
                    <Link href="/products" className="btn btn-primary">
                      Start Shopping
                    </Link>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h5 className="mb-4">Account Settings</h5>
                  
                  <div className="card mb-3">
                    <div className="card-body">
                      <h6 className="card-title">Password</h6>
                      <p className="card-text text-muted">Change your account password</p>
                      <button className="btn btn-outline-primary btn-sm">
                        <i className="fas fa-key me-2"></i>Change Password
                      </button>
                    </div>
                  </div>

                  <div className="card mb-3">
                    <div className="card-body">
                      <h6 className="card-title">Notifications</h6>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="emailNotifications" defaultChecked />
                        <label className="form-check-label" htmlFor="emailNotifications">
                          Email notifications
                        </label>
                      </div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="smsNotifications" />
                        <label className="form-check-label" htmlFor="smsNotifications">
                          SMS notifications
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="card border-danger">
                    <div className="card-body">
                      <h6 className="card-title text-danger">Danger Zone</h6>
                      <p className="card-text text-muted">Permanently delete your account and all data</p>
                      <button className="btn btn-outline-danger btn-sm">
                        <i className="fas fa-trash me-2"></i>Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 text-center">
            <button className="btn btn-outline-secondary" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>Sign Out
            </button>
          </div>
        </div>
      </div>

      <Toast
        message={toastMessage}
        type="success"
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}
