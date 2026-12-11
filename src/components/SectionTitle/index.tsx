import React, { ReactNode } from "react";

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display text-4xl font-bold leading-tight">
    {children}
    <span className="mt-4 block h-1 w-14 bg-primary" aria-hidden="true" />
  </h2>
);

export default SectionTitle;
