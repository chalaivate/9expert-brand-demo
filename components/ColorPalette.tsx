"use client";

import { useState } from "react";
import { Check, Copy, X as XIcon } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

interface ColorSwatch {
  name: string;
  hex: string;
  usage: string;
  textDark?: boolean;
}

const primaryColors: ColorSwatch[] = [
  { name: "9Expert Blue (Primary)", hex: "#005CFF", usage: "สีหลัก, หัวข้อ, CTA, UI elements สำคัญ" },
  { name: "Bright Blue", hex: "#2486FF", usage: "สีรอง, ลิงก์, interactive elements" },
  { name: "Sky Blue", hex: "#48B0FF", usage: "accent, highlight, gradient endpoints" },
  { name: "Ice White", hex: "#F8FAFD", usage: "พื้นหลังสว่าง, cards", textDark: true },
];

const accentColors: ColorSwatch[] = [
  { name: "Accent Lime", hex: "#D4F73F", usage: "accent หลัก, CTA buttons, badges", textDark: true },
  { name: "Accent Light", hex: "#E4FF6B", usage: "hover states", textDark: true },
  { name: "Accent Dark", hex: "#B8D930", usage: "active/pressed states", textDark: true },
];

const supportColors: ColorSwatch[] = [
  { name: "Slate Gray", hex: "#808A95", usage: "secondary text, captions" },
  { name: "Deep Navy", hex: "#0D1B2A", usage: "dark backgrounds, primary text on light bg" },
];

const gradients = [
  { name: "Hero", from: "#005CFF", to: "#48B0FF", css: "linear-gradient(135deg, #005CFF, #48B0FF)" },
  { name: "Dark", from: "#0D1B2A", to: "#005CFF", css: "linear-gradient(135deg, #0D1B2A, #005CFF)" },
  { name: "Subtle", from: "#F8FAFD", to: "#E8F0FE", css: "linear-gradient(135deg, #F8FAFD, #E8F0FE)" },
  { name: "Accent", from: "#B8D930", to: "#E4FF6B", css: "linear-gradient(135deg, #B8D930, #E4FF6B)" },
  { name: "Signature", from: "#0D1B2A", to: "#005CFF", css: "linear-gradient(135deg, #0D1B2A, #005CFF)" },
];

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

function SwatchCard({ color, index }: { color: ColorSwatch; index: number }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="group text-left rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
      style={{ animationDelay: `${index * 80}ms` }}
      aria-label={`คัดลอก ${color.hex}`}
    >
      <div
        className="h-28 sm:h-32 relative"
        style={{ backgroundColor: color.hex }}
      >
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {copied ? (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/90 text-9e-navy text-xs font-medium">
              <Check size={12} /> Copied!
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/90 text-9e-navy text-xs font-medium">
              <Copy size={12} /> Copy
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="font-semibold text-sm text-9e-navy dark:text-white">{color.name}</div>
        <div className="mt-1 flex items-center gap-3 text-xs text-9e-slate">
          <span className="font-mono">{color.hex}</span>
          <span className="font-mono">rgb({hexToRgb(color.hex)})</span>
        </div>
        <div className="mt-2 text-xs text-9e-slate">{color.usage}</div>
      </div>
    </button>
  );
}

export default function ColorPalette() {
  const { ref, isVisible } = useInView();

  return (
    <section id="colors" className="py-20 lg:py-28 px-4 bg-white dark:bg-9e-navy">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="ระบบสี (Color System)"
          subtitle="ระบบสีหลักของ 9Expert สร้างขึ้นจาก Blue เป็นโทนหลัก เสริมด้วย Lime สำหรับ accent ที่โดดเด่น"
        />

        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {/* Primary Blues */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">Primary Blues</h3>
          <p className="text-sm text-9e-slate mb-6">ใช้ 60-70% ของ UI ทั้งหมด</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {primaryColors.map((c, i) => (
              <SwatchCard key={c.hex} color={c} index={i} />
            ))}
          </div>

          {/* Accent Lime */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">Accent Lime</h3>
          <p className="text-sm text-9e-slate mb-6">ใช้ 5-10% เท่านั้น เพื่อ impact สูงสุด</p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {accentColors.map((c, i) => (
              <SwatchCard key={c.hex} color={c} index={i} />
            ))}
          </div>

          {/* Supporting */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">Supporting</h3>
          <div className="grid grid-cols-2 gap-4 mb-12">
            {supportColors.map((c, i) => (
              <SwatchCard key={c.hex} color={c} index={i} />
            ))}
          </div>

          {/* Gradients */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">Gradients</h3>
          <div className="space-y-4 mb-12">
            {gradients.map((g) => (
              <div key={g.name} className="flex items-center gap-4 rounded-2xl overflow-hidden border border-9e-navy/5 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark">
                <div
                  className="w-full h-16 sm:h-20"
                  style={{ background: g.css }}
                />
                <div className="pr-6 shrink-0">
                  <div className="font-semibold text-sm text-9e-navy dark:text-white">{g.name}</div>
                  <div className="text-xs text-9e-slate font-mono">{g.from} → {g.to}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Do/Don't */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">กฎการใช้สี (Do / Don&apos;t)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border-2 border-green-400 p-6 bg-white dark:bg-9e-card-dark">
              <div className="flex items-center gap-2 mb-3 text-green-600 font-bold text-sm">
                <Check size={18} /> Do
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 rounded-lg text-sm font-bold" style={{ backgroundColor: "#0D1B2A", color: "#D4F73F" }}>
                    Lime บน Navy
                  </span>
                  <span className="text-xs text-9e-slate">Contrast ~12.5:1</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 rounded-lg text-sm font-bold" style={{ backgroundColor: "#005CFF", color: "#D4F73F" }}>
                    Lime บน Blue
                  </span>
                  <span className="text-xs text-9e-slate">ใช้ได้สำหรับ label ขนาดเล็ก</span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border-2 border-red-400 p-6 bg-white dark:bg-9e-card-dark">
              <div className="flex items-center gap-2 mb-3 text-red-500 font-bold text-sm">
                <XIcon size={18} /> Don&apos;t
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 rounded-lg text-sm font-bold bg-white border border-gray-200" style={{ color: "#D4F73F" }}>
                    Lime บน White
                  </span>
                  <span className="text-xs text-9e-slate">Contrast ~1.8:1 ไม่ผ่าน WCAG</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3 py-1 rounded-lg text-sm font-bold bg-white border border-gray-200" style={{ color: "#FFB020" }}>
                    Amber (deprecated)
                  </span>
                  <span className="text-xs text-9e-slate">ห้ามใช้ Amber #FFB020</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
