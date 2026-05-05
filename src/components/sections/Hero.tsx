import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ChevronRight,
  PlayCircle,
  Cpu,
  Activity,
  Zap,
  Shield,
  ArrowUpRight,
  Target,
  Globe,
  ShieldCheck,
  BarChart3,
  Play,
} from "lucide-react";

// Komponentlaringizni import qilish (Hozircha error bermasligi uchun tekshiruv bilan)
import SportsSection from "./SportsSection";
import JoinCTA from "./JoinCTA";

const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
const features = [
  {
    title: "AI Motion Tracking",
    icon: Activity,
    desc: "Kompyuter ko'rishi yordamida sportchilar harakatini millisekundlarda tahlil qilish va xatolarni tuzatish.",
    color: "from-green-500 to-emerald-400",
    tag: "Real-time",
  },
  {
    title: "Global Analytics",
    icon: Globe,
    desc: "Dunyo bo'ylab barcha turnirlar va jismoniy ko'rsatkichlarni yagona markazlashgan bulutli tizimda boshqarish.",
    color: "from-blue-500 to-cyan-400",
    tag: "Cloud",
  },
  {
    title: "Smart Predictor",
    icon: Target,
    desc: "Sun'iy intellekt orqali sportchining charchoq darajasi va jarohat olish ehtimolini oldindan bashorat qilish.",
    color: "from-emerald-500 to-teal-400",
    tag: "Predictive AI",
  },
];
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleProgress = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [1, 0.97]),
    { stiffness: 100, damping: 30 },
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden selection:bg-green-500/30"
    >
      {/* --- DINAMIK FON (Dark va Light mode uchun moslashuvchan) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Radial gradient - Light mode-da yumshoqroq, Dark-da yorqinroq */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.15)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.1)_0%,transparent_70%)]" />

        {/* Grid Pattern - border rangiga moslashadi */}
        <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.05] bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      {/* --- 1. HERO CONTENT --- */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-28 pb-12 px-6">
        <motion.div
          style={{ scale: scaleProgress }}
          className="w-full max-w-7xl mx-auto text-center"
        >
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-secondary/50 border border-border backdrop-blur-md mb-8 shadow-sm"
          >
            <Cpu className="w-4 h-4 text-green-500 animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] font-black uppercase text-muted-foreground">
              Smart Engine v3.0
            </span>
            <div className="w-px h-3 bg-border mx-1" />
            <span className="text-[10px] text-green-500 font-bold uppercase">
              Active
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl lg:text-[110px] font-black tracking-tighter leading-[0.9] mb-8"
          >
            SPORTNI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-green-400 to-green-600 italic">
              INTELLEKT
            </span>{" "}
            BOSHQRAR
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-medium leading-relaxed"
          >
            Ma'lumotlar tahlili va sun'iy intellekt orqali sport natijalarini
            <span className="text-foreground font-bold">
              {" "}
              tuman miqyosida
            </span>{" "}
            yangi bosqichga olib chiqing.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-black px-10 py-5 text-lg rounded-2xl font-black transition-all shadow-lg shadow-green-500/20 active:scale-95 flex items-center justify-center gap-2"
            >
              BOSHLASH <ChevronRight size={20} />
            </button>
            <button
              onClick={() => navigate("/demo")}
              className="w-full sm:w-auto border border-border bg-background/50 text-foreground px-10 py-5 text-lg rounded-2xl backdrop-blur-xl hover:bg-secondary transition-all flex items-center justify-center gap-2"
            >
              <PlayCircle className="text-green-500" size={20} /> DEMO
            </button>
          </div>
        </motion.div>
      </section>

      {/* --- 2. CINEMATIC VIDEO (SIZNING KOMPONENTLARINGIZ BILAN BIRGA) --- */}
      <section className="relative z-10 py-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto rounded-[40px] overflow-hidden border border-border shadow-2xl bg-muted"
        >
          <div className="aspect-video relative group">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80"
              className="w-full h-full object-cover opacity-60 dark:opacity-40 group-hover:scale-105 transition-transform duration-1000"
              alt="Analytics"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-background" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- 3. SPORTS SECTION SLOT --- */}
      <section className="relative z-10 py-24 px-6 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <header>
          <div className="relative w-full py-20 overflow-hidden">
            {/* Orqa fon uchun dekorativ matn (Watermark) */}
            <div className="absolute top-0 left-0 text-[12vw] font-black text-foreground/[0.03] leading-none select-none pointer-events-none -translate-x-10 italic">
              PERFORMANCE
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 max-w-7xl mx-auto px-6">
              {/* Chap tomon: Asosiy Sarlavha */}
              <div className="max-w-4xl">
                {/* Kichik yordamchi sarlavha */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <div className="w-12 h-[2px] bg-green-500" />
                  <span className="text-xs font-black uppercase tracking-[0.4em] text-green-500">
                    Next Gen Athletics
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h2 className="text-5xl md:text-8xl font-black uppercase italic leading-[0.85] tracking-tighter text-foreground">
                    YUKSAK <br />
                    <span className="relative inline-block">
                      <span className="relative z-10 text-green-500">
                        TEXNOLOGIYA
                      </span>
                      {/* Matn ostidagi chiziq yoki effekt */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="absolute bottom-2 left-0 h-3 bg-green-500/10 -z-10"
                      />
                    </span>
                    <br />
                    YUKSAK NATIJA
                  </h2>
                </motion.div>
              </div>

              {/* O'ng tomon: Tavsif va AI Badge */}
              <div className="flex flex-col gap-6 lg:items-end">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-card border border-border p-4 rounded-2xl shadow-xl hover:border-green-500/50 transition-all cursor-default group"
                >
                  <div className="p-3 bg-green-500/10 rounded-xl text-green-500 group-hover:bg-green-500 group-hover:text-black transition-all">
                    <Zap size={24} fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">
                      AI System Status
                    </div>
                    <div className="text-sm font-bold uppercase italic">
                      Active Monitoring
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="relative max-w-sm"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-green-500 to-transparent" />
                  <p className="text-muted-foreground text-lg italic pl-6 leading-tight font-medium">
                    "Har bir sport turi uchun maxsus{" "}
                    <span className="text-foreground font-bold">
                      AI modullari
                    </span>{" "}
                    orqali cheksiz imkoniyatlar eshigini ochamiz."
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Pastki dekorativ chiziq */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
          </header>

          {/* SIZNING SPORTS SECTION KOMPONENTINGIZ */}
          <div className="relative">
            {SportsSection ? (
              <SportsSection />
            ) : (
              <div className="h-60 border-2 border-dashed border-border rounded-3xl flex items-center justify-center text-muted-foreground italic">
                SportsSection kutilmoqda...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- 4. FEATURES GRID --- */}
      <section className="relative z-10 py-32 px-6 overflow-hidden">
        {/* Background Decorative Text */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[15vw] font-black text-foreground/[0.02] select-none pointer-events-none whitespace-nowrap">
          TECHNOLOGY • PERFORMANCE • AI
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12 }}
                className="group relative p-10 rounded-[40px] bg-card border border-border hover:border-green-500/50 transition-all duration-500 shadow-xl"
              >
                {/* Gradient Glow on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-[40px]`}
                />

                {/* Card Header: Icon & Tag */}
                <div className="flex justify-between items-start mb-12">
                  <div className="relative">
                    <div
                      className={`absolute inset-0 bg-green-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}
                    />
                    <f.icon className="relative w-14 h-14 text-green-500 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full bg-secondary border border-border text-muted-foreground group-hover:text-green-500 group-hover:border-green-500/30 transition-colors">
                    {f.tag}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl md:text-3xl font-black italic mb-4 uppercase tracking-tighter text-foreground">
                  {f.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8 text-lg font-medium">
                  {f.desc}
                </p>

                {/* Footer: Stats Preview & Link */}
                <div className="flex items-center justify-between pt-6 border-t border-border/50">
                  <div className="flex gap-2">
                    <div className="w-1.5 h-6 bg-green-500/20 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ height: ["20%", "80%", "40%"] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-full bg-green-500"
                      />
                    </div>
                    <div className="w-1.5 h-6 bg-green-500/20 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ height: ["60%", "30%", "90%"] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-full bg-green-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 group/link cursor-pointer">
                    <span className="text-xs font-black uppercase opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                      Batafsil
                    </span>
                    <div className="p-3 rounded-full bg-secondary group-hover:bg-green-500 transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Top-Right Decorative Number */}
                <div className="absolute top-10 right-10 text-6xl font-black text-foreground/[0.03] italic pointer-events-none group-hover:text-green-500/[0.05] transition-colors">
                  0{i + 1}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Global Bottom Metric Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 p-8 rounded-[30px] border border-dashed border-border bg-secondary/20 flex flex-wrap justify-around items-center gap-8"
          >
            <div className="flex items-center gap-4">
              <Zap className="text-green-500" size={24} />
              <div>
                <div className="text-xs font-black uppercase text-muted-foreground tracking-tighter">
                  System Latency
                </div>
                <div className="text-xl font-bold">0.002ms</div>
              </div>
            </div>
            <div className="h-10 w-px bg-border hidden md:block" />
            <div className="flex items-center gap-4">
              <ShieldCheck className="text-green-500" size={24} />
              <div>
                <div className="text-xs font-black uppercase text-muted-foreground tracking-tighter">
                  Data Security
                </div>
                <div className="text-xl font-bold">AES-256</div>
              </div>
            </div>
            <div className="h-10 w-px bg-border hidden md:block" />
            <div className="flex items-center gap-4">
              <BarChart3 className="text-green-500" size={24} />
              <div>
                <div className="text-xs font-black uppercase text-muted-foreground tracking-tighter">
                  AI Precision
                </div>
                <div className="text-xl font-bold">99.9%</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 5. JOIN CTA SLOT --- */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* SIZNING JOIN CTA KOMPONENTINGIZ */}
          {JoinCTA ? (
            <JoinCTA />
          ) : (
            <div className="h-40 border-2 border-dashed border-border rounded-3xl flex items-center justify-center text-muted-foreground italic">
              JoinCTA kutilmoqda...
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Hero;
