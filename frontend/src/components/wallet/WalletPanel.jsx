import { useState } from 'react';
import BalanceDisplay from './BalanceDisplay';
import DepositForm from './DepositForm';
import WithdrawForm from './WithdrawForm';
import TransactionHistory from './TransactionHistory';

export function WalletPanel() {
  const [activeTab, setActiveTab] = useState('deposit');

  return (
    <div className="wallet-panel">
      <BalanceDisplay />

      <div style={{
        display: 'flex',
        gap: '10px',
        marginTop: '20px',
        marginBottom: '20px'
      }}>
        <button
          className={`btn ${activeTab === 'deposit' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('deposit')}
          style={{ flex: 1 }}
        >
          Deposit
        </button>
        <button
          className={`btn ${activeTab === 'withdraw' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('withdraw')}
          style={{ flex: 1 }}
        >
          Withdraw
        </button>
        <button
          className={`btn ${activeTab === 'history' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('history')}
          style={{ flex: 1 }}
        >
          History
        </button>
      </div>

      {activeTab === 'deposit' && <DepositForm />}
      {activeTab === 'withdraw' && <WithdrawForm />}
      {activeTab === 'history' && <TransactionHistory />}
    </div>
  );
}

export default WalletPanel;
