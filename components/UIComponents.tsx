"use client";

import { useState } from "react";
import {
  Sparkles, BookOpen, ArrowRight, Download, Zap, Shield, Users,
  TrendingUp, Check, AlertCircle, Info, AlertTriangle, XCircle,
  X as XIcon
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

/* ─── Buttons ─── */
function ButtonsDemo() {
  return (
    <div>
      <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">Buttons</h3>
      <p className="text-sm text-9e-slate mb-6">ปุ่มทุกแบบ ทุก state ทุกขนาด</p>

      {/* Primary CTA */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">Primary CTA (Lime)</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2 text-xs font-bold rounded-lg bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all">
            <span className="flex items-center gap-1.5"><Sparkles size={14} />Small</span>
          </button>
          <button className="px-6 py-2.5 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all">
            <span className="flex items-center gap-2"><Sparkles size={16} />Medium</span>
          </button>
          <button className="px-8 py-3.5 text-base font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all">
            <span className="flex items-center gap-2"><Sparkles size={18} />Large</span>
          </button>
          <button className="px-6 py-2.5 text-sm font-bold rounded-xl bg-9e-lime/40 text-9e-navy/40 cursor-not-allowed" disabled>
            Disabled
          </button>
        </div>
      </div>

      {/* Secondary */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">Secondary (Outlined)</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2 text-xs font-bold rounded-lg border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white transition-all">
            <span className="flex items-center gap-1.5"><BookOpen size={14} />Small</span>
          </button>
          <button className="px-6 py-2.5 text-sm font-bold rounded-xl border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white transition-all">
            <span className="flex items-center gap-2"><BookOpen size={16} />Medium</span>
          </button>
          <button className="px-8 py-3.5 text-base font-bold rounded-xl border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white transition-all">
            <span className="flex items-center gap-2"><BookOpen size={18} />Large</span>
          </button>
        </div>
      </div>

      {/* Ghost */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">Ghost</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2 text-xs font-medium rounded-lg text-9e-primary hover:bg-9e-primary/5 dark:hover:bg-9e-primary/10 transition-all">
            <span className="flex items-center gap-1.5"><ArrowRight size={14} />Text Only</span>
          </button>
          <button className="px-6 py-2.5 text-sm font-medium rounded-xl text-9e-primary hover:bg-9e-primary/5 dark:hover:bg-9e-primary/10 transition-all">
            <span className="flex items-center gap-2"><Download size={16} />Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Cards ─── */
function CardsDemo() {
  return (
    <div>
      <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">Cards</h3>
      <p className="text-sm text-9e-slate mb-6">รูปแบบ card สำหรับใช้งานต่างๆ</p>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Course Card */}
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
          <div className="h-36 bg-gradient-to-br from-9e-primary to-9e-sky relative">
            <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-lg bg-9e-lime text-9e-navy">ยอดนิยม</span>
          </div>
          <div className="p-4">
            <h4 className="font-bold text-sm text-9e-navy dark:text-white">Power BI Desktop</h4>
            <p className="text-xs text-9e-slate mt-1">3 วัน (21 ชม.)</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-extrabold text-9e-primary">฿12,900</span>
              <button className="text-xs font-bold text-9e-primary hover:text-9e-bright transition-colors">ดูรายละเอียด →</button>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
          <div className="w-10 h-10 rounded-xl bg-9e-primary/10 dark:bg-9e-primary/20 flex items-center justify-center mb-3">
            <Zap size={20} className="text-9e-primary" />
          </div>
          <h4 className="font-bold text-sm text-9e-navy dark:text-white">เรียนรู้เร็ว</h4>
          <p className="text-xs text-9e-slate mt-2">หลักสูตรถูกออกแบบให้เข้าใจง่าย เน้นปฏิบัติจริง พร้อมตัวอย่างจากการทำงานจริง</p>
        </div>

        {/* KPI Card */}
        <div className="rounded-2xl bg-9e-navy p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-white/60">ผู้เรียนทั้งหมด</span>
            <span className="text-xs font-bold text-green-400 flex items-center gap-1">
              <TrendingUp size={12} /> +12%
            </span>
          </div>
          <div className="text-3xl font-extrabold text-9e-lime">50,000+</div>
          <p className="text-xs text-white/50 mt-1">เทียบกับปีที่แล้ว</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Badges ─── */
function BadgesDemo() {
  return (
    <div>
      <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">Badges & Tags</h3>
      <p className="text-sm text-9e-slate mb-6">ป้ายกำกับสำหรับหมวดหมู่และสถานะ</p>

      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">หมวดหมู่</p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-9e-primary/10 text-9e-primary dark:bg-9e-primary/20">Microsoft</span>
          <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">Data</span>
          <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">AI</span>
          <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">Cloud</span>
          <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300">Automation</span>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-9e-primary mb-3">สถานะ</p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-9e-lime text-9e-navy">เปิดรับสมัคร</span>
          <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">เต็มแล้ว</span>
          <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-9e-primary text-white">ใหม่</span>
          <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-9e-slate/20 text-9e-slate">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Form Elements ─── */
function FormDemo() {
  return (
    <div>
      <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">Form Elements</h3>
      <p className="text-sm text-9e-slate mb-6">อิลิเมนต์ฟอร์มทุกประเภท</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Text Input */}
          <div>
            <label className="block text-sm font-medium text-9e-navy dark:text-white mb-1.5">ชื่อ-นามสกุล</label>
            <input
              type="text"
              placeholder="กรอกชื่อ-นามสกุล"
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:outline-none focus:ring-2 focus:ring-9e-primary focus:border-transparent transition-all"
            />
          </div>
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-9e-navy dark:text-white mb-1.5">อีเมล</label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:outline-none focus:ring-2 focus:ring-9e-primary focus:border-transparent transition-all"
            />
          </div>
          {/* Error state */}
          <div>
            <label className="block text-sm font-medium text-red-500 mb-1.5">เบอร์โทรศัพท์ (Error)</label>
            <input
              type="text"
              defaultValue="abc"
              className="w-full px-4 py-2.5 text-sm rounded-xl border-2 border-red-400 bg-red-50 dark:bg-red-900/10 text-9e-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
            />
            <p className="mt-1 text-xs text-red-500">กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Select */}
          <div>
            <label className="block text-sm font-medium text-9e-navy dark:text-white mb-1.5">หลักสูตร</label>
            <select className="w-full px-4 py-2.5 text-sm rounded-xl border border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-9e-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-9e-primary transition-all">
              <option>เลือกหลักสูตร</option>
              <option>Power BI Desktop</option>
              <option>Excel AI</option>
              <option>Python Programming</option>
            </select>
          </div>
          {/* Checkbox & Radio */}
          <div>
            <label className="block text-sm font-medium text-9e-navy dark:text-white mb-3">ประเภทการเรียน</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-9e-primary" />
                <span className="text-sm text-9e-navy dark:text-white">Online</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-9e-primary" />
                <span className="text-sm text-9e-navy dark:text-white">Onsite</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-9e-navy dark:text-white mb-3">ระดับ</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="level" defaultChecked className="w-4 h-4 accent-9e-primary" />
                <span className="text-sm text-9e-navy dark:text-white">เริ่มต้น</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="level" className="w-4 h-4 accent-9e-primary" />
                <span className="text-sm text-9e-navy dark:text-white">ขั้นสูง</span>
              </label>
            </div>
          </div>
          {/* Disabled */}
          <div>
            <label className="block text-sm font-medium text-9e-slate mb-1.5">Disabled</label>
            <input
              type="text"
              disabled
              placeholder="ไม่สามารถแก้ไขได้"
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-9e-navy/5 bg-gray-100 dark:bg-9e-card-dark/50 text-9e-slate cursor-not-allowed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Alerts ─── */
function AlertsDemo() {
  const [showToast, setShowToast] = useState(false);

  return (
    <div>
      <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">Alerts & Notifications</h3>
      <p className="text-sm text-9e-slate mb-6">ข้อความแจ้งเตือนรูปแบบต่างๆ</p>

      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800">
          <Check size={18} className="text-green-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-green-800 dark:text-green-300">สำเร็จ!</p>
            <p className="text-xs text-green-700 dark:text-green-400">ลงทะเบียนเรียบร้อยแล้ว กรุณาตรวจสอบอีเมล</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
          <Info size={18} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">แจ้งให้ทราบ</p>
            <p className="text-xs text-blue-700 dark:text-blue-400">หลักสูตร Power BI รอบเดือนหน้าเปิดรับสมัครแล้ว</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800">
          <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">คำเตือน</p>
            <p className="text-xs text-amber-700 dark:text-amber-400">ที่นั่งเหลืออีกเพียง 3 ที่ กรุณารีบสมัคร</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
          <XCircle size={18} className="text-red-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800 dark:text-red-300">ข้อผิดพลาด</p>
            <p className="text-xs text-red-700 dark:text-red-400">ไม่สามารถบันทึกข้อมูลได้ กรุณาลองอีกครั้ง</p>
          </div>
        </div>
      </div>

      {/* Toast */}
      <button
        onClick={() => {
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
        }}
        className="px-5 py-2.5 text-sm font-bold rounded-xl bg-9e-primary text-white hover:bg-9e-bright transition-colors"
      >
        แสดง Toast Notification
      </button>

      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-9e-navy text-white shadow-lg animate-slide-up">
          <Check size={18} className="text-9e-lime" />
          <span className="text-sm font-medium">คัดลอกสำเร็จ!</span>
          <button
            onClick={() => setShowToast(false)}
            className="ml-2 p-0.5 rounded hover:bg-white/10 transition-colors"
            aria-label="ปิด"
          >
            <XIcon size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function UIComponents() {
  const { ref, isVisible } = useInView();

  return (
    <section id="components" className="py-20 lg:py-28 px-4 bg-white dark:bg-9e-navy">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="ส่วนประกอบ UI (Components)"
          subtitle="ชุดส่วนประกอบ UI ที่ออกแบบตาม Brand CI ของ 9Expert พร้อมใช้งาน"
        />

        <div ref={ref} className={`space-y-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <ButtonsDemo />
          <CardsDemo />
          <BadgesDemo />
          <FormDemo />
          <AlertsDemo />
        </div>
      </div>
    </section>
  );
}
