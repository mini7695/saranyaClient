import React from 'react';
import About from '../components/About';
import Instructors from '../components/Instructors';
import Testimonials from '../components/Testimonials';

const AboutPage = () => {
  return (
    <div className="animate-fade-in bg-light">
      <div className="bg-dark text-white py-24 text-center relative overflow-hidden" data-aos="fade-in">
        <div className="absolute inset-0 z-0 pattern-overlay opacity-30"></div>
        <h1 className="text-5xl font-serif relative z-10">About <span className="text-primary italic">Us</span></h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light relative z-10">Preserving the timeless tradition of Bharatanatyam through dedication, purity, and devotion.</p>
      </div>
      <div data-aos="fade-up"><About /></div>
      <div data-aos="fade-up"><Instructors /></div>
      <div data-aos="fade-up"><Testimonials /></div>
    </div>
  );
};

export default AboutPage;
