/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import Hero from '../components/Hero';
import { GiLotus, GiMusicalNotes } from 'react-icons/gi';
import { FaImages, FaOm } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import homeImg from '../images/photo/IMG-20230610-WA0001.jpg';

const HomePage = () => {
  return (
    <div className="animate-fade-in">
      <Hero />
      
      {/* Philosophy Section */}
      <section className="py-24 bg-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(218,165,32,0.1)_0%,transparent_100%)]"></div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <FaOm className="w-16 h-16 mx-auto text-secondary mb-8 opacity-50" data-aos="fade-down" />
          <h2 className="text-4xl md:text-5xl font-serif mb-8" data-aos="fade-up">The <span className="text-primary italic">Philosophy</span> of Movement</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light" data-aos="fade-up" data-aos-delay="100">
            Bharatanatyam is not merely a dance; it is a form of Yoga. It is the spiritual elevation of the dancer and the audience. Through intricate footwork (Nritta), profound expressions (Abhinaya), and devotion (Bhakti), we connect the human soul to the divine.
          </p>
          <div className="w-24 h-px bg-secondary mx-auto" data-aos="scale-in" data-aos-delay="200"></div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2" data-aos="fade-right">
              <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold mb-3">Excellence in Art</h3>
              <h2 className="text-4xl md:text-5xl font-serif text-dark mb-6">Why Train With <span className="text-primary italic">Us?</span></h2>
              <ul className="space-y-6 mt-8">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 border border-gray-100">
                    <FaOm className="text-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark mb-1">Authentic Tanjore Lineage</h4>
                    <p className="text-gray-500 text-sm">We strictly follow the pure, unadulterated Tanjore style of Bharatanatyam.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 border border-gray-100">
                    <GiMusicalNotes className="text-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark mb-1">Live Orchestra Training</h4>
                    <p className="text-gray-500 text-sm">Advanced students practice with live Nattuvangam, Mridangam, and Vocals.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 border border-gray-100">
                    <GiLotus className="text-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark mb-1">Holistic Development</h4>
                    <p className="text-gray-500 text-sm">Training includes theory, Tala (rhythm), and Carnatic music fundamentals.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2 relative" data-aos="fade-left">
              <div className="absolute inset-0 bg-primary/10 transform translate-x-4 translate-y-4 rounded-sm"></div>
              <img src={homeImg} alt="Training" className="relative z-10 rounded-sm shadow-2xl w-full object-cover aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-serif text-dark mb-4">Explore <span className="text-primary italic">Natyakala</span></h2>
            <div className="w-16 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="group border border-gray-100 p-10 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-light text-center cursor-pointer relative overflow-hidden" data-aos="fade-up" data-aos-delay="100">
              <GiLotus className="absolute -right-8 -bottom-8 w-40 h-40 text-primary opacity-5 group-hover:opacity-10 transition-opacity duration-500" />
              <GiLotus className="w-16 h-16 mx-auto text-primary mb-6 group-hover:scale-110 transition-transform duration-500 relative z-10" />
              <h3 className="text-xl font-serif font-bold mb-3 uppercase tracking-wider text-dark relative z-10">Heritage</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed relative z-10">Discover the rich history and lineage of our gurus and the Tanjore tradition.</p>
              <Link to="/about" className="text-secondary text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative z-10">Read More →</Link>
            </div>

            <div className="group border border-gray-100 p-10 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-light text-center cursor-pointer relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
              <GiMusicalNotes className="absolute -right-8 -bottom-8 w-40 h-40 text-primary opacity-5 group-hover:opacity-10 transition-opacity duration-500" />
              <GiMusicalNotes className="w-16 h-16 mx-auto text-primary mb-6 group-hover:scale-110 transition-transform duration-500 relative z-10" />
              <h3 className="text-xl font-serif font-bold mb-3 uppercase tracking-wider text-dark relative z-10">Programs</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed relative z-10">From beginners to Arangetram preparation, explore our structured curriculum.</p>
              <Link to="/classes" className="text-secondary text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative z-10">View Classes →</Link>
            </div>

            <div className="group border border-gray-100 p-10 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-light text-center cursor-pointer relative overflow-hidden" data-aos="fade-up" data-aos-delay="300">
              <FaImages className="absolute -right-8 -bottom-8 w-40 h-40 text-primary opacity-5 group-hover:opacity-10 transition-opacity duration-500" />
              <FaImages className="w-16 h-16 mx-auto text-primary mb-6 group-hover:scale-110 transition-transform duration-500 relative z-10" />
              <h3 className="text-xl font-serif font-bold mb-3 uppercase tracking-wider text-dark relative z-10">Gallery</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed relative z-10">A visual journey capturing the grace, rhythm, and devotion of our dancers.</p>
              <Link to="/gallery" className="text-secondary text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors relative z-10">See Gallery →</Link>
            </div>

          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold mb-3">Join The Celebration</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-dark mb-4">Upcoming <span className="text-primary italic">Events</span></h2>
            <div className="w-16 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row bg-light border border-gray-100 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="bg-dark text-white p-6 flex flex-col justify-center items-center sm:w-1/3 text-center">
                <span className="text-3xl font-serif text-secondary">15</span>
                <span className="uppercase tracking-widest text-xs mt-1">August</span>
                <span className="text-gray-400 text-xs mt-2">2026</span>
              </div>
              <div className="p-8 sm:w-2/3 flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Annual Showcase</span>
                <h4 className="text-2xl font-serif text-dark mb-3">Nritya Sandhya</h4>
                <p className="text-gray-500 text-sm mb-4">An evening of classical performances by our intermediate and advanced batches.</p>
                <a href="#" className="text-secondary text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors">Get Tickets →</a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row bg-light border border-gray-100 hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-dark text-white p-6 flex flex-col justify-center items-center sm:w-1/3 text-center">
                <span className="text-3xl font-serif text-secondary">02</span>
                <span className="uppercase tracking-widest text-xs mt-1">October</span>
                <span className="text-gray-400 text-xs mt-2">2026</span>
              </div>
              <div className="p-8 sm:w-2/3 flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Solo Debut</span>
                <h4 className="text-2xl font-serif text-dark mb-3">Arangetram</h4>
                <p className="text-gray-500 text-sm mb-4">The grand solo debut performance of our senior student accompanied by a live orchestra.</p>
                <a href="#" className="text-secondary text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors">RSVP →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
