import { useState, useEffect } from 'react';
import api from '../api/axios';

function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes, txRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/transactions?limit=50')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data.users);
      setTransactions(txRes.data.transactions);
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleWithdrawFunds = async () => {
    const amount = prompt('Enter amount to withdraw from house wallet:');
    if (amount && !isNaN(amount)) {
      try {
        await api.post('/admin/withdraw', { amount: parseFloat(amount) });
        alert('Withdrawal successful!');
        fetchAdminData();
      } catch (err) {
        alert('Withdrawal failed: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleSetUserBalance = async (userId, username) => {
    const amount = prompt(`Set new balance for ${username}:`);
    if (amount && !isNaN(amount)) {
      try {
        await api.post(`/admin/users/${userId}/balance`, { balance: parseFloat(amount) });
        alert('Balance updated!');
        fetchAdminData();
      } catch (err) {
        alert('Failed: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  if (loading) {
    return <div className="page" style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div className="page admin-page" style={{ padding: '20px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <h1 style={{ color: '#ffd700', marginBottom: 30 }}>⚙️ Admin Dashboard</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
        {['dashboard', 'users', 'transactions', 'instructions'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: activeTab === tab ? '#ffd700' : 'rgba(255,255,255,0.1)',
              color: activeTab === tab ? '#1a1a2e' : '#fff',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && stats && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 30 }}>
            <StatCard label="Total Users" value={stats.totalUsers} />
            <StatCard label="House Balance" value={`$${stats.houseBalance?.toFixed(2) || '0.00'}`} color="#4ade80" />
            <StatCard label="Total Deposits" value={`$${stats.totalDeposits?.toFixed(2) || '0.00'}`} />
            <StatCard label="Total Withdrawals" value={`$${stats.totalWithdrawals?.toFixed(2) || '0.00'}`} />
            <StatCard label="Total Bets" value={`$${stats.totalBets?.toFixed(2) || '0.00'}`} />
            <StatCard label="Total Payouts" value={`$${stats.totalPayouts?.toFixed(2) || '0.00'}`} />
            <StatCard label="House Profit" value={`$${stats.houseProfit?.toFixed(2) || '0.00'}`} color={stats.houseProfit >= 0 ? '#4ade80' : '#ff6b6b'} />
          </div>

          <button
            onClick={handleWithdrawFunds}
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(180deg, #4ade80 0%, #22c55e 100%)',
              color: '#1a1a2e',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: 16
            }}
          >
            💸 Withdraw House Funds
          </button>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                <th style={thStyle}>Username</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Balance</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Joined</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <td style={tdStyle}>{user.username}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>${user.balance?.toFixed(2)}</td>
                  <td style={tdStyle}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: 4,
                      background: user.role === 'admin' ? '#ffd700' : 'rgba(255,255,255,0.1)',
                      color: user.role === 'admin' ? '#1a1a2e' : '#fff'
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={tdStyle}>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => handleSetUserBalance(user._id, user.username)}
                      style={{ padding: '5px 10px', cursor: 'pointer' }}
                    >
                      Set Balance
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Game</th>
                <th style={thStyle}>Balance After</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <td style={tdStyle}>{new Date(tx.createdAt).toLocaleString()}</td>
                  <td style={tdStyle}>{tx.user?.username || 'N/A'}</td>
                  <td style={tdStyle}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: 4,
                      background: getTypeColor(tx.type),
                      color: '#fff'
                    }}>
                      {tx.type}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, color: tx.amount >= 0 ? '#4ade80' : '#ff6b6b' }}>
                    {tx.amount >= 0 ? '+' : ''}${tx.amount?.toFixed(2)}
                  </td>
                  <td style={tdStyle}>{tx.gameType || '-'}</td>
                  <td style={tdStyle}>${tx.balanceAfter?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Instructions Tab */}
      {activeTab === 'instructions' && (
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: 30, borderRadius: 12, lineHeight: 1.8 }}>
          <h2 style={{ color: '#ffd700', marginBottom: 20 }}>📖 Admin Instructions</h2>

          <Section title="🏠 House Wallet & Profit">
            <p>The house wallet automatically accumulates profits from player losses. When players lose bets, the house keeps the money. When players win, payouts come from the house balance.</p>
            <p><strong>House Profit</strong> = Total Bets - Total Payouts</p>
            <p>To withdraw profits, click "Withdraw House Funds" and enter the amount. This will transfer funds to your designated withdrawal address (configured in backend settings).</p>
          </Section>

          <Section title="💰 Managing User Balances">
            <p>From the Users tab, you can:</p>
            <ul>
              <li>View all registered users and their current balances</li>
              <li>Set a user's balance manually (for refunds, bonuses, or corrections)</li>
              <li>See when each user registered</li>
            </ul>
          </Section>

          <Section title="📊 Transaction Monitoring">
            <p>The Transactions tab shows all financial activity:</p>
            <ul>
              <li><strong>deposit</strong> - User added funds to their account</li>
              <li><strong>withdrawal</strong> - User withdrew funds from their account</li>
              <li><strong>bet</strong> - User placed a bet (negative amount)</li>
              <li><strong>win</strong> - User won a bet (positive amount)</li>
            </ul>
          </Section>

          <Section title="🔧 API Endpoints (Backend)">
            <pre style={{ background: '#1a1a2e', padding: 15, borderRadius: 8, overflow: 'auto' }}>
{`# User Authentication
POST /api/auth/register    - Register new user
POST /api/auth/login       - Login and get JWT token
POST /api/auth/logout      - Logout (invalidate token)
GET  /api/auth/me          - Get current user info

# Wallet Operations
GET  /api/wallet/balance   - Get user's balance
POST /api/wallet/deposit   - Deposit funds
POST /api/wallet/withdraw  - Withdraw funds
POST /api/wallet/bet       - Place a bet
POST /api/wallet/win       - Record a win

# Transactions
GET  /api/transactions     - Get transaction history

# Admin (requires admin role)
GET  /api/admin/stats      - Get platform statistics
GET  /api/admin/users      - List all users
GET  /api/admin/transactions - All transactions
POST /api/admin/users/:id/balance - Set user balance
POST /api/admin/withdraw   - Withdraw house funds`}
            </pre>
          </Section>

          <Section title="⚠️ Important Security Notes">
            <ul>
              <li>All API endpoints require JWT authentication (except register/login)</li>
              <li>Admin endpoints require the user to have role: 'admin'</li>
              <li>Never share your admin credentials</li>
              <li>Regularly monitor transactions for suspicious activity</li>
              <li>Keep the JWT_SECRET environment variable secure</li>
            </ul>
          </Section>

          <Section title="🚀 How to Create an Admin User">
            <p>Option 1: Use MongoDB directly:</p>
            <pre style={{ background: '#1a1a2e', padding: 15, borderRadius: 8, overflow: 'auto' }}>
{`# Connect to MongoDB
mongo mongodb://localhost:27017/gambling_site

# Update user to admin
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)`}
            </pre>
            <p style={{ marginTop: 15 }}>Option 2: Set ADMIN_EMAILS in .env and register with that email.</p>
          </Section>

          <Section title="💵 Retrieving Money (Withdrawals)">
            <p>To withdraw house profits to your bank/crypto wallet:</p>
            <ol>
              <li>Check the House Balance on the Dashboard</li>
              <li>Click "Withdraw House Funds"</li>
              <li>Enter the amount to withdraw</li>
              <li>The backend will process the withdrawal to your configured payment method</li>
            </ol>
            <p><strong>Configure withdrawal destination in:</strong> <code>backend/.env</code></p>
            <pre style={{ background: '#1a1a2e', padding: 15, borderRadius: 8, overflow: 'auto' }}>
{`WITHDRAWAL_WALLET_ADDRESS=your_crypto_wallet
WITHDRAWAL_BANK_ACCOUNT=your_bank_details`}
            </pre>
          </Section>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color = '#fff' }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.05)',
      padding: 20,
      borderRadius: 12,
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 5 }}>{label}</div>
      <div style={{ color, fontSize: 24, fontWeight: 'bold' }}>{value}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 30 }}>
      <h3 style={{ color: '#fff', marginBottom: 10 }}>{title}</h3>
      <div style={{ color: 'rgba(255,255,255,0.8)' }}>{children}</div>
    </div>
  );
}

const thStyle = { textAlign: 'left', padding: '12px 15px', color: 'rgba(255,255,255,0.6)', fontWeight: 'normal' };
const tdStyle = { padding: '12px 15px' };

function getTypeColor(type) {
  switch(type) {
    case 'deposit': return '#4ade80';
    case 'withdrawal': return '#f59e0b';
    case 'bet': return '#ef4444';
    case 'win': return '#22c55e';
    default: return '#666';
  }
}

export default AdminPage;
