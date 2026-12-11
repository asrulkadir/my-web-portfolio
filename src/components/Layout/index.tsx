import React, { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { dataSocialMedia } from "../../utils/dataSocialMedia";
import Nav from "../Nav";

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-app-bg text-app-text">
      <Nav />
      <main>{children}</main>
      <footer className="bg-app-text text-tint">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-8 py-6 text-sm">
          <span>© {new Date().getFullYear()} Asrul Kadir</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {dataSocialMedia.map(({ id, href, label }) => (
              <li key={id}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
