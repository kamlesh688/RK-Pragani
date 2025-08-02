import React, { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryGrid from './components/CategoryGrid';
import TodayHighlight from './components/TodayHighlight';
import PopularCarousel from './components/PopularCarousel';
import QuickReorder from './components/QuickReorder';
import HowItWorks from './components/HowItWorks';
import LocalStory from './components/LocalStory';
import Testimonials from './components/Testimonials';
import StoreLocator from './components/StoreLocator';
import SearchPage from './components/SearchPage';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'search'>('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('All Categories');

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage('search');
  };

  const handleCategoryClick = (category: string) => {
    setSearchCategory(category);
    setSearchTerm('');
    setCurrentPage('search');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSearchTerm('');
    setSearchCategory('All Categories');
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <Header 
        onSearch={handleSearch}
        onCategoryClick={handleCategoryClick}
        cartItemCount={3}
      />
      
      {currentPage === 'home' ? (
        <main>
          <HeroBanner />
          <CategoryGrid />
          <TodayHighlight />
          <PopularCarousel />
          <QuickReorder />
          <HowItWorks />
          <LocalStory />
          <Testimonials />
          <StoreLocator />
        </main>
      ) : (
        <SearchPage 
          initialSearchTerm={searchTerm}
          initialCategory={searchCategory}
        />
      )}
      
      <Footer />
      
      {/* Floating Back to Home Button (only on search page) */}
      {currentPage === 'search' && (
        <button
          onClick={handleBackToHome}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 z-50"
        >
          ← Back to Home
        </button>
      )}
    </div>
  );
}

export default App;