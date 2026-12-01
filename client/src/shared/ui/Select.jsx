export default function Select({ className = "", children, ...props }) {
  return <select className={["select-control", className].filter(Boolean).join(" ")} {...props}>{children}</select>;
}
