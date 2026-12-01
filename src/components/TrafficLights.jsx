import Light from './Light.jsx';
import './TrafficLights.css';

const COLORS = ['red', 'yellow', 'green'];

function TrafficLights({
  currentSignal,
  orientation = 'vertical',
  disabled = false,
  onSelect,
}) {
  return (
    <div className={`traffic-lights traffic-lights--${orientation}`}>
      {COLORS.map((color) => (
        <Light
          key={color}
          color={color}
          active={color === currentSignal}
          disabled={disabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default TrafficLights;