import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Listings from './pages/Listings';
import Seller from './pages/Seller';
import AboutContact from './pages/AboutContact';
import { AnimatePresence, motion } from 'motion/react';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PageLoader() {
  const { pathname } = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setProgress(30);
    const timer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => setVisible(false), 300);
    }, 400);

    return () => {
      clearTimeout(timer);
      setProgress(0);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <motion.div 
      initial={{ width: '0%' }}
      animate={{ width: `${progress}%` }}
      className="fixed top-0 left-0 h-[2px] bg-gold z-[9999] shadow-[0_0_10px_#c5a059]"
    />
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <PageLoader />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/sell" element={<Seller />} />
              <Route path="/about" element={<AboutContact />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
