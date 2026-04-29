export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className="dlt-field">
      {label ? <span className="dlt-label">{label}</span> : null}
      <input className={`dlt-input ${className}`.trim()} {...props} />
      {error ? <small style={{ color: 'var(--accent-danger)' }}>{error}</small> : null}
    </label>
  );
}