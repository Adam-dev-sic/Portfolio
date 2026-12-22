import React from "react";

const H2 = "text-4xl font-extrabold tracking-tight text-[#D6D5D6] md:text-5xl";
const LEAD = "mt-5 max-w-2xl leading-8 text-[#A9A7A7]";

const STATS = [
  ["53%", "of mobile visits are abandoned when a page takes over 3 seconds to load."],
  ["24/7", "is when people browse. A chatbot can answer them while you can't."],
  ["0", "bookings come from a page that gives visitors no way to ask for one."],
];

const PILLARS = [
  ["Research first", "We learn your business, your competitors and your customers before writing any code."],
  ["Built to be found", "Clean code, fast loading and local SEO are part of the build from day one."],
  ["Designed to convert", "Sharp on every screen, with each button and form placed to turn visitors into customers."],
  ["Looked after", "After launch we handle hosting, updates and content changes so your site stays fast."],
];

const BOT = [
  ["Answers right away", "Pricing, opening hours, service areas and availability, the moment someone asks."],
  ["Takes requests", "Visitors ask for a quote or booking in the chat, and it lands in your inbox."],
  ["Captures leads", "Name, contact and project details are collected before you call back."],
  ["Knows your business", "We train it on your services, prices, common questions and tone of voice."],
];

const CHAT = [
  [false, "Hi! How much is a website for my bakery?"],
  [true, "Plans start from $150 a month, hosting included. How many pages do you need?"],
  [false, "About four. Can someone call me tomorrow?"],
  [true, "Of course. Leave your name and number and I'll pass the request on."],
];

// Full-width backdrop that fades in and out, so sections blend into the page
function Band({ children, glow, pattern, size, inner = "", className = "", ...props }) {
  return (
    <section className={`relative py-20 md:py-28 ${className}`} {...props}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#120D0B]/90 [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)]">
        <div className="absolute inset-0" style={{ backgroundImage: glow }} />
        {pattern && (
          <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" style={{ backgroundImage: pattern, backgroundSize: size }} />
        )}
      </div>
      <div className={`mx-auto max-w-7xl px-5 ${inner}`}>{children}</div>
    </section>
  );
}

const glowAt = (where, strength) => `radial-gradient(ellipse 55% 65% at ${where}, rgba(139,90,72,${strength}), transparent 70%)`;
const GRID = "linear-gradient(rgba(180,120,94,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(180,120,94,.16) 1px, transparent 1px)";
const DOTS = "radial-gradient(rgba(229,172,139,.3) 1px, transparent 1.5px)";

export function Sections() {
  return (
    <>
      <Band glow={glowAt("10% 40%", 0.32)}>
        <h2 className={H2}>Is your website bringing you work?</h2>
        <p className={LEAD}>Many small business sites act like a paper flyer. People land, glance around and leave, with no message, no booking and no sale.</p>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#3A3838] bg-[#3A3838] md:grid-cols-3">
          {STATS.map(([value, text]) => (
            <div key={value} className="bg-[#141210] p-8">
              <p className="text-6xl font-extrabold text-[#E5AC8B]">{value}</p>
              <p className="mt-4 text-sm leading-7 text-[#A9A7A7]">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#8A8A8C]">
          Load time figure: Google study, 2016,{" "}
          <a className="underline hover:text-[#E5AC8B]" target="_blank" rel="noreferrer" href="https://blog.amp.dev/2016/09/08/new-study-speedmatters-for-mobile-user-engagement-and-revenue/">reported by the AMP Project</a>.
        </p>
      </Band>

      <Band glow={glowAt("50% 50%", 0.14)} pattern={GRID} size="48px 48px">
        <h2 className={H2}>Four things every site gets</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PILLARS.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-[#8B5A48] pt-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#261A16] font-bold text-[#E5AC8B]">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold text-[#D6D5D6]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#A9A7A7]">{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band glow={glowAt("78% 50%", 0.42)} inner="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className={H2}>A team member who never clocks out</h2>
          <p className={LEAD}>Add a chatbot that greets visitors and helps them on the spot, with no forms to fill in and no waiting for a callback.</p>
          <dl className="mt-10 grid gap-7 sm:grid-cols-2">
            {BOT.map(([title, text]) => (
              <div key={title}>
                <dt className="font-bold text-[#E5AC8B]">{title}</dt>
                <dd className="mt-2 text-sm leading-7 text-[#A9A7A7]">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl border border-[#8B5A48] bg-[#141210] shadow-[0_0_70px_rgba(180,120,94,0.18)]">
            <div className="flex items-center gap-3 bg-[#261A16] px-6 py-4">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5AC8B]" />
              <span className="text-sm font-bold text-[#D6D5D6]">Your website assistant</span>
            </div>
            <div className="flex flex-col gap-3 p-6">
              {CHAT.map(([bot, text]) => (
                <p key={text} className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${bot ? "self-start rounded-bl-sm bg-[#261A16] text-[#D6D5D6]" : "self-end rounded-br-sm bg-[#B4785E] text-[#0A0A0A]"}`}>
                  {text}
                </p>
              ))}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-[#8A8A8C]">Example conversation</figcaption>
        </figure>
      </Band>
    </>
  );
}

const INCLUDED = [
  "Custom design and development", "Up to 5 pages",
  "Fast and mobile friendly", "Hosting included",
  "SEO set up at launch", "Monthly SEO monitoring",
  "Search Console management", "Keyword tracking and report",
  "Monthly maintenance", "Unlimited edits",
  "24/7 support",
];

const ORDER = `mailto:adamforbusiness01@gmail.com?subject=${encodeURIComponent("Website Plan Order")}&body=${encodeURIComponent(
  "Hi Adam,\n\nI'm interested in the website plan.\n\n- Business name:\n- Website type:\n- Number of pages:\n- Deadline:\n",
)}`;

export function Pricing() {
  return (
    <Band id="services" className="scroll-mt-10" glow={glowAt("50% 55%", 0.4)} pattern={DOTS} size="24px 24px">
      <h2 className={`${H2} text-center`}>Simple pricing</h2>
      <p className="mt-4 text-center text-[#A9A7A7]">One plan with everything your website needs.</p>

      <div className="relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-[2rem] bg-[#3A3838] p-[2px] shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 -ml-[800px] -mt-[800px] h-[1600px] w-[1600px] animate-[turn_9s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_55%,#8B5A48,#E5AC8B,transparent)]" />
        <div className="relative rounded-[calc(2rem-2px)] bg-[#0F0C0B] px-6 py-10 sm:px-12 sm:py-12">
          <div className="text-center">
            <h3 className="text-lg font-bold text-[#D6D5D6]">Website plan</h3>
            <p className="mt-6 text-sm text-[#8A8A8C]">Starting from</p>
            <p className="mt-1 flex items-baseline justify-center gap-2">
              <span className="bg-gradient-to-b from-[#F3CDB6] to-[#B4785E] bg-clip-text text-8xl font-extrabold tracking-tighter text-transparent">$150</span>
              <span className="text-[#8A8A8C]">/month</span>
            </p>
            <a href={ORDER} className="shine mt-8 block rounded-full bg-[#E5AC8B] py-4 text-sm font-bold text-[#0A0A0A] transition hover:bg-[#F3CDB6]">
              Get your quote
            </a>
            <p className="mt-3 text-xs text-[#8A8A8C]">The final price depends on what your business needs.</p>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-4 border-t border-[#3A3838] pt-8 sm:grid-cols-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#D6D5D6]">
                <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#261A16] text-[11px] text-[#E5AC8B]">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}