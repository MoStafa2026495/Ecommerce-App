'use client'
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export interface WishlistItem {
  id: number
  name: string
  price: number
  originalPrice?: number
  image?: string
  category?: string
  rating?: number
}

interface WishlistContextType {
  wishlistItems: WishlistItem[]
  addToWishlist: (product: WishlistItem) => void
  removeFromWishlist: (id: number) => void
  isInWishlist: (id: number) => boolean
  clearWishlist: () => void
  getWishlistCount: () => number
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}

interface WishlistProviderProps {
  children: ReactNode
}

// Key for localStorage
const WISHLIST_STORAGE_KEY = 'ecommerce_wishlist_items';

export const WishlistProvider: React.FC<WishlistProviderProps> = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
    // Initialize state with data from localStorage if available
    if (typeof window !== 'undefined') {
      try {
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        return savedWishlist ? JSON.parse(savedWishlist) : [];
      } catch (error) {
        console.error('Failed to parse wishlist items from localStorage', error);
        return [];
      }
    }
    return [];
  });

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
      } catch (error) {
        console.error('Failed to save wishlist to localStorage', error);
      }
    }
  }, [wishlistItems]);

  const addToWishlist = (product: WishlistItem) => {
    setWishlistItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (!existingItem) {
        return [...prevItems, product]
      }
      return prevItems
    })
  }

  const removeFromWishlist = (id: number) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  const isInWishlist = (id: number) => {
    return wishlistItems.some(item => item.id === id)
  }

  const clearWishlist = () => {
    setWishlistItems([])
  }

  const getWishlistCount = () => {
    return wishlistItems.length
  }

  const value: WishlistContextType = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    getWishlistCount
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}
