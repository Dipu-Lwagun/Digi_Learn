
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { navLinks } from "../data/navLinks";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const handleApplyNow = () => {
    setIsOpen(false);
    navigate("/Apply");
  };

  return (
    <nav className="relative z-50 w-full shadow-md bg-background transition-colors duration-300">

      <div className="flex justify-between items-center gap-3 px-4 sm:px-6 lg:px-5 xl:px-10">

        {/* Logo */}
        <img
          src={logo}
          alt="Digi Learn Logo"
          className="h-14 sm:h-16 lg:h-20 w-auto object-contain"
        />

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-8">

          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `text-sm xl:text-base font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-body"
                    : "text-heading hover:text-accent"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>

        {/* Navbar Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">

          {/* Light and Dark Mode */}
          <ThemeToggle />

          {/* Desktop Apply Button */}
          <button
            type="button"
            onClick={handleApplyNow}
            className="hidden lg:block bg-button hover:bg-button-hover text-white px-4 py-2 rounded-full text-sm xl:text-base font-medium whitespace-nowrap cursor-pointer transition-colors duration-300"
          >
            Apply Now
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden text-heading p-2 cursor-pointer transition-colors duration-300"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute top-full left-0 w-full bg-background border-t border-border shadow-lg px-4 sm:px-6 py-5 transition-colors duration-300"
        >

          <div className="flex flex-col gap-3">

            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium px-3 py-2 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-section text-body"
                      : "text-heading hover:bg-surface hover:text-accent"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* Mobile Apply Button */}
            <button
              type="button"
              onClick={handleApplyNow}
              className="w-full bg-button hover:bg-button-hover text-white py-3 mt-2 rounded-full font-semibold cursor-pointer transition-colors duration-300"
            >
              Apply Now
            </button>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
