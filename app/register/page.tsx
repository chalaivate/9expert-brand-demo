"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { User, Mail, Phone, BookOpen, Building2, ChevronDown, Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useInView } from "@/hooks/useInView";

const courseOptions = [
  { value: "power-bi", label: "Power BI Desktop for Business Analytics — ฿12,900" },
  { value: "excel-ai", label: "Excel AI for Business — ฿8,900" },
  { value: "python", label: "Python Programming — ฿13,500" },
  { value: "claude-ai", label: "Claude AI Agent for Business — ฿14,900" },
  { value: "manus-ai", label: "Manus AI for Business Owner — ฿6,500" },
  { value: "canva-ai", label: "Canva AI for Business Accelerator — ฿4,900" },
];

const benefits = [
  "เรียนกับผู้เชี่ยวชาญตัวจริงที่มีประสบการณ์สอนมากกว่า 15 ปี",
  "เอกสารประกอบการเรียนครบถ้วน พร้อม Workshop ฝึกปฏิบัติจริง",
  "รับ Certificate หลังเรียนจบ เพื่อเพิ่มคุณค่าให้กับอาชีพ",
  "สิทธิ์ทบทวนฟรี เมื่อต้องการทบทวนความรู้",
  "Line กลุ่มถามตอบกับผู้สอนหลังอบรม",
];

export default function RegisterPage() {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const { ref: formRef, isVisible: formVisible } = useInView();
  const { ref: benefitsRef, isVisible: benefitsVisible } = useInView();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <PageHeader
          title="สมัครเรียน"
          breadcrumbs={[{ label: "หน้าแรก", href: "/" }]}
        />
        <main className="bg-white dark:bg-9e-navy min-h-[60vh] flex items-center justify-center px-4">
          <div className="max-w-lg mx-auto text-center py-20">
            <div className="w-20 h-20 rounded-full bg-9e-lime/20 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-9e-lime-dk" />
            </div>
            <h2 className="text-2xl font-extrabold text-9e-navy dark:text-white mb-3">
              ส่งข้อมูลเรียบร้อยแล้ว!
            </h2>
            <p className="text-sm text-9e-slate leading-relaxed mb-6">
              ขอบคุณที่สนใจสมัครเรียนกับ 9Expert Training
              <br />ทีมงานจะติดต่อกลับภายใน 1 วันทำการ
            </p>
            <p className="text-xs text-9e-slate/60 mb-8">
              (หน้านี้เป็น Demo — ข้อมูลไม่ถูกบันทึกจริง)
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt transition-all"
            >
              กลับหน้าแรก <ArrowRight size={16} />
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <PageHeader
        title="สมัครเรียน"
        breadcrumbs={[{ label: "หน้าแรก", href: "/" }]}
      />

      <main className="bg-white dark:bg-9e-navy">
        <div className="max-w-6xl mx-auto px-4 py-12 lg:py-16">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div
              ref={formRef}
              className={`lg:col-span-3 transition-all duration-700 ${formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-2">
                กรอกข้อมูลสมัครเรียน
              </h2>
              <p className="text-sm text-9e-slate mb-8">
                กรุณากรอกข้อมูลด้านล่าง ทีมงานจะติดต่อกลับเพื่อยืนยันการลงทะเบียน
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Course Selection */}
                <div>
                  <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                    <BookOpen size={14} className="inline mr-1.5 -mt-0.5" />
                    หลักสูตรที่สนใจ <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all appearance-none"
                    >
                      <option value="">— เลือกหลักสูตร —</option>
                      {courseOptions.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-9e-slate pointer-events-none" />
                  </div>
                </div>

                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      <User size={14} className="inline mr-1.5 -mt-0.5" />
                      ชื่อ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ชื่อจริง"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      นามสกุล <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="นามสกุล"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      <Mail size={14} className="inline mr-1.5 -mt-0.5" />
                      อีเมล <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      <Phone size={14} className="inline mr-1.5 -mt-0.5" />
                      เบอร์โทรศัพท์ <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="08x-xxx-xxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Company & Position */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      <Building2 size={14} className="inline mr-1.5 -mt-0.5" />
                      บริษัท / องค์กร
                    </label>
                    <input
                      type="text"
                      placeholder="ชื่อบริษัท (ถ้ามี)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      ตำแหน่ง
                    </label>
                    <input
                      type="text"
                      placeholder="ตำแหน่งงาน (ถ้ามี)"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                    หมายเหตุ / ข้อความเพิ่มเติม
                  </label>
                  <textarea
                    rows={3}
                    placeholder="เช่น ต้องการใบเสนอราคา, สนใจ In-house Training, ฯลฯ"
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all resize-none"
                  />
                </div>

                {/* Disclaimer */}
                <p className="text-xs text-9e-slate/60">
                  (หน้านี้เป็น Brand CI Demo — ข้อมูลจะไม่ถูกบันทึกจริง)
                </p>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
                >
                  ส่งข้อมูลสมัครเรียน
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <aside
              ref={benefitsRef}
              className={`lg:col-span-2 transition-all duration-700 ${benefitsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <div className="sticky top-24 space-y-6">
                {/* Benefits Card */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-9e-navy to-9e-primary">
                  <h3 className="text-base font-bold text-white mb-4">ทำไมต้องเรียนกับ 9Expert?</h3>
                  <ul className="space-y-3">
                    {benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-white/80">
                        <Check size={16} className="text-9e-lime shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact Card */}
                <div className="rounded-2xl p-6 bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                  <h3 className="text-sm font-bold text-9e-navy dark:text-white mb-3">ต้องการความช่วยเหลือ?</h3>
                  <p className="text-xs text-9e-slate mb-4">ติดต่อทีมงานได้เลย เรายินดีให้คำปรึกษา</p>
                  <div className="space-y-2">
                    <a href="#" className="flex items-center gap-2 text-sm text-9e-primary hover:text-9e-bright transition-colors">
                      <Phone size={14} /> 02-720-7878
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm text-9e-primary hover:text-9e-bright transition-colors">
                      <Mail size={14} /> info@9experttraining.com
                    </a>
                  </div>
                </div>

                {/* Package CTA */}
                <div className="rounded-2xl p-6 bg-9e-ice dark:bg-9e-card-dark border-2 border-9e-lime">
                  <p className="text-xs text-9e-slate mb-1">แพ็กเกจยอดนิยม</p>
                  <h3 className="text-lg font-extrabold text-9e-navy dark:text-white mb-1">Professional</h3>
                  <p className="text-2xl font-extrabold text-9e-primary mb-2">฿35,900 <span className="text-sm font-normal text-9e-slate">/5 คอร์ส</span></p>
                  <p className="text-xs text-9e-slate mb-4">ประหยัดกว่าซื้อแยก พร้อมสิทธิ์ทบทวนฟรีไม่จำกัด</p>
                  <a
                    href="/#courses"
                    className="block w-full py-2.5 text-center text-sm font-bold rounded-xl border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white transition-all"
                  >
                    ดูแพ็กเกจทั้งหมด
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
