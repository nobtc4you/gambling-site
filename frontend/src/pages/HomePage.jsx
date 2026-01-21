import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useWallet from '../hooks/useWallet';

export function HomePage() {
  const { isAuthenticated, user } = useAuth();
  const { balance } = useWallet();

  return (
    <div className="container">
      <div style={{
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto',
        padding: '60px 20px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: '700',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Welcome to Gaming Wallet
        </h1>

        <p style={{
          fontSize: '20px',
          color: 'rgba(255,255,255,0.7)',
          marginBottom: '40px'
        }}>
          Your secure wallet for gaming. Deposit, withdraw, and play with ease.
        </p>

        {isAuthenticated ? (
          <div className="card" style={{ display: 'inline-block' }}>
            <p style={{ marginBottom: '10px' }}>Welcome back, {user?.username}!</p>
            <p style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
              Balance: ${balance.toFixed(2)}
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <Link to="/wallet" className="btn btn-primary">
                Go to Wallet
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/login" className="btn btn-primary">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Create Account
            </Link>
          </div>
        )}

        <div style={{
          marginTop: '80px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>Instant Deposits</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Add funds to your wallet instantly and start playing right away.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>Secure Transactions</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              All transactions are protected with industry-standard security.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>Easy Withdrawals</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Withdraw your winnings anytime with our fast payout system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
