"use client";

import { Award, Users, BookOpen, ThumbsUp, Building2, Heart } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import SectionHeader from "./SectionHeader";
import { type LucideIcon } from "lucide-react";

interface StatItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: Award, value: 20, suffix: "+", label: "ปีประสบการณ์" },
  { icon: Users, value: 50000, suffix: "+", label: "ผู้เรียนทั่วประเทศ" },
  { icon: BookOpen, value: 200, suffix: "+", label: "หลักสูตร" },
  { icon: ThumbsUp, value: 98, suffix: "%", label: "ความพึงพอใจ" },
  { icon: Building2, value: 500, suffix: "+", label: "องค์กรไว้วางใจ" },
  { icon: Heart, value: 115, suffix: "M+", label: "ผู้ติดตาม" },
];

function StatCard({ stat, isVisible }: { stat: StatItem; isVisible: boolean }) {
  const count = useCountUp(
    stat.suffix === "M+" ? stat.value : stat.value,
    stat.value > 10000 ? 2500 : 2000,
    isVisible
  );

  const Icon = stat.icon;
  const display = stat.suffix === "M+"
    ? `${(count / 100).toFixed(2)}${stat.suffix}`
    : `${count.toLocaleString()}${stat.suffix}`;

  return (
    <div className="text-center group">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-9e-lime/20 transition-colors">
        <Icon size={28} className="text-9e-lime" />
      </div>
      <div className="text-3xl lg:text-4xl font-extrabold text-9e-lime tracking-tight">
        {display}
      </div>
      <div className="mt-2 text-sm text-white/70">{stat.label}</div>
    </div>
  );
}

export default function StatsSection() {
  const { ref, isVisible } = useInView(0.3);

  return (
    <section id="stats" className="py-20 lg:py-28 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-9e-navy via-9e-navy to-9e-primary" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-9e-lime/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-9e-primary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            ตัวเลขที่พูดแทนเรา
          </h2>
          <p className="mt-3 text-9e-slate text-base lg:text-lg">
            ผลลัพธ์จากความมุ่งมั่นในการพัฒนาบุคลากรด้านเทคโนโลยีมากว่า 20 ปี
          </p>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-9e-lime to-9e-lime-lt" />
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
