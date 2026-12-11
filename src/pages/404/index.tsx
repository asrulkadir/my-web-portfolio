import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-primary px-8 text-center">
    <p className="text-sm font-semibold tracking-[0.06em]">404</p>
    <h1 className="font-display text-5xl font-bold">Page not found</h1>
    <p className="text-lg">The page you are looking for doesn&apos;t exist.</p>
    <Link
      to="/"
      className="mt-2 rounded-lg bg-app-text px-6 py-3.5 font-semibold text-white hover:bg-navy-light"
    >
      Back to home
    </Link>
  </div>
);

export default NotFound;
