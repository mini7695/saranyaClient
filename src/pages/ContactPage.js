import React from 'react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-light pt-24 pb-12 px-6 animate-fade-in flex flex-col items-center justify-center">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-dark mb-4">Contact <span className="text-primary italic">Us</span></h1>
        <p className="text-gray-600 max-w-lg mx-auto">We'd love to hear from you. Reach out to us for class enrollments, event bookings, or any general inquiries.</p>
      </div>

      <div className="bg-white text-dark p-10 rounded-sm shadow-2xl max-w-4xl w-full border-t-4 border-primary transform hover:-translate-y-2 transition-transform duration-500">
        <h4 className="font-serif text-3xl mb-10 text-dark text-center">Direct <span className="text-primary italic">Inquiry</span></h4>
        
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between gap-12">
          
          <div className="flex flex-col items-center md:items-start md:w-1/2 md:border-r md:border-gray-100 md:pr-12">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-light rounded-full flex items-center justify-center shrink-0 text-4xl border border-gray-200 shadow-inner">
                👤
              </div>
              <div>
                <h5 className="font-bold text-2xl text-dark mb-1">Saranya Nadrajan</h5>
                <p className="text-secondary text-sm uppercase tracking-widest font-semibold">Artistic Director</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm text-center md:text-left leading-relaxed">
              Reach out to discuss enrollments, performances, or our curriculum. We strive to reply to all direct inquiries within 24 hours.
            </p>
          </div>
          
          <div className="md:w-1/2 w-full flex flex-col justify-center gap-5">
            <a href="tel:+919043226612" className="flex items-center bg-gray-50 p-4 rounded-md border border-gray-100 hover:border-primary/30 hover:bg-white hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mr-4 text-primary text-xl shadow-sm group-hover:scale-110 transition-transform">📞</div>
              <span className="font-bold text-gray-700 group-hover:text-primary transition-colors text-xl tracking-wide">+91 90432 26612</span>
            </a>
            
            <a href="mailto:inquiry@natyakala.edu" className="flex items-center bg-gray-50 p-4 rounded-md border border-gray-100 hover:border-primary/30 hover:bg-white hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mr-4 text-primary text-xl shadow-sm group-hover:scale-110 transition-transform">✉️</div>
              <span className="text-gray-600 group-hover:text-primary transition-colors text-lg font-medium">inquiry@natyakala.edu</span>
            </a>
            
            <a href="https://wa.me/919043226612" target="_blank" rel="noreferrer" className="flex justify-center items-center gap-3 w-full bg-dark text-white py-4 mt-2 uppercase tracking-widest text-sm font-bold hover:bg-primary transition-colors rounded-sm shadow-md">
              <span className="text-xl">💬</span> WhatsApp Now
            </a>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
