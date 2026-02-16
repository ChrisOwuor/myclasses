import React from 'react';

const MyCourses = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Courses</h2>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600">You are not enrolled in any courses yet.</p>
      </div>
    </div>
  );
};

export default MyCourses;
