import React from "react";

const Contact = () => (
  <section id="contact" className="mt-[120px] scroll-mt-20 bg-primary">
    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-10 px-8 py-20">
      <div className="min-w-0 flex-[999_1_460px]">
        <h2 className="mb-3 font-display text-4xl font-bold leading-[1.05] md:text-5xl">
          Let&apos;s build something together.
        </h2>
        <p className="text-lg">
          asrulkadir.asus4@gmail.com · +62 822-3822-8544 · Pinrang, South Sulawesi
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href="mailto:asrulkadir.asus4@gmail.com"
          className="rounded-lg bg-app-text px-6 py-3.5 font-semibold text-white hover:bg-navy-light"
        >
          Send an email
        </a>
        <a
          href="https://wa.me/6282238228544"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-white px-6 py-3.5 font-semibold text-app-text hover:bg-tint"
        >
          WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
