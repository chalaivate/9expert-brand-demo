"use client";

import { Star } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const reviews = [
  {
    name: "สมชาย วงศ์สุวรรณ",
    role: "Data Analyst, บริษัท ABC จำกัด",
    text: "เรียน Power BI ที่ 9Expert แล้วนำไปใช้งานจริงได้เลย ผู้สอนอธิบายเข้าใจง่ายมาก มี Workshop ให้ฝึกเยอะ แนะนำเลยครับ",
    rating: 5,
    avatar: "ส",
  },
  {
    name: "นภาพร ศรีสุข",
    role: "Marketing Manager, บริษัท XYZ จำกัด",
    text: "ได้เรียน Excel AI มา ประทับใจมาก สอนละเอียดมาก ทำให้เราทำงานเร็วขึ้นเยอะ ประหยัดเวลาไปเกือบ 50% เลยค่ะ",
    rating: 5,
    avatar: "น",
  },
  {
    name: "ธนพล จิตรสำราญ",
    role: "Software Developer, Tech Startup",
    text: "คอร์ส Python ที่นี่สอนตั้งแต่พื้นฐานจนถึงขั้นสูง เนื้อหาอัปเดตทันสมัย ผู้สอนมีประสบการณ์ตัวจริง ตอบทุกคำถามได้หมด",
    rating: 5,
    avatar: "ธ",
  },
  {
    name: "วิภาวี ชัยมงคล",
    role: "HR Director, องค์กรขนาดใหญ่",
    text: "ส่งทีมมาอบรม In-house ที่ 9Expert หลายครั้งแล้ว คุณภาพการสอนดีเยี่ยม ปรับเนื้อหาให้ตรงกับองค์กรเราได้ ทีมงานพัฒนาได้เร็วขึ้นมาก",
    rating: 5,
    avatar: "ว",
  },
  {
    name: "พิชัย เลิศพงศ์",
    role: "Business Owner, SME",
    text: "เรียน AI Agent เพื่อนำไปใช้ในธุรกิจ สอนเข้าใจง่ายแม้ไม่มีพื้นฐาน ตอนนี้ใช้ AI ช่วยงานได้จริงแล้ว คุ้มค่ามากครับ",
    rating: 4,
    avatar: "พ",
  },
  {
    name: "กัลยา ธนาทิพย์",
    role: "Financial Analyst, ธนาคาร",
    text: "เรียน Power BI + Excel รวม 5 วัน ได้ความรู้กลับไปเปลี่ยนวิธีทำ report ใหม่หมด ผู้บริหารชมว่า dashboard สวยและใช้งานง่ายขึ้นมากค่ะ",
    rating: 5,
    avatar: "ก",
  },
];

export default function Reviews() {
  const { ref, isVisible } = useInView();

  return (
    <section id="reviews" className="py-20 lg:py-28 px-4 bg-9e-ice dark:bg-9e-navy/95">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="เสียงจากผู้เรียนของเรา"
          subtitle="ความคิดเห็นจากผู้เรียนที่ไว้วางใจ 9Expert Training"
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className="rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5 dark:border-9e-border-dark p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    size={16}
                    className={si < review.rating ? "text-9e-lime-dk fill-9e-lime-dk" : "text-gray-200 dark:text-gray-600"}
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-sm text-9e-navy dark:text-white/80 leading-relaxed mb-5">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-9e-primary to-9e-sky flex items-center justify-center text-white font-bold text-sm">
                  {review.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-9e-navy dark:text-white">{review.name}</div>
                  <div className="text-xs text-9e-slate">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
