import React from "react";
import { NavLink } from "react-router-dom";
import { NavListItems } from "./Navbar";

function Footer() {
  const openTerminal = () => {
    window.dispatchEvent(new Event("open-dev-terminal"));
  };

  return (
    <footer
      className="footer-gradient h-64 flex flex-col justify-center items-center gap-10"
      data-scroll-section
    >
      <h2 className="md:text-9xl text-5xl font-Kalnia select-none">
        Sudarshan.
      </h2>
      <div className="md:flex-row flex-col flex w-[75vw] justify-between md:items-start items-center mx-auto md:gap-0 gap-3">
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} Sudarshan Kakde</span>
          <button
            type="button"
            onClick={openTerminal}
            aria-label="Open developer terminal"
            title="Open Dev Terminal (`)"
            className="px-2 py-0.5 rounded-md border border-white/25 bg-black/25 font-mono text-xs text-white/85 hover:text-white hover:border-white/50 transition-colors"
          >
            &gt;_
          </button>
        </div>
        <nav aria-label="Footer navigation">
          <div className="flex flex-row flex-wrap justify-center gap-6">
            {NavListItems.map((item) => (
              <NavLink
                to={item.link}
                className="text-center uppercase opacity-90 hover:opacity-100 font-mono transition-opacity duration-200"
                key={item.link}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
