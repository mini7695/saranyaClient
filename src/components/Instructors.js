import React from 'react';
import instructorImg from '../images/photo/IMG-20250107-WA0003.jpg';
import logoImg from '../images/photo/bharatanatyam_logo.png';

const Instructors = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2">
            <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold mb-3">Lineage & Guidance</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-dark mb-6">Meet the <span className="text-primary italic">Guru</span></h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              With over two decades of international performance and teaching experience, our artistic director brings the pure Tanjore style of Bharatanatyam to the academy.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Trained under legendary masters, the Guru emphasizes not just technical perfection (Angashuddhi), but also the spiritual depth that transforms a dancer into an artist. Every student receives personal attention to unlock their unique potential.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="text-3xl font-serif text-primary mb-1">20+</h4>
                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-primary mb-1">100+</h4>
                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Arangetrams</p>
              </div>
            </div>
            
            <img src={logoImg} alt="Dance Signature" className="h-20 opacity-30 mix-blend-luminosity grayscale" />
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
              {/* Instructor Image */}
              <div className="absolute inset-0 bg-dark z-10 rounded-sm flex items-center justify-center border border-gray-800 shadow-xl overflow-hidden">
                <img src={instructorImg} alt="Smt. Meenakshi" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                
                <div className="absolute bottom-6 left-8 z-20">
                  <h4 className="text-white font-serif text-2xl">Smt. Meenakshi</h4>
                  <p className="text-secondary text-xs uppercase tracking-widest mt-1">Artistic Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Instructors;
