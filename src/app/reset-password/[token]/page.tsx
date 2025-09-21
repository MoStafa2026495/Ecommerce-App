'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FaLock, FaCheckCircle, FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState<number>(0);
  const [isValidToken, setIsValidToken] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | '' }>({ text: '', type: '' });
  const [showPassword, setShowPassword] = useState(false);

  // Password strength checker
  const checkPasswordStrength = (pwd: string): number => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (pwd.match(/[a-z]+/)) strength++;
    if (pwd.match(/[A-Z]+/)) strength++;
    if (pwd.match(/[0-9]+/)) strength++;
    if (pwd.match(/[!@#$%^&*(),.?":{}|<>]+/)) strength++;
    return strength;
  };

  // Validate token on component mount
  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setIsValidToken(false);
        setMessage({
          text: 'Invalid or missing reset token',
          type: 'error',
        });
        return;
      }

      try {
        const response = await fetch('/api/auth/validate-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });

        const data = await response.json();
        
        if (response.ok && data.valid) {
          setIsValidToken(true);
        } else {
          setIsValidToken(false);
          setMessage({
            text: data.message || 'Invalid or expired reset link',
            type: 'error',
          });
        }
      } catch (error) {
        console.error('Token validation error:', error);
        setIsValidToken(false);
        setMessage({
          text: 'Failed to validate token. Please try again.',
          type: 'error',
        });
      }
    };

    validateToken();
  }, [token]);

  // Update password strength when password changes
  useEffect(() => {
    setPasswordStrength(checkPasswordStrength(password));
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!password || !confirmPassword) {
      setMessage({
        text: 'Please fill in all fields',
        type: 'error',
      });
      return;
    }

    if (password !== confirmPassword) {
      setMessage({
        text: 'Passwords do not match',
        type: 'error',
      });
      return;
    }

    if (password.length < 8) {
      setMessage({
        text: 'Password must be at least 8 characters long',
        type: 'error',
      });
      return;
    }

    if (passwordStrength < 3) {
      setMessage({
        text: 'Please choose a stronger password (include uppercase, lowercase, numbers, and special characters)',
        type: 'error',
      });
      return;
    }

    setIsSubmitting(true);
    setMessage({ text: '', type: '' });

    try {
      if (!token) {
        throw new Error('Invalid token');
      }

      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          text: 'Your password has been reset successfully! Redirecting to login...',
          type: 'success',
        });
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      } else {
        throw new Error(data.message || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      setMessage({
        text: error instanceof Error ? error.message : 'An error occurred. Please try again.',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (isValidToken === null) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body text-center p-5">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p>Validating your reset link...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Invalid token state
  if (isValidToken === false) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body p-5 text-center">
                <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                     style={{width: '80px', height: '80px'}}>
                  <FaExclamationTriangle size={32} />
                </div>
                <h2 className="h4 mb-3 fw-bold">Invalid or Expired Link</h2>
                <p className="text-muted mb-4">
                  The password reset link is invalid or has expired. Please request a new one.
                </p>
                <Link href="/forgot-password" className="btn btn-primary px-4">
                  Request New Reset Link
                </Link>
                <div className="mt-3">
                  <Link href="/login" className="text-decoration-none">
                    <FaArrowLeft className="me-1" /> Back to Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main reset password form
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
              
              <h2 className="h4 mb-4 fw-bold">Reset Your Password</h2>
              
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

              {message.type !== 'success' && (
                <form onSubmit={handleSubmit} className="mt-4">
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      New Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <FaLock />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        id="password"
                        placeholder="Enter new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        disabled={isSubmitting}
                        autoComplete="new-password"
                      />
                      <button 
                        className="btn btn-outline-secondary" 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isSubmitting}
                      >
                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                    </div>
                    
                    {/* Password strength meter */}
                    {password && (
                      <div className="mt-2">
                        <div className="progress" style={{height: '5px'}}>
                          <div 
                            className={`progress-bar ${passwordStrength < 2 ? 'bg-danger' : passwordStrength < 4 ? 'bg-warning' : 'bg-success'}`}
                            role="progressbar" 
                            style={{width: `${passwordStrength * 20}%`}}
                            aria-valuenow={passwordStrength * 20}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          ></div>
                        </div>
                        <small className="text-muted">
                          {passwordStrength < 2 ? 'Weak' : passwordStrength < 4 ? 'Moderate' : 'Strong'} password
                        </small>
                      </div>
                    )}
                    
                    <div className="form-text">
                      Use at least 8 characters with a mix of letters, numbers & symbols
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm New Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <FaLock />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        id="confirmPassword"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={8}
                        disabled={isSubmitting}
                        autoComplete="new-password"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 mb-3"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Resetting Password...
                      </>
                    ) : (
                      'Reset Password'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
