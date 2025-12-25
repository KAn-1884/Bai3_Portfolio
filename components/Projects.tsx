"use client";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-commerce Dashboard",
    desc: "Hệ thống quản lý bán hàng sử dụng Next.js và Supabase.",
    tech: ["Next.js", "Tailwind", "Supabase"],
  },
  {
    title: "AI Chat Application",
    desc: "Ứng dụng chat tích hợp OpenAI API.",
    tech: ["React", "Node.js", "OpenAI"],
  },
  {
    title: "Portfolio Cá nhân",
    desc: "Trang web giới thiệu bản thân với giao diện dark mode.",
    tech: ["Next.js", "Framer Motion"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center text-white">
          Dự án nổi bật
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-blue-500/50 transition duration-300 group"
            >
              <div className="flex justify-between items-start mb-4 text-blue-400">
                <FolderGit2 size={40} />
                <ExternalLink
                  size={20}
                  className="opacity-0 group-hover:opacity-100 transition"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-4 text-sm">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono text-blue-300 bg-blue-900/30 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
