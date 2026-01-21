import { Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WalletProvider } from './context/WalletContext';
import AuthGuard from './components/auth/AuthGuard';
import useAuth from './hooks/useAuth';
import useWallet from './hooks/useWallet';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import WalletPage from './pages/WalletPage';
import SlotsPage from './pages/SlotsPage';
import AdminPage from './pages/AdminPage';

function Navigation() {
  const { isAuthenticated, user, logout } = useAuth();
  const { balance } = useWallet();

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        🎰 Casino
      </Link>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <Link to="/slots" className="nav-link">
              🎰 Slots
            </Link>
            <Link to="/wallet" className="nav-link">
              💰 ${balance.toFixed(2)}
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>
              {user?.username}
            </span>
            {user?.role === 'admin' && (
              <Link to="/admin" className="nav-link" style={{ color: '#ffd700' }}>
                ⚙️ Admin
              </Link>
            )}
            <button
              onClick={logout}
              className="btn btn-secondary"
              style={{ padding: '8px 16px' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

function AppContent() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/wallet"
          element={
            <AuthGuard>
              <WalletPage />
            </AuthGuard>
          }
        />
        <Route
          path="/slots"
          element={
            <AuthGuard>
              <SlotsPage />
            </AuthGuard>
          }
        />
        <Route
          path="/admin"
          element={
            <AuthGuard requireAdmin>
              <AdminPage />
            </AuthGuard>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <WalletProvider>
        <AppContent />
      </WalletProvider>
    </AuthProvider>
  );
}

export default App;
