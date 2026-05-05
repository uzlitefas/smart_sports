import { motion } from "framer-motion";
import {
  Trophy,
  Users,
  ArrowUpRight,
  Target,
  Activity,
  Zap,
} from "lucide-react";

export type Sport = {
  id: number;
  name: string;
  image: string;
  tournaments: number;
  players: string;
  metric: string;
};

export type SportCardProps = {
  sport: Sport;
  index: number;
};

const sportsData = [
  {
    id: 1,
    name: "Futbol",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093",
    tournaments: 42,
    players: "12.5k",
    metric: "Heatmap AI",
  },
  {
    id: 2,
    name: "Basketbol",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090",
    tournaments: 28,
    players: "8.2k",
    metric: "Shot Tracking",
  },
  {
    id: 3,
    name: "Tennis",
    image:
      "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2070",
    tournaments: 35,
    players: "4.1k",
    metric: "Velocity AI",
  },
  {
    id: 4,
    name: "Yengil Atletika",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070",
    tournaments: 19,
    players: "6.7k",
    metric: "Biomechanics",
  },
];

const SportCard = ({ sport, index }: SportCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative h-[450px] rounded-[32px] overflow-hidden bg-card border border-border shadow-xl cursor-pointer"
      onClick={() => (window.location.href = `/sports/${sport.id}`)}
    >
      {/* Image Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={sport.image}
          alt={sport.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
      </div>

      {/* AI Metric Tag */}
      <div className="absolute top-5 left-5 z-20">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-white">
            {sport.metric}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
        <div className="flex justify-between items-end mb-4">
          <div>
            <div className="text-sm font-bold text-green-500 uppercase tracking-tighter mb-1">
              Xalqaro Liga
            </div>
            <div className="text-3xl font-black italic uppercase text-white tracking-tighter">
              {sport.name}
            </div>
          </div>
          <div className="p-3 rounded-full bg-green-500 text-black translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <ArrowUpRight size={20} strokeWidth={3} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-green-500" />
            <span className="text-xs font-bold text-gray-300">
              {sport.tournaments} Turnir
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-green-500" />
            <span className="text-xs font-bold text-gray-300">
              {sport.players} Sportchi
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Border on Hover */}
      <div className="absolute inset-0 border-2 border-green-500/0 group-hover:border-green-500/50 transition-colors duration-500 rounded-[32px] z-30 pointer-events-none" />
    </motion.div>
  );
};

const SportsSection = () => {
  return (
    <div className="relative py-24 px-6 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-green-500" />
              <span className="text-xs font-black uppercase tracking-[0.3em] text-green-500">
                Ommabop Yo'nalishlar
              </span>
            </div>
            <div className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-foreground">
              SPORT TURLARI
            </div>
            <div className="text-muted-foreground text-lg mt-4 font-medium">
              Sun'iy intellekt tizimi tomonidan monitoring qilinadigan eng faol
              sport yo'nalishlari.
            </div>
          </div>

          <div
            onClick={() => (window.location.href = "/sports")}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl border border-border bg-card hover:bg-secondary transition-all cursor-pointer"
          >
            <span className="font-bold text-sm uppercase">
              Barchasini ko'rish
            </span>
            <Zap
              size={18}
              className="text-green-500 group-hover:fill-green-500 transition-all"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sportsData.map((sport, index) => (
            <SportCard key={sport.id} sport={sport} index={index} />
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center gap-2">
            <Target size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest text-foreground">
              Precision Tracking
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Activity size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest text-foreground">
              Live Analytics
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsSection;
