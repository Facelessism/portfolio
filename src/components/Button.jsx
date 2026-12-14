
import { Link } from "react-router-dom";

function Button({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  download = false,
}) {
  const classes = `button button-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      download={download || undefined}
    >
      {children}
    </a>
  );
}

export default Button;
