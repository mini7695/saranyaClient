import React from 'react';
import Programs from '../components/Programs';

const ClassesPage = () => {
  return (
    <div className="animate-fade-in bg-light min-h-screen">
      <div className="bg-dark text-white py-24 text-center relative overflow-hidden" data-aos="fade-in">
        <div className="absolute inset-0 z-0 pattern-overlay opacity-30"></div>
        <h1 className="text-5xl font-serif relative z-10">Our <span className="text-primary italic">Classes</span></h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light relative z-10">Structured curriculum designed to transform absolute beginners into accomplished artists.</p>
      </div>
      <div data-aos="fade-up">
        <Programs />
      </div>
    </div>
  );
};

export default ClassesPage;
