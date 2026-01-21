import { useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';

export function RegisterPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/wallet', { replace: true });
  };

  return (
    <div className="container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 'calc(100vh - 100px)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <RegisterForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}

export default RegisterPage;
