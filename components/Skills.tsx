"use client";
import { motion } from "framer-motion";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Figma",
  "Git",
  "MongoDB",
  "SQL",
  "Firebase",
  "Android",
  "UI/UX",
];

export default function Skills() {
  return (
    <section className="py-10 bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10" />

      <h3 className="text-center text-slate-500 text-sm font-bold tracking-widest uppercase mb-8">
        Công nghệ sử dụng
      </h3>

      <div className="flex">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-10 whitespace-nowrap"
        >
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="text-2xl md:text-4xl font-bold text-slate-700 hover:text-blue-400 transition-colors cursor-default"
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
