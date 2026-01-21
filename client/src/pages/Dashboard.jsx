import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ width: 'auto' }}>
          Logout
        </button>
      </div>

      <div className="user-info">
        <h2>Welcome, {user?.username}!</h2>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>User ID:</strong> {user?.id}
        </p>
        <p>
          <strong>Member since:</strong>{' '}
          {user?.createdAt && new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div style={{ marginTop: '2rem', opacity: 0.7, textAlign: 'center' }}>
        <p>This is a protected page. Only authenticated users can see this.</p>
      </div>
    </div>
  );
}
