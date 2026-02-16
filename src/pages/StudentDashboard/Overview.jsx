import React from 'react';

const Overview = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Student Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Enrolled Courses</h3>
          <p className="text-4xl font-bold text-blue-600 mt-2">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Pending Assignments</h3>
          <p className="text-4xl font-bold text-orange-600 mt-2">0</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Completed Courses</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">0</p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
