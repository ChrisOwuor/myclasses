import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home,
  BookOpen,
  CheckSquare,
  Building2,
  Settings as SettingsIcon,
  X,
} from 'lucide-react';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isTeacher = user?.role === 'teacher';

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/dashboard', label: 'Overview', icon: Home },
    { path: '/dashboard/courses', label: 'My Courses', icon: BookOpen },
    { path: '/dashboard/assignments', label: 'Assignments', icon: CheckSquare },
    { path: '/dashboard/school-profile', label: 'School Profile', icon: Building2 },
    { path: '/dashboard/settings', label: 'Settings', icon: SettingsIcon },
  ];

  const studentItems = [
    { path: '/students/courses', label: 'My Courses', icon: BookOpen },
    { path: '/students/assignments', label: 'Assignments', icon: CheckSquare },
  ];

  const items = isTeacher ? menuItems : studentItems;

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0  md:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen text-white transition-all duration-300 z-40 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500 px-4 py-2 mb-2 tracking-wider">
                          <h1 className="text-lg font-bold text-slate-900">My Classes</h1>

            </p>
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive(item.path)
                          ? 'bg-slate-800 text-white'
                          : 'hover:bg-gray-200 hover:text-gray-500 text-slate-800'
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

      </aside>
    </>
  );
};

export default Sidebar;
