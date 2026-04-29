export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variantClass =
    variant === 'secondary'
      ? 'dlt-btn-secondary'
      : variant === 'danger'
        ? 'dlt-btn-danger'
        : variant === 'success'
          ? 'dlt-btn-success'
          : 'dlt-btn-primary';

  return (
    <button className={`dlt-btn ${variantClass} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}