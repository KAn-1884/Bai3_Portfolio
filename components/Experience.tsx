"use client";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const experiences = [
  {
    year: "2025 - Hiện tại",
    title: "Freelance Developer",
    company: "Tự do",
    desc: "Phát triển các ứng dụng web cho khách hàng sử dụng Next.js và React.",
    icon: <Briefcase size={20} />,
  },
  {
    year: "2022 - 2026",
    title: "Sinh viên",
    company: "Đại học Khoa học Tự nhiên",
    desc: "Chuyên ngành Web",
    icon: <GraduationCap size={20} />,
  },
  {
    year: "2024",
    title: "Intern Web Developer",
    company: "Công ty Sharemap",
    desc: "Tham gia phát triển giao diện người dùng và tối ưu hóa hiệu năng website.",
    icon: <Briefcase size={20} />,
  },
];

export default function Experience() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center text-white">
        Hành trình của tôi
      </h2>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-white">{exp.title}</h3>
              <span className="text-sm font-mono text-blue-400 bg-blue-900/20 px-2 py-1 rounded w-fit mt-1 sm:mt-0">
                {exp.year}
              </span>
            </div>

            <h4 className="text-slate-400 font-medium mb-2 flex items-center gap-2">
              {exp.icon} {exp.company}
            </h4>
            <p className="text-slate-500 leading-relaxed">{exp.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
