const TYPE_CONFIG = {
  deposit: {
    icon: '+',
    color: '#38ef7d',
    label: 'Deposit'
  },
  withdraw: {
    icon: '-',
    color: '#f45c43',
    label: 'Withdrawal'
  },
  bet: {
    icon: '-',
    color: '#f45c43',
    label: 'Bet'
  },
  win: {
    icon: '+',
    color: '#38ef7d',
    label: 'Win'
  }
};

export function TransactionItem({ transaction }) {
  const config = TYPE_CONFIG[transaction.type] || TYPE_CONFIG.deposit;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div
      className="transaction-item"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        transition: 'background 0.2s'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: `${config.color}20`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.color,
            fontWeight: 'bold',
            fontSize: '18px'
          }}
        >
          {config.icon}
        </div>
        <div>
          <div style={{ fontWeight: '500' }}>{config.label}</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
            {transaction.description || formatDate(transaction.createdAt)}
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div style={{ color: config.color, fontWeight: '600' }}>
          {config.icon === '+' ? '+' : '-'}${formatAmount(transaction.amount)}
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
          ${formatAmount(transaction.balanceAfter)}
        </div>
      </div>
    </div>
  );
}

export default TransactionItem;
