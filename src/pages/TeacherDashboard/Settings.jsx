import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    Building2,
    User,
    Lock,
    Bell,
    Save,
    Plus,
    Edit,
} from 'lucide-react';

export default function Settings() {
    const { user, createSchool, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);
    const [logoPreview, setLogoPreview] = useState(user?.schoolLogo || null);

    const [schoolForm, setSchoolForm] = useState({
        schoolName: user?.schoolName || '',
        schoolDescription: user?.schoolDescription || '',
        schoolLogo: null,
    });

    const [profileForm, setProfileForm] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
    });

    const handleSchoolChange = (e) => {
        const { name, value } = e.target;
        setSchoolForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSchoolForm((prev) => ({
                ...prev,
                schoolLogo: file,
            }));

            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveSchool = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            await createSchool(
                schoolForm.schoolName,
                schoolForm.schoolDescription,
                logoPreview
            );
            setIsSaving(false);
            alert('School settings saved successfully!');
        } catch (err) {
            setIsSaving(false);
            alert('Failed to save school settings. Please try again.');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                <p className="text-slate-600 mt-1">Manage your school and account settings</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-200">
                {[
                    { id: 'profile', label: 'Profile' },
                    { id: 'school', label: 'School Setup' },
                    { id: 'security', label: 'Security' },
                    { id: 'notifications', label: 'Notifications' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 font-medium text-sm transition border-b-2 ${activeTab === tab.id
                                ? 'border-gray-900 text-slate-900'
                                : 'border-transparent text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Profile Settings */}
            {activeTab === 'profile' && (
                <div className="bg-white rounded-xl border border-slate-200 p-8">
                    <div className="max-w-2xl">
                        <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <User className="w-5 h-5" />
                            Profile Information
                        </h2>

                        <form className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                                    <User  />
                                </div>

                                <div>
                                    <p className="text-slate-900 font-medium text-sm">
                                        {user?.fullName}
                                    </p>
                                    <p className="text-slate-500 text-xs">
                                        Lecturer Account
                                    </p>
                                </div>
                            </div>

                            <hr className="border-slate-200" />

                            <div>
                                <label className="block text-sm font-semibold text-slate-900 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={profileForm.fullName}
                                    disabled
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 disabled:opacity-60"
                                />
                                <p className="text-xs text-slate-600 mt-1">
                                    Contact support to change your name
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-900 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={profileForm.email}
                                    disabled
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 disabled:opacity-60"
                                />
                                <p className="text-xs text-slate-600 mt-1">
                                    Contact support to change your email
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* School Setup */}
            {activeTab === 'school' && (
                <div className="bg-white rounded-xl border border-slate-200 p-8">
                    <div className="max-w-2xl">
                        <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <Building2 className="w-5 h-5" />
                            School Information
                        </h2>

                        <form onSubmit={handleSaveSchool} className="space-y-6">
                            {/* School Logo */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-900 mb-4">
                                    School Logo
                                </label>
                                <div className="flex gap-6">
                                    <label className="flex-1">
                                        <div className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-slate-400 hover:bg-slate-50 transition">
                                            <div className="text-center">
                                                <Plus className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                                                <p className="text-sm font-medium text-slate-900">Upload Logo</p>
                                                <p className="text-xs text-slate-600 mt-1">PNG, JPG up to 5MB</p>
                                            </div>
                                            <input
                                                type="file"
                                                onChange={handleLogoChange}
                                                accept="image/*"
                                                className="hidden"
                                            />
                                        </div>
                                    </label>

                                    {logoPreview && (
                                        <div className="relative">
                                            <img
                                                src={logoPreview}
                                                alt="Logo preview"
                                                className="w-32 h-32 object-cover rounded-lg border border-slate-200"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setLogoPreview(null);
                                                    setSchoolForm((prev) => ({ ...prev, schoolLogo: null }));
                                                }}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-900 mb-2">
                                    School Name
                                </label>
                                <input
                                    type="text"
                                    name="schoolName"
                                    value={schoolForm.schoolName}
                                    onChange={handleSchoolChange}
                                    placeholder="e.g., St. Mary's Academy"
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-900 mb-2">
                                    School Description
                                </label>
                                <textarea
                                    name="schoolDescription"
                                    value={schoolForm.schoolDescription}
                                    onChange={handleSchoolChange}
                                    placeholder="Tell us about your school..."
                                    rows={5}
                                    maxLength={500}
                                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    {schoolForm.schoolDescription.length}/500 characters
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 disabled:opacity-50 transition"
                                >
                                    <Save className="w-4 h-4" />
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
                <div className="bg-white rounded-xl border border-slate-200 p-8">
                    <div className="max-w-2xl space-y-6">
                        <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                            <Lock className="w-5 h-5" />
                            Security Settings
                        </h2>

                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-blue-700 text-sm">
                                Two-factor authentication coming soon. Keep your password strong and unique.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-slate-900 mb-4">Active Sessions</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                                    <div>
                                        <p className="text-slate-900 font-medium">Current Session</p>
                                        <p className="text-sm text-slate-600">This browser</p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                        Active
                                    </span>
                                </div>
                            </div>
                        </div>

                        <hr className="border-slate-200" />

                        <div>
                            <h3 className="font-semibold text-slate-900 mb-4">Danger Zone</h3>
                            <button
                                onClick={handleLogout}
                                className="w-full px-6 py-2.5 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition"
                            >
                                Log Out from All Devices
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
                <div className="bg-white rounded-xl border border-slate-200 p-8">
                    <div className="max-w-2xl">
                        <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <Bell className="w-5 h-5" />
                            Notification Preferences
                        </h2>

                        <div className="space-y-4">
                            {[
                                {
                                    title: 'New Student Enrollments',
                                    desc: 'Get notified when a student enrolls in your course',
                                },
                                {
                                    title: 'Payment Received',
                                    desc: 'Get notified when you receive a payment',
                                },
                                {
                                    title: 'Assignment Submissions',
                                    desc: 'Get notified when students submit assignments',
                                },
                                {
                                    title: 'System Updates',
                                    desc: 'Get notified about system updates and maintenance',
                                },
                            ].map((notif, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                                    <div>
                                        <p className="text-slate-900 font-medium">{notif.title}</p>
                                        <p className="text-sm text-slate-600">{notif.desc}</p>
                                    </div>
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            defaultChecked
                                            className="w-5 h-5 text-gray-900 rounded focus:ring-2 focus:ring-gray-900"
                                        />
                                    </label>
                                </div>
                            ))}
                        </div>

                        <button className="mt-6 px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition">
                            Save Preferences
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
