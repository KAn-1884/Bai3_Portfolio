"use client";
import { useState } from "react"; // Nhớ thêm dòng này
import Link from "next/link";
import { Menu, X } from "lucide-react"; // Import thêm icon
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          MyPortfolio
        </h1>

        {/* Menu Desktop (Ẩn trên mobile) */}
        <div className="hidden md:flex gap-6 text-slate-300">
          <Link href="#about" className="hover:text-blue-400 transition">
            About
          </Link>
          <Link href="#projects" className="hover:text-blue-400 transition">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
        </div>

        {/* Nút Hamburger (Hiện trên mobile) */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile (Xổ xuống khi bấm) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-slate-800 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4 text-center">
              <Link
                href="#about"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                About
              </Link>
              <Link
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                Projects
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
