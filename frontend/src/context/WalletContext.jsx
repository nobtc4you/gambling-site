import { createContext, useState, useEffect, useCallback, useContext } from 'react';
import walletApi from '../api/walletApi';
import { AuthContext } from './AuthContext';

export const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [balance, setBalance] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState(null);

  // Fetch balance when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchBalance();
    } else {
      setBalance(0);
      setTransactions([]);
    }
  }, [isAuthenticated]);

  const fetchBalance = useCallback(async () => {
    try {
      const wallet = await walletApi.getBalance();
      setBalance(wallet.balance);
      setCurrency(wallet.currency);
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    }
  }, []);

  const deposit = useCallback(async (amount) => {
    setLoading(true);
    setError(null);
    try {
      const result = await walletApi.deposit(amount);
      setBalance(result.balance);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || 'Deposit failed';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const withdraw = useCallback(async (amount) => {
    setLoading(true);
    setError(null);
    try {
      const result = await walletApi.withdraw(amount);
      setBalance(result.balance);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || 'Withdrawal failed';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const placeBet = useCallback(async (amount, gameType = 'slots', gameRoundId = null) => {
    setError(null);
    try {
      const result = await walletApi.placeBet(amount, gameType, gameRoundId);
      setBalance(result.balance);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || 'Bet failed';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const recordWin = useCallback(async (amount, gameType = 'slots', gameRoundId = null, multiplier = null) => {
    setError(null);
    try {
      const result = await walletApi.recordWin(amount, gameType, gameRoundId, multiplier);
      setBalance(result.balance);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to record win';
      setError(message);
      throw new Error(message);
    }
  }, []);

  const fetchTransactions = useCallback(async (options = {}) => {
    setLoading(true);
    try {
      const result = await walletApi.getTransactions(options);
      setTransactions(result.transactions);
      setPagination(result.pagination);
      return result;
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    balance,
    currency,
    loading,
    error,
    transactions,
    pagination,
    fetchBalance,
    deposit,
    withdraw,
    placeBet,
    recordWin,
    fetchTransactions,
    clearError: () => setError(null)
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export default WalletContext;
