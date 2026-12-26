import React, { useEffect, useRef, useState } from "react";
import { Sections, Pricing } from "./Sections";

/*
  ─── APEX FLOW PALETTE (from the logo) ───────────────────────────────────────
  Black ........ #0A0A0A   page background
  Card ......... #141210   cards / panels (warm near-black)
  Silver ....... #D6D5D6   headings + main text
  Steel ........ #8A8A8C   secondary text
  Shadow ....... #3A3838   borders, dividers, inactive dots
  Copper ....... #B4785E   main accent (replaces red-900)
  Copper light . #E5AC8B   highlights, tech labels, button gradient end
  Copper dark .. #8B5A48   hover states, deep accents
  Hero bar ..... #261A16   dark copper-brown band behind the profile image
*/

function useInView(threshold = 0.1) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold },
    );
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [threshold]);

  return [ref, isInView];
}

// ─── Project data ────────────────────────────────────────────────────────────
const TECH = "text-[#E5AC8B]"; // one color for all tech labels, change here

const PROJECTS = [
  {
    title: "The Remuda",
    href: "https://restaurant-temp-delta.vercel.app/",
    image: "/images/theremuda.png",
    description:
      "A fully responsive restaurant website featuring an elegant menu with food photography, a location and contact section, and a warm dining atmosphere brought to life through modern design. Built to help restaurants attract customers and showcase their food and ambiance online.",
    tech: [
      { label: "HTML", color: TECH },
      { label: "Tailwind", color: TECH },
    ],
  },
  {
    title: "Golden Orchard",
    href: "https://golden-orchard-5o2q.vercel.app/index.html",
    image: "/images/golden.png",
    description:
      "Golden Orchard is a fully responsive website featuring a menu section along with food photography, and a warm dining atmosphere brought to life through modern design. Built to help restaurants attract customers and showcase their food and ambiance online.",
    tech: [
      { label: "HTML", color: TECH },
      { label: "CSS", color: TECH },
    ],
  },
  {
    title: "Netflix Copy",
    href: "https://netflix-by-me-ivory.vercel.app/",
    image: "/images/netflix.png",
    description:
      "A Netflix-inspired UI built to improve my ability to replicate real-world designs with precision. By studying the original interface, I recreated core features like sliders, hover effects, and custom navigation, focusing on detail and user experience.",
    tech: [
      { label: "Next.js", color: TECH },
      { label: "React", color: TECH },
      { label: "Tailwind", color: TECH },
    ],
  },
  {
    title: "Northline",
    href: "https://construction-omega-jet.vercel.app/",
    image: "/images/northline.jpg",
    description:
      "A website for a construction company offering renovations, custom millwork and commercial interiors. It presents services, projects, reviews and common questions, and invites visitors to book a consultation.",
    tech: [
      { label: "React", color: TECH },
      { label: "Tailwind", color: TECH },
    ],
  },
  {
    title: "Halo & Root",
    href: "https://hair-saloon-pied.vercel.app/",
    image: "/images/haloroot.jpg",
    description:
      "A website for a hair studio specialising in wigs, braids, locs, colour and cuts. Visitors can browse services, the lookbook, team, reviews and policies, with booking one click away.",
    tech: [
      { label: "React", color: TECH },
      { label: "Tailwind", color: TECH },
    ],
  },
  {
    title: "Fashionist",
    href: null,
    image: "/images/fashionist.png",
    description:
      "A full-featured e-commerce platform selling clothing, built end-to-end with payment integration, an admin dashboard, product management, order tracking, and user authentication. Focused on a clean shopping experience with real-world functionality.",
    tech: [
      { label: "React", color: TECH },
      { label: "Node.js", color: TECH },
      { label: "Stripe", color: TECH },
      { label: "Tailwind", color: TECH },
      { label: "Supabase", color: TECH },
    ],
  },
];

function Reveal({ children, className = "" }) {
  const [ref, on] = useInView(0.1);
  return (
    <div ref={ref} className={`transition duration-700 ${on ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-16 scale-95"} ${className}`}>
      {children}
    </div>
  );
}

function ProjectCard({ project, wide }) {
  return (
    <Reveal className={wide ? "md:col-span-2" : ""}>
      <article className={`spot group flex h-full flex-col overflow-hidden rounded-3xl border border-[#3A3838] bg-[#141210] transition-colors hover:border-[#B4785E] ${wide ? "lg:flex-row" : ""}`}>
        <div className={`aspect-video overflow-hidden bg-[#261A16] ${wide ? "lg:aspect-auto lg:w-3/5" : ""}`}>
          <img src={project.image} alt={`${project.title} preview`} loading="lazy"
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
            onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
        </div>
        <div className={`flex flex-1 flex-col gap-4 p-7 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
          <h3 className="text-2xl font-bold text-[#D6D5D6]">{project.title}</h3>
          <p className="text-sm leading-7 text-[#A9A7A7]">{project.description}</p>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t.label} className="rounded-full bg-[#261A16] px-3 py-1 text-xs text-[#E5AC8B]">{t.label.replace(/[()]/g, "")}</li>
            ))}
          </ul>
          {project.href ? (
            <a href={project.href} target="_blank" rel="noreferrer" className="mt-auto self-start border-b border-[#B4785E] pb-1 text-sm font-bold text-[#B4785E] hover:text-[#E5AC8B] lg:mt-2">
              Visit live site
            </a>
          ) : (
            <span className="mt-auto text-sm text-[#8A8A8C] lg:mt-2">No live link yet</span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

const WORK = ["Northline", "Halo & Root", "Fashionist", "The Remuda", "Golden Orchard", "Netflix Copy"]
  .map((name) => PROJECTS.find((p) => p.title === name));

const STACK = [["react", "React"], ["javascript", "JavaScript"], ["html", "HTML"], ["css", "CSS"], ["php", "PHP"], ["laravel", "Laravel"], ["mysql", "MySQL"], ["postgresql", "PostgreSQL"], ["prisma", "Prisma"]];

// ─── Main Body component ──────────────────────────────────────────────────────
function Body() {
  return (
    <>
      <main id="top" className="overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 pb-16">
        <section className="grid min-h-[80vh] items-center gap-14 py-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="animate-fade-in-up text-center lg:text-left">
            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-[#D6D5D6] xl:text-7xl">
              {"Websites worthy of the business behind them.".split(" ").map((word, i) => (
                <React.Fragment key={i}>
                  <span className="rise" style={{ animationDelay: `${i * 90}ms` }}>{word}</span>{" "}
                </React.Fragment>
              ))}
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg font-light leading-8 text-[#A9A7A7] lg:mx-0">
              Apex Flow designs and builds fast, clean websites and full-stack platforms, from a single landing page to a custom system, handled end to end.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a href="#work" className="shine rounded-full bg-[#B4785E] px-8 py-3.5 text-sm font-bold text-[#0A0A0A] transition hover:bg-[#E5AC8B]">See our work</a>
              <a href="#services" className="rounded-full border border-[#3A3838] px-8 py-3.5 text-sm font-bold text-[#D6D5D6] transition hover:border-[#B4785E]">View pricing</a>
            </div>
          </div>
          <div className="float relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute -inset-5 rounded-full border border-dashed border-[#8B5A48]/60 animate-[turn_40s_linear_infinite_reverse]" />
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,#8B5A48,#E5AC8B,transparent_60%)] animate-[turn_8s_linear_infinite]" />
            <div className="absolute inset-[3px] rounded-full bg-[#0A0A0A]" />
            <img src="/images/MainImage.png" alt="Apex Flow" className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] rounded-full object-cover" />
          </div>
        </section>

        <section aria-label="Tech stack" className="marquee-wrap overflow-hidden border-y border-[#3A3838] py-10 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="marquee flex w-max">
            {[...STACK, ...STACK].map(([file, name], i) => (
              <li key={file + i} aria-hidden={i >= STACK.length} className={`group flex w-36 shrink-0 flex-col items-center gap-3 ${i >= STACK.length ? "dup" : ""}`}>
                <img src={`/images/${file}.svg`} alt="" className="h-12 w-12 transition duration-300 group-hover:scale-125" />
                <span className="text-xs text-[#8A8A8C] group-hover:text-[#D6D5D6]">{name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="scroll-mt-24 pt-28">
          <h2 className="mb-10 text-4xl font-extrabold text-[#D6D5D6] md:text-5xl">Selected work</h2>
          <div className="grid gap-7 md:grid-cols-2">
            {WORK.map((project, i) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

      </div>
        <Sections />
        <Pricing />
      </main>
    </>
  );
}

export default Body;