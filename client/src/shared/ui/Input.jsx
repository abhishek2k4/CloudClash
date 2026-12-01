export default function Input({ className = "", ...props }) {
  return <input className={["input-control", className].filter(Boolean).join(" ")} {...props} />;
}
