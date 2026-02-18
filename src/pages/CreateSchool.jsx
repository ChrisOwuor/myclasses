import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2, FileText, Upload, ArrowRight } from 'lucide-react';

export default function CreateSchool() {
  const navigate = useNavigate();
  const { user, createSchool } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [logoPreview, setLogoPreview] = useState(null);
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolDescription: '',
  });

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!user) {
      navigate('/signup');
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.schoolName.trim()) {
      setError('School name is required');
      return;
    }

    if (!formData.schoolDescription.trim()) {
      setError('School description is required');
      return;
    }

    setIsLoading(true);

    try {
      await createSchool(
        
        formData.schoolName,
        formData.schoolDescription,
        
      );
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create school. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="mb-4 flex justify-center">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Your School</h1>
          <p className="text-slate-600">Set up your school profile to get started</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Welcome Message */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm">
                <span className="font-semibold">Welcome, {user?.fullName}!</span> Complete your school setup to access the dashboard.
              </p>
            </div>

            {/* School Name */}
            <div>
              <label htmlFor="schoolName" className="block text-sm font-semibold text-slate-900 mb-2">
                School Name
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  id="schoolName"
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., St. Mary's Academy"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-slate-900"
                />
              </div>
            </div>

            {/* School Description */}
            <div>
              <label htmlFor="schoolDescription" className="block text-sm font-semibold text-slate-900 mb-2">
                School Description
              </label>
              <div className="relative">
                <textarea
                  id="schoolDescription"
                  name="schoolDescription"
                  value={formData.schoolDescription}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell us about your school... (max 500 characters)"
                  maxLength={500}
                  rows={4}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-slate-900 resize-none"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {formData.schoolDescription.length}/500 characters
              </p>
            </div>

            

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isLoading ? 'Creating School...' : (
                  <>
                    Create School <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
