import { useState } from 'react';
import useWallet from '../../hooks/useWallet';

export function WithdrawForm({ onSuccess }) {
  const { balance, withdraw, loading, error, clearError } = useWallet();
  const [amount, setAmount] = useState('');
  const [localError, setLocalError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleMaxAmount = () => {
    setAmount(balance.toString());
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

    if (numAmount > balance) {
      setLocalError('Insufficient balance');
      return;
    }

    try {
      await withdraw(numAmount);
      setSuccess(true);
      setAmount('');
      onSuccess?.();
    } catch (err) {
      setLocalError(err.message);
    }
  };

  const displayError = localError || error;

  return (
    <div className="withdraw-form card">
      <h3 style={{ marginBottom: '20px' }}>Withdraw Funds</h3>

      <div style={{ marginBottom: '15px' }}>
        <button
          type="button"
          className="quick-btn"
          onClick={handleMaxAmount}
          disabled={loading || balance === 0}
        >
          Max (${balance.toFixed(2)})
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="withdrawAmount">Amount</label>
          <input
            type="number"
            id="withdrawAmount"
            className="input"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setLocalError('');
              setSuccess(false);
            }}
            placeholder="Enter amount"
            min="0.01"
            max={balance}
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
            Withdrawal successful!
          </div>
        )}

        <button
          type="submit"
          className="btn btn-danger"
          style={{ width: '100%' }}
          disabled={loading || !amount || balance === 0}
        >
          {loading ? <span className="loading-spinner" /> : 'Withdraw'}
        </button>
      </form>
    </div>
  );
}

export default WithdrawForm;
