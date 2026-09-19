import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Button({ children, to, href, variant = "primary", className = "", ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition duration-300 ${
    variant === "primary"
      ? "bg-[var(--accent)] text-white hover:bg-[#7d6df0]"
      : "border border-[var(--border)] text-[var(--heading)] hover:border-[var(--accent)] hover:text-white"
  } ${className}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}

export default Button;