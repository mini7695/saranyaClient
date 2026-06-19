import React, { useState, useEffect } from 'react';

// Dynamically import all images from Awards and photo directories
const importAll = (r) => r.keys().map(r);

let awardsImagesRaw = [];
let photoImagesRaw = [];

try {
  awardsImagesRaw = importAll(require.context('../images/Awards', false, /\.(png|jpe?g|svg|JPG|JPEG)$/i));
} catch (error) {
  console.warn("Could not load Awards images", error);
}

try {
  photoImagesRaw = importAll(require.context('../images/photo', false, /\.(png|jpe?g|svg|JPG|JPEG)$/i));
} catch (error) {
  console.warn("Could not load photo images", error);
}

const staticImages = [
  ...awardsImagesRaw.map((src, index) => ({
    id: `award-${index}`,
    imageUrl: src,
    category: 'Awards',
    alt: `Award ${index + 1}`,
  })),
  ...photoImagesRaw.map((src, index) => ({
    id: `photo-${index}`,
    imageUrl: src,
    category: 'Photos',
    alt: `Photo ${index + 1}`,
  }))
];

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a short loading state for smooth UI transition
    const timer = setTimeout(() => {
      setImages(staticImages);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const uniqueCategories = ['All', 'Awards', 'Photos'];
  const tabs = uniqueCategories;

  const filteredImages = activeTab === 'All' 
    ? images 
    : images.filter(img => img.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-white to-gray-50 text-dark relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-secondary"></div>
            <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold">Visual Journey</h3>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif mb-6 text-dark tracking-tight">
            Gallery of <span className="text-primary italic relative">Grace
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0 10 Q 50 20 100 10" fill="transparent" stroke="currentColor" strokeWidth="4"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Witness the beauty, discipline, and devotion captured in every movement and expression. A collection of our most cherished moments and accolades.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-14" data-aos="fade-up" data-aos-delay="100">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 backdrop-blur-sm ${
                activeTab === tab
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                  : 'bg-white/80 text-gray-600 border border-gray-200 hover:bg-white hover:text-primary hover:shadow-md hover:-translate-y-1'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20" data-aos="fade-in">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-500 font-medium tracking-wide mt-6 animate-pulse">Curating beautiful moments...</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {filteredImages.map((item, index) => (
              <div 
                key={item.id} 
                className="break-inside-avoid relative overflow-hidden rounded-2xl group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 bg-white"
                onClick={() => setSelectedImage(item)}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 50}
              >
                <div className="relative w-full overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.alt} 
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Glassmorphism Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-white mb-3 w-max font-semibold border border-white/30">
                      {item.category}
                    </span>
                    <p className="text-white font-serif text-lg leading-tight opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && filteredImages.length === 0 && (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border border-gray-100" data-aos="fade-up">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <p className="text-gray-500 text-lg">No images found for this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal with Glassmorphism */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-8 transition-all duration-300" 
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-primary/80 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all duration-300 z-[101] border border-white/20 shadow-lg hover:rotate-90 hover:scale-110"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          
          <div className="relative w-full max-w-6xl max-h-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative group max-h-[80vh] flex justify-center">
              <img 
                src={selectedImage.imageUrl} 
                alt={selectedImage.alt} 
                className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl ring-1 ring-white/10"
              />
            </div>
            <div className="mt-6 text-center bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl border border-white/10 shadow-xl max-w-lg">
              <span className="text-secondary text-xs uppercase tracking-[0.2em] font-bold mb-2 block">{selectedImage.category}</span>
              <p className="text-white text-xl md:text-2xl font-serif tracking-wide">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
