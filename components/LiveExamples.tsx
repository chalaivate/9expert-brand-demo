"use client";

import { Clock, ArrowRight, Check } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useInView } from "@/hooks/useInView";
import Link from "next/link";

const courses: {
  title: string; category: string; categoryColor: string;
  duration: string; price: string; badge: string | null;
  gradient: string; href?: string;
}[] = [
  {
    title: "Power BI Desktop for Business Analytics",
    category: "Microsoft",
    categoryColor: "bg-9e-primary/10 text-9e-primary dark:bg-9e-primary/20",
    duration: "3 วัน (21 ชม.)",
    price: "฿12,900",
    badge: "ยอดนิยม",
    gradient: "from-9e-primary to-9e-bright",
  },
  {
    title: "Excel AI for Business",
    category: "Microsoft",
    categoryColor: "bg-9e-primary/10 text-9e-primary dark:bg-9e-primary/20",
    duration: "2 วัน (14 ชม.)",
    price: "฿8,900",
    badge: "ใหม่",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    title: "Python Programming",
    category: "Data",
    categoryColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    duration: "3 วัน (21 ชม.)",
    price: "฿13,500",
    badge: null,
    gradient: "from-purple-600 to-indigo-500",
  },
  {
    title: "Claude AI Agent for Business",
    category: "AI",
    categoryColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    duration: "2 วัน (12 ชม.)",
    price: "฿14,900",
    badge: "ใหม่",
    gradient: "from-9e-navy to-9e-primary",
    href: "/course/claude-ai-agent",
  },
  {
    title: "Manus AI for Business Owner",
    category: "AI",
    categoryColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    duration: "1 วัน (7 ชม.)",
    price: "฿6,500",
    badge: null,
    gradient: "from-rose-500 to-orange-400",
  },
  {
    title: "Canva AI for Business Accelerator",
    category: "Automation",
    categoryColor: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
    duration: "1 วัน (7 ชม.)",
    price: "฿4,900",
    badge: "เปิดรับสมัคร",
    gradient: "from-9e-sky to-cyan-400",
  },
];

const pricingPlans = [
  {
    name: "Basic",
    price: "฿4,900",
    period: "/คอร์ส",
    features: ["เรียนได้ 1 คอร์ส", "เอกสารประกอบการเรียน", "Certificate หลังเรียนจบ", "ทบทวนฟรี 1 ครั้ง"],
    cta: "เลือกแผนนี้",
    highlight: false,
  },
  {
    name: "Professional",
    price: "฿35,900",
    period: "/5 คอร์ส",
    features: ["เรียนได้ 5 คอร์สตามเลือก", "เอกสารประกอบการเรียน", "Certificate ทุกคอร์ส", "ทบทวนฟรีไม่จำกัด", "Line กลุ่มถามตอบกับผู้สอน", "ส่วนลด 10% คอร์สถัดไป"],
    cta: "เลือกแผนนี้",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "ติดต่อเรา",
    period: "",
    features: ["In-house Training", "ปรับเนื้อหาตามองค์กร", "Certificate ทุกคอร์ส", "รองรับผู้เรียนไม่จำกัด", "ผู้สอนเฉพาะทาง", "รายงานผลการเรียน", "Support หลังอบรม 30 วัน"],
    cta: "ติดต่อทีมขาย",
    highlight: false,
  },
];

export default function LiveExamples() {
  const { ref: coursesRef, isVisible: coursesVisible } = useInView();
  const { ref: pricingRef, isVisible: pricingVisible } = useInView();

  return (
    <section id="courses" className="py-20 lg:py-28 px-4 bg-9e-ice dark:bg-9e-navy/95">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="ตัวอย่างการใช้งานจริง (Live Examples)"
          subtitle="ดูตัวอย่าง components ที่ถูกนำไปใช้งานจริงบนเว็บไซต์ 9Expert"
        />

        {/* Course Cards Grid */}
        <div ref={coursesRef} className={`mb-20 transition-all duration-700 ${coursesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-6">หลักสูตรแนะนำ</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const cardContent = (
                <>
                  <div className={`h-40 bg-gradient-to-br ${course.gradient} relative`}>
                    {course.badge && (
                      <span className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-lg ${
                        course.badge === "ยอดนิยม" ? "bg-9e-lime text-9e-navy" :
                        course.badge === "ใหม่" ? "bg-9e-primary text-white" :
                        "bg-white/90 text-9e-navy"
                      }`}>
                        {course.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-lg ${course.categoryColor}`}>
                      {course.category}
                    </span>
                    <h4 className="mt-3 font-bold text-9e-navy dark:text-white text-sm leading-snug">
                      {course.title}
                    </h4>
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-9e-slate">
                      <Clock size={12} />
                      {course.duration}
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-extrabold text-9e-primary">{course.price}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-9e-primary group-hover:text-9e-bright transition-colors group-hover:gap-2">
                        ดูรายละเอียด <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </>
              );
              const cls = "group rounded-2xl overflow-hidden bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark hover:shadow-lg hover:-translate-y-1 transition-all duration-200 block";
              return course.href ? (
                <Link key={course.title} href={course.href} className={cls}>{cardContent}</Link>
              ) : (
                <div key={course.title} className={cls}>{cardContent}</div>
              );
            })}
          </div>
        </div>

        {/* Pricing Table */}
        <div ref={pricingRef} className={`transition-all duration-700 ${pricingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-6">แพ็กเกจราคา</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 lg:p-8 border-2 transition-all duration-200 hover:-translate-y-1 ${
                  plan.highlight
                    ? "border-9e-lime bg-white dark:bg-9e-card-dark shadow-lg scale-[1.02]"
                    : "border-9e-navy/5 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold rounded-full bg-9e-lime text-9e-navy">
                    แนะนำ
                  </span>
                )}
                <h4 className="text-lg font-bold text-9e-navy dark:text-white">{plan.name}</h4>
                <div className="mt-4">
                  <span className="text-3xl lg:text-4xl font-extrabold text-9e-navy dark:text-white">{plan.price}</span>
                  <span className="text-sm text-9e-slate">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-9e-navy dark:text-white/80">
                      <Check size={16} className="text-9e-lime-dk shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full mt-8 py-3 text-sm font-bold rounded-xl transition-all duration-200 ${
                    plan.highlight
                      ? "bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk"
                      : "border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
