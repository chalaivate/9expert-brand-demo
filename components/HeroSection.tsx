"use client";

import { useEffect, useRef } from "react";
import { Sparkles, BookOpen } from "lucide-react";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const particles: { x: number; y: number; r: number; vx: number; vy: number; o: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.o})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-9e-primary to-9e-sky dark:from-9e-navy dark:to-9e-primary" />

      {/* Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-9e-sky/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-9e-lime/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight" style={{ fontFamily: "Inter, sans-serif" }}>
          Universe of Learning
          <br />
          <span className="text-9e-lime">Technology</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-white/80 font-medium">
          อย่าหยุดเรียนรู้ &middot; สอนสไตล์ใช้งานจริง
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScroll("#courses")}
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Sparkles size={20} />
            เริ่มเรียนรู้
          </button>
          <button
            onClick={() => handleScroll("#courses")}
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold rounded-xl border-2 border-white text-white hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BookOpen size={20} />
            ดูหลักสูตร
          </button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6 sm:gap-10 text-white/70 text-sm sm:text-base">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">20+</div>
            <div>ปีประสบการณ์</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">50,000+</div>
            <div>ผู้เรียน</div>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">200+</div>
            <div>หลักสูตร</div>
          </div>
        </div>
      </div>
    </section>
  );
}
