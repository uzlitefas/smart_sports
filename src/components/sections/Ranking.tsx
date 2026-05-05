import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Trophy,
  ArrowDown,
  ArrowUp,
  Activity,
  Target,
  Zap,
  ChevronRight,
} from "lucide-react";

const rankingData = [
  {
    id: 1,
    name: "Team Liquid",
    rank: 1,
    points: 2840,
    winRate: "78%",
    trend: "up",
    aiScore: 98.4,
    games: ["Football", "Basketball"],
  },
  {
    id: 2,
    name: "Cloud9",
    rank: 2,
    points: 2710,
    winRate: "72%",
    trend: "same",
    aiScore: 95.2,
    games: ["Tennis", "Volleyball"],
  },
  {
    id: 3,
    name: "G2 Esports",
    rank: 3,
    points: 2650,
    winRate: "69%",
    trend: "down",
    aiScore: 92.8,
    games: ["Football", "Tennis"],
  },
  {
    id: 4,
    name: "Team Liquid",
    rank: 4,
    points: 2840,
    winRate: "78%",
    trend: "up",
    aiScore: 90.4,
    games: ["Football", "Basketball"],
  },
  {
    id: 5,
    name: "Cloud9",
    rank: 5,
    points: 2710,
    winRate: "72%",
    trend: "same",
    aiScore: 85.2,
    games: ["Tennis", "Volleyball"],
  },
  {
    id: 6,
    name: "G2 Esports",
    rank: 6,
    points: 2650,
    winRate: "69%",
    trend: "down",
    aiScore: 82.8,
    games: ["Football", "Tennis"],
  },
  {
    id: 7,
    name: "G2 Esports",
    rank: 7,
    points: 2650,
    winRate: "69%",
    trend: "down",
    aiScore: 72.8,
    games: ["Football", "Tennis"],
  },
  {
    id: 8,
    name: "Team Liquid",
    rank: 8,
    points: 2840,
    winRate: "78%",
    trend: "up",
    aiScore: 70.4,
    games: ["Football", "Basketball"],
  },
  {
    id: 9,
    name: "Cloud9",
    rank: 9,
    points: 2710,
    winRate: "72%",
    trend: "same",
    aiScore: 65.2,
    games: ["Tennis", "Volleyball"],
  },
  {
    id: 10,
    name: "G2 Esports",
    rank: 10,
    points: 2650,
    winRate: "69%",
    trend: "down",
    aiScore: 62.8,
    games: ["Football", "Tennis"],
  },
];

const games = ["Barchasi", "Football", "Basketball", "Tennis", "Volleyball"];

const Ranking = () => {
  const [selectedGame, setSelectedGame] = useState("Barchasi");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTeams = rankingData.filter((team) => {
    const matchesGame =
      selectedGame === "Barchasi" || team.games.includes(selectedGame);
    const matchesSearch = team.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesGame && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 transition-colors duration-300">
      {/* 1. HERO SECTION */}
      <div className="relative pt-24 pb-16 px-6 overflow-hidden border-b border-border">
        {/* Dekorativ nurlar (Dark modeda ko'rinadi, Light modeda yumshoqroq) */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/10 dark:bg-green-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground border border-border backdrop-blur-md mb-8"
          >
            <Trophy className="text-green-500" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              Global AI Ranking 2026
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-8xl font-black uppercase italic leading-[0.85] tracking-tighter mb-6">
                DUNYONING{" "}
                <span className="text-green-500 underline decoration-green-500/30 underline-offset-8">
                  ENG KUCHLILARI
                </span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl font-medium border-l-2 border-green-500 pl-6 italic">
                AI algoritmlarimiz har bir jamoaning real vaqtdagi jismoniy
                holati va natijalarini hisoblab chiqadi.
              </p>
            </div>

            <div className="flex gap-4">
              <div className="p-6 bg-card border border-border rounded-[30px] shadow-sm">
                <div className="text-green-500 font-black text-3xl italic">
                  99.8%
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                  Analiz Aniqligi
                </div>
              </div>
              <div className="p-6 bg-card border border-border rounded-[30px] shadow-sm">
                <div className="text-foreground font-black text-3xl italic">
                  2.5k+
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                  Faol Jamoalar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FILTRLAR (STICKY) */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-2xl border-b border-border py-4 px-6 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
            {games.map((game) => (
              <button
                key={game}
                onClick={() => setSelectedGame(game)}
                className={`px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                  selectedGame === game
                    ? "bg-green-500 text-black border-green-500 shadow-lg shadow-green-500/20"
                    : "bg-secondary text-muted-foreground border-transparent hover:border-border"
                }`}
              >
                {game}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={18}
            />
            <input
              type="text"
              placeholder="JAMOA QIDIRISH..."
              className="w-full bg-secondary border border-border rounded-2xl py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 3. RANKING TABLE */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="w-full overflow-x-auto rounded-[40px] border border-border bg-card shadow-xl">
          <table className="w-full border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-8 py-6 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  O'rin
                </th>
                <th className="px-8 py-6 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  Jamoa
                </th>
                <th className="px-8 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  AI Score
                </th>
                <th className="px-8 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  Win Rate
                </th>
                <th className="px-8 py-6 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  Trend
                </th>
                <th className="px-8 py-6 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {filteredTeams.map((team, index) => (
                  <motion.tr
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={team.id}
                    className="group hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-8 py-8">
                      <div
                        className={`text-3xl font-black italic ${index < 3 ? "text-green-500" : "text-muted-foreground/30"}`}
                      >
                        {team.rank.toString().padStart(2, "0")}
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center group-hover:border-green-500/50 transition-colors">
                          <Activity
                            className="text-muted-foreground group-hover:text-green-500"
                            size={20}
                          />
                        </div>
                        <div>
                          <div className="text-lg font-black uppercase italic group-hover:text-green-500 transition-colors">
                            {team.name}
                          </div>
                          <div className="flex gap-2 mt-1">
                            {team.games.map((g) => (
                              <span
                                key={g}
                                className="text-[9px] font-bold text-muted-foreground uppercase bg-secondary px-2 py-0.5 rounded"
                              >
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-2xl font-black italic text-blue-500">
                          {team.aiScore}
                        </div>
                        <div className="w-20 h-1 bg-secondary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${team.aiScore}%` }}
                            className="h-full bg-blue-500"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8 text-center">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 font-black italic">
                        {team.winRate}
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      {team.trend === "up" ? (
                        <div className="flex items-center gap-2 text-green-500">
                          <ArrowUp
                            size={16}
                            className="bg-green-500/10 rounded-full p-1"
                          />
                          <span className="text-[10px] font-black uppercase">
                            Rising
                          </span>
                        </div>
                      ) : team.trend === "down" ? (
                        <div className="flex items-center gap-2 text-red-500">
                          <ArrowDown
                            size={16}
                            className="bg-red-500/10 rounded-full p-1"
                          />
                          <span className="text-[10px] font-black uppercase">
                            Falling
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Zap
                            size={16}
                            className="bg-muted rounded-full p-1"
                          />
                          <span className="text-[10px] font-black uppercase">
                            Stable
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-8 py-8 text-right">
                      <button className="p-3 rounded-xl bg-secondary border border-border hover:bg-green-500 hover:text-black hover:border-green-500 transition-all group/btn">
                        <ChevronRight
                          size={20}
                          className="group-hover/btn:translate-x-1 transition-transform"
                        />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ranking;
