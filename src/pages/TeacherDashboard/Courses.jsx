import React from 'react';

const Courses = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Courses</h2>
      <div className="bg-white p-6 rounded-lg shadow">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Create New Course
        </button>
        <div className="mt-6">
          <p className="text-gray-600">No courses yet. Create one to get started!</p>
        </div>
      </div>
    </div>
  );
};

export default Courses;
