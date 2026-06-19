import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../images/photo/bharatanatyam_logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path ? "text-primary border-b-2 border-primary" : "text-dark hover:text-primary";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-2 shadow-sm' : 'bg-white/80 backdrop-blur-md py-3'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
          <img src={logo} alt="Natyakala Logo" className="h-10 md:h-14 w-auto object-contain rounded-sm shadow-sm border border-gray-100/20" />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 items-center font-sans">
          <Link to="/" className={`nav-link pb-1 uppercase tracking-widest text-xs font-semibold ${isActive('/')}`}>Home</Link>
          <Link to="/about" className={`nav-link pb-1 uppercase tracking-widest text-xs font-semibold ${isActive('/about')}`}>About</Link>
          <Link to="/gallery" className={`nav-link pb-1 uppercase tracking-widest text-xs font-semibold ${isActive('/gallery')}`}>Gallery</Link>
          <Link to="/classes" className={`nav-link pb-1 uppercase tracking-widest text-xs font-semibold ${isActive('/classes')}`}>Classes</Link>
          <Link to="/contact" className="btn-primary py-3 px-8 text-xs bg-dark hover:bg-primary transition-colors duration-500">Inquire Now</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-dark focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav absolute w-full left-0 top-full flex flex-col items-center py-8 space-y-6 shadow-2xl border-t border-gray-100 bg-white">
          <Link to="/" className="nav-link font-bold tracking-widest" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="nav-link font-bold tracking-widest" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/gallery" className="nav-link font-bold tracking-widest" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
          <Link to="/classes" className="nav-link font-bold tracking-widest" onClick={() => setMobileMenuOpen(false)}>Classes</Link>
          <Link to="/contact" className="btn-primary py-3 px-8 text-xs bg-dark hover:bg-primary transition-colors duration-500 mt-4" onClick={() => setMobileMenuOpen(false)}>Inquire Now</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
