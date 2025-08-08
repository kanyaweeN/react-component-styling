export default function Button({ variant = "primary", size = "large", children }) {
  const className = [
    "btn",
    `btn-${variant}`,
    size ? `btn-${size}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return <button className={className}>{children}</button>;
}

