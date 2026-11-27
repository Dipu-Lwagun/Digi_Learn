
import React from "react";
import Logo from "../assets/logo.png";
import { navLinks } from "../data/navLinks";
import { NavLink } from "react-router-dom";
import { ContactDetails } from "../data/Contactdetails";

const Footer = () => {
  return (
    <footer className="bg-primary dark:bg-brand-dark pt-10 pb-5 transition-colors duration-300">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_0.6fr_1.5fr] gap-8 lg:gap-10 items-start px-4 sm:px-6 md:px-10 lg:px-20">

        {/* Logo and Description */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">

          <img
            src={Logo}
            alt="Digi Learn Info Tech Logo"
            className="h-32 sm:h-40 lg:h-50 w-auto max-w-full object-contain"
          />

          <p className="font-light text-white text-sm md:text-base">
            Learn today, lead tomorrow.
          </p>

          <p className="font-light text-white text-sm md:text-base mt-1">
            IT training institute in Kathmandu.
          </p>

        </div>

        {/* Navigation Links */}
        <div className="text-center md:text-left">

          <h2 className="text-subheading font-semibold text-lg mb-4">
            Pages
          </h2>

          <nav className="flex flex-col gap-2">

            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `font-normal text-sm md:text-base transition-colors duration-300 ${
                    isActive
                      ? "text-subheading"
                      : "text-white hover:text-subheading"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>
        </div>

        {/* Contact Section */}
        <div className="md:col-span-2 lg:col-span-1 min-w-0">

          <h2 className="text-subheading font-semibold text-lg uppercase text-center mb-4">
            Contacts
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {ContactDetails.map((item) => (
              <div
                key={item.location}
                className="bg-secondary dark:bg-primary border border-accent/30 shadow-md p-4 w-full min-w-0 text-center rounded-[10px] hover:border-accent transition-colors duration-300"
              >

                <a
                  href={`tel:${item.contactnbr}`}
                  className="text-white hover:text-subheading font-bold text-base md:text-lg wrap-break-word transition-colors duration-300"
                >
                  {item.contactnbr}
                </a>

                <p className="font-light text-white text-sm mt-2">
                  {item.office}
                </p>

                <p className="font-light text-white text-sm mt-1">
                  {item.location}
                </p>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Divider */}
      <hr className="border-accent/50 mx-4 sm:mx-6 md:mx-10 lg:mx-20 mt-10 mb-5" />

      {/* Copyright */}
      <div className="text-center px-4">

        <p className="text-white font-light text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} Digi Learn. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
