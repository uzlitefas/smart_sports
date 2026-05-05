import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Users,
  Trophy,
  Search,
  MapPin,
  Medal,
  ChevronRight,
} from "lucide-react";

export type TournamentStatus = "live" | "upcoming" | "registration";

export type Tournament = {
  id: number;
  title: string;
  sport: string;
  status: TournamentStatus;
  startDate: string;
  location: string;
  teams: number;
  prize: string;
  image: string;
};

export type TournamentCardProps = {
  tournament: Tournament;
};
// Haqiqiy sport turnirlari ma'lumotlari
const sportsData: Tournament[] = [
  {
    id: 1,
    title: "O'zbekiston Superligasi",
    sport: "Futbol",
    status: "live",
    startDate: "2024-03-01",
    location: "O'zbekiston",
    teams: 14,
    prize: "500 mln so'm",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Toshkent Open 2024",
    sport: "Tennis",
    status: "upcoming",
    startDate: "2024-06-15",
    location: "Toshkent",
    teams: 64,
    prize: "$50,000",
    image:
      "https://images.unsplash.com/photo-1595435066319-70521ef44199?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "NBA Summer League",
    sport: "Basketbol",
    status: "registration",
    startDate: "2024-07-10",
    location: "Las Vegas",
    teams: 30,
    prize: "Champion Ring",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "World Boxing Qualifiers",
    sport: "Boks",
    status: "upcoming",
    startDate: "2024-08-20",
    location: "Buxoro",
    teams: 120,
    prize: "Olimpiada yo'llanmasi",
    image:
      "https://images.unsplash.com/photo-1549713486-82fe850199d2?auto=format&fit=crop&w=800&q=80",
  },
];

const statusStyle = {
  live: "bg-red-600 text-white animate-pulse border-none",
  upcoming: "bg-blue-600 text-white border-none",
  registration: "bg-emerald-600 text-white border-none",
};

const TournamentCard = ({ tournament }: TournamentCardProps) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="group bg-card border border-border rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        src={tournament.image}
        alt={tournament.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      <Badge
        className={`absolute top-4 right-4 z-10 px-3 py-1 font-bold ${statusStyle[tournament.status]}`}
      >
        {tournament.status === "live"
          ? "JONLI"
          : tournament.status === "upcoming"
            ? "KUTILMOQDA"
            : "RO'YXATDAN O'TISH"}
      </Badge>

      <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1">
        <span className="text-[10px] font-black bg-white text-black px-2 py-0.5 rounded uppercase tracking-widest w-fit">
          {tournament.sport}
        </span>
        <h3 className="text-xl font-bold text-white leading-tight">
          {tournament.title}
        </h3>
      </div>
    </div>

    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-y-3">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Calendar size={16} />
          <span>
            {new Date(tournament.startDate).toLocaleDateString("uz-UZ")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <MapPin size={16} />
          <span>{tournament.location}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Users size={16} />
          <span>{tournament.teams} Ishtirokchi</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Medal size={16} />
          <span className="font-semibold text-foreground">
            {tournament.prize}
          </span>
        </div>
      </div>

      <Link to={`/tournament/${tournament.id}`}>
        <Button className="w-full rounded-2xl h-12 bg-foreground text-background hover:bg-foreground/90 font-bold transition-all">
          Batafsil
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  </motion.div>
);

const Tournaments = () => {
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("Barchasi");

  const sportsOptions = ["Barchasi", "Futbol", "Basketbol", "Tennis", "Boks"];

  const filtered = useMemo(() => {
    return sportsData.filter((t) => {
      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
      const matchSport = sportFilter === "Barchasi" || t.sport === sportFilter;
      return matchSearch && matchSport;
    });
  }, [search, sportFilter]);

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Header Section */}
      <section className="bg-muted/30 pt-30 border-b border-border py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 text-primary font-bold tracking-widest uppercase text-sm">
            <Trophy size={20} />
            Sport Olamiga Xush Kelibsiz
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-6 tracking-tight">
            RASMIY <span className="text-primary italic">TURNIRLAR</span>
          </h1>
          <p className="max-w-2xl text-muted-foreground text-lg">
            Mahalliy va xalqaro miqyosdagi eng so'nggi sport musobaqalarini
            kuzatib boring, ishtirok eting va g'alaba qozoning.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={20}
            />
            <Input
              placeholder="Musobaqa qidirish..."
              className="pl-12 h-12 rounded-2xl bg-secondary/50 border-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {sportsOptions.map((sport) => (
              <button
                key={sport}
                onClick={() => setSportFilter(sport)}
                className={`px-6 py-2 h-12 rounded-2xl text-sm font-bold transition-all whitespace-nowrap border-2 ${
                  sportFilter === sport
                    ? "bg-primary border-primary text-white"
                    : "bg-transparent border-muted hover:border-primary/50 text-muted-foreground"
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filtered.map((item) => (
                <TournamentCard key={item.id} tournament={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 border-2 border-dashed border-border rounded-[40px]">
              <Trophy
                size={64}
                className="mx-auto text-muted-foreground opacity-20 mb-4"
              />
              <h2 className="text-2xl font-bold italic">
                Hozircha hech narsa yo'q
              </h2>
              <p className="text-muted-foreground">
                Boshqa sport turini tanlab ko'ring.
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Tournaments;
