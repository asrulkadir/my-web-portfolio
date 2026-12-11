import React from "react";
import SectionTitle from "../../components/SectionTitle";

const facts = [
  {
    label: "EDUCATION",
    title: "Pendidikan Teknik Elektro",
    detail: "State University of Makassar · 2015–2020",
  },
  {
    label: "LOCATION",
    title: "Jakarta, Indonesia",
    detail: "Open to remote and hybrid work",
  },
  {
    label: "OUTSIDE WORK",
    title: "Coding, movies, anime",
    detail: "And a football or futsal match",
  },
];

const About = () => (
  <section
    id="about"
    className="mx-auto flex max-w-[1200px] scroll-mt-20 flex-wrap gap-12 px-8 pt-24"
  >
    <div className="flex-[1_1_280px]">
      <SectionTitle>About me</SectionTitle>
    </div>
    <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
      <p className="text-lg text-app-soft">
        I started programming while writing my thesis in Pendidikan Teknik
        Elektro (Electrical Engineering Education) at State University of Makassar, and it became my passion.
        Since then I&apos;ve built real-time IoT dashboards at Telkom
        Indonesia, a learning platform and driver-monitoring UI at Synapsis,
        Web3 apps and desktop tools. Today I also run Sindigi, a software
        house for businesses, and Asrul Store, where I sell the digital
        products I make.
      </p>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {facts.map(({ label, title, detail }) => (
          <li
            key={label}
            className="rounded-xl border border-app-line bg-white p-5"
          >
            <div className="text-[13px] font-semibold text-primary-dark">
              {label}
            </div>
            <div className="mt-1.5 font-semibold">{title}</div>
            <div className="text-sm text-app-muted">{detail}</div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
