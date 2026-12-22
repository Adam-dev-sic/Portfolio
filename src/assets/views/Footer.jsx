import React from "react";

const FLAGS = [["usa", "English"], ["germany", "German"], ["algeria", "Arabic"], ["france", "French"], ["japan", "Japanese"]];
const SOCIALS = [
  ["twitter", "https://x.com/El_cazzador01"],
  ["facebook", "https://www.facebook.com/profile.php?id=61583826608232"],
  ["instagram", "https://www.instagram.com/cazzador01/"],
  ["linkedin", "https://www.linkedin.com/in/adam-yakoub-28635221a/"],
  ["github", "https://github.com/Adam-dev-sic?tab=repositories"],
];

function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-[#8B5A48] bg-[radial-gradient(ellipse_at_top,rgba(38,26,22,0.85),transparent_65%)] px-5 pt-24 pb-10 text-center">
      <h2 className="text-5xl font-extrabold tracking-tight text-[#D6D5D6] md:text-7xl">Let’s start.</h2>
      <p className="mt-4 text-[#8A8A8C]">Tell us about your business and the website you have in mind.</p>

      <a href="mailto:adamforbusiness01@gmail.com" className="mt-10 inline-block break-all border-b-2 border-[#8B5A48] pb-2 text-xl font-bold text-[#E5AC8B] transition-colors hover:border-[#E5AC8B] md:text-4xl">
        adamforbusiness01@gmail.com
      </a>
      <div className="mt-6">
        <a href="tel:+213553567938" className="text-lg font-semibold text-[#D6D5D6] hover:text-[#E5AC8B] md:text-2xl">
          +213 553 567 938
        </a>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <img src="/images/language.svg" alt="" className="h-8 w-8" />
        <span className="mr-2 text-sm text-[#8A8A8C]">We speak</span>
        {FLAGS.map(([file, name]) => (
          <img key={file} src={`/images/${file}.svg`} alt={name} title={name} className="h-9 w-9 rounded-full transition-transform hover:-translate-y-1" />
        ))}
      </div>

      <div className="mx-auto mt-16 flex max-w-5xl flex-col-reverse items-center justify-between gap-6 border-t border-[#3A3838] pt-8 sm:flex-row">
        <p className="text-sm text-[#8A8A8C]">© {new Date().getFullYear()} Apex Flow</p>
        <div className="flex gap-3">
          {SOCIALS.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="h-11 w-11 rounded-full border border-[#3A3838] p-2.5 transition hover:-translate-y-1 hover:border-[#B4785E]">
              <img src={`/images/${name}.svg`} alt="" className="h-full w-full" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;