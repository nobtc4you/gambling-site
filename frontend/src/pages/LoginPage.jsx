import { useNavigate, useLocation } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSuccess = () => {
    const from = location.state?.from?.pathname || '/wallet';
    navigate(from, { replace: true });
  };

  return (
    <div className="container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 'calc(100vh - 100px)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <LoginForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}

export default LoginPage;
