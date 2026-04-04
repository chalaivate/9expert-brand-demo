"use client";

import { useInView } from "@/hooks/useInView";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  const { ref, isVisible } = useInView();

  return (
    <div
      ref={ref}
      className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <h2 className="text-3xl lg:text-4xl font-bold text-9e-navy dark:text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-9e-slate dark:text-9e-slate text-base lg:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-9e-primary to-9e-lime" />
    </div>
  );
}
