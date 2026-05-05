import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Users, Star, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const sportsData = [
  {
    id: 1,
    name: "Futbol",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    description:
      "Dunyoning birinchi raqamli sporti. Superliga va xalqaro turnirlarda ishtirok eting.",
    tournaments: 12,
    players: "10,000+",
    categories: ["Professional", "O'smirlar"],
  },
  {
    id: 2,
    name: "Basketbol",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    description:
      "3x3 va klassik basketbol bo'yicha milliy chempionatlar va ochiq turnirlar.",
    tournaments: 8,
    players: "4,500+",
    categories: ["3x3", "NBA Style"],
  },
  {
    id: 3,
    name: "Tennis",
    image:
      "https://images.unsplash.com/photo-1595435064219-30113264ec4d?auto=format&fit=crop&w=1200&q=80",
    description:
      "Yakkalik va juftlik bahslari. Kortlarda o'z mahoratingizni ko'rsating.",
    tournaments: 15,
    players: "2,200+",
    categories: ["Yakkalik", "ATP"],
  },
  {
    id: 4,
    name: "Boks",
    image:
      "https://images.unsplash.com/photo-1509563268479-0f004cf3f58b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Professional va havaskor boks kechalari. Vazn toifalari bo'yicha bahslar.",
    tournaments: 6,
    players: "3,800+",
    categories: ["Havaskor", "Pro-Boks"],
  },
];

const Sports = () => {
  return (
    <div className="flex flex-col min-h-screen bg-emerald-50/50 dark:bg-[#050a08] transition-colors duration-300">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden bg-[#0a1a14] dark:bg-black">
          {/* Greenish Glow Effects */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-600 rounded-full blur-[120px] dark:bg-emerald-900/40" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-green-500 rounded-full blur-[100px] dark:bg-green-900/30" />
          </div>

          <div className="container relative z-10 px-6 mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full backdrop-blur-sm">
                <Target size={16} className="text-emerald-400" />
                <span>Sport Portal 2026 — G'alabalar sari</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter uppercase italic">
                Sport <span className="text-emerald-500">Olamiga</span>{" "}
                Sho'ng'ing
              </h1>
              <p className="text-xl text-emerald-100/70 dark:text-zinc-500 max-w-xl font-medium border-l-4 border-emerald-500 pl-6">
                O'z mahoratingizni ko'rsatish vaqti keldi. Turnirlarda
                qatnashing va yangi cho'qqilarni zabt eting.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sports Grid */}
        <section className="container px-6 mx-auto -mt-12 pb-24 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sportsData.map((sport, index) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/20 rounded-[32px] overflow-hidden shadow-xl shadow-emerald-200/20 dark:shadow-none hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-900 via-transparent to-transparent opacity-95" />
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {sport.name}
                    </h3>
                  </div>
                </div>

                {/* Body Section */}
                <div className="p-8 pt-2">
                  <div className="flex gap-2 mb-6">
                    {sport.categories.map((cat, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-bold uppercase px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-lg border border-emerald-100 dark:border-emerald-800/50"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-8 h-10 line-clamp-2">
                    {sport.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-50 dark:border-emerald-900/10">
                      <Trophy className="text-emerald-500" size={20} />
                      <div>
                        <p className="text-[10px] text-emerald-700/50 dark:text-emerald-500/50 uppercase font-bold tracking-wider">
                          Turnirlar
                        </p>
                        <p className="text-base font-black text-emerald-900 dark:text-emerald-100">
                          {sport.tournaments}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-50 dark:border-emerald-900/10">
                      <Users className="text-emerald-500" size={20} />
                      <div>
                        <p className="text-[10px] text-emerald-700/50 dark:text-emerald-500/50 uppercase font-bold tracking-wider">
                          A'zolar
                        </p>
                        <p className="text-base font-black text-emerald-900 dark:text-emerald-100">
                          {sport.players}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link to={`/sports/${sport.id}`}>
                    <Button className="w-full h-14 bg-emerald-600 dark:bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 dark:shadow-none transition-all group">
                      Ishtirok etish
                      <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Sports;
