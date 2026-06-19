import React from 'react';
import aboutImg from '../images/photo/1776274805447.jpg';
import aboutImg2 from '../images/photo/backgroundimage.jpeg';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-light to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[100px] -z-0 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full filter blur-[120px] -z-0 -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section 1: Heritage */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32" data-aos="fade-up">
          <div className="lg:w-1/2 relative w-full max-w-lg mx-auto lg:mx-0 group">
            <div className="absolute -inset-6 border border-primary/20 rounded-full rounded-tr-none z-0 transform transition-transform duration-700 group-hover:rotate-6 group-hover:scale-105 bg-white/50 backdrop-blur-sm"></div>
            <div className="absolute inset-4 bg-secondary/10 rounded-full rounded-tr-none z-0 transform transition-transform duration-700 -rotate-3 group-hover:rotate-0"></div>
            <img 
              src={aboutImg} 
              alt="Bharatanatyam Dancer" 
              className="relative w-full aspect-[4/5] object-cover object-top rounded-full rounded-tr-none shadow-2xl z-10 transform transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="lg:w-1/2">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-16 h-px bg-gradient-to-r from-secondary to-transparent"></div>
              <h3 className="text-secondary uppercase tracking-[0.2em] text-sm font-bold">About Our Heritage</h3>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 font-serif text-dark leading-tight">Preserving the <br/><span className="text-primary italic">Tradition</span></h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg font-light">
              Bharatanatyam is not just a dance; it is a moving meditation. Rooted in the ancient temples of Tamil Nadu, it brings together the three essential elements of performing arts: Nritta (pure dance), Nritya (expressive dance), and Natya (dramatic storytelling).
            </p>
            <p className="text-gray-600 leading-relaxed text-lg font-light mb-8">
              At our institution, we strive to maintain the purity of this classical art form while making it accessible to aspiring dancers. Through rigorous training, deep understanding of theory, and devotion, our students blossom into well-rounded artists.
            </p>
            <div className="flex gap-12">
              <div>
                <h4 className="text-4xl font-serif text-primary mb-2">15+</h4>
                <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif text-secondary mb-2">500+</h4>
                <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold">Students Taught</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Section 2: Journey */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24" data-aos="fade-up" data-aos-delay="200">
          <div className="lg:w-1/2 relative w-full max-w-lg mx-auto lg:mx-0 group">
            <div className="absolute -inset-6 border border-secondary/20 rounded-full rounded-tl-none z-0 transform transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105 bg-white/50 backdrop-blur-sm"></div>
            <div className="absolute inset-4 bg-primary/10 rounded-full rounded-tl-none z-0 transform transition-transform duration-700 rotate-3 group-hover:rotate-0"></div>
            <img 
              src={aboutImg2} 
              alt="Bharatanatyam Heritage" 
              className="relative w-full aspect-[4/5] object-cover object-center rounded-full rounded-tl-none shadow-2xl z-10 transform transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="lg:w-1/2">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-16 h-px bg-gradient-to-r from-secondary to-transparent"></div>
              <h3 className="text-secondary uppercase tracking-[0.2em] text-sm font-bold">Our Journey</h3>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 font-serif text-dark leading-tight">A Legacy of <br/><span className="text-primary italic">Excellence</span></h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg font-light">
              With decades of profound dedication to Bharatanatyam, we have cultivated a rich heritage of artistic expression. Our institution stands as a beacon of cultural preservation, blending rigorous traditional training with deep spiritual understanding. 
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg font-light">
              We continue to inspire the next generation to carry forward the timeless elegance of this divine art form. We believe that learning dance is a transformative journey that shapes one's character, discipline, and aesthetic sensibilities.
            </p>
            <div className="p-8 bg-white shadow-xl rounded-2xl border border-gray-100 relative">
              <span className="absolute -top-4 -left-2 text-6xl text-secondary/20 font-serif">"</span>
              <p className="text-dark text-lg md:text-xl font-serif italic relative z-10">
                Art is not just a performance, it is a spiritual journey connecting the soul to the divine.
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="w-10 h-px bg-primary"></div>
                <span className="text-sm font-bold tracking-widest uppercase text-gray-500">Saranya Nadrajan</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
