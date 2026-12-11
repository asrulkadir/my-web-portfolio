import React from "react";
import { ProfilePicture } from "../../assets";

const Hero = () => (
  <section id="top" className="bg-primary">
    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-8 py-20">
      <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-6">
        <p className="text-sm font-semibold tracking-[0.06em]">
          SOFTWARE ENGINEER · FOUNDER OF SINDIGI
        </p>
        <h1 className="font-display text-[2.5rem] font-bold leading-[1.04] tracking-tight md:text-6xl lg:text-[4.25rem]">
          Hi, I&apos;m Asrul Kadir.
          <br />
          <span className="text-white">
            I build fast, reliable web applications.
          </span>
        </h1>
        <p className="max-w-[560px] text-lg">
          Software engineer with 4 years of experience, frontend first and
          full-stack when needed. I founded Sindigi, a software house for
          custom web apps and internal systems, and run Asrul Store for
          digital products. Built with React, Next.js, TypeScript, Node.js
          and NestJS.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="rounded-lg bg-app-text px-6 py-3.5 font-semibold text-white hover:bg-navy-light"
          >
            See my work
          </a>
          <a
            href="https://sindigi.id"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border-2 border-app-text px-6 py-3 font-semibold text-app-text hover:bg-white"
          >
            Visit Sindigi ↗
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/Asrul_Kadir.pdf`}
            download
            className="rounded-lg bg-white px-6 py-3.5 font-semibold text-app-text hover:bg-tint"
          >
            Download CV
          </a>
        </div>
      </div>
      <div className="max-w-[360px] flex-[1_1_280px]">
        {/* The photo is a portrait with the hair at the very top edge, so it is
            scaled down and anchored to the bottom instead of cropped to fill. */}
        <div className="flex aspect-square w-full items-end justify-center overflow-hidden rounded-full border-8 border-white bg-white">
          <img
            src={ProfilePicture}
            alt="Asrul Kadir"
            className="h-[92%] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
