'use client'
import { useEffect } from 'react'

// Type declaration for Bootstrap
import type {} from 'bootstrap'

export default function BootstrapClient() {
  useEffect(() => {
    // Use dynamic import instead of require
    import('bootstrap/dist/js/bootstrap.bundle.min.js')
      .then(() => console.log('Bootstrap JS loaded'))
      .catch(err => console.error('Error loading Bootstrap JS:', err));
  }, [])

  return null
}
