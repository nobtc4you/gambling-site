import useWallet from '../../hooks/useWallet';

export function BalanceDisplay({ variant = 'full', showCurrency = true }) {
  const { balance, currency, loading } = useWallet();

  const formatBalance = (amount) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  if (loading) {
    return <span className="loading-spinner" />;
  }

  if (variant === 'compact') {
    return (
      <span className="balance-compact">
        {showCurrency && '$'}{formatBalance(balance)}
      </span>
    );
  }

  return (
    <div className="balance-display card" style={{ textAlign: 'center' }}>
      <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
        Your Balance
      </p>
      <h1 style={{
        fontSize: '48px',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        ${formatBalance(balance)}
      </h1>
      {showCurrency && (
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
          {currency}
        </p>
      )}
    </div>
  );
}

export default BalanceDisplay;
