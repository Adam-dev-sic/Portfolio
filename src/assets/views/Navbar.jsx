import React from "react";
import Background from "./Background";

const LINKS = [["Work", "#work"], ["Pricing", "#services"], ["Contact", "#contact"]];

function Navbar() {
  return (
    <>
    <Background />
    <header className="sticky top-0 z-[100] border-b border-[#3A3838]/60 bg-[#0A0A0A]/80 backdrop-blur-md">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap');
        html { scroll-behavior: smooth; }
        body { background: #0A0A0A; font-family: 'Sora', sans-serif; }
        a:focus-visible, button:focus-visible { outline: 2px solid #E5AC8B; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after { animation: none !important; transition: none !important; }
        }
      `}</style>
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href="#top" className="leading-tight">
          <span className="block text-xl font-extrabold text-[#D6D5D6]">Apex Flow</span>
          <span className="block text-xs text-[#B4785E]">Web dev agency</span>
        </a>
        <div className="flex gap-5 sm:gap-8">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-semibold text-[#8A8A8C] transition-colors hover:text-[#E5AC8B]">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
    </>
  );
}

export default Navbar;