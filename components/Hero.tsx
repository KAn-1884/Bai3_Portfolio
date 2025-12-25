"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="about"
      className="h-screen flex items-center justify-center pt-16"
    >
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl md:text-2xl text-blue-400 mb-2 font-mono">
            Xin chào, mình là
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">
            Khánh An
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Một FE Developer đam mê xây dựng những trải nghiệm web tuyệt vời và
            giao diện người dùng hiện đại.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button className="px-6 py-3 bg-blue-600 rounded-full font-medium hover:bg-blue-700 transition">
              Tải CV
            </button>
            <button className="px-6 py-3 border border-slate-600 rounded-full font-medium hover:bg-slate-800 transition">
              Liên hệ ngay
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
