import SlotMachine from '../components/games/SlotMachine';

function SlotsPage() {
  return (
    <div className="page slots-page">
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 80px)',
        padding: '20px'
      }}>
        <SlotMachine />
      </div>
    </div>
  );
}

export default SlotsPage;
