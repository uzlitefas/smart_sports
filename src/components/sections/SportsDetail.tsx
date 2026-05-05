import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Trophy,
  Users,
  ArrowLeft,
  Calendar,
  ShieldCheck,
  Info,
  Activity,
  Zap,
  ChevronRight,
  BarChart3,
  Timer,
} from "lucide-react";

// Ma'lumotlar bazasi (Real sport va AI tahlili bilan)
const sportsData = [
  {
    id: 1,
    name: "Futbol",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093",
    description:
      "Professional futbol turnirlari endi AI monitoring tizimi bilan. Har bir futbolchining harakati, yugurish masofasi va zarba aniqligi real vaqtda tahlil qilinadi.",
    tournaments: 42,
    players: "12.5k",
    categories: ["Jamoaviy", "Olimpiya", "Yuqori Intensivlik"],
    aiFeatures: ["Heatmap Tahlili", "Hujum Prognozi", "Biomexanika"],
    stats: { speed: "94%", accuracy: "88%", stamina: "91%" },
  },
];

const SportDetails = () => {
  const { id } = useParams();
  const sport = sportsData.find((s) => s.id === Number(id)) || sportsData[0];

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* 1. HERO SECTION & HEADER */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={sport.image}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent z-10" />

        {/* Content Over Image */}
        <div className=" absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-12 max-w-7xl mx-auto">
          {/* Back Button (Custom Div) */}
          <div
            onClick={() => window.history.back()}
            className="pt-10 flex items-center gap-2 text-white/70 hover:text-green-500 cursor-pointer transition-colors w-fit group"
          >
            <div className="p-2 rounded-full bg-white/10 backdrop-blur-md group-hover:bg-green-500/20">
              <ArrowLeft size={20} />
            </div>
            <span className="font-bold uppercase tracking-widest text-xs">
              Orqaga qaytish
            </span>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {sport.categories.map((cat) => (
                <div
                  key={cat}
                  className="px-4 py-1 rounded-full bg-green-500 text-black text-[10px] font-black uppercase tracking-tighter"
                >
                  {cat}
                </div>
              ))}
            </div>

            <motion.h1
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter text-white"
            >
              {sport.name}
            </motion.h1>

            <div className="flex flex-wrap gap-8 items-center border-l-4 border-green-500 pl-6 bg-black/20 backdrop-blur-md py-4 rounded-r-2xl w-fit">
              <div className="flex items-center gap-3">
                <Trophy className="text-green-500" size={24} />
                <div>
                  <div className="text-white font-black text-xl leading-none">
                    {sport.tournaments}
                  </div>
                  <div className="text-white/50 text-[10px] uppercase font-bold tracking-widest">
                    Turnirlar
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-green-500" size={24} />
                <div>
                  <div className="text-white font-black text-xl leading-none">
                    {sport.players}
                  </div>
                  <div className="text-white/50 text-[10px] uppercase font-bold tracking-widest">
                    Sportchilar
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="text-green-500" size={24} />
                <div>
                  <div className="text-white font-black text-xl leading-none">
                    AI Active
                  </div>
                  <div className="text-white/50 text-[10px] uppercase font-bold tracking-widest">
                    Monitoring
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-6 -translate-y-12 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Details & AI Stats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Card */}
            <div className="p-8 rounded-[40px] bg-card border border-border shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                  <Info size={20} />
                </div>
                <div className="text-2xl font-black uppercase italic">
                  Tizim Sharhi
                </div>
              </div>
              <div className="text-muted-foreground text-lg leading-relaxed font-medium">
                {sport.description}
              </div>

              {/* Dynamic Progress Bars (AI Stats) */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(sport.stats).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span>{key}</span>
                      <span className="text-green-500">{value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: value }}
                        className="h-full bg-green-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Monitoring Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sport.aiFeatures.map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-[30px] bg-secondary/30 border border-border group hover:border-green-500/50 transition-all"
                >
                  <Activity
                    className="text-green-500 mb-4 group-hover:scale-110 transition-transform"
                    size={24}
                  />
                  <div className="font-black uppercase italic text-sm">
                    {feature}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-2 uppercase tracking-tighter leading-tight">
                    Platforma orqali avtomatik tahlil qilinadi
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Registration & Sidebar */}
          <div className="space-y-8">
            {/* Action Card */}
            <div className="p-8 rounded-[40px] bg-green-500 text-black flex flex-col items-center text-center shadow-[0_20px_50px_rgba(34,197,94,0.3)]">
              <div className="p-4 bg-black rounded-2xl mb-6">
                <Trophy size={32} className="text-green-500" />
              </div>
              <div className="text-2xl font-black uppercase italic leading-tight mb-2">
                Navbatdagi Turnir
              </div>
              <div className="text-sm font-bold opacity-80 mb-8 uppercase tracking-widest italic">
                Global Championship 2026
              </div>

              <div
                onClick={() => (window.location.href = "/register")}
                className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer flex items-center justify-center gap-2 shadow-2xl"
              >
                Ishtirok etish <ChevronRight size={18} />
              </div>
              <div className="mt-4 text-[10px] font-black uppercase opacity-60">
                Ro'yxatdan o'tish 2 kundan keyin yopiladi
              </div>
            </div>

            {/* Platform Trust */}
            <div className="p-8 rounded-[40px] border border-border bg-card">
              <div className="text-xs font-black uppercase tracking-widest mb-6 opacity-50 text-center">
                Nega bizning AI tizim?
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-blue-500/10 rounded-lg text-blue-500">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div className="font-bold text-sm uppercase italic">
                      Anti-Doping & Fair Play
                    </div>
                    <div className="text-xs text-muted-foreground">
                      AI har bir harakatni adolatli baholaydi.
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-orange-500/10 rounded-lg text-orange-500">
                    <Timer size={18} />
                  </div>
                  <div>
                    <div className="font-bold text-sm uppercase italic">
                      Live Tahlil
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Natijalar o'yin tugashi bilan tayyor.
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-purple-500/10 rounded-lg text-purple-500">
                    <BarChart3 size={18} />
                  </div>
                  <div>
                    <div className="font-bold text-sm uppercase italic">
                      Deep Data
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Sportchi uchun individual rivojlanish rejasi.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportDetails;
