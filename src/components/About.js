import React, { useState, useEffect } from 'react';
import aboutImg from '../images/photo/1776274805447.jpg';
import aboutImg2 from '../images/photo/backgroundimage.jpeg';
import { API_BASE_URL } from '../config';

const About = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/about/content`);
        const data = await res.json();
        setContent(data.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching about content:', err);
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  return (
    <section id="about" className="py-24 bg-light relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-bl-full -z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Static Section 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-2/5 relative w-full max-w-md mx-auto lg:mx-0">
            <div className="absolute -inset-4 border-2 border-secondary/30 rounded-t-full rounded-b-md z-0"></div>
            <img 
              src={aboutImg} 
              alt="Bharatanatyam Dancer" 
              className="relative w-full aspect-[4/5] object-cover object-top rounded-t-full rounded-b-md shadow-2xl z-10"
              onLoad={(e) => e.target.classList.add('animate-fade-in')}
            />
          </div>
          <div className="lg:w-3/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-px bg-secondary"></div>
                <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold">About Our Heritage</h3>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6 font-serif text-dark">Preserving the <span className="text-primary italic">Tradition</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Add content from the Admin Dashboard to see the zigzag layout in action!
              </p>
            </div>
        </div>
        
        {/* Static Section 2 */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20 mt-24">
          <div className="lg:w-2/5 relative w-full max-w-md mx-auto lg:mx-0">
            <div className="absolute -inset-4 border-2 border-secondary/30 rounded-t-full rounded-b-md z-0"></div>
            <img 
              src={aboutImg2} 
              alt="Bharatanatyam Heritage" 
              className="relative w-full aspect-[4/5] object-cover object-center rounded-t-full rounded-b-md shadow-2xl z-10"
              onLoad={(e) => e.target.classList.add('animate-fade-in')}
            />
          </div>
          <div className="lg:w-3/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-px bg-secondary"></div>
                <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold">Our Journey</h3>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6 font-serif text-dark">A Legacy of <span className="text-primary italic">Excellence</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With decades of profound dedication to Bharatanatyam, we have cultivated a rich heritage of artistic expression. Our institution stands as a beacon of cultural preservation, blending rigorous traditional training with deep spiritual understanding. We continue to inspire the next generation to carry forward the timeless elegance of this divine art form.
              </p>
              <p className="text-gray-600 text-sm italic border-l-4 border-primary pl-4">
                "Art is not just a performance, it is a spiritual journey connecting the soul to the divine."
              </p>
            </div>
          </div>

        {/* Dynamic Sections */}
        {!loading && content.length > 0 && (
          <div className="space-y-24 mt-24">
            {content.map((item, index) => {
              const isEven = index % 2 === 0; // true: Image Left, false: Text Left
              
              return (
                <div key={item._id} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Section */}
                  <div className="lg:w-2/5 relative w-full max-w-md mx-auto lg:mx-0">
                    <div className="absolute -inset-4 border-2 border-secondary/30 rounded-t-full rounded-b-md z-0"></div>
                    <img 
                      src={`${API_BASE_URL}${item.imageUrl}`} 
                      alt={item.title} 
                      className="relative w-full aspect-[4/5] object-cover object-center rounded-t-full rounded-b-md shadow-2xl z-10"
                      onLoad={(e) => e.target.classList.add('animate-fade-in')}
                    />
                  </div>
                  
                  {/* Text Section */}
                  <div className="lg:w-3/5">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-px bg-secondary"></div>
                      <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold">Our Journey</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl mb-6 font-serif text-dark">{item.title}</h2>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed whitespace-pre-wrap">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default About;
