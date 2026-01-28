import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import StudentSubmissionsPage from './pages/StudentSubmissionsPage';
import ChallengeDetailPage from './pages/ChallengeDetailPage';
import CodeChallengePage from './pages/CodeChallengePage';
import AdminDashboard from './pages/AdminDashboard';
import CreateChallengePage from './pages/CreateChallengePage';
import AdminChallengePage from './pages/AdminChallengePage';

import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<HomePage />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/code-challenge/:id"
            element={
              <ProtectedRoute requiredRole="student">
                <CodeChallengePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/challenge/:id"
            element={
              <ProtectedRoute requiredRole="student">
                <ChallengeDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/submissions"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentSubmissionsPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/create-challenge"
            element={
              <ProtectedRoute requiredRole="admin">
                <CreateChallengePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/challenge/:id"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminChallengePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
