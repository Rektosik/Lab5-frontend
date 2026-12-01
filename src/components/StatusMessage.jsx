import './StatusMessage.css';

function StatusMessage({ kind, text, details, onRetry }) {
  return (
    <div
      className={`status-message status-message--${kind}`}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      <p className="status-message__text">{text}</p>
      {details && <p className="status-message__details">{details}</p>}
      {onRetry && (
        <button type="button" className="status-message__btn" onClick={onRetry}>
          Повторити
        </button>
      )}
    </div>
  );
}

export default StatusMessage;