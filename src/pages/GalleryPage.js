import React from 'react';
import Gallery from '../components/Gallery';

const GalleryPage = () => {
  return (
    <div className="animate-fade-in bg-dark min-h-screen">
      <div className="bg-black text-white py-24 text-center relative overflow-hidden" data-aos="fade-in">
        <div className="absolute inset-0 z-0 pattern-overlay opacity-30"></div>
        <h1 className="text-5xl font-serif relative z-10">Visual <span className="text-primary italic">Journey</span></h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light relative z-10">Capturing the grace, discipline, and expressions of our dancers.</p>
      </div>
      <div data-aos="fade-up">
        <Gallery />
      </div>
    </div>
  );
};

export default GalleryPage;
