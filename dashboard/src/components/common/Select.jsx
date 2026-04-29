export default function Select({ label, options = [], className = '', ...props }) {
  return (
    <label className="dlt-field">
      {label ? <span className="dlt-label">{label}</span> : null}
      <select className={`dlt-select ${className}`.trim()} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}