'use client'
import React, { useState } from 'react'
// Removed unused Link import
// Removed unused router import
import { useAuth } from '@/contexts/AuthContext'
import Toast from '@/componenets/Toast/Toast'

interface AuthLandingProps {
  onSkip: () => void
}

export default function AuthLanding({ onSkip }: AuthLandingProps) {
  const { login, register } = useAuth()
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')
  const [isLoading, setIsLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success')

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setLoginData(prev => ({ ...prev, [name]: value }))
  }

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setRegisterData(prev => ({ ...prev, [name]: value }))
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const success = await login(loginData.email, loginData.password)
      
      if (success) {
        setToastMessage('Login successful! Welcome back!')
        setToastType('success')
        setShowToast(true)
        
        setTimeout(() => {
          onSkip()
        }, 1500)
      } else {
        setToastMessage('Invalid email or password. Please try again.')
        setToastType('error')
        setShowToast(true)
      }
    } catch {
      setToastMessage('An error occurred. Please try again.')
      setToastType('error')
      setShowToast(true)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (registerData.password !== registerData.confirmPassword) {
      setToastMessage('Passwords do not match!')
      setToastType('error')
      setShowToast(true)
      return
    }

    if (registerData.password.length < 6) {
      setToastMessage('Password must be at least 6 characters long!')
      setToastType('error')
      setShowToast(true)
      return
    }

    setIsLoading(true)

    try {
      // Remove confirmPassword before sending to register
      // Using _ prefix to indicate intentionally unused variable
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...userData } = registerData;
      const success = await register(userData as Omit<typeof registerData, 'confirmPassword'>)
      
      if (success) {
        setToastMessage('Account created successfully! Welcome to FreshCart!')
        setToastType('success')
        setShowToast(true)
        
        setTimeout(() => {
          onSkip()
        }, 1500)
      } else {
        setToastMessage('Email already exists. Please use a different email.')
        setToastType('error')
        setShowToast(true)
      }
    } catch {
      setToastMessage('An error occurred. Please try again.')
      setToastType('error')
      setShowToast(true)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row bg-white rounded-4 shadow-lg overflow-hidden">
              {/* Left Side - Welcome */}
              <div className="col-lg-6 p-5 d-flex flex-column justify-content-center" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <div className="text-white text-center">
                  <h1 className="display-4 fw-bold mb-4">
                    <i className="fas fa-shopping-cart me-3"></i>
                    FreshCart
                  </h1>
                  <p className="lead mb-4">Your Premium Online Shopping Experience</p>
                  <div className="row g-3 mb-4">
                    <div className="col-6">
                      <div className="text-center">
                        <i className="fas fa-truck fa-2x mb-2"></i>
                        <p className="small mb-0">Free Delivery</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <i className="fas fa-shield-alt fa-2x mb-2"></i>
                        <p className="small mb-0">Secure Payment</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <i className="fas fa-leaf fa-2x mb-2"></i>
                        <p className="small mb-0">Fresh Products</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <i className="fas fa-headset fa-2x mb-2"></i>
                        <p className="small mb-0">24/7 Support</p>
                      </div>
                    </div>
                  </div>
                  <button 
                    className="btn btn-outline-light btn-lg"
                    onClick={onSkip}
                  >
                    <i className="fas fa-eye me-2"></i>
                    Browse as Guest
                  </button>
                </div>
              </div>

              {/* Right Side - Auth Forms */}
              <div className="col-lg-6 p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold">Get Started</h2>
                  <p className="text-muted">Join thousands of happy customers</p>
                </div>

                {/* Tab Navigation */}
                <ul className="nav nav-pills nav-fill mb-4">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'login' ? 'active' : ''}`}
                      onClick={() => setActiveTab('login')}
                    >
                      <i className="fas fa-sign-in-alt me-2"></i>Login
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'register' ? 'active' : ''}`}
                      onClick={() => setActiveTab('register')}
                    >
                      <i className="fas fa-user-plus me-2"></i>Register
                    </button>
                  </li>
                </ul>

                {/* Login Form */}
                {activeTab === 'login' && (
                  <form onSubmit={handleLogin}>
                    <div className="mb-3">
                      <label htmlFor="loginEmail" className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        id="loginEmail"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="loginPassword" className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="loginPassword"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                        placeholder="Enter your password"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100 mb-3"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Signing in...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-sign-in-alt me-2"></i>
                          Sign In
                        </>
                      )}
                    </button>

                    <div className="alert alert-info">
                      <small>
                        <strong>Demo Account:</strong><br />
                        Email: demo@example.com<br />
                        Password: demo123
                      </small>
                    </div>
                  </form>
                )}

                {/* Register Form */}
                {activeTab === 'register' && (
                  <form onSubmit={handleRegister}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="firstName" className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          name="firstName"
                          value={registerData.firstName}
                          onChange={handleRegisterChange}
                          required
                          placeholder="First name"
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="lastName" className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-control"
                          id="lastName"
                          name="lastName"
                          value={registerData.lastName}
                          onChange={handleRegisterChange}
                          required
                          placeholder="Last name"
                        />
                      </div>

                      <div className="col-12">
                        <label htmlFor="registerEmail" className="form-label">Email Address</label>
                        <input
                          type="email"
                          className="form-control"
                          id="registerEmail"
                          name="email"
                          value={registerData.email}
                          onChange={handleRegisterChange}
                          required
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="col-12">
                        <label htmlFor="phone" className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          className="form-control"
                          id="phone"
                          name="phone"
                          value={registerData.phone}
                          onChange={handleRegisterChange}
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="registerPassword" className="form-label">Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="registerPassword"
                          name="password"
                          value={registerData.password}
                          onChange={handleRegisterChange}
                          required
                          placeholder="Create password"
                          minLength={6}
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={registerData.confirmPassword}
                          onChange={handleRegisterChange}
                          required
                          placeholder="Confirm password"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100 mt-4"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-user-plus me-2"></i>
                          Create Account
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast
        message={toastMessage}
        type={toastType}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}
