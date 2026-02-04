import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { CalendarProvider } from './context/CalendarContext';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './components/LoginPage';
import LandingPage from './components/LandingPage';
import StudentDashboard from './components/StudentDashboard';
import DashboardOverview from './components/dashboard/DashboardOverview';
import Attendance from './components/dashboard/Attendance';
import AcademicRecords from './components/dashboard/AcademicRecords';
import Requests from './components/dashboard/Requests';
import Certificates from './components/dashboard/Certificates';
import Notifications from './components/dashboard/Notifications';
import Profile from './components/dashboard/Profile';
import Calendar from './components/dashboard/Calendar';
import Timetable from './components/dashboard/Timetable';
import FeeDetails from './components/dashboard/FeeDetails';

// Faculty Components
import FacultyDashboard from './components/FacultyDashboard';
import FacultyOverview from './components/faculty/FacultyOverview';
import ClassManagement from './components/faculty/ClassManagement';
import AttendanceOverview from './components/faculty/AttendanceOverview';
import StudentRequests from './components/faculty/StudentRequests';
import StudentPerformance from './components/faculty/StudentPerformance';
import FacultyNotifications from './components/faculty/FacultyNotifications';
import FacultyProfile from './components/faculty/FacultyProfile';

// Admin Components
import AdminDashboard from './components/AdminDashboard';
import AdminOverview from './components/admin/AdminOverview';
import UserManagement from './components/admin/UserManagement';
import AcademicManagement from './components/admin/AcademicManagement';
import AdminAttendance from './components/admin/AdminAttendance';
import RequestsApprovals from './components/admin/RequestsApprovals';
import ReportsAnalytics from './components/admin/ReportsAnalytics';
import SystemSettings from './components/admin/SystemSettings';
import AdminProfile from './components/admin/AdminProfile';
import AdminNotifications from './components/admin/AdminNotifications';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <CalendarProvider>
          <Router>
            <Routes>
              <Route path="/" element={<LoginPage />} />

              {/* Student Dashboard Routes */}
              <Route path="/student-dashboard" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }>
                <Route index element={<DashboardOverview />} />
                <Route path="attendance" element={<Attendance />} />
                <Route path="records" element={<AcademicRecords />} />
                <Route path="requests" element={<Requests />} />
                <Route path="certificates" element={<Certificates />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="profile" element={<Profile />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="timetable" element={<Timetable />} />
                <Route path="fees" element={<FeeDetails />} />
              </Route>

              {/* Faculty Dashboard Routes */}
              <Route path="/faculty-dashboard" element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <FacultyDashboard />
                </ProtectedRoute>
              }>
                <Route index element={<FacultyOverview />} />
                <Route path="classes" element={<ClassManagement />} />
                <Route path="attendance" element={<AttendanceOverview />} />
                <Route path="requests" element={<StudentRequests />} />
                <Route path="performance" element={<StudentPerformance />} />
                <Route path="notifications" element={<FacultyNotifications />} />
                <Route path="profile" element={<FacultyProfile />} />
                <Route path="calendar" element={<Calendar />} />
              </Route>

              {/* Admin Dashboard Routes */}
              <Route path="/admin-dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }>
                <Route index element={<AdminOverview />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="academic" element={<AcademicManagement />} />
                <Route path="attendance" element={<AdminAttendance />} />
                <Route path="requests" element={<RequestsApprovals />} />
                <Route path="reports" element={<ReportsAnalytics />} />
                <Route path="settings" element={<SystemSettings />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="notifications" element={<AdminNotifications />} />
                <Route path="calendar" element={<Calendar />} />
              </Route>

              {/* Catch-all for undefined routes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </CalendarProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
