"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Cột thông tin */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Liên hệ với tôi
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Đang tìm kiếm cơ hội hợp tác hoặc tuyển dụng? Đừng ngần ngại để
              lại lời nhắn, tôi sẽ phản hồi sớm nhất có thể!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-blue-900/20 rounded-lg text-blue-400">
                  <Mail />
                </div>
                <span>ntkan188@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-purple-900/20 rounded-lg text-purple-400">
                  <Phone />
                </div>
                <span>+84 345 237 486</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-pink-900/20 rounded-lg text-pink-400">
                  <MapPin />
                </div>
                <span>Ho Chi Minh City, Vietnam</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900 p-8 rounded-2xl border border-slate-800"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Họ tên
                </label>
                <input
                  type="text"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="Nhập họ tên của bạn"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="example@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Lời nhắn
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="Nội dung tin nhắn..."
                />
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
                Gửi tin nhắn <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
