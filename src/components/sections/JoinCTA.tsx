import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { UserPlus, Trophy, Cpu, Globe2, Zap } from "lucide-react";

const JoinCTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-[48px] overflow-hidden border border-border bg-card shadow-[0_32px_64px_-16px_rgba(34,197,94,0.15)] group"
        >
          {/* --- GLOBAL SPORT BACKGROUND --- */}
          <div className="absolute inset-0 z-0">
            {/* Dynamic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 via-background to-emerald-600/10 dark:from-green-500/10 dark:via-background dark:to-emerald-500/5 z-10" />

            {/* Real Sport Image (Athletics/Football Stadium) */}
            <div
              className="absolute inset-0 opacity-[0.15] dark:opacity-[0.1] grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-[5s] ease-out"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1510051644265-934cb99300ca?q=80&w=2070')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* AI Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-20" />
          </div>

          {/* --- CONTENT --- */}
          <div className="relative z-30 px-6 py-16 sm:px-16 sm:py-24 flex flex-col items-center text-center">
            {/* Badge: AI Integration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500"
            >
              <Cpu size={16} className="animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.2em] uppercase">
                Global AI Analytics Active
              </span>
            </motion.div>

            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 uppercase italic leading-[0.9]">
              XALQARO SPORT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-emerald-400 to-green-600">
                AI BILAN BIRGA
              </span>
            </h2>

            <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Global turnirlarda ishtirok eting va har bir harakatingizni{" "}
              <span className="text-foreground font-bold">
                sun'iy intellekt
              </span>{" "}
              orqali tahlil qiling. Professional sportchilar darajasidagi
              metrikalarga ega bo'ling.
            </p>

            {/* MAIN ACTIONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-2xl">
              <Button
                size="lg"
                className="h-16 px-10 w-full sm:w-auto rounded-2xl bg-green-500 hover:bg-green-600 text-black font-black text-lg transition-all shadow-[0_20px_40px_rgba(34,197,94,0.3)] active:scale-95 flex items-center gap-3"
              >
                <UserPlus size={22} strokeWidth={3} />
                <a href="https://play.google.com/store/apps?hl=ru">
                  {" "}
                  PLATFORMAGA QO'SHILISH
                </a>
              </Button>

              <Link to="/tournament" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-10 w-full rounded-2xl border-border bg-background/50 hover:bg-secondary backdrop-blur-md font-bold text-lg transition-all active:scale-95 flex items-center gap-3"
                >
                  <Trophy size={22} className="text-green-500" />
                  TURNIRLAR TAQVIMI
                </Button>
              </Link>
            </div>

            {/* STATS BARS */}
            <div className="mt-16 pt-12 border-t border-border/50 w-full grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Xalqaro Turnirlar", value: "500+", icon: Globe2 },
                { label: "AI Aniqlik", value: "99.8%", icon: Zap },
                { label: "Sport turlari", value: "40+", icon: Trophy },
                { label: "A'zolar", value: "1M+", icon: UserPlus },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <stat.icon className="w-5 h-5 text-green-500/50 mb-2" />
                  <span className="text-2xl font-black text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative Corner Elements */}
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity">
            <div className="w-24 h-[1px] bg-green-500 rotate-45 translate-x-12" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinCTA;
