import React, { useState, useEffect } from 'react';
import galleryImg1 from '../images/photo/IMG-20230610-WA0001.jpg';
import galleryImg2 from '../images/photo/IMG-20241220-WA0004.jpg';
import galleryImg3 from '../images/photo/SAS_8471.JPG';
import galleryImg4 from '../images/photo/bharatanatyam_hero.png';
import galleryImg5 from '../images/photo/WhatsApp Image 2026-04-05 at 6.18.26 PM.jpeg';
import galleryImg6 from '../images/photo/WhatsApp Image 2026-04-05 at 8.10.16 PM (6).jpeg';
import galleryImg7 from '../images/photo/WhatsApp Image 2026-04-05 at 8.10.16 PM (7).jpeg';
import galleryImg8 from '../images/photo/AIRetouch_20260104_155312102.jpg';
import galleryImg9 from '../images/photo/IMG_1176.jpg';
import galleryImg10 from '../images/photo/backgroundimage.jpeg';

const Gallery = () => {
  const items = [
    { url: galleryImg1, title: "Arangetram" },
    { url: galleryImg2, title: "Expressions" },
    { url: galleryImg3, title: "Rhythm" },
    { url: galleryImg4, title: "Tradition" },
    { url: galleryImg5, title: "Grace" },
    { url: galleryImg6, title: "Dedication" },
    { url: galleryImg7, title: "Performance" },
    { url: galleryImg8, title: "Elegance" },
    { url: galleryImg9, title: "Excellence Award" },
    { url: galleryImg10, title: "Artistic Vision" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white text-dark relative overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="w-8 h-px bg-secondary"></div>
            <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold">Visual Journey</h3>
            <div className="w-8 h-px bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-dark">Gallery of <span className="text-primary italic">Grace</span></h2>
          <p className="text-gray-600">Witness the beauty, discipline, and devotion captured in every movement and expression.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {items.map((item, index) => (
            <div key={index} className="group relative overflow-hidden cursor-pointer h-64 bg-gray-100 shadow-md">
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h4 className="text-lg font-serif text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h4>
                <div className="w-0 h-0.5 bg-primary mt-2 group-hover:w-12 transition-all duration-500 delay-100"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="btn-outline border-secondary text-secondary hover:bg-secondary hover:text-white">View Full Gallery</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
