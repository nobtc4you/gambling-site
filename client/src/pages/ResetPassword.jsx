import { useSearchParams } from 'react-router-dom';
import PasswordResetRequest from '../components/PasswordResetRequest';
import PasswordResetForm from '../components/PasswordResetForm';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const hasToken = searchParams.has('token');

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      {hasToken ? <PasswordResetForm /> : <PasswordResetRequest />}
    </div>
  );
}
