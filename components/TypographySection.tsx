"use client";

import SectionHeader from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const weights = [
  { label: "Regular 400", weight: 400 },
  { label: "Medium 500", weight: 500 },
  { label: "SemiBold 600", weight: 600 },
  { label: "Bold 700", weight: 700 },
  { label: "ExtraBold 800", weight: 800 },
];

const headings = [
  { tag: "H1", size: "text-5xl lg:text-6xl", pt: "48-64pt" },
  { tag: "H2", size: "text-4xl lg:text-5xl", pt: "36-48pt" },
  { tag: "H3", size: "text-3xl lg:text-4xl", pt: "30-36pt" },
  { tag: "H4", size: "text-2xl lg:text-3xl", pt: "24-30pt" },
  { tag: "H5", size: "text-xl lg:text-2xl", pt: "20-24pt" },
  { tag: "H6", size: "text-lg lg:text-xl", pt: "18-20pt" },
];

export default function TypographySection() {
  const { ref, isVisible } = useInView();

  return (
    <section id="typography" className="py-20 lg:py-28 px-4 bg-9e-ice dark:bg-9e-navy/95">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="ระบบตัวอักษร (Typography)"
          subtitle="ใช้ LINE Seed Sans TH สำหรับภาษาไทย และ Inter สำหรับภาษาอังกฤษ เพื่อความอ่านง่ายและสวยงาม"
        />

        <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {/* Font Families */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="rounded-2xl bg-white dark:bg-9e-card-dark p-6 border border-9e-navy/5 dark:border-9e-border-dark">
              <div className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">ฟอนต์ไทย</div>
              <div className="text-3xl font-bold text-9e-navy dark:text-white" style={{ fontFamily: "'LINE Seed Sans TH', 'Noto Sans Thai', sans-serif" }}>
                LINE Seed Sans TH
              </div>
              <p className="mt-2 text-sm text-9e-slate">
                Fallback: Noto Sans Thai, Sarabun
              </p>
              <p className="mt-4 text-base text-9e-navy dark:text-white/80" style={{ fontFamily: "'LINE Seed Sans TH', 'Noto Sans Thai', sans-serif" }}>
                สวัสดีครับ ยินดีต้อนรับสู่ 9Expert Training สถาบันอบรมเทคโนโลยีชั้นนำ
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-9e-card-dark p-6 border border-9e-navy/5 dark:border-9e-border-dark">
              <div className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">English Font</div>
              <div className="text-3xl font-bold text-9e-navy dark:text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                Inter
              </div>
              <p className="mt-2 text-sm text-9e-slate">
                Fallback: Poppins
              </p>
              <p className="mt-4 text-base text-9e-navy dark:text-white/80" style={{ fontFamily: "Inter, sans-serif" }}>
                Welcome to 9Expert Training — Universe of Learning Technology
              </p>
            </div>
          </div>

          {/* Font Weights */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">น้ำหนักตัวอักษร (Font Weights)</h3>
          <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark overflow-hidden mb-12">
            {weights.map((w) => (
              <div
                key={w.weight}
                className="flex items-center justify-between px-6 py-4 border-b last:border-b-0 border-9e-navy/5 dark:border-9e-border-dark"
              >
                <span
                  className="text-xl text-9e-navy dark:text-white"
                  style={{ fontWeight: w.weight }}
                >
                  9Expert Training สอนสไตล์ใช้งานจริง
                </span>
                <span className="text-xs font-mono text-9e-slate shrink-0 ml-4">{w.label}</span>
              </div>
            ))}
          </div>

          {/* Heading Sizes */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">ขนาดหัวข้อ (Heading Sizes)</h3>
          <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-6 mb-12 space-y-6">
            {headings.map((h) => (
              <div key={h.tag} className="flex items-baseline gap-4 flex-wrap">
                <span className="text-xs font-mono text-9e-primary font-semibold w-8 shrink-0">{h.tag}</span>
                <span
                  className={`${h.size} font-bold text-9e-navy dark:text-white leading-tight`}
                >
                  Universe of Learning
                </span>
                <span className="text-xs text-9e-slate font-mono">{h.pt}</span>
              </div>
            ))}
          </div>

          {/* Body Text */}
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-4">ตัวอย่างข้อความ (Body Text)</h3>
          <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-6 space-y-4">
            <p className="text-base leading-relaxed text-9e-navy dark:text-white/80">
              9Expert Training เป็นสถาบันอบรมเทคโนโลยีชั้นนำของประเทศไทย
              ก่อตั้งมากว่า 20 ปี ด้วยประสบการณ์การสอนที่เน้นการใช้งานจริง
              ผู้เรียนจะได้เรียนรู้จากผู้เชี่ยวชาญตัวจริงในสายงาน
              พร้อมตัวอย่างและ Workshop ที่สามารถนำไปใช้ในการทำงานได้ทันที
            </p>
            <p className="text-sm leading-relaxed text-9e-slate">
              หลักสูตรครอบคลุมเทคโนโลยีที่หลากหลาย ตั้งแต่ Power BI, Excel, Python, SQL Server,
              Azure, AI และอีกมากมาย ไม่ว่าคุณจะเป็นมือใหม่หรือมืออาชีพ
              เรามีหลักสูตรที่เหมาะกับทุกระดับ
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-9e-slate font-mono">
              <span>Line Height: 1.5-1.7</span>
              <span>Body: 14-16pt</span>
              <span>Letter Spacing: normal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
