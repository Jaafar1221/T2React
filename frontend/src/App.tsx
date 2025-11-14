import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/organisms/Header';
import FloatingCtaBar from './components/organisms/FloatingCtaBar';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import BookingPage from './pages/BookingPage';
import { BusinessInfo } from './types';
import { businessApi } from './api/services';

/**
 * Main App Component
 *
 * Sets up routing and global layout structure.
 */
function App() {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);

  useEffect(() => {
    loadBusinessInfo();
  }, []);

  const loadBusinessInfo = async () => {
    try {
      const data = await businessApi.getInfo();
      setBusinessInfo(data);
    } catch (err) {
      console.error('Failed to load business info:', err);
    }
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header businessInfo={businessInfo || undefined} />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<HomePage businessInfo={businessInfo} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/book" element={<BookingPage />} />
          </Routes>
        </main>
        {businessInfo?.phone && <FloatingCtaBar phone={businessInfo.phone} />}
      </div>
    </Router>
  );
}

export default App;
