/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-neutral-900 text-gray-300 pt-20 pb-10 border-t-4 border-primary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div>
            <a href="#" className="font-serif text-3xl tracking-widest text-white font-bold mb-6 block">
              NATYA<span className="text-secondary">KALA</span>
            </a>
            <p className="mb-6 leading-relaxed">
              Dedicated to preserving the divine art of Bharatanatyam. Join us in our journey to explore the depths of this ancient Indian classical dance form.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholders */}
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <span className="text-sm">FB</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <span className="text-sm">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <span className="text-sm">YT</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#classes" className="hover:text-secondary transition-colors">Classes & Workshops</a></li>
              <li><a href="#gallery" className="hover:text-secondary transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Events & Performances</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1">📍</span>
                <span>123 Cultural Heritage Ave,<br />Art District, City 10001</span>
              </li>
              <li className="flex items-center">
                <span className="text-primary mr-3">📞</span>
                <span>+91 90432 26612</span>
              </li>
              <li className="flex items-center">
                <span className="text-primary mr-3">✉️</span>
                <span>inquiry@natyakala.edu</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Natyakala Dance Academy. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
