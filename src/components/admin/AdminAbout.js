import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config';

const AdminAbout = () => {
  const [aboutContent, setAboutContent] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [order, setOrder] = useState(0);
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchAboutContent();
  }, []);

  const fetchAboutContent = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/about/content`);
      const data = await res.json();
      setAboutContent(data.data || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching content', err);
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setOrder(0);
    setImage(null);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setTitle(item.title);
    setDescription(item.description);
    setOrder(item.order);
    setImage(null);
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to delete this section?')) return;
    try {
      await fetch(`${API_BASE_URL}/about/content/${id}`, { method: 'DELETE' });
      fetchAboutContent();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('order', order);
    if (image) {
      formData.append('image', image);
    }

    try {
      const url = editingId 
        ? `${API_BASE_URL}/about/content/${editingId}`
        : `${API_BASE_URL}/about/content`;
      const method = editingId ? 'PUT' : 'POST';

      await fetch(url, { method, body: formData });
      resetForm();
      fetchAboutContent();
    } catch (err) {
      console.error('Submit error', err);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-1 bg-white p-6 rounded-md shadow-md h-fit sticky top-6">
        <h2 className="text-2xl font-serif mb-4 text-dark border-b pb-2">{editingId ? 'Edit Zigzag Section' : 'Add Zigzag Section'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input 
              type="text" className="w-full border border-gray-300 px-3 py-2 rounded" 
              value={title} onChange={e => setTitle(e.target.value)} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              className="w-full border border-gray-300 px-3 py-2 rounded h-32" 
              value={description} onChange={e => setDescription(e.target.value)} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order (Position)</label>
            <input 
              type="number" className="w-full border border-gray-300 px-3 py-2 rounded" 
              value={order} onChange={e => setOrder(e.target.value)} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image {editingId && '(Leave empty to keep existing)'}</label>
            <input 
              type="file" accept="image/*" className="w-full text-sm text-gray-500" 
              onChange={e => setImage(e.target.files[0])} 
              required={!editingId}
            />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 flex-1">
              {editingId ? 'Update' : 'Create'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="bg-gray-300 text-dark px-4 py-2 rounded hover:bg-gray-400">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List Section */}
      <div className="lg:col-span-2">
        <div className="bg-white p-6 rounded-md shadow-md">
          <h2 className="text-2xl font-serif mb-4 text-dark border-b pb-2">Existing About Content</h2>
          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-4 rounded-md border border-gray-200 flex items-center gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded shrink-0"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <div className="w-16 h-8 bg-gray-200 rounded"></div>
                    <div className="w-16 h-8 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {aboutContent.length === 0 ? (
                <p className="text-gray-500 p-4 border border-dashed rounded text-center">No dynamic content added yet.</p>
              ) : (
                aboutContent.map((item, index) => (
                  <div key={item._id} className="p-4 rounded-md border border-gray-200 flex items-center gap-4 hover:border-primary/50 transition-colors">
                    {item.imageUrl && (
                      <img src={`${API_BASE_URL}${item.imageUrl}`} alt="thumb" className="w-24 h-24 object-cover rounded shadow-sm" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-dark">{item.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mt-1">{item.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={() => handleEdit(item)} className="bg-blue-50 text-blue-600 border border-blue-200 px-4 py-1.5 rounded text-sm hover:bg-blue-100 transition">Edit</button>
                      <button onClick={() => handleDelete(item._id)} className="bg-red-50 text-red-600 border border-red-200 px-4 py-1.5 rounded text-sm hover:bg-red-100 transition">Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAbout;
