import { useState, useEffect } from 'react';
import useWallet from '../../hooks/useWallet';
import TransactionItem from './TransactionItem';

const TRANSACTION_TYPES = [
  { value: '', label: 'All' },
  { value: 'deposit', label: 'Deposits' },
  { value: 'withdraw', label: 'Withdrawals' },
  { value: 'bet', label: 'Bets' },
  { value: 'win', label: 'Wins' }
];

export function TransactionHistory() {
  const { transactions, pagination, fetchTransactions, loading } = useWallet();
  const [typeFilter, setTypeFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchTransactions({ page: currentPage, type: typeFilter || undefined });
  }, [currentPage, typeFilter, fetchTransactions]);

  const handleFilterChange = (type) => {
    setTypeFilter(type);
    setCurrentPage(1);
  };

  const handleNextPage = () => {
    if (pagination?.hasMore) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="transaction-history card">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h3>Transaction History</h3>

        <div className="quick-buttons" style={{ marginBottom: 0 }}>
          {TRANSACTION_TYPES.map((type) => (
            <button
              key={type.value}
              type="button"
              className="quick-btn"
              style={{
                background: typeFilter === type.value
                  ? 'rgba(102, 126, 234, 0.3)'
                  : undefined,
                borderColor: typeFilter === type.value ? '#667eea' : undefined
              }}
              onClick={() => handleFilterChange(type.value)}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {loading && transactions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <span className="loading-spinner" />
        </div>
      ) : transactions.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: 'rgba(255,255,255,0.5)'
        }}>
          No transactions found
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '20px' }}>
            {transactions.map((transaction) => (
              <TransactionItem key={transaction._id} transaction={transaction} />
            ))}
          </div>

          {pagination && pagination.pages > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px'
            }}>
              <button
                className="btn btn-secondary"
                onClick={handlePrevPage}
                disabled={currentPage === 1 || loading}
              >
                Previous
              </button>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>
                Page {currentPage} of {pagination.pages}
              </span>
              <button
                className="btn btn-secondary"
                onClick={handleNextPage}
                disabled={!pagination.hasMore || loading}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TransactionHistory;
