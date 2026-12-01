import './Controls.css';

function Controls({ isAutomatic, onStart, onStop, onToggleOrientation }) {
  return (
    <div className="controls">
      <button type="button" className="controls__btn" onClick={onStart} disabled={isAutomatic}>
        Запустити
      </button>
      <button type="button" className="controls__btn" onClick={onStop} disabled={!isAutomatic}>
        Зупинити
      </button>
      <button type="button" className="controls__btn" onClick={onToggleOrientation}>
        Перемкнути орієнтацію
      </button>
    </div>
  );
}

export default Controls;