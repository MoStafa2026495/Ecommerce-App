'use client';
import React, { useState } from 'react';
import Link from 'next/link';
// Removed unused router import
import { FaArrowLeft, FaEnvelope, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

// Mock user database (in a real app, this would be in your database)
const users = [
  { email: 'demo@example.com' },
];

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | '' }>({ text: '', type: '' });
  // Router removed as it's not being used

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setMessage({ text: 'Please enter your email address', type: 'error' });
      return;
    }

    // Simple email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ text: 'Please enter a valid email address', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    setMessage({ text: '', type: '' });

    try {
      // In a real app, you would check if the email exists in your database
      const userExists = users.some(user => user.email === email);
      
      if (!userExists) {
        // For security reasons, we don't reveal if the email exists or not
        // But we still show a success message to prevent email enumeration
        console.log(`Password reset requested for non-existent email: ${email}`);
        setMessage({
          text: 'If an account with that email exists, a password reset link has been sent.',
          type: 'success',
        });
        return;
      }

      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          text: 'If an account with that email exists, a password reset link has been sent.',
          type: 'success',
        });
      } else {
        throw new Error(data.message || 'Failed to send reset link');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setMessage({
        text: error instanceof Error ? error.message : 'An error occurred. Please try again later.',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <Link 
                href="/login" 
                className="text-decoration-none d-inline-flex align-items-center mb-4 text-muted"
              >
                <FaArrowLeft className="me-2" />
                Back to Login
              </Link>
              
              <h2 className="h4 mb-4 fw-bold">Forgot Password</h2>
              
              <p className="text-muted mb-4">
                Enter your email address and we&apos;ll send you a link to reset your password.
              </p>
              
              {message.text && (
                <div 
                  className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} d-flex align-items-center`}
                  role="alert"
                >
                  {message.type === 'success' ? (
                    <FaCheckCircle className="flex-shrink-0 me-2" />
                  ) : (
                    <FaExclamationTriangle className="flex-shrink-0 me-2" />
                  )}
                  <div>{message.text}</div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="email" className="form-label">
                    Email address
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <FaEnvelope />
                    </span>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isSubmitting || message.type === 'success'}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 mb-3"
                  disabled={isSubmitting || message.type === 'success'}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Sending...
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>

                <div className="text-center">
                  <p className="mb-0">
                    Remember your password?{' '}
                    <Link href="/login" className="text-primary text-decoration-none">
                      Login here
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
