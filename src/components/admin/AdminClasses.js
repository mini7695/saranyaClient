import React from 'react';

const AdminClasses = () => {
  return (
    <div className="bg-white p-6 rounded-md shadow-md">
      <h2 className="text-2xl font-serif mb-6 text-dark border-b pb-2">Classes Management</h2>
      <p className="text-gray-600 mb-4">Classes management features will go here. (Integration coming soon).</p>
      
      <div className="p-8 border-2 border-dashed border-gray-300 rounded-md text-center">
        <span className="text-4xl mb-2 block">🗓️</span>
        <h3 className="text-lg font-bold text-gray-700">Add New Class Schedule</h3>
        <p className="text-gray-500 mt-2">Manage upcoming batches and timings.</p>
        <button className="mt-4 bg-dark text-white px-6 py-2 rounded opacity-50 cursor-not-allowed">Schedule functionality coming soon</button>
      </div>
    </div>
  );
};

export default AdminClasses;
