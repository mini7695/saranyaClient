import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config';

const AdminHome = () => {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState([]);
  
  // Hero section form state
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroDesc, setHeroDesc] = useState('');
  const [heroImage, setHeroImage] = useState(null);

  useEffect(() => {
    fetchHomeContent();
  }, []);

  const fetchHomeContent = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/home/content`);
      const data = await res.json();
      setContent(data.data || []);
      
      const hero = (data.data || []).find(item => item.section === 'hero');
      if (hero) {
        setHeroTitle(hero.title || '');
        setHeroSubtitle(hero.subtitle || '');
        setHeroDesc(hero.description || '');
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('section', 'hero');
    formData.append('title', heroTitle);
    formData.append('subtitle', heroSubtitle);
    formData.append('description', heroDesc);
    if (heroImage) {
      formData.append('image', heroImage);
    }

    try {
      await fetch(`${API_BASE_URL}/home/content`, {
        method: 'POST',
        body: formData,
      });
      alert('Hero section updated successfully!');
      fetchHomeContent();
    } catch (err) {
      console.error(err);
      alert('Error updating hero section');
    }
  };

  if (loading) return (
    <div className="bg-white p-6 rounded-md shadow-md animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded w-full"></div>
        </div>
        <div className="bg-gray-50 p-6 rounded border border-gray-100">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-40 bg-gray-200 rounded w-full mt-4"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const heroItem = content.find(item => item.section === 'hero');

  return (
    <div className="bg-white p-6 rounded-md shadow-md">
      <h2 className="text-2xl font-serif mb-6 text-dark border-b pb-2">Home Page - Hero Section</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        <form onSubmit={handleHeroSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input 
              type="text" className="w-full border border-gray-300 px-3 py-2 rounded" 
              value={heroTitle} onChange={e => setHeroTitle(e.target.value)} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <input 
              type="text" className="w-full border border-gray-300 px-3 py-2 rounded" 
              value={heroSubtitle} onChange={e => setHeroSubtitle(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              className="w-full border border-gray-300 px-3 py-2 rounded h-32" 
              value={heroDesc} onChange={e => setHeroDesc(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Background Image</label>
            <input 
              type="file" accept="image/*" className="w-full text-sm text-gray-500" 
              onChange={e => setHeroImage(e.target.files[0])} 
            />
          </div>
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded hover:bg-primary/90 mt-4">
            Update Hero Section
          </button>
        </form>

        <div className="bg-gray-50 p-6 rounded border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Current Hero Settings</h3>
          {heroItem ? (
            <div className="space-y-3">
              <p><strong>Title:</strong> {heroItem.title}</p>
              <p><strong>Subtitle:</strong> {heroItem.subtitle}</p>
              <p><strong>Description:</strong> {heroItem.description}</p>
              {heroItem.imageUrl && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-medium">Background Image Preview:</p>
                  <img src={`${API_BASE_URL}${heroItem.imageUrl}`} alt="Hero bg" className="w-full h-40 object-cover rounded shadow" />
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-500">No hero section data set yet. Using fallback.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
