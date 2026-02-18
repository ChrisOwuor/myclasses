import React from "react";
import { BookOpen, Users, CreditCard, Activity } from "lucide-react";

const Overview = () => {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h2>
        <p className="text-sm text-slate-500">
          Quick summary of your school activity
        </p>
      </div>

      {/* Compact Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-500">Courses</p>
            <p className="text-xl font-semibold text-slate-900">0</p>
          </div>
          <BookOpen className="w-5 h-5 text-slate-400" />
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-500">Students</p>
            <p className="text-xl font-semibold text-slate-900">0</p>
          </div>
          <Users className="w-5 h-5 text-slate-400" />
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-500">Revenue</p>
            <p className="text-xl font-semibold text-slate-900">KES 0</p>
          </div>
          <CreditCard className="w-5 h-5 text-slate-400" />
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-500">Active Today</p>
            <p className="text-xl font-semibold text-slate-900">0</p>
          </div>
          <Activity className="w-5 h-5 text-slate-400" />
        </div>

      </div>

      {/* Recent Activity Section */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">
          Recent Activity
        </h3>

        <div className="space-y-3 text-sm text-slate-600">
          <p>No recent enrollments yet.</p>
          <p>No recent payments yet.</p>
        </div>
      </div>

    </div>
  );
};

export default Overview;