import StatsBar from '../components/StatsBar.jsx';
import { useTrafficLights } from '../context/useTrafficLights.js';

function StatsPage() {
  const { clicks, totalClicks, currentSignal, orientation, isAutomatic } =
    useTrafficLights();

  return (
    <div className="page">
      <h1>Статистика</h1>
      <StatsBar
        clicks={clicks}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
      />
    </div>
  );
}

export default StatsPage;