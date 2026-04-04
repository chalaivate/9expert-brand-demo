"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  breadcrumbs: { label: string; href: string }[];
}

export default function PageHeader({ title, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-br from-9e-primary to-9e-sky dark:from-9e-navy dark:to-9e-primary pt-24 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
          {breadcrumbs.map((b, i) => (
            <span key={b.href} className="flex items-center gap-2">
              {i > 0 && <span>/</span>}
              <Link href={b.href} className="hover:text-white transition-colors">
                {b.label}
              </Link>
            </span>
          ))}
          <span>/</span>
          <span className="text-white/90 truncate">{title}</span>
        </nav>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          กลับหน้าแรก
        </Link>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
          {title}
        </h1>
      </div>
    </div>
  );
}
