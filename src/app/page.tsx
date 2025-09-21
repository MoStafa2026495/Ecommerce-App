'use client'
import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import AuthLanding from '@/componenets/Auth/AuthLanding'
import Mainslider from "@/componenets/Nav.comps/sliderscomps/Mainslider";
import Categories from "@/componenets/Categories/Categories";
import FeaturedProducts from "@/componenets/Products/FeaturedProducts";
import NewArrivals from "@/componenets/Products/NewArrivals";
import Services from "@/componenets/Services/Services";
import Brands from "@/componenets/Brands/Brands";
import Footer from "@/componenets/Footer/Footer";

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [showAuthLanding, setShowAuthLanding] = useState(true)
  const [hasVisited, setHasVisited] = useState(false)

  useEffect(() => {
    // Check if user has visited before or is authenticated
    const visited = localStorage.getItem('hasVisited')
    if (visited || isAuthenticated) {
      setShowAuthLanding(false)
      setHasVisited(true)
    }
  }, [isAuthenticated])

  const handleSkipAuth = () => {
    localStorage.setItem('hasVisited', 'true')
    setShowAuthLanding(false)
    setHasVisited(true)
  }

  // Show auth landing if user hasn't visited and isn't authenticated
  if (showAuthLanding && !hasVisited && !isAuthenticated) {
    return <AuthLanding onSkip={handleSkipAuth} />
  }

  // Show main website content
  return (
    <div>
      <Mainslider />
      <Categories />
      <FeaturedProducts />
      <NewArrivals />
      <Services />
      <Brands />
      <Footer />
    </div>
  );
}
