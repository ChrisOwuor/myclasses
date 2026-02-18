import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Building2, Mail, FileText, Globe } from 'lucide-react';

export default function SchoolProfile() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">School Profile</h1>
        <p className="text-sm text-slate-500">Manage your school details</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-6">

        {/* Top Section */}
        <div className="flex items-center gap-6">

          {/* Logo */}
          {user?.schoolLogo ? (
            <img
              src={user.schoolLogo}
              alt="School logo"
              className="w-20 h-20 object-cover rounded-md border border-slate-200"
            />
          ) : (
            <div className="w-20 h-20 bg-gray-900 rounded-md flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          )}

          {/* Name + Description */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-slate-900">
              {user?.schoolName || 'School Name Not Set'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {user?.schoolDescription || 'No description provided'}
            </p>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-slate-600">Active</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200" />

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Mail className="w-4 h-4" />
              <span>{user?.email}</span>
            </div>

            <div className="flex items-center gap-2 text-slate-500">
              <FileText className="w-4 h-4" />
              <span>{user?.fullName}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Globe className="w-4 h-4" />
              <span>School Administrator</span>
            </div>

            <div className="text-slate-500">
              Member since{' '}
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}