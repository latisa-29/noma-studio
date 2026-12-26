import { useState } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import BestSellingProductsSection from './components/BestSellingProductsSection'
import BrandStorySection from './components/BrandStorySection'
import CategorySection from './components/CategorySection'
import FeaturedProductsSection from './components/FeaturedProductsSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import NewsletterSection from './components/NewsletterSection'
import PromoBanner from './components/PromoBanner'

function App() {
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = () => {
    setCartCount((count) => count + 1)
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar cartCount={cartCount} />
      <main id="home">
        <HeroSection />
        <CategorySection />
        <FeaturedProductsSection onAddToCart={handleAddToCart} />
        <PromoBanner />
        <BestSellingProductsSection onAddToCart={handleAddToCart} />
        <BrandStorySection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}

export default App
