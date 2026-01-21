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
        maxWidth: '900px',
        margin: '0 auto',
        padding: '60px 20px'
      }}>
        <h1 style={{
          fontSize: '56px',
          fontWeight: '700',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #ffd700 0%, #ff6b6b 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          🎰 Casino Royale
        </h1>

        <p style={{
          fontSize: '22px',
          color: 'rgba(255,255,255,0.7)',
          marginBottom: '40px'
        }}>
          Play. Win. Cash out. It's that simple.
        </p>

        {isAuthenticated ? (
          <div className="card" style={{ display: 'inline-block', maxWidth: 400 }}>
            <p style={{ marginBottom: '10px', color: 'rgba(255,255,255,0.7)' }}>Welcome back, {user?.username}!</p>
            <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#ffd700' }}>
              💰 ${balance.toFixed(2)}
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/slots" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a5a 100%)' }}>
                🎰 Play Slots
              </Link>
              <Link to="/wallet" className="btn btn-secondary">
                💳 Wallet
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '18px' }}>
              Start Playing
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '15px 40px', fontSize: '18px' }}>
              Sign In
            </Link>
          </div>
        )}

        {/* Games Section */}
        <h2 style={{ marginTop: '80px', marginBottom: '30px', color: '#ffd700' }}>🎮 Our Games</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '60px'
        }}>
          <Link to={isAuthenticated ? "/slots" : "/login"} style={{ textDecoration: 'none' }}>
            <div className="card" style={{
              background: 'linear-gradient(135deg, #2d1f3d 0%, #1a1225 100%)',
              border: '2px solid #ffd700',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}>
              <div style={{ fontSize: '60px', marginBottom: '15px' }}>🎰</div>
              <h3 style={{ marginBottom: '10px', color: '#ffd700' }}>Slot Machine</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '15px' }}>
                Classic 3x3 slots with rows, columns, and diagonal wins. Match symbols to win big!
              </p>
              <div style={{ color: '#4ade80', fontWeight: 'bold' }}>Up to 10x multiplier!</div>
            </div>
          </Link>

          <div className="card" style={{ opacity: 0.5 }}>
            <div style={{ fontSize: '60px', marginBottom: '15px' }}>🃏</div>
            <h3 style={{ marginBottom: '10px' }}>Blackjack</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Coming soon! Classic 21 card game.
            </p>
            <div style={{ color: '#888' }}>Coming Soon</div>
          </div>

          <div className="card" style={{ opacity: 0.5 }}>
            <div style={{ fontSize: '60px', marginBottom: '15px' }}>🎲</div>
            <h3 style={{ marginBottom: '10px' }}>Dice</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Coming soon! Roll the dice and win.
            </p>
            <div style={{ color: '#888' }}>Coming Soon</div>
          </div>
        </div>

        {/* Features Section */}
        <h2 style={{ marginBottom: '30px', color: '#fff' }}>Why Play With Us?</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>💸 Instant Deposits</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Add funds to your wallet instantly and start playing right away.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>🔒 Secure</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              All transactions are protected with industry-standard security.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>🚀 Fast Payouts</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Withdraw your winnings anytime with our fast payout system.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '10px' }}>🎁 $100 Welcome Bonus</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              New users get $100 free credits to start playing!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
