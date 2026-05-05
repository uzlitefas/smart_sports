import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  MapPin,
  Trophy,
  Users,
  ShieldAlert,
  ChevronLeft,
  PlayCircle,
  Star,
  Info,
} from "lucide-react";

// Sport musobaqasi ma'lumotlari
const sportTournamentData = {
  id: 1,
  title: "O'zbekiston Superligasi 2026",
  sport: "Futbol",
  status: "live",
  startDate: "2026-03-01",
  endDate: "2026-11-30",
  location: "Markaziy Stadionlar, O'zbekiston",
  teamsCount: 14,
  prize: "1,000,000,000 so'm",
  format: "Davraviy tizim (Uy-Safar)",
  description:
    "O'zbekistonning eng nufuzli futbol chempionati. 14 ta eng kuchli jamoa bosh sovrin va Osiyo Chempionlar Ligasi yo'llanmasi uchun kurash olib boradilar.",
  image:
    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
  rules: [
    "FIFA standartlari asosidagi o'yin qoidalari",
    "Har bir jamoada kamida 5 nafar mahalliy yosh o'yinchi bo'lishi shart",
    "VAR tizimi barcha o'yinlarda qo'llaniladi",
    "Sariq va qizil kartochkalar uchun jarimalar intizom qo'mitasi tomonidan belgilanadi",
    "Legionerlar limiti: 5+1 formulasi",
  ],
  schedule: [
    {
      id: 1,
      match: "Paxtakor vs Nasaf",
      date: "2026-05-05",
      time: "19:00",
      status: "live",
      score: "2 - 1",
    },
    {
      id: 2,
      match: "Navbahor vs OKMK",
      date: "2026-05-05",
      time: "20:30",
      status: "upcoming",
      score: "vs",
    },
    {
      id: 3,
      match: "Bunyodkor vs Neftchi",
      date: "2026-05-06",
      time: "18:00",
      status: "upcoming",
      score: "vs",
    },
  ],
  standings: [
    { rank: 1, team: "Paxtakor", played: 8, points: 20, logo: "PK" },
    { rank: 2, team: "Nasaf", played: 8, points: 18, logo: "NS" },
    { rank: 3, team: "Navbahor", played: 7, points: 15, logo: "NV" },
    { rank: 4, team: "Neftchi", played: 8, points: 14, logo: "NF" },
  ],
};

const TournamentDetail = () => {
  const { id } = useParams();
  const [tournament, setTournament] = useState(sportTournamentData);

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Hero Header */}
      <div className="relative h-[450px] w-full overflow-hidden">
        <img
          src={tournament.image}
          className="w-full h-full object-cover grayscale-[20%] brightness-50"
          alt="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/tournaments"
              className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-all"
            >
              <ChevronLeft size={20} />
              <span>Orqaga qaytish</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Badge className="bg-red-600 animate-pulse border-none px-4">
                    JONLI
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-white border-white/30"
                  >
                    {tournament.sport}
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                  {tournament.title}
                </h1>
              </div>

              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-bold"
                >
                  <PlayCircle className="mr-2" /> Translatsiyani ko'rish
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chap taraf: Tabs */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="matches" className="w-full">
              <TabsList className="w-full justify-start bg-muted/50 p-1 rounded-2xl h-14 mb-6">
                <TabsTrigger
                  value="matches"
                  className="rounded-xl px-8 h-full data-[state=active]:bg-background"
                >
                  O'yinlar
                </TabsTrigger>
                <TabsTrigger
                  value="table"
                  className="rounded-xl px-8 h-full data-[state=active]:bg-background"
                >
                  Jadval
                </TabsTrigger>
                <TabsTrigger
                  value="info"
                  className="rounded-xl px-8 h-full data-[state=active]:bg-background"
                >
                  Ma'lumot
                </TabsTrigger>
                <TabsTrigger
                  value="rules"
                  className="rounded-xl px-8 h-full data-[state=active]:bg-background"
                >
                  Qoidalar
                </TabsTrigger>
              </TabsList>

              {/* O'yinlar (Matches) */}
              <TabsContent value="matches" className="space-y-4">
                {tournament.schedule.map((match) => (
                  <Card
                    key={match.id}
                    className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden"
                  >
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex flex-col gap-1 w-24 text-sm text-muted-foreground">
                        <span className="font-bold text-foreground">
                          {match.time}
                        </span>
                        <span>
                          {new Date(match.date).toLocaleDateString("uz-UZ")}
                        </span>
                      </div>

                      <div className="flex-grow flex items-center justify-center gap-4 md:gap-12">
                        <div className="text-right font-bold md:text-xl w-1/3 truncate">
                          {match.match.split(" vs ")[0]}
                        </div>
                        <div
                          className={`px-4 py-2 rounded-xl font-black text-2xl ${match.status === "live" ? "bg-red-50 text-red-600" : "bg-muted"}`}
                        >
                          {match.score}
                        </div>
                        <div className="text-left font-bold md:text-xl w-1/3 truncate">
                          {match.match.split(" vs ")[1]}
                        </div>
                      </div>

                      <div className="w-24 text-right">
                        {match.status === "live" ? (
                          <Badge
                            variant="outline"
                            className="text-red-600 border-red-200"
                          >
                            LIVE
                          </Badge>
                        ) : (
                          <Button variant="ghost" size="sm">
                            Chipta
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* Jadval (Standings) */}
              <TabsContent value="table">
                <Card className="border-none rounded-2xl">
                  <CardContent className="p-0">
                    <table className="w-full">
                      <thead className="bg-muted/30 text-muted-foreground text-sm uppercase">
                        <tr>
                          <th className="p-4 text-center w-16">#</th>
                          <th className="p-4 text-left">Jamoa</th>
                          <th className="p-4 text-center">O'yin</th>
                          <th className="p-4 text-center">Ochko</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {tournament.standings.map((row) => (
                          <tr
                            key={row.rank}
                            className="hover:bg-muted/20 transition-colors"
                          >
                            <td className="p-4 text-center font-bold">
                              {row.rank}
                            </td>
                            <td className="p-4 flex items-center gap-3">
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-[10px] font-bold">
                                {row.logo}
                              </div>
                              <span className="font-semibold">{row.team}</span>
                            </td>
                            <td className="p-4 text-center">{row.played}</td>
                            <td className="p-4 text-center font-black">
                              {row.points}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Ma'lumot */}
              <TabsContent value="info">
                <Card className="border-none rounded-3xl p-8 bg-foreground/3 shadow-sm">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Info className="text-primary" /> Musobaqa haqida
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {tournament.description}
                  </p>
                </Card>
              </TabsContent>

              {/* Qoidalar */}
              <TabsContent value="rules">
                <div className="grid gap-4">
                  {tournament.rules.map((rule, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 bg-muted/30 rounded-2xl border border-border/50"
                    >
                      <ShieldAlert className="text-primary shrink-0" />
                      <span className="font-medium">{rule}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* O'ng taraf: Sidebar */}
          <div className="space-y-6">
            <Card className="border-none shadow-xl rounded-[32px] overflow-hidden">
              <div className="bg-primary p-6 text-white">
                <h3 className="text-xl font-bold italic">
                  MUSOBAQA MA'LUMOTLARI
                </h3>
              </div>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <Calendar />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">
                      Muddati
                    </p>
                    <p className="font-bold text-sm">Mart - Noyabr 2026</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <MapPin />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">
                      O'tkazilish joyi
                    </p>
                    <p className="font-bold text-sm">{tournament.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <Trophy />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">
                      Yutuq jamg'armasi
                    </p>
                    <p className="font-bold text-sm text-green-600">
                      {tournament.prize}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <Users />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold">
                      Ishtirokchilar
                    </p>
                    <p className="font-bold text-sm">
                      {tournament.teamsCount} ta professional klub
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="w-full h-14 rounded-2xl font-black text-lg shadow-lg shadow-primary/20">
                    HAMKOR BO'LISH
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Mini Reklama yoki Homiy qismi */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-[32px] p-8 text-white relative overflow-hidden">
              <Star className="absolute -right-4 -top-4 w-24 h-24 text-white/10 rotate-12" />
              <h4 className="text-2xl font-black mb-2 italic">VIP LOJA</h4>
              <p className="text-white/60 text-sm mb-4">
                O'yinlarni eng qulay joylardan tomosha qiling.
              </p>
              <Button
                variant="outline"
                className="border-white/20 text-foreground hover:bg-white hover:text-black rounded-xl"
              >
                Band qilish
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentDetail;
