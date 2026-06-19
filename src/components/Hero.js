import React from 'react';
import { Link } from 'react-router-dom';
import defaultBgImage from '../images/photo/bharatanatyam_hero.png';

const Hero = () => {
  const heroData = {
    title: 'The Essence of <br/><span class="text-primary italic relative">Bharatanatyam</span>',
    subtitle: 'Embrace the Divine Art',
    description: "Discover the grace, rhythm, and storytelling of India's oldest classical dance form. Join us on a journey of rhythm, expression, and spiritual awakening.",
    imageUrl: defaultBgImage,
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
      {/* Photographic Background with slow zoom effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <img
          src={heroData.imageUrl}
          alt="Bharatanatyam Performance"
          className="w-full h-full object-cover opacity-70 transform scale-105 transition-transform duration-[20s] hover:scale-110 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative mt-16 sm:mt-20">
        <div className="max-w-4xl opacity-0 animate-fade-in mx-auto md:mx-0" data-aos="fade-right" data-aos-duration="1500">
          <div className="flex items-center gap-4 mb-4 sm:mb-6">
            <span className="w-16 sm:w-24 h-px bg-gradient-to-r from-secondary to-transparent"></span>
            <h2 className="text-secondary font-sans uppercase tracking-[0.3em] text-xs sm:text-sm md:text-base font-bold">
              {heroData.subtitle}
            </h2>
          </div>
          
          <h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-serif mb-6 sm:mb-8 leading-[1.1] drop-shadow-2xl" 
            dangerouslySetInnerHTML={{ __html: heroData.title }}
          />
          
          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-10 sm:mb-12 max-w-2xl mx-auto md:mx-0 font-light leading-relaxed drop-shadow-md border-l-4 border-primary/50 pl-6">
            {heroData.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 justify-center md:justify-start">
            <Link 
              to="/about" 
              className="group relative px-8 py-4 bg-primary text-white overflow-hidden rounded-sm text-center font-bold tracking-wider uppercase text-sm transition-all shadow-[0_0_20px_rgba(200,30,50,0.4)] hover:shadow-[0_0_30px_rgba(200,30,50,0.6)] hover:-translate-y-1"
            >
              <div className="absolute inset-0 w-0 bg-white/20 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
              <span className="relative">Discover More</span>
            </Link>
            
            <Link 
              to="/classes" 
              className="group relative px-8 py-4 bg-transparent border border-white/30 text-white overflow-hidden rounded-sm text-center font-bold tracking-wider uppercase text-sm transition-all hover:bg-white/10 backdrop-blur-sm hover:border-white hover:-translate-y-1"
            >
              <div className="absolute inset-0 w-0 bg-secondary/20 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
              <span className="relative flex items-center justify-center gap-2">
                Join Classes
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <Link to="/about" className="flex flex-col items-center justify-center text-white/50 hover:text-white transition-colors p-2">
          <span className="text-xs uppercase tracking-widest mb-2 font-light">Scroll</span>
          <div className="w-8 h-12 rounded-full border border-white/30 flex items-start justify-center p-2 bg-white/5 backdrop-blur-sm">
            <div className="w-1 h-3 bg-secondary rounded-full animate-pulse mt-1"></div>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
