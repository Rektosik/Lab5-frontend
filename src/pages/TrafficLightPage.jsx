import TrafficLights from '../components/TrafficLights.jsx';
import Controls from '../components/Controls.jsx';
import SavePanel from '../components/SavePanel.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useTrafficLights } from '../context/useTrafficLights.js';

function TrafficLightPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    serverSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
    saveStatus,
    saveError,
    saveCurrentSignal,
  } = useTrafficLights();

  if (loadStatus === 'loading') {
    return (
      <div className="page">
        <h1>Світлофор</h1>
        <StatusMessage kind="loading" text="Завантаження даних світлофора…" />
      </div>
    );
  }

  if (loadStatus === 'error') {
    return (
      <div className="page">
        <h1>Світлофор</h1>
        <StatusMessage
          kind="error"
          text="Не вдалося завантажити збережений серверний стан."
          details={loadError}
          onRetry={reloadTrafficLights}
        />
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Світлофор</h1>
      <TrafficLights
        currentSignal={currentSignal}
        orientation={orientation}
        disabled={isAutomatic}
        onSelect={selectSignal}
      />
      <Controls
        isAutomatic={isAutomatic}
        onStart={startAutomatic}
        onStop={stopAutomatic}
        onToggleOrientation={toggleOrientation}
      />
      <SavePanel
        serverSignal={serverSignal}
        currentSignal={currentSignal}
        saveStatus={saveStatus}
        saveError={saveError}
        onSave={saveCurrentSignal}
      />
    </div>
  );
}

export default TrafficLightPage;