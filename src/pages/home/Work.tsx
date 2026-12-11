import React from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../components/SectionTitle";
import { dataProjects } from "../../utils/dataProject";
import { dataStoreProducts, STORE_URL } from "../../utils/dataStoreProduct";

const Work = () => (
  <section id="work" className="mx-auto max-w-[1200px] scroll-mt-20 px-8 pt-24">
    <SectionTitle>What I run</SectionTitle>
    <p className="mb-8 mt-5 text-app-muted">
      A software house and a digital products store, both founded and run by me.
    </p>

    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
      {dataProjects.map((project) => (
        <li key={project.slug}>
          <Link
            to={`/projects/${project.slug}`}
            className="flex h-full flex-col overflow-hidden rounded-[20px] bg-app-text text-white transition-transform hover:-translate-y-0.5"
          >
            {project.image ? (
              <img
                src={project.image}
                alt=""
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div
                className="flex aspect-[16/10] w-full items-center justify-center bg-navy-light font-display text-4xl font-bold text-tint"
                aria-hidden="true"
              >
                {project.name}
              </div>
            )}
            <div className="flex flex-col gap-2 p-7">
              <span className="text-[13px] font-semibold uppercase text-sky">
                {project.category}
              </span>
              <h3 className="font-display text-3xl font-bold">
                {project.name}
              </h3>
              <p className="text-tint">{project.tagline}</p>
              <span className="font-semibold text-sky">View details →</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>

    {dataStoreProducts.length > 0 && (
      <>
        <div className="mb-2 mt-[72px] flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h3 className="font-display text-3xl font-bold">From Asrul Store</h3>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary-dark hover:text-app-text"
          >
            Browse all products ↗
          </a>
        </div>
        <p className="mb-6 max-w-[620px] text-app-muted">
          Apps and guides I built myself, packaged so you can use them right away: source code and e-books.
        </p>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {dataStoreProducts.map((product) => (
            <li key={product.id} className="max-w-[360px]">
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-app-line bg-white hover:border-primary"
              >
                {product.image ? (
                  <img
                    src={product.image}
                    alt={`${product.name} preview`}
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                ) : (
                  <div
                    className="aspect-[4/3] w-full bg-tint"
                    aria-hidden="true"
                  />
                )}
                <div className="flex flex-col gap-1.5 p-5">
                  <span className="self-start rounded-full bg-tint px-3 py-0.5 text-xs font-semibold uppercase">
                    {product.type}
                  </span>
                  <span className="text-lg font-bold">{product.name}</span>
                  {product.description && (
                    <span className="text-sm text-app-soft">
                      {product.description}
                    </span>
                  )}
                  <span className="mt-1 flex items-center justify-between text-sm">
                    <span className="text-app-muted">{product.price}</span>
                    <span className="font-semibold text-primary-dark">
                      View in store ↗
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </>
    )}
  </section>
);

export default Work;
