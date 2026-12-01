export default function FormField({ id, label, children, className = "", hint, error, required = false }) {
  return (
    <div className={["field-group", className].filter(Boolean).join(" ")}>
      {label && <label className="field-label" htmlFor={id}>{label}{required ? " *" : ""}</label>}
      {children}
      {hint && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );
}
