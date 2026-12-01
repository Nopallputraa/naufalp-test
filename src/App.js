import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import ContactPage from './components/ContactPage';
import DashboardPage from './components/DashboardPage';
import { useState } from 'react';

function App() {
  const [user, setUser] = useState(() => {
    const id = localStorage.getItem('userId');
    const username = localStorage.getItem('username');

    return id && username ? { id, username } : null;
  });

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            user ? <Navigate to="/dashboard" replace /> : <LoginPage onLoginSuccess={setUser} />
          }
        />
        <Route
          path="/register"
          element={
            user ? <Navigate to="/dashboard" replace /> : <RegisterPage />
          }
        />
        <Route
          path="/lupa-password"
          element={
            user ? <Navigate to="/dashboard" replace /> : <ForgotPasswordPage />
          }
        />
        <Route path="/hubungi-kami" element={<ContactPage />} />
        <Route
          path="/dashboard"
          element={
            user ? <DashboardPage user={user} /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="*"
          element={<Navigate to={user ? '/dashboard' : '/login'} replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
