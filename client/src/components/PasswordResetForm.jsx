import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PasswordResetForm() {
  const { resetPassword, error, clearError } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const token = searchParams.get('token');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch('newPassword');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    clearError();
    setSuccess(false);

    try {
      await resetPassword({
        token,
        newPassword: data.newPassword,
      });
      setSuccess(true);
      // Redirect to login after 2 seconds
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      // Error is handled by AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="card">
        <h1>Invalid Link</h1>
        <div className="alert alert-error">
          This password reset link is invalid or has expired.
        </div>
        <div className="links">
          <Link to="/forgot-password">Request a new reset link</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Set New Password</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && (
        <div className="alert alert-success">
          Password reset successfully! Redirecting to login...
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="newPassword">New Password</label>
          <input
            id="newPassword"
            type="password"
            placeholder="Enter new password"
            {...register('newPassword', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters',
              },
              validate: {
                hasUppercase: (value) =>
                  /[A-Z]/.test(value) || 'Password must contain at least one uppercase letter',
                hasLowercase: (value) =>
                  /[a-z]/.test(value) || 'Password must contain at least one lowercase letter',
                hasNumber: (value) =>
                  /[0-9]/.test(value) || 'Password must contain at least one number',
              },
            })}
          />
          {errors.newPassword && (
            <span className="error-message">{errors.newPassword.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm New Password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Confirm new password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) =>
                value === password || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword.message}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting || success}>
          {isSubmitting ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>

      <div className="links">
        <Link to="/login">Back to login</Link>
      </div>
    </div>
  );
}
