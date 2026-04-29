export default function Textarea({ label, className = '', ...props }) {
  return (
    <label className="dlt-field">
      {label ? <span className="dlt-label">{label}</span> : null}
      <textarea className={`dlt-textarea ${className}`.trim()} {...props} />
    </label>
  );
}