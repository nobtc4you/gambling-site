import { useState } from 'react';
import useWallet from '../../hooks/useWallet';

const QUICK_AMOUNTS = [10, 25, 50, 100];

export function DepositForm({ onSuccess }) {
  const { deposit, loading, error, clearError } = useWallet();
  const [amount, setAmount] = useState('');
  const [localError, setLocalError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleQuickAmount = (value) => {
    setAmount(value.toString());
    setLocalError('');
    setSuccess(false);
    clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setSuccess(false);
    clearError();

    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      setLocalError('Please enter a valid amount');
      return;
    }

    try {
      await deposit(numAmount);
      setSuccess(true);
      setAmount('');
      onSuccess?.();
    } catch (err) {
      setLocalError(err.message);
    }
  };

  const displayError = localError || error;

  return (
    <div className="deposit-form card">
      <h3 style={{ marginBottom: '20px' }}>Deposit Funds</h3>

      <div className="quick-buttons">
        {QUICK_AMOUNTS.map((value) => (
          <button
            key={value}
            type="button"
            className="quick-btn"
            onClick={() => handleQuickAmount(value)}
            disabled={loading}
          >
            ${value}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="depositAmount">Amount</label>
          <input
            type="number"
            id="depositAmount"
            className="input"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setLocalError('');
              setSuccess(false);
            }}
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            disabled={loading}
          />
        </div>

        {displayError && (
          <div className="error-message" style={{ marginBottom: '12px' }}>
            {displayError}
          </div>
        )}

        {success && (
          <div className="success-message" style={{ marginBottom: '12px' }}>
            Deposit successful!
          </div>
        )}

        <button
          type="submit"
          className="btn btn-success"
          style={{ width: '100%' }}
          disabled={loading || !amount}
        >
          {loading ? <span className="loading-spinner" /> : 'Deposit'}
        </button>
      </form>
    </div>
  );
}

export default DepositForm;
