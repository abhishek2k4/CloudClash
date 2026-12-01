export default function Textarea({ className = "", ...props }) {
  return <textarea className={["textarea-control", className].filter(Boolean).join(" ")} {...props} />;
}
