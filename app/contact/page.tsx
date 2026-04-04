"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Globe, Video } from "lucide-react";
import { useState } from "react";
import { useInView } from "@/hooks/useInView";

const contactInfo = [
  {
    icon: Phone,
    label: "โทรศัพท์",
    value: "02-720-7878",
    sub: "จันทร์ - ศุกร์ 09:00 - 18:00",
    color: "from-9e-primary to-9e-bright",
  },
  {
    icon: Mail,
    label: "อีเมล",
    value: "info@9experttraining.com",
    sub: "ตอบกลับภายใน 1 วันทำการ",
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: MessageCircle,
    label: "Line Official",
    value: "@9expert",
    sub: "แชทสอบถามได้ตลอด 24 ชม.",
    color: "from-green-500 to-emerald-400",
  },
  {
    icon: MapPin,
    label: "ที่อยู่",
    value: "อาคาร ไอ ทาวเวอร์ ชั้น 12A",
    sub: "ถ.วิภาวดีรังสิต แขวงจตุจักร กรุงเทพฯ 10900",
    color: "from-purple-600 to-indigo-500",
  },
];

const socials = [
  { icon: Globe, label: "Facebook", href: "#" },
  { icon: Video, label: "YouTube", href: "#" },
  { icon: MessageCircle, label: "Line", href: "#" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const { ref: cardsRef, isVisible: cardsVisible } = useInView();
  const { ref: formRef, isVisible: formVisible } = useInView();
  const { ref: mapRef, isVisible: mapVisible } = useInView();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <PageHeader
        title="ติดต่อเรา"
        breadcrumbs={[{ label: "หน้าแรก", href: "/" }]}
      />

      <main className="bg-white dark:bg-9e-navy">
        <div className="max-w-6xl mx-auto px-4 py-12 lg:py-16">
          {/* Contact Cards */}
          <div
            ref={cardsRef}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 transition-all duration-700 ${cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="group rounded-2xl p-5 bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4`}>
                  <info.icon size={20} className="text-white" />
                </div>
                <p className="text-xs text-9e-slate mb-1">{info.label}</p>
                <p className="text-sm font-bold text-9e-navy dark:text-white mb-1">{info.value}</p>
                <p className="text-xs text-9e-slate/70">{info.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Form */}
            <div
              ref={formRef}
              className={`lg:col-span-3 transition-all duration-700 ${formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-2">
                ส่งข้อความถึงเรา
              </h2>
              <p className="text-sm text-9e-slate mb-8">
                กรอกข้อมูลด้านล่าง เราจะติดต่อกลับโดยเร็วที่สุด
              </p>

              {submitted ? (
                <div className="rounded-2xl p-8 bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark text-center">
                  <div className="w-16 h-16 rounded-full bg-9e-lime/20 flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-9e-lime-dk" />
                  </div>
                  <h3 className="text-lg font-bold text-9e-navy dark:text-white mb-2">ส่งข้อความเรียบร้อย!</h3>
                  <p className="text-sm text-9e-slate">ขอบคุณที่ติดต่อเรา ทีมงานจะตอบกลับโดยเร็วที่สุด</p>
                  <p className="text-xs text-9e-slate/50 mt-3">(หน้านี้เป็น Demo — ข้อมูลไม่ถูกบันทึกจริง)</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                        ชื่อ-นามสกุล <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ชื่อ นามสกุล"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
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
                  </div>

                  {/* Phone & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                        เบอร์โทรศัพท์
                      </label>
                      <input
                        type="tel"
                        placeholder="08x-xxx-xxxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                        เรื่อง <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="หัวข้อที่ต้องการสอบถาม"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-9e-navy dark:text-white mb-2">
                      ข้อความ <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="รายละเอียดที่ต้องการสอบถาม..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-9e-navy/10 dark:border-9e-border-dark bg-white dark:bg-9e-card-dark text-sm text-9e-navy dark:text-white placeholder:text-9e-slate/50 focus:border-9e-primary focus:ring-2 focus:ring-9e-primary/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <p className="text-xs text-9e-slate/60">
                    (หน้านี้เป็น Brand CI Demo — ข้อมูลจะไม่ถูกบันทึกจริง)
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary"
                  >
                    <Send size={16} />
                    ส่งข้อความ
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                {/* Office Hours */}
                <div className="rounded-2xl p-6 bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={18} className="text-9e-primary" />
                    <h3 className="text-sm font-bold text-9e-navy dark:text-white">เวลาทำการ</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-9e-navy/70 dark:text-white/60">จันทร์ - ศุกร์</span>
                      <span className="font-semibold text-9e-navy dark:text-white">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-9e-navy/70 dark:text-white/60">เสาร์</span>
                      <span className="font-semibold text-9e-navy dark:text-white">09:00 - 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-9e-navy/70 dark:text-white/60">อาทิตย์</span>
                      <span className="text-9e-slate">ปิดทำการ</span>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="rounded-2xl p-6 bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                  <h3 className="text-sm font-bold text-9e-navy dark:text-white mb-4">ติดตามเรา</h3>
                  <div className="space-y-3">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-9e-primary/5 dark:hover:bg-white/5 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-xl bg-9e-primary/10 dark:bg-9e-primary/20 flex items-center justify-center">
                          <s.icon size={18} className="text-9e-primary" />
                        </div>
                        <span className="text-sm font-medium text-9e-navy dark:text-white">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* CTA Card */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-9e-navy to-9e-primary">
                  <h3 className="text-base font-bold text-white mb-2">พร้อมเริ่มเรียนแล้ว?</h3>
                  <p className="text-xs text-white/70 leading-relaxed mb-4">
                    ดูหลักสูตรทั้งหมดและสมัครเรียนได้เลยวันนี้
                  </p>
                  <a
                    href="/register"
                    className="block w-full py-2.5 text-center text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt transition-all"
                  >
                    สมัครเรียน
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Map Section */}
          <div
            ref={mapRef}
            className={`mt-16 transition-all duration-700 ${mapVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-6">แผนที่</h2>
            <div className="rounded-2xl overflow-hidden border border-9e-navy/5 dark:border-9e-border-dark h-64 sm:h-80 bg-9e-ice dark:bg-9e-card-dark flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-9e-primary/5 to-9e-sky/5 dark:from-9e-primary/10 dark:to-9e-sky/10" />
              <div className="text-center relative z-10">
                <MapPin size={40} className="text-9e-primary mx-auto mb-3" />
                <p className="text-sm font-bold text-9e-navy dark:text-white mb-1">9Expert Training</p>
                <p className="text-xs text-9e-slate">อาคาร ไอ ทาวเวอร์ ชั้น 12A</p>
                <p className="text-xs text-9e-slate">ถ.วิภาวดีรังสิต แขวงจตุจักร กรุงเทพฯ 10900</p>
                <p className="text-xs text-9e-slate/50 mt-3">(แผนที่ตัวอย่าง — Demo Only)</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
