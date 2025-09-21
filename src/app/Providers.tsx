'use client'

import { CartProvider } from "@/contexts/CartContext"
import { WishlistProvider } from "@/contexts/WishlistContext"
import { AuthProvider } from "@/contexts/AuthContext"
import { useEffect, useState, Suspense } from 'react'
import dynamic from 'next/dynamic'

// Lazy load ErrorBoundary since it's only needed for client-side
const ErrorBoundary = dynamic(
  () => import('@/components/ErrorBoundary'),
  { ssr: false }
)

// Loading fallback component
const LoadingFallback = () => (
  <div className="d-flex justify-content-center align-items-center vh-100">
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
)

export function Providers({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false)

  // Ensure we're on the client before rendering providers
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render anything until we're on the client
  if (!isMounted) {
    return <LoadingFallback />
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </Suspense>
    </ErrorBoundary>
  )
}
