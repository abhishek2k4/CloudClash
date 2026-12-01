const VARIANTS = ["primary", "secondary", "warning", "danger"];

export default function Button({
  variant = "primary",
  size,
  full = false,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const classes = [
    "btn",
    VARIANTS.includes(variant) ? "btn-" + variant : "btn-primary",
    size === "sm" ? "btn-sm" : "",
    full ? "btn-full" : "",
    className
  ].filter(Boolean).join(" ");

  return <button type={type} className={classes} {...props}>{children}</button>;
}
