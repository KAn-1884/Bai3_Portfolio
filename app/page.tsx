import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
// Import các món mới
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 relative overflow-hidden">
      {/* 1. Thanh tiến trình chạy trên cùng */}
      <ScrollProgress />

      {/* Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <div className="container mx-auto px-4">
          <Hero />

          <Skills />

          {/* Thêm phần Services vào đây */}
          <Services />

          <Experience />

          <Projects />

          {/* Thêm phần Contact vào cuối */}
          <Contact />

          <footer className="py-10 text-center text-slate-500 text-sm border-t border-slate-900 mt-20">
            <p>© 2025 Built with Next.js & Tailwind CSS</p>
          </footer>
        </div>
      </div>

      {/* 4. Nút lên đỉnh nằm góc màn hình */}
      <ScrollToTop />
    </main>
  );
}
