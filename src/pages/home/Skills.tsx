import React from "react";
import SectionTitle from "../../components/SectionTitle";
import { skillGroups } from "../../utils/dataSkill";

const Skills = () => (
  <section
    id="skills"
    className="mx-auto max-w-[1200px] scroll-mt-20 px-8 pt-24"
  >
    <div className="mb-8">
      <SectionTitle>Skills</SectionTitle>
    </div>
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
      {skillGroups.map((group) => (
        <li
          key={group.title}
          className="rounded-2xl border border-app-line bg-white p-6"
        >
          <h3 className="text-sm font-semibold uppercase text-primary-dark">
            {group.title}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-[13px] font-medium">
            {group.items.map((item) => (
              <li key={item} className="rounded-full bg-tint px-3.5 py-1.5">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;
