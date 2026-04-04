"use client";

import Image from "next/image";
import { Globe, Video, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  หลักสูตร: ["Power BI", "Excel", "Python", "AI & Automation", "Cloud & Azure", "SQL Server"],
  เกี่ยวกับ: ["เกี่ยวกับเรา", "ทีมผู้สอน", "ผลงาน", "บทความ"],
  บริการ: ["อบรม Public", "In-house Training", "Online Learning", "Consulting"],
  นโยบาย: ["เงื่อนไขการสมัคร", "นโยบายความเป็นส่วนตัว", "เงื่อนไขการใช้งาน"],
};

const socials = [
  { icon: Globe, label: "Facebook", href: "#" },
  { icon: Video, label: "YouTube", href: "#" },
  { icon: MessageCircle, label: "Line", href: "#" },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-9e-navy pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image
              src="https://www.9experttraining.com/themes/training/css/images/logo-9expert.svg"
              alt="9Expert Logo"
              width={160}
              height={44}
              className="h-10 w-auto brightness-0 invert mb-4"
              unoptimized
            />
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              สถาบันอบรมเทคโนโลยีชั้นนำ AI Data Automation
              <br />ด้วยผู้เชี่ยวชาญตัวจริง
            </p>
            <p className="text-xs text-9e-lime font-semibold tracking-wide">Knowledge Provider</p>

            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <a href="#" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
                <Phone size={14} /> 02-720-7878
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
                <Mail size={14} /> info@9experttraining.com
              </a>
              <div className="flex items-start gap-2 text-sm text-white/60">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>อาคาร ไอ ทาวเวอร์ ชั้น 12A ถ.วิภาวดีรังสิต แขวงจตุจักร กรุงเทพฯ 10900</span>
              </div>
            </div>

            {/* Social */}
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              &copy; 2026 9Expert Training. All rights reserved.
            </p>
            <p className="text-xs text-9e-lime/60 font-medium text-center">
              This is a Brand CI Demo — Not the official 9Expert website
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
