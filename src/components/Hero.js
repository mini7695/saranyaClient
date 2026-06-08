import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import defaultBgImage from '../images/photo/bharatanatyam_hero.png';
import { API_BASE_URL } from '../config';

const Hero = () => {
  const [heroData, setHeroData] = useState({
    title: 'The Essence of Bharatanatyam',
    subtitle: 'Embrace the Divine Art',
    description: "Discover the grace, rhythm, and storytelling of India's oldest classical dance form. Join us on a journey of rhythm, expression, and spiritual awakening.",
    imageUrl: defaultBgImage,
  });

  useEffect(() => {
    const fetchHeroContent = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/home/content`);
        const data = await res.json();
        const contentList = data.data || [];
        const heroItem = contentList.find(item => item.section === 'hero');
        
        if (heroItem) {
          setHeroData({
            title: heroItem.title || heroData.title,
            subtitle: heroItem.subtitle || heroData.subtitle,
            description: heroItem.description || heroData.description,
            imageUrl: heroItem.imageUrl ? `${API_BASE_URL}${heroItem.imageUrl}` : defaultBgImage,
          });
        }
      } catch (err) {
        console.error('Failed to fetch hero content:', err);
      }
    };
    fetchHeroContent();
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">

      {/* Photographic Background with slow zoom effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <img
          src={heroData.imageUrl}
          alt="Bharatanatyam Performance"
          className="w-full h-full object-cover opacity-80 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          style={{ animation: 'zoomInOut 20s infinite alternate ease-in-out' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative mt-16 sm:mt-20">
        <div className="max-w-3xl opacity-0 animate-fade-in mx-auto md:mx-0">
          <h2 className="text-secondary font-sans uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm md:text-base mb-3 sm:mb-4 flex items-center gap-4">
            <span className="w-12 h-px bg-secondary hidden sm:block"></span>
            {heroData.subtitle}
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif mb-4 sm:mb-6 leading-tight drop-shadow-lg" dangerouslySetInnerHTML={{ __html: heroData.title }}>
          </h1>
          <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-8 sm:mb-10 max-w-xl mx-auto md:mx-0 font-light leading-relaxed drop-shadow-md">
            {heroData.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
            <Link to="/about" className="btn-primary text-center w-full sm:w-auto hover:scale-105 transform transition-transform border-2 border-primary">Discover More</Link>
            <Link to="/classes" className="btn-outline text-white border-2 border-secondary hover:bg-secondary hover:text-dark text-center w-full sm:w-auto hover:scale-105 transform transition-transform shadow-lg bg-black/30 backdrop-blur-sm">Join Classes</Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="text-white opacity-70 hover:opacity-100 transition-opacity p-2 block">
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
