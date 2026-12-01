import './SavePanel.css';

function SavePanel({ serverSignal, currentSignal, saveStatus, saveError, onSave }) {
  const isSaving = saveStatus === 'loading';

  return (
    <div className="save-panel">
      <p>
        Збережено на сервері: <strong>{serverSignal}</strong>
      </p>
      <p>
        У пам’яті: <strong>{currentSignal}</strong>
      </p>

      <button
        type="button"
        className="save-panel__btn"
        onClick={onSave}
        disabled={isSaving}
      >
        {isSaving ? 'Збереження…' : 'Зберегти поточний сигнал'}
      </button>

      {saveStatus === 'success' && (
        <p className="save-panel__ok">Сервер підтвердив збереження.</p>
      )}
      {saveStatus === 'error' && (
        <p className="save-panel__error" role="alert">
          Не вдалося зберегти: {saveError}. Збереження на сервері не підтверджено.
        </p>
      )}
    </div>
  );
}

export default SavePanel;