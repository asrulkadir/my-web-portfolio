import React from "react";
import SectionTitle from "../../components/SectionTitle";
import { dataExperience } from "../../utils/dataExperience";
import { skills } from "../../utils/dataSkill";

const Experience = () => (
  <section
    id="experience"
    className="mx-auto max-w-[1200px] scroll-mt-20 px-8 pt-24"
  >
    <div className="mb-10">
      <SectionTitle>Experience</SectionTitle>
    </div>
    <ol className="flex flex-col gap-4">
      {dataExperience.map((item) => (
        <li
          key={item.id}
          className="flex flex-wrap gap-x-8 gap-y-2 rounded-2xl border border-app-line bg-white p-7"
        >
          <div className="flex-[0_0_170px] font-semibold text-primary-dark">
            {item.StartDate} — {item.EndDate}
          </div>
          <div className="min-w-0 flex-[999_1_420px]">
            <h3 className="text-xl font-bold">
              {item.Position} · {item.Company}
            </h3>
            <p className="mt-1.5 text-app-soft">{item.Summary}</p>
            {item.Highlights && item.Highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-app-muted">
                {item.Highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
    <ul className="mt-8 flex flex-wrap gap-2 text-[13px] font-medium">
      {skills.map((skill) => (
        <li key={skill} className="rounded-full bg-tint px-3.5 py-1.5">
          {skill}
        </li>
      ))}
    </ul>
  </section>
);

export default Experience;
