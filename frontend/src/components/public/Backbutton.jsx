import { Link } from "react-router-dom";

function BackButton({ to, children }) {
  return (
    <Link
      to={to}
      className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
    >
      <span
        aria-hidden="true"
        className="transition-transform group-hover:-translate-x-1"
      >
        ←
      </span>
      {children}
    </Link>
  );
}

export default BackButton;