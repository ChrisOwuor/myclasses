import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const isTeacher = user?.role === 'teacher';

  const isActive = (path) => location.pathname === path;

  const teacherLinks = [
    { path: '/dashboard', label: 'Overview' },
    { path: '/dashboard/courses', label: 'My Courses' },
    { path: '/dashboard/assignments', label: 'Assignments' },
  ];

  const studentLinks = [
    { path: '/students/courses', label: 'My Courses' },
    { path: '/students/assignments', label: 'Assignments' },
  ];

  const links = isTeacher ? teacherLinks : studentLinks;

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen bg-gray-900 text-white transition-transform duration-300 z-50 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">MyClasses</h1>
            <button
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-2 capitalize">{user?.role || 'User'}</p>
        </div>

        {/* Navigation */}
        <nav className="p-6">
          <div className="mb-8">
            <h3 className="text-xs uppercase font-semibold text-gray-400 mb-4">Menu</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`block px-4 py-2 rounded transition ${
                      isActive(link.path)
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-800 text-gray-300'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-700 pt-6">
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="block px-4 py-2 rounded hover:bg-gray-800 text-gray-300 transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    logout();
                    setSidebarOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 rounded hover:bg-red-600 text-gray-300 transition"
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
