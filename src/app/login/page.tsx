'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import Toast from '@/componenets/Toast/Toast'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success')
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotLoading, setForgotLoading] = useState(false)

  // Load saved email if "Remember Me" was checked
  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail')
    if (savedEmail) {
      setFormData(prev => ({
        ...prev,
        email: savedEmail,
        rememberMe: true
      }))
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!forgotEmail) {
      setToastMessage('Please enter your email address')
      setToastType('error')
      setShowToast(true)
      return
    }

    setForgotLoading(true)
    try {
      // Simulate API call to send reset password email
      await new Promise(resolve => setTimeout(resolve, 1000))
      setToastMessage('If an account with that email exists, we\'ve sent a password reset link.')
      setToastType('success')
      setShowToast(true)
      setShowForgotPassword(false)
    } catch (error) {
      setToastMessage('Failed to send reset link. Please try again.')
      setToastType('error')
      setShowToast(true)
    } finally {
      setForgotLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const success = await login(formData.email, formData.password, formData.rememberMe)
      
      if (success) {
        // Save email to localStorage if "Remember Me" is checked
        if (formData.rememberMe) {
          localStorage.setItem('rememberedEmail', formData.email)
        } else {
          localStorage.removeItem('rememberedEmail')
        }
        
        setToastMessage('Login successful! Welcome back!')
        setToastType('success')
        setShowToast(true)
        
        setTimeout(() => {
          router.push('/')
        }, 1500)
      } else {
        setToastMessage('Invalid email or password. Please try again.')
        setToastType('error')
        setShowToast(true)
      }
    } catch (error) {
      setToastMessage('An error occurred. Please try again.')
      setToastType('error')
      setShowToast(true)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h2 className="fw-bold">Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your password"
                  />
                </div>

                <div className="mb-3 form-check">
                  <input 
                    type="checkbox" 
                    className="form-check-input" 
                    id="rememberMe" 
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="rememberMe">
                    Remember me
                  </label>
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
                    'Sign In'
                  )}
                </button>

                <div className="text-center mb-3">
                  <button 
                    type="button" 
                    className="btn btn-link text-decoration-none p-0"
                    onClick={() => {
                      setForgotEmail(formData.email)
                      setShowForgotPassword(true)
                    }}
                  >
                    Forgot your password?
                  </button>
                </div>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <Link href="/register" className="text-decoration-none fw-semibold">
                    Sign up here
                  </Link>
                </p>
              </div>

              {showForgotPassword ? (
                <div className="mt-4 p-3 border rounded">
                  <h6 className="mb-3">Reset Password</h6>
                  <form onSubmit={handleForgotPassword}>
                    <div className="mb-3">
                      <label htmlFor="forgotEmail" className="form-label small">Enter your email address</label>
                      <input
                        type="email"
                        className="form-control form-control-sm"
                        id="forgotEmail"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="Your email address"
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <button 
                        type="button" 
                        className="btn btn-sm btn-link text-decoration-none p-0"
                        onClick={() => setShowForgotPassword(false)}
                      >
                        Back to login
                      </button>
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-sm"
                        disabled={forgotLoading}
                      >
                        {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="mt-4">
                  <div className="alert alert-info">
                    <small>
                      <strong>Demo Account:</strong><br />
                      Email: demo@example.com<br />
                      Password: demo123
                    </small>
                  </div>
                </div>
              )}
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
