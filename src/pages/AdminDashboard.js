import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminHome from '../components/admin/AdminHome';
import AdminAbout from '../components/admin/AdminAbout';
import AdminGallery from '../components/admin/AdminGallery';
import AdminClasses from '../components/admin/AdminClasses';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const navItems = [
    { id: 'home', label: 'Home Page', icon: '🏠' },
    { id: 'about', label: 'About Page', icon: '📖' },
    { id: 'gallery', label: 'Gallery', icon: '🖼️' },
    { id: 'classes', label: 'Classes', icon: '🗓️' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <AdminHome />;
      case 'about': return <AdminAbout />;
      case 'gallery': return <AdminGallery />;
      case 'classes': return <AdminClasses />;
      default: return <AdminHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white flex flex-col fixed h-full shadow-2xl z-20">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-serif">Admin <span className="text-primary italic">Panel</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-left ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span className="font-medium tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout} 
            className="w-full bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white transition-colors px-4 py-3 rounded flex items-center justify-center gap-2 font-bold"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 lg:p-12 min-h-screen">
        <header className="mb-8 flex justify-between items-end border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl font-serif text-dark capitalize">{activeTab} Management</h2>
            <p className="text-gray-500 mt-1">Manage content for the {activeTab} section of your website.</p>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Welcome, Admin
          </div>
        </header>

        <div className="animate-fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
