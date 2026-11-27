
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumb = () => {
  const location = useLocation();

  const paths = location.pathname.split("/").filter(Boolean);

  const formatPath = (path) => {
    return path
      .replaceAll("-", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs sm:text-sm md:text-base font-medium">

        {/* Home Link */}
        <li>
          <Link
            to="/"
            className="flex items-center gap-2 text-subheading hover:text-white transition-colors duration-300"
          >
            <Home size={16} className="shrink-0" />
            Home
          </Link>
        </li>

        {/* Dynamic Paths */}
        {paths.map((path, index) => {
          const url =
            "/" + paths.slice(0, index + 1).join("/");

          const isLast = index === paths.length - 1;

          return (
            <li
              key={url}
              className="flex items-center gap-2 min-w-0 max-w-full"
            >
              <ChevronRight
                size={16}
                className="text-white/60 shrink-0"
                aria-hidden="true"
              />

              {isLast ? (
                <span
                  aria-current="page"
                  className="text-white font-semibold wrap-break-word min-w-0"
                >
                  {formatPath(path)}
                </span>
              ) : (
                <Link
                  to={url}
                  className="text-subheading hover:text-white transition-colors duration-300"
                >
                  {formatPath(path)}
                </Link>
              )}
            </li>
          );
        })}

      </ol>
    </nav>
  );
};

export default Breadcrumb;
