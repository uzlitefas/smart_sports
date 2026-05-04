import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ChevronRight, PlayCircle, Laptop, ShieldCheck, 
  Zap, Globe, BarChart3, Instagram, Twitter, 
  Facebook, Send, Target, ArrowUpRight, CheckCircle2,
  Cpu, Activity, Users, Menu
} from "lucide-react";

// Shadcn UI (ixtiyoriy, standart button bilan ham ishlaydi)
import { Button } from "@/components/ui/button";

const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleProgress = useSpring(useTransform(scrollYProgress, [0, 0.2], [1, 0.95]), {
    stiffness: 100,
    damping: 30
  });

  return (
    <div ref={containerRef} className="bg-[#020617] text-white overflow-x-hidden selection:bg-green-500/30">
      
      {/* --- DINAMIK FON (Barcha ekranlar uchun) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[50vh] md:h-full bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:20px_30px] md:bg-[size:40px_40px]" />
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-4 md:px-6">
        <motion.div 
          style={{ scale: scaleProgress }}
          className="relative z-10 w-full max-w-7xl mx-auto text-center"
        >
          {/* AI Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-5 md:py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-6 md:mb-10 shadow-2xl"
          >
            <Cpu className="w-3 h-3 md:w-4 md:h-4 text-green-400 animate-pulse" />
            <span className="text-[8px] md:text-[10px] tracking-[0.1em] md:tracking-[0.2em] font-black uppercase text-gray-300">
              Next-Gen AI v3.0
            </span>
            <div className="w-[1px] h-3 bg-white/20 mx-1" />
            <span className="text-[8px] md:text-[10px] text-green-400 font-bold underline decoration-green-500/50">ACTIVE</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-black tracking-tighter leading-[1] md:leading-[0.9] mb-6 md:mb-10"
          >
            SPORTNI <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-green-300 to-green-600 italic">
              INTELLEKT
            </span> BOSHQRAR
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-2xl text-gray-400 max-w-xs sm:max-w-xl md:max-w-3xl mx-auto mb-10 md:mb-16 font-medium leading-relaxed"
          >
            Sizning tumaningiz uchun maxsus ishlab chiqilgan, sport natijalarini real vaqtda tahlil qiluvchi dunyodagi birinchi AI tizimi.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
          >
            <button 
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-black px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl rounded-2xl md:rounded-full font-black transition-all shadow-[0_15px_40px_rgba(34,197,94,0.3)] active:scale-95 flex items-center justify-center gap-2"
            >
              BOSHLASH <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button 
              className="w-full sm:w-auto border border-white/10 bg-white/5 text-white px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl rounded-2xl md:rounded-full backdrop-blur-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <PlayCircle className="w-5 h-5 md:w-6 md:h-6" /> DEMO
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Metrics (Desktopda faqat ko'rinadi) */}
        <div className="absolute inset-0 pointer-events-none hidden xl:block">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 right-20 p-5 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl">
            <Activity className="text-green-500 w-8 h-8 mb-2" />
            <div className="text-[10px] text-gray-500 uppercase font-bold">Performance</div>
            <div className="text-2xl font-black italic">+24.8%</div>
          </motion.div>
        </div>
      </section>

      {/* --- VIDEO SECTION (CINEMATIC) --- */}
      <section className="py-12 md:py-24 px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto relative group rounded-[20px] md:rounded-[40px] overflow-hidden shadow-2xl shadow-green-500/10 border border-white/5"
        >
          <div className="aspect-[4/3] sm:aspect-video relative">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" 
              alt="Gym"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-green-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <PlayCircle className="w-8 h-8 md:w-12 md:h-12 text-black fill-black" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10">
              <p className="text-green-400 font-mono text-[10px] md:text-xs tracking-widest uppercase mb-1">Live Analytics Demo</p>
              <h4 className="text-xl md:text-3xl font-black italic uppercase">Tizimni amalda ko'ring</h4>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- FEATURES GRID (Full Responsive) --- */}
      <section className="py-20 md:py-40 px-4 md:px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16 md:mb-24">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase italic leading-[1.1] mb-6 tracking-tighter">
                YUKSAK <span className="text-green-500 underline decoration-green-500/20 underline-offset-8">TEXNOLOGIYA</span> <br />
                YUKSAK NATIJA
              </h2>
              <div className="h-1.5 w-24 bg-green-500 rounded-full" />
            </div>
            <p className="text-gray-500 text-sm md:text-lg max-w-sm italic border-l-2 border-green-500 pl-4">
              Dasturimiz tuman sport bo'limlari uchun maxsus optimizatsiya qilingan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {[
              { title: "AI Tracking", icon: Activity, desc: "Harakatlarni millisekundlarda tahlil qilish." },
              { title: "Cloud Storage", icon: Globe, desc: "Xavfsiz va tezkor ma'lumotlar ombori." },
              { title: "Smart Coach", icon: Target, desc: "Sun'iy intellekt asosidagi murabbiy." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 md:p-12 rounded-[30px] md:rounded-[50px] bg-[#0f172a]/40 border border-white/5 hover:border-green-500/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 blur-[50px] rounded-full group-hover:bg-green-500/10" />
                <f.icon className="w-12 h-12 md:w-16 md:h-16 text-green-500 mb-6 md:mb-10 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl md:text-3xl font-black italic mb-4 uppercase tracking-tighter">{f.title}</h3>
                <p className="text-gray-500 text-sm md:text-lg mb-8 leading-relaxed">{f.desc}</p>
                <ArrowUpRight className="text-white/20 group-hover:text-green-500 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER (Full Responsive) --- */}
      <footer className="pt-20 pb-10 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-xl flex items-center justify-center">
                  <Laptop className="text-black w-6 h-6 md:w-7 md:h-7" />
                </div>
                <span className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase">Smart<span className="text-green-500">Sport</span></span>
              </div>
              <p className="text-gray-500 text-sm md:text-lg max-w-sm mb-8 italic leading-relaxed">
                Sport texnologiyalarining yangi davrini biz bilan birga quring. Kelajak endi qo'lingizda.
              </p>
              <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-green-500 hover:text-black transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                { label: "Mahsulot", links: ["Xizmatlar", "AI Tahlil", "Xavfsizlik"] },
                { label: "Kompaniya", links: ["Biz haqimizda", "Blog", "Aloqa"] },
                { label: "Legal", links: ["Maxfiylik", "Shartlar"] }
              ].map((col, i) => (
                <div key={i}>
                  <h4 className="text-white font-black uppercase text-[10px] md:text-xs tracking-[0.2em] mb-6 italic underline decoration-green-500 underline-offset-4">{col.label}</h4>
                  <ul className="space-y-4">
                    {col.links.map(link => (
                      <li key={link}><a href="#" className="text-gray-500 hover:text-green-400 text-xs md:text-sm font-bold uppercase transition-colors">{link}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <CheckCircle2 size={12} className="text-green-500" /> All Systems Online v4.0.2
            </div>
            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 text-center">
              © 2026 SMART SPORT WORLDWIDE. Samarkand, UZ.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;