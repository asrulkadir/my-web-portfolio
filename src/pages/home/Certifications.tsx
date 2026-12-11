import React from "react";
import SectionTitle from "../../components/SectionTitle";
import { dataCertifications } from "../../utils/dataCertification";

const Certifications = () => (
  <section
    id="certifications"
    className="mx-auto max-w-[1200px] scroll-mt-20 px-8 pt-24"
  >
    <div className="mb-8">
      <SectionTitle>Certifications</SectionTitle>
    </div>
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
      {dataCertifications.map((cert) => (
        <li key={cert.name}>
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col gap-1 rounded-xl border border-app-line bg-white p-5 hover:border-primary"
          >
            <span className="font-semibold">{cert.name}</span>
            <span className="text-sm text-app-muted">
              {cert.issuer} · {cert.issued}
            </span>
            <span className="mt-1 text-sm font-semibold text-primary-dark">
              View certificate ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Certifications;
