// Alert component with type variants: error, warning, info, success
// Supports both emoji/icon text via `icon` and image via `iconSrc` from assets
// Usage: <Alert type="error" iconSrc={imgPath} message="Custom message">This is error alert box</Alert>

export default function Alert({ 
  type = "info", 
  iconSrc, 
  icon, 
  message,
  children 
}) {
  const className = ["alert", `alert-${type}`].join(" ");
  const displayMessage = message || children;
  return (
    <div className={className} role="alert">
      {iconSrc ? (
        <img src={iconSrc} alt="" aria-hidden className="alert-icon-img" />
      ) : icon ? (
        <span className="alert-icon" aria-hidden>{icon}</span>
      ) : null}
      <span className="alert-text">{displayMessage}</span>
    </div>
  );
}

