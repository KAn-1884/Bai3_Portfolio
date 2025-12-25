"use client";
import { motion } from "framer-motion";
import { Code2, Smartphone, Layout, Database } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Xây dựng website hiệu năng cao với Next.js, React và tối ưu SEO.",
    icon: <Code2 size={32} className="text-blue-400" />,
  },
  {
    title: "Mobile App",
    desc: "Phát triển ứng dụng đa nền tảng (Android/iOS) mượt mà.",
    icon: <Smartphone size={32} className="text-purple-400" />,
  },
  {
    title: "UI/UX Design",
    desc: "Thiết kế giao diện hiện đại, tập trung vào trải nghiệm người dùng.",
    icon: <Layout size={32} className="text-pink-400" />,
  },
  {
    title: "Backend & Cloud",
    desc: "Xây dựng API bảo mật và triển khai hệ thống lên Cloud (AWS/Firebase).",
    icon: <Database size={32} className="text-green-400" />,
  },
];

export default function Services() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          Lĩnh vực hoạt động
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl hover:bg-slate-800 transition duration-300"
            >
              <div className="mb-4 bg-slate-950 w-fit p-3 rounded-xl border border-slate-800">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
