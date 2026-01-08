import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import CourseGrid from './components/CourseGrid';
import About from './components/About';
import CourseDetail from './pages/CourseDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [theme, setTheme] = useState('dark'); // Default to Dark Theme as requested

  useEffect(() => {
    // Enforce dark mode class on body mount
    document.body.classList.add('dark');
    document.body.classList.remove('light');
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    if (theme === 'dark') {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    } else {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className={`app ${theme}`}>
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <Routes>
              <Route path="/" element={
                <>
                  <Hero />
                  <HowItWorks />
                  <About />
                  <CourseGrid />
                </>
              } />
              <Route path="/course/:id" element={<CourseDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
