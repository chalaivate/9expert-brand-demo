"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import {
  Clock, Users, Monitor, BookOpen, Check, Calendar,
  Star, Zap, Brain, Code, Settings, Briefcase,
  ArrowRight, ChevronDown, ChevronUp
} from "lucide-react";
import { useState } from "react";

const highlights = [
  { icon: Brain, label: "เข้าใจ Claude AI", desc: "เปรียบเทียบกับ ChatGPT, Gemini" },
  { icon: Zap, label: "Prompt Engineering", desc: "เขียน Prompt อย่างมืออาชีพ" },
  { icon: Monitor, label: "Cowork Mode", desc: "AI Desktop Agent ทำงานอัตโนมัติ" },
  { icon: Code, label: "Claude Code", desc: "สร้างเว็บ/แอปไม่ต้องเขียนโค้ด" },
];

const outline = [
  {
    title: "1. What is Claude?",
    topics: [
      "ทำไม Claude ถึงโดดเด่นในยุค AI Agent",
      "เปรียบเทียบ Claude vs ChatGPT vs Gemini",
      "ภาพรวม Claude Model (Opus, Sonnet, Haiku)",
    ],
  },
  {
    title: "2. Getting Started with Claude",
    topics: [
      "การสมัครและใช้งาน Claude.ai (Web/Mobile)",
      "User Interface, Projects, Memory System",
      "แผนสมาชิก Free / Pro / Max / Team / Enterprise",
      "Workshop: ใช้งาน Claude ครั้งแรก",
    ],
  },
  {
    title: "3. Prompt Engineering",
    topics: [
      "หลักการเขียน Prompt อย่างมืออาชีพ",
      "เทคนิค: Role Setting, Chain-of-Thought, Few-Shot",
      "System Prompt & Custom Instructions",
      "Workshop: Prompt สำหรับงานบริหาร",
    ],
  },
  {
    title: "4. Claude for Administrative Work",
    topics: [
      "สร้างเอกสารธุรกิจ (รายงาน, สรุปประชุม, อีเมล, Proposal)",
      "วิเคราะห์ข้อมูลและสร้าง Artifact (กราฟ, Dashboard)",
      "Web Search & Deep Research ใน Claude",
      "สร้างไฟล์ Word, Excel, PowerPoint, PDF",
      "Workshop: สร้างเอกสารธุรกิจจริง",
    ],
  },
  {
    title: "5. Claude Projects & Connectors",
    topics: [
      "สร้าง Project สำหรับงานเฉพาะทาง (Marketing, HR, Finance)",
      "เชื่อมต่อ Google Connector (Drive, Calendar, Gmail)",
      "Memory & Personalization",
      "Workshop: สร้าง AI Assistant ส่วนตัว",
    ],
  },
  {
    title: "6. Claude for Desktop",
    topics: [
      "ติดตั้งและตั้งค่า Claude Desktop",
      "ใช้งาน Claude บน Desktop ได้ทุกที่",
    ],
  },
  {
    title: "7. Claude Cowork – AI Desktop Agent",
    topics: [
      "แนวคิด Cowork Mode และ Agentic AI",
      "สั่งงานหลายขั้นตอนอัตโนมัติ",
      "จัดการไฟล์และโฟลเดอร์ด้วย AI",
      "ตั้งเวลาทำงานอัตโนมัติ",
      "Workshop: จัดการไฟล์และสร้างรายงาน",
    ],
  },
  {
    title: "8. Cowork Advanced + MCP Connectors",
    topics: [
      "MCP Connectors (Slack, Notion integration)",
      "Skills & Plugins สำหรับไฟล์ .docx, .xlsx, .pptx, .pdf",
      "Claude in Chrome สำหรับ Browser Automation",
      "Workshop: Automated Business Workflows",
    ],
  },
  {
    title: "9. Claude Code",
    topics: [
      "ภาพรวม Claude Code — Terminal-based Agent",
      "สร้างเว็บไซต์และแอปพลิเคชันโดยไม่ต้องเขียนโค้ด",
      "Git Workflow & Automated Deployment",
      "สร้างเครื่องมือภายในองค์กร",
      "Workshop: สร้าง Mini Application / Dashboard",
    ],
  },
  {
    title: "10. AI Strategy & Digital Transformation",
    topics: [
      "AI Governance และการใช้ AI อย่างรับผิดชอบ",
      "AI ROI ในองค์กร",
      "Case Study การใช้ Claude ในองค์กรจริง",
      "วางแผน AI Roadmap สำหรับองค์กร",
    ],
  },
];

const schedules = [
  "29-30 เมษายน 2568",
  "25-26 พฤษภาคม 2568",
  "29-30 มิถุนายน 2568",
  "10-11 สิงหาคม 2568",
  "16-17 กันยายน 2568",
  "8-9 ตุลาคม 2568",
  "10-11 พฤศจิกายน 2568",
  "21-22 ธันวาคม 2568",
];

function OutlineItem({ section }: { section: { title: string; topics: string[] } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-9e-navy/5 dark:border-9e-border-dark rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-9e-primary/5 dark:hover:bg-white/5 transition-colors"
      >
        <span className="font-semibold text-sm text-9e-navy dark:text-white">{section.title}</span>
        {open ? <ChevronUp size={18} className="text-9e-slate" /> : <ChevronDown size={18} className="text-9e-slate" />}
      </button>
      {open && (
        <div className="px-5 pb-4 space-y-2">
          {section.topics.map((t) => (
            <div key={t} className="flex items-start gap-2 text-sm text-9e-navy/80 dark:text-white/70">
              <Check size={14} className="text-9e-lime-dk mt-0.5 shrink-0" />
              {t}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CourseClaudeAIAgent() {
  return (
    <>
      <Navbar />
      <PageHeader
        title="Claude AI Agent for Business Productivity"
        breadcrumbs={[
          { label: "หน้าแรก", href: "/" },
          { label: "หลักสูตร", href: "/#courses" },
        ]}
      />

      <main className="bg-white dark:bg-9e-navy">
        <div className="max-w-5xl mx-auto px-4 py-12 lg:py-16">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">เกี่ยวกับหลักสูตร</h2>
                <p className="text-sm text-9e-navy/80 dark:text-white/70 leading-relaxed">
                  เรียนรู้การใช้ Claude AI ซึ่งเป็น Generative AI ที่ดีที่สุดในปัจจุบัน ผ่านเครื่องมือหลากหลายทั้ง
                  Claude.ai, Claude Desktop, Cowork Mode และ Claude Code พร้อม Workshop เน้นการนำไปใช้งานจริงในธุรกิจ
                  ตั้งแต่การสร้างเอกสาร วิเคราะห์ข้อมูล ไปจนถึงสร้างแอปพลิเคชันโดยไม่ต้องเขียนโค้ด
                </p>
              </section>

              {/* Highlights */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">ไฮไลท์หลักสูตร</h2>
                <div className="grid grid-cols-2 gap-4">
                  {highlights.map((h) => (
                    <div key={h.label} className="flex items-start gap-3 p-4 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                      <div className="w-10 h-10 rounded-xl bg-9e-primary/10 dark:bg-9e-primary/20 flex items-center justify-center shrink-0">
                        <h.icon size={20} className="text-9e-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-9e-navy dark:text-white">{h.label}</div>
                        <div className="text-xs text-9e-slate mt-0.5">{h.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Target Audience */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">เหมาะสำหรับ</h2>
                <div className="space-y-2">
                  {[
                    "เจ้าของธุรกิจ / ผู้ประกอบการที่ต้องการใช้ AI สร้างข้อได้เปรียบทางธุรกิจ",
                    "พนักงานออฟฟิศ / ผู้จัดการที่ต้องการเพิ่มประสิทธิภาพการทำงาน",
                    "นักการตลาด / HR / Finance ที่ต้องการ AI ช่วยงานเฉพาะทาง",
                    "ผู้ที่ต้องการนำ AI ไปประยุกต์ใช้ในงานจริงทันที",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm text-9e-navy/80 dark:text-white/70">
                      <Users size={14} className="text-9e-primary mt-0.5 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              {/* Prerequisites */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">ความรู้พื้นฐาน</h2>
                <div className="p-4 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark">
                  <div className="flex items-start gap-2 text-sm text-9e-navy/80 dark:text-white/70">
                    <BookOpen size={14} className="text-9e-primary mt-0.5 shrink-0" />
                    มีประสบการณ์ใช้งาน Generative AI เบื้องต้น (ChatGPT, Microsoft Copilot, Gemini)
                  </div>
                </div>
              </section>

              {/* Course Outline */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">เนื้อหาหลักสูตร</h2>
                <div className="space-y-2">
                  {outline.map((s) => (
                    <OutlineItem key={s.title} section={s} />
                  ))}
                </div>
              </section>

              {/* System Requirements */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">สิ่งที่ต้องเตรียม</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Monitor, text: "Windows 10/11" },
                    { icon: Settings, text: "Claude for Desktop" },
                    { icon: Star, text: "Claude Account (สถาบันจัดเตรียมให้)" },
                    { icon: Monitor, text: "Browser (Chrome/Edge)" },
                  ].map((r) => (
                    <div key={r.text} className="flex items-center gap-2 text-sm text-9e-navy/80 dark:text-white/70 p-3 rounded-xl bg-9e-ice dark:bg-9e-card-dark">
                      <r.icon size={14} className="text-9e-slate shrink-0" />
                      {r.text}
                    </div>
                  ))}
                </div>
              </section>

              {/* Related Article */}
              <section>
                <h2 className="text-xl font-bold text-9e-navy dark:text-white mb-4">บทความที่เกี่ยวข้อง</h2>
                <Link
                  href="/articles/claude-cowork-mode"
                  className="group block p-5 rounded-2xl bg-9e-ice dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 mb-3">
                    AI
                  </span>
                  <h3 className="font-bold text-sm text-9e-navy dark:text-white group-hover:text-9e-primary dark:group-hover:text-9e-bright transition-colors">
                    Claude Cowork Mode คืออะไรและจะเปลี่ยนการทำงานของเราไปอย่างไร
                  </h3>
                  <p className="text-xs text-9e-slate mt-2">
                    ทำความรู้จัก Cowork Mode ฟีเจอร์ล่าสุดที่ทำให้ Claude กลายเป็น Desktop Agent ช่วยทำงานซ้ำซากด้วยคำสั่งภาษาธรรมชาติ
                  </p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-9e-primary group-hover:gap-2 transition-all">
                    อ่านบทความ <ArrowRight size={14} />
                  </span>
                </Link>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-6 shadow-md">
                  <div className="text-center mb-5">
                    <div className="text-3xl font-extrabold text-9e-navy dark:text-white">฿14,900</div>
                    <p className="text-xs text-9e-slate mt-1">ยังไม่รวม VAT 7%</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-9e-navy/80 dark:text-white/70">
                      <Clock size={14} className="text-9e-primary shrink-0" />
                      2 วัน (12 ชั่วโมง) | 9:00 - 16:00
                    </div>
                    <div className="flex items-center gap-2 text-sm text-9e-navy/80 dark:text-white/70">
                      <Monitor size={14} className="text-9e-primary shrink-0" />
                      Classroom & Hybrid (Teams)
                    </div>
                    <div className="flex items-center gap-2 text-sm text-9e-navy/80 dark:text-white/70">
                      <Briefcase size={14} className="text-9e-primary shrink-0" />
                      Public & In-house Training
                    </div>
                  </div>

                  <button className="w-full py-3 text-sm font-bold rounded-xl bg-9e-lime text-9e-navy hover:bg-9e-lime-lt active:bg-9e-lime-dk transition-all">
                    สมัครเรียน
                  </button>
                  <button className="w-full mt-2 py-3 text-sm font-bold rounded-xl border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white transition-all">
                    สอบถามข้อมูล
                  </button>
                </div>

                {/* Schedule */}
                <div className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-6">
                  <h3 className="font-bold text-sm text-9e-navy dark:text-white mb-4 flex items-center gap-2">
                    <Calendar size={16} className="text-9e-primary" />
                    รอบการอบรม 2568
                  </h3>
                  <div className="space-y-2">
                    {schedules.map((s, i) => (
                      <div
                        key={s}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs ${
                          i === 0
                            ? "bg-9e-lime/20 text-9e-navy dark:text-white font-bold"
                            : "bg-9e-ice dark:bg-9e-navy/50 text-9e-navy/70 dark:text-white/60"
                        }`}
                      >
                        <span>{s}</span>
                        {i === 0 && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-9e-lime text-9e-navy">
                            รอบถัดไป
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">AI</span>
                  <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">Automation</span>
                  <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-9e-primary/10 text-9e-primary dark:bg-9e-primary/20">Claude</span>
                  <span className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300">Business</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
