import WalletPanel from '../components/wallet/WalletPanel';

export function WalletPage() {
  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <WalletPanel />
      </div>
    </div>
  );
}

export default WalletPage;
