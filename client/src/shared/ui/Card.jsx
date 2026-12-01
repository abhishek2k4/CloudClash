export default function Card({ className = "", children, ...props }) {
  return <section className={["surface-card", className].filter(Boolean).join(" ")} {...props}>{children}</section>;
}
