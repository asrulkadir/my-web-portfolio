import React from "react";
import { dataExperience } from "../../utils/dataExperience";
import { dataProjects } from "../../utils/dataProject";
import { skills } from "../../utils/dataSkill";

const CAREER_START_YEAR = 2022;

const Stats = () => {
  const items = [
    {
      value: `${new Date().getFullYear() - CAREER_START_YEAR} yrs`,
      label: "Building for the web",
    },
    { value: String(dataExperience.length), label: "Teams and companies" },
    { value: String(dataProjects.length), label: "Ventures I founded" },
    { value: String(skills.length), label: "Tools in the stack" },
  ];

  return (
    <section className="border-b border-app-line bg-white">
      <dl className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 px-8 py-7">
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col">
            <dt className="order-2 text-sm text-app-muted">{label}</dt>
            <dd className="font-display text-3xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Stats;
