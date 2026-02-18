import React from "react";
import { Plus, BookOpen, MoreVertical } from "lucide-react";

const Courses = () => {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Courses
          </h2>
          <p className="text-sm text-slate-500">
            Manage and organize your school courses
          </p>
        </div>

        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm hover:bg-slate-800 transition">
          <Plus className="w-4 h-4" />
          Create Course
        </button>
      </div>

      {/* Course List Container */}
      <div className="bg-white border border-slate-200 rounded-lg">

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="w-14 h-14 bg-slate-100 rounded-md flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-slate-500" />
          </div>

          <h3 className="text-lg font-semibold text-slate-900">
            No courses yet
          </h3>

          <p className="text-sm text-slate-500 mt-2 max-w-sm">
            Create your first course to start enrolling students and generating revenue.
          </p>

          <button className="mt-6 bg-slate-900 text-white px-5 py-2 rounded-md text-sm hover:bg-slate-800 transition">
            Create Your First Course
          </button>
        </div>

      </div>
    </div>
  );
};

export default Courses;