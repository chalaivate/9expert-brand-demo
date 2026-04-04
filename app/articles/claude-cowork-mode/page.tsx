"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { Calendar, User, ArrowRight, Tag, BookOpen } from "lucide-react";

export default function ArticleCoworkMode() {
  return (
    <>
      <Navbar />
      <PageHeader
        title="Claude Cowork Mode คืออะไรและจะเปลี่ยนการทำงานของเราไปอย่างไร"
        breadcrumbs={[
          { label: "หน้าแรก", href: "/" },
          { label: "บทความ", href: "/#courses" },
        ]}
      />

      <main className="bg-white dark:bg-9e-navy">
        <div className="max-w-5xl mx-auto px-4 py-12 lg:py-16">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Article Content */}
            <article className="lg:col-span-2 prose-sm">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-8 text-xs text-9e-slate">
                <span className="flex items-center gap-1.5">
                  <User size={13} /> 9Expert Training
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} /> 2025
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag size={13} />
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 font-semibold">AI</span>
                </span>
              </div>

              {/* Hero Image Placeholder */}
              <div className="w-full h-56 sm:h-72 rounded-2xl bg-gradient-to-br from-9e-navy to-9e-primary mb-10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-white mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                    Claude <span className="text-9e-lime">Cowork</span>
                  </div>
                  <div className="text-sm text-white/70">AI Desktop Agent</div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8">
                {/* Section: Claude คืออะไร */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-3">Claude คืออะไร?</h2>
                  <p className="text-sm text-9e-navy/80 dark:text-white/70 leading-relaxed">
                    Claude เป็น Generative AI ที่พัฒนาโดย Anthropic บริษัท AI Safety ที่ใช้เทคโนโลยี Constitutional AI
                    ทำให้ Claude มีความปลอดภัยและจริยธรรมสูง โดดเด่นในเรื่องความเข้าใจบริบท การวิเคราะห์เอกสารยาว
                    และการสร้างเนื้อหาคุณภาพสูง
                  </p>
                </section>

                {/* Section: Claude Models */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">โมเดลของ Claude</h2>
                  <div className="grid gap-3">
                    {[
                      {
                        name: "Claude Opus (4.6)",
                        desc: "สำหรับงานวิเคราะห์เชิงลึก ต้องการความแม่นยำและเหตุผลระดับสูง",
                        color: "from-purple-600 to-indigo-600",
                      },
                      {
                        name: "Claude Sonnet (4.6)",
                        desc: "สำหรับงานประจำวัน สมดุลระหว่างความสามารถและความเร็ว เหมาะกับการใช้งานทั่วไป",
                        color: "from-9e-primary to-9e-bright",
                      },
                      {
                        name: "Claude Haiku (4.5)",
                        desc: "สำหรับงานที่เน้นความเร็ว ตอบสนองรวดเร็ว เหมาะกับงานที่ไม่ซับซ้อน",
                        color: "from-9e-sky to-cyan-400",
                      },
                    ].map((m) => (
                      <div key={m.name} className="flex items-start gap-4 p-4 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                        <div className={`w-3 h-full min-h-[40px] rounded-full bg-gradient-to-b ${m.color} shrink-0`} />
                        <div>
                          <h3 className="font-bold text-sm text-9e-navy dark:text-white">{m.name}</h3>
                          <p className="text-xs text-9e-slate mt-1">{m.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section: Cowork Mode */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-3">Cowork Mode คืออะไร?</h2>
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-9e-navy to-9e-primary/90 mb-4">
                    <p className="text-sm text-white leading-relaxed">
                      Cowork Mode เป็นฟีเจอร์ Beta ล่าสุดที่ทำให้ Claude กลายเป็น <span className="font-bold text-9e-lime">Desktop Agent</span> สามารถควบคุมคอมพิวเตอร์ของคุณได้
                      ช่วยทำงานซ้ำซากด้วยคำสั่งภาษาธรรมชาติ เช่น การจัดเรียงไฟล์ สร้างเอกสาร หรือทำรายงานอัตโนมัติ
                    </p>
                  </div>
                  <p className="text-sm text-9e-navy/80 dark:text-white/70 leading-relaxed">
                    แทนที่คุณจะต้องทำงานซ้ำๆ เอง เพียงสั่ง Claude ด้วยภาษาธรรมชาติ แล้ว Claude จะทำงานหลายขั้นตอนให้โดยอัตโนมัติ
                    ตั้งแต่การเปิดไฟล์ จัดการโฟลเดอร์ สร้างเอกสาร ไปจนถึงการส่งข้อมูลข้ามแอปพลิเคชัน
                  </p>
                </section>

                {/* Section: ใครใช้ได้บ้าง */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">เหมาะกับใครบ้าง?</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { emoji: "🎓", role: "นักเรียน / นักศึกษา" },
                      { emoji: "📊", role: "นักการตลาด" },
                      { emoji: "💻", role: "นักพัฒนา" },
                      { emoji: "🏢", role: "ผู้ประกอบการ" },
                    ].map((t) => (
                      <div key={t.role} className="flex items-center gap-3 p-3 rounded-xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark text-sm text-9e-navy dark:text-white">
                        <span className="text-lg">{t.emoji}</span>
                        {t.role}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section: กรณีศึกษา */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">กรณีศึกษาจริง</h2>
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                      <h3 className="font-bold text-sm text-9e-navy dark:text-white mb-2">
                        📁 จัดการไฟล์ Screenshot อัตโนมัติ
                      </h3>
                      <p className="text-xs text-9e-navy/70 dark:text-white/60 leading-relaxed">
                        สั่งให้ Claude จัดเรียงไฟล์ Screenshot ที่กระจัดกระจายให้เป็นระเบียบ
                        โดยแยกตามปีและประเภทอัตโนมัติ จากที่ต้องจัดเองทีละไฟล์ Claude ทำให้เสร็จในไม่กี่นาที
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                      <h3 className="font-bold text-sm text-9e-navy dark:text-white mb-2">
                        🏋️ ออกแบบ Application Prototype
                      </h3>
                      <p className="text-xs text-9e-navy/70 dark:text-white/60 leading-relaxed">
                        ใช้ Claude ช่วยออกแบบหน้าตา Application สำหรับ Tracking กิจกรรมออกกำลังกาย
                        ตั้งแต่ Wireframe ไปจนถึง UI ที่พร้อมใช้งาน ทำได้โดยไม่ต้องมีความรู้ด้าน Design
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section: วิธีติดตั้ง */}
                <section>
                  <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">เริ่มต้นใช้งาน Cowork Mode</h2>
                  <div className="space-y-3">
                    {[
                      { step: 1, title: "ดาวน์โหลด Claude Desktop", desc: "ไปที่ claude.ai/download แล้วติดตั้งแอปพลิเคชัน" },
                      { step: 2, title: "เปิด Developer Mode", desc: "สำหรับ Windows ให้เปิด Developer Mode ในการตั้งค่าระบบ" },
                      { step: 3, title: "เปิดใช้ Cowork Mode", desc: "เปิดใช้งาน Cowork Mode จากเมนูภายใน Claude Desktop" },
                    ].map((s) => (
                      <div key={s.step} className="flex items-start gap-4 p-4 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                        <div className="w-8 h-8 rounded-full bg-9e-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {s.step}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-9e-navy dark:text-white">{s.title}</h3>
                          <p className="text-xs text-9e-slate mt-1">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* CTA */}
                <section className="p-6 rounded-2xl bg-gradient-to-br from-9e-navy to-9e-primary">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-9e-lime/20 flex items-center justify-center shrink-0">
                      <BookOpen size={24} className="text-9e-lime" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base mb-2">เรียนรู้เพิ่มเติมในหลักสูตรของเรา</h3>
                      <p className="text-xs text-white/70 leading-relaxed mb-4">
                        หากต้องการเรียนรู้ Claude AI อย่างครบวงจร ตั้งแต่พื้นฐานไปจนถึง Cowork Mode และ Claude Code
                        สมัครเรียนหลักสูตร Claude AI Agent for Business Productivity ได้เลย
                      </p>
                      <Link
                        href="/course/claude-ai-agent"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt transition-all"
                      >
                        ดูรายละเอียดหลักสูตร <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Course Card */}
                <div className="rounded-2xl overflow-hidden bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark shadow-md">
                  <div className="h-32 bg-gradient-to-br from-9e-navy to-9e-primary flex items-center justify-center">
                    <span className="text-lg font-extrabold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                      Claude <span className="text-9e-lime">AI</span> Agent
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-sm text-9e-navy dark:text-white">
                      Claude AI Agent for Business Productivity
                    </h3>
                    <p className="text-xs text-9e-slate mt-1">2 วัน (12 ชม.) | ฿14,900</p>
                    <Link
                      href="/course/claude-ai-agent"
                      className="block w-full mt-4 py-2.5 text-center text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt transition-all"
                    >
                      ดูรายละเอียด
                    </Link>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="text-sm font-bold text-9e-navy dark:text-white mb-3">แท็ก</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Claude", "Cowork Mode", "AI Agent", "Desktop Agent", "Anthropic", "Automation", "Productivity"].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 text-xs font-medium rounded-lg bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark text-9e-navy/70 dark:text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Share */}
                <div className="p-4 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                  <p className="text-xs text-9e-slate text-center">
                    บทความโดย 9Expert Training
                    <br />
                    <span className="text-9e-primary font-semibold">สถาบันอบรมเทคโนโลยีชั้นนำ</span>
                  </p>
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
