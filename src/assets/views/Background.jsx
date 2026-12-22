import React, { useEffect, useRef } from "react";

const CSS = `
.aurora{position:absolute;width:75vw;height:75vw;border-radius:50%;background:radial-gradient(circle,rgba(139,90,72,.22),transparent 65%);animation:drift 22s ease-in-out infinite alternate}
.aurora2{animation-duration:30s;animation-direction:alternate-reverse}
.rise{display:inline-block;opacity:0;animation:rise .8s cubic-bezier(.2,.8,.2,1) forwards}
.float{animation:float 6s ease-in-out infinite}
.marquee{animation:marquee 30s linear infinite}
.marquee-wrap:hover .marquee{animation-play-state:paused}
.shine{position:relative;overflow:hidden}
.shine::before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-120%);animation:shine 3.5s ease-in-out infinite}
.spot{position:relative}
.spot::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(380px circle at var(--x) var(--y),rgba(229,172,139,.16),transparent 70%);opacity:0;transition:opacity .3s;pointer-events:none}
.spot:hover::after{opacity:1}
@keyframes drift{to{transform:translate(18vw,12vh) scale(1.2)}}
@keyframes rise{from{opacity:0;transform:translateY(40px) rotate(4deg)}to{opacity:1;transform:none}}
@keyframes float{50%{transform:translateY(-16px)}}
@keyframes marquee{to{transform:translateX(-50%)}}
@keyframes shine{60%,100%{transform:translateX(120%)}}
@keyframes turn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.rise{opacity:1}.marquee{flex-wrap:wrap;width:auto;justify-content:center}.dup{display:none}}
`;

function Background() {
  const canvasRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, t = 0, frame, dots = [];
    const spawn = () => ({ x: Math.random() * w, y: Math.random() * h, speed: 0.4 + Math.random() * 0.8, life: 200 + Math.random() * 400, trail: [] });

    const step = () => {
      t += 0.002;
      ctx.clearRect(0, 0, w, h);
      for (const p of dots) {
        const angle = (Math.sin(p.x * 0.0022 + t) + Math.cos(p.y * 0.0031 - t)) * 2.2;
        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 150) {
          const push = ((150 - dist) / 150) * 3;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }
        p.trail.push([p.x, p.y]);
        if (p.trail.length > 30) p.trail.shift();
        ctx.beginPath();
        p.trail.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.strokeStyle = "rgba(180,120,94,0.28)";
        ctx.stroke();
        ctx.fillStyle = "rgba(229,172,139,0.85)";
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        if (--p.life < 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) Object.assign(p, spawn());
      }
    };
    const loop = () => { step(); frame = requestAnimationFrame(loop); };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = w !== window.innerWidth;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (widthChanged) dots = Array.from({ length: Math.min(140, Math.floor(w / 10)) }, spawn);
      if (still) for (let i = 0; i < 40; i++) step();
    };
    const move = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - box.left}px`);
      card.style.setProperty("--y", `${e.clientY - box.top}px`);
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current.style.transform = `scaleX(${window.scrollY / Math.max(1, max)})`;
    };

    resize();
    scroll();
    if (!still) loop();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora -left-1/4 -top-1/4" />
        <div className="aurora aurora2 -bottom-1/4 -right-1/4" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
      <div ref={barRef} aria-hidden="true" className="fixed left-0 top-0 z-[110] h-[3px] w-full origin-left bg-[#E5AC8B]" style={{ transform: "scaleX(0)" }} />
    </>
  );
}

export default Background;
