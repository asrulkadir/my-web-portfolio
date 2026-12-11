import React from "react";
import { Link } from "react-router-dom";

const links = [
  { label: "About", to: "/#about" },
  { label: "Experience", to: "/#experience" },
  { label: "Skills", to: "/#skills" },
  { label: "Work", to: "/#work" },
];

const Nav = () => (
  <header className="sticky top-0 z-10 border-b border-app-line bg-white">
    <nav
      aria-label="Main"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-8 py-4"
    >
      <Link to="/" className="font-display text-xl font-bold text-app-text">
        Asrul Kadir
      </Link>
      <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-medium">
        {links.map(({ label, to }) => (
          <li key={label} className="max-sm:hidden">
            <Link to={to} className="text-app-text hover:text-primary-dark">
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="/#contact"
            className="rounded-lg bg-primary-dark px-5 py-2.5 text-white hover:bg-app-text"
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  </header>
);

export default Nav;
