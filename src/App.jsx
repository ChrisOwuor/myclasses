import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import AppProviders from './context/AppProviders';
import PrivateRoute from './components/PrivateRoute';
import AppLayout from './layouts/AppLayout';

// Auth Pages
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';

// Dashboard - Teacher
import TeacherOverview from './pages/TeacherDashboard/Overview';
import TeacherCourses from './pages/TeacherDashboard/Courses';
import TeacherAssignments from './pages/TeacherDashboard/Assignments';
import SchoolProfile from './pages/TeacherDashboard/SchoolProfile';
import Settings from './pages/TeacherDashboard/Settings';

// Dashboard - Student
import StudentOverview from './pages/StudentDashboard/Overview';
import StudentCourses from './pages/StudentDashboard/MyCourses';
import StudentAssignments from './pages/StudentDashboard/Assignments';
import LandingPage from './pages/LandingPage';
import CreateSchool from './pages/CreateSchool';

export default function App() {
  return (
    <AppProviders>
      <Router>
        <Routes>
          {/* ===== AUTH ===== */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/create-school" element={<CreateSchool />} />

          {/* ===== PUBLIC ===== */}
          <Route path="/" element={<LandingPage />} />

          {/* ===== PROTECTED APP ===== */}
          <Route element={<PrivateRoute />}>
            <Route element={<AppLayout />}>
              {/* ===== TEACHER ROUTES ===== */}
              <Route element={<PrivateRoute roles={['teacher']} />}>
                <Route path="/dashboard" element={<TeacherOverview />} />
                <Route path="/dashboard/courses" element={<TeacherCourses />} />
                <Route path="/dashboard/assignments" element={<TeacherAssignments />} />
                <Route path="/dashboard/school-profile" element={<SchoolProfile />} />
                <Route path="/dashboard/settings" element={<Settings />} />
              </Route>

              {/* ===== STUDENT ROUTES ===== */}
              <Route element={<PrivateRoute roles={['student']} />}>
                <Route path="/students/courses" element={<StudentCourses />} />
                <Route path="/students/assignments" element={<StudentAssignments />} />
              </Route>
            </Route>
          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProviders>
  );
}
