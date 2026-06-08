import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "The dedication to the pure, classical form here is unmatched. My daughter has not only learned dance, but discipline, culture, and grace.",
      author: "Priya R.",
      role: "Parent"
    },
    {
      quote: "Learning here feels like being part of an ancient tradition. The Gurus pay attention to every single mudra and expression.",
      author: "Anjali M.",
      role: "Senior Student"
    }
  ];

  return (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,0,0,0.2)_0%,rgba(26,26,26,1)_100%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-6xl font-serif text-secondary opacity-50 block mb-4">"</span>
          <h2 className="text-3xl md:text-4xl font-serif">Words of <span className="text-primary italic">Appreciation</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {testimonials.map((test, index) => (
            <div key={index} className="text-center px-8 border-l border-r border-gray-800">
              <p className="text-lg md:text-xl font-light leading-relaxed mb-8 italic text-gray-300">
                "{test.quote}"
              </p>
              <div>
                <h4 className="text-secondary font-bold uppercase tracking-wider text-sm">{test.author}</h4>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
