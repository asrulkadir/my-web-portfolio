import React from "react";
import { Link, useParams } from "react-router-dom";
import AnimatedPage from "../../components/Animated";
import Layout from "../../components/Layout";
import SectionTitle from "../../components/SectionTitle";
import { dataProjects } from "../../utils/dataProject";
import NotFound from "../404";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = dataProjects.findIndex((p) => p.slug === slug);

  if (index === -1) return <NotFound />;

  const project = dataProjects[index];
  const next = dataProjects[(index + 1) % dataProjects.length];

  const facts = [
    { label: "ROLE", value: project.role },
    { label: "TIMELINE", value: project.timeline },
    { label: "STACK", value: project.stack?.join(" · ") },
    { label: "OFFERS", value: project.offers },
  ].filter((fact): fact is { label: string; value: string } => !!fact.value);

  return (
    <Layout>
      <AnimatedPage>
        <section className="bg-primary">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-8 py-[72px]">
            <Link to="/#work" className="text-sm font-semibold hover:text-white">
              ← Back to what I run
            </Link>
            <p className="text-sm font-semibold uppercase tracking-[0.06em]">
              {project.category} · Case study
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {project.name}
            </h1>
            <p className="max-w-[680px] text-xl">{project.summary}</p>
            {(project.url || project.sourceUrl || project.contactUrl) && (
              <div className="mt-2 flex flex-wrap gap-3">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-app-text px-6 py-3.5 font-semibold text-white hover:bg-navy-light"
                  >
                    Visit site ↗
                  </a>
                )}
                {project.contactUrl && (
                  <a
                    href={project.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-white px-6 py-3.5 font-semibold text-app-text hover:bg-tint"
                  >
                    Talk to me
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-white px-6 py-3.5 font-semibold text-app-text hover:bg-tint"
                  >
                    View source
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {project.image && (
          <div className="mx-auto max-w-[1200px] px-8 pt-14">
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              className="w-full rounded-[20px] border border-app-line bg-white object-cover"
            />
          </div>
        )}

        <dl className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 px-8 pt-10">
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-app-line bg-white p-5"
            >
              <dt className="text-[13px] font-semibold text-primary-dark">
                {label}
              </dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>

        {project.problem && project.problem.length > 0 && (
          <section className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-8 pt-[88px]">
            <div className="flex-[1_1_280px]">
              <SectionTitle>The problem</SectionTitle>
            </div>
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4 text-lg text-app-soft">
              {project.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {project.services && project.services.length > 0 && (
          <section className="mx-auto max-w-[1200px] px-8 pt-[88px]">
            <div className="mb-8">
              <SectionTitle>What we build</SectionTitle>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
              {project.services.map((service) => (
                <li
                  key={service.title}
                  className="rounded-2xl border border-app-line bg-white p-7"
                >
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-1.5 text-app-soft">{service.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.steps && project.steps.length > 0 && (
          <section className="mx-auto max-w-[1200px] px-8 pt-[88px]">
            <div className="mb-8">
              <SectionTitle>How it works</SectionTitle>
            </div>
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
              {project.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-app-line bg-white p-7"
                >
                  <div className="font-display text-4xl font-bold text-primary">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-app-soft">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-5 px-8 pt-[88px]">
            {project.screenshots.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="w-full rounded-2xl border border-app-line bg-white"
              />
            ))}
          </section>
        )}

        {project.learned && project.learned.length > 0 && (
          <section className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-8 pt-[88px]">
            <div className="flex-[1_1_280px]">
              <SectionTitle>What I learned</SectionTitle>
            </div>
            <ul className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
              {project.learned.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-app-line bg-white p-5"
                >
                  <div className="font-bold">{item.title}</div>
                  <div className="text-app-muted">{item.description}</div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {next.slug !== project.slug && (
          <section className="mx-auto max-w-[1200px] px-8 py-24">
            <Link
              to={`/projects/${next.slug}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-app-text px-10 py-9 text-white hover:bg-navy-light"
            >
              <span>
                <span className="block text-[13px] font-semibold text-sky">
                  NEXT UP
                </span>
                <span className="font-display text-3xl font-bold">
                  {next.name}
                </span>
              </span>
              <span className="font-semibold text-sky">View details →</span>
            </Link>
          </section>
        )}
        {next.slug === project.slug && <div className="pb-24" />}
      </AnimatedPage>
    </Layout>
  );
};

export default ProjectDetail;
