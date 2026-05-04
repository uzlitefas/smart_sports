import { motion } from "framer-motion";
import { 
  TrendingUp, Users, Activity, Trophy, 
  ArrowUpRight, MoreVertical, Zap, Star
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Statistik ma'lumotlar (Mock data)
const chartData = [
  { name: 'Dush', yuklama: 400, natija: 240 },
  { name: 'Sesh', yuklama: 300, natija: 139 },
  { name: 'Chor', yuklama: 600, natija: 480 },
  { name: 'Pay', yuklama: 800, natija: 390 },
  { name: 'Jum', yuklama: 500, natija: 480 },
  { name: 'Shan', yuklama: 900, natija: 380 },
];

const DashboardHome = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. WELCOME SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase">
            Xayrli kun, <span className="text-green-500 italic">Admin!</span>
          </h1>
          <p className="text-gray-500 font-medium">Bugungi mashg'ulotlar va natijalar tahlili:</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 bg-white/5 text-gray-400 hover:text-white rounded-xl">
            Hisobot yuklash
          </Button>
          <Button className="bg-green-500 text-black hover:bg-green-400 font-bold rounded-xl shadow-lg shadow-green-500/20">
            Yangilash
          </Button>
        </div>
      </div>

      {/* 2. QUICK STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Jami Sportchilar" value="1,226" trend="+12%" icon={<Users className="w-6 h-6 text-blue-400" />} />
        <StatCard title="Faol Mashg'ulotlar" value="48 ta" trend="+5.4%" icon={<Zap className="w-6 h-6 text-yellow-400" />} />
        <StatCard title="O'rtacha Progress" value="84.2%" trend="+18%" icon={<TrendingUp className="w-6 h-6 text-emerald-400" />} />
        <StatCard title="Yutuqlar" value="15 ta" trend="+2%" icon={<Trophy className="w-6 h-6 text-orange-400" />} />
      </div>

      {/* 3. CHARTS SECTION */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Asosiy Grafik */}
        <Card className="lg:col-span-2 bg-[#0f172a]/40 backdrop-blur-xl border-white/10 p-8 rounded-[2.5rem]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Ish samaradorligi</h3>
              <p className="text-sm text-gray-500 font-medium">Haftalik yuklama va natijalar dinamikasi</p>
            </div>
            <select className="bg-white/5 border border-white/10 text-xs text-gray-400 rounded-lg p-2 focus:outline-none">
              <option>Oxirgi 7 kun</option>
              <option>Oxirgi 30 kun</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorYuklama" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" axisLine={false} tickLine={false} dy={10} fontSize={12} />
                <YAxis hide={true} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}
                />
                <Area type="monotone" dataKey="yuklama" stroke="#22c55e" strokeWidth={4} fillOpacity={1} fill="url(#colorYuklama)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Reyting Bar Chart */}
        <Card className="bg-[#0f172a]/40 backdrop-blur-xl border-white/10 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-bold text-white mb-2">Eng yaxshi natijalar</h3>
          <p className="text-sm text-gray-500 mb-8 font-medium">Yo'nalishlar bo'yicha</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <Bar dataKey="natija" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={20} />
                <XAxis dataKey="name" stroke="#4b5563" axisLine={false} tickLine={false} fontSize={10} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{display: 'none'}} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/5">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Star size={16} /></div>
                   <span className="text-sm font-bold text-white">Hafta sportchisi</span>
                </div>
                <span className="text-xs text-blue-400 font-black italic">Bekzod K.</span>
             </div>
          </div>
        </Card>
      </div>

      {/* 4. ACTIVITY & TABLE SECTION */}
      <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-[#0f172a]/40 backdrop-blur-xl border-white/10 rounded-[2.5rem] overflow-hidden">
             <div className="p-8 flex justify-between items-center border-b border-white/5">
                <h3 className="text-xl font-bold text-white">Yaqindagi mashg'ulotlar</h3>
                <ArrowUpRight className="text-gray-500 cursor-pointer hover:text-green-500 transition-colors" />
             </div>
             <div className="p-0">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-white/5">
                    {[
                      { user: "Ali Valiyev", sport: "Boks", time: "10:00", intensity: "Yuqori" },
                      { user: "Malika Orifova", sport: "Gimnastika", time: "12:30", intensity: "O'rta" },
                      { user: "Sardor Azimov", sport: "Dzyudo", time: "16:00", intensity: "Yuqori" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="px-8 py-5 flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold border border-white/10">{row.user.charAt(0)}</div>
                           <span className="text-sm font-bold text-white">{row.user}</span>
                        </td>
                        <td className="px-8 py-5 text-sm text-gray-500 font-medium">{row.sport}</td>
                        <td className="px-8 py-5 text-sm text-gray-400 font-mono">{row.time}</td>
                        <td className="px-8 py-5">
                           <span className={`text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-wider ${row.intensity === 'Yuqori' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'}`}>
                              {row.intensity}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </Card>

          {/* O'NG TOMON - REYTING */}
          <Card className="bg-[#0f172a]/40 backdrop-blur-xl border-white/10 p-8 rounded-[2.5rem]">
             <h3 className="text-xl font-bold text-white mb-6">Top Performers</h3>
             <div className="space-y-6">
                {[1, 2, 3, 4].map((_, i) => (
                   <div key={i} className="flex items-center gap-4 group cursor-pointer">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 group-hover:border-green-500/50 transition-all flex items-center justify-center font-black text-gray-500 group-hover:text-green-500">0{i+1}</div>
                      </div>
                      <div className="flex-1">
                         <h4 className="text-sm font-bold text-white group-hover:translate-x-1 transition-transform">Sportchi Ismi</h4>
                         <p className="text-xs text-gray-500">98.4 natija bilan</p>
                      </div>
                      <div className="text-right">
                         <div className="text-xs font-black text-green-400">+2.4%</div>
                      </div>
                   </div>
                ))}
             </div>
             <Button className="w-full mt-8 bg-white/5 hover:bg-white/10 text-gray-400 border-none rounded-2xl h-12 text-xs font-bold uppercase tracking-widest transition-all">Barchasini ko'rish</Button>
          </Card>
      </div>
    </div>
  );
};

// YORDAMCHI STAT-KARTA KOMPONENTI
const StatCard = ({ title, value, trend, icon }: any) => (
  <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
    <Card className="bg-[#0f172a]/40 backdrop-blur-xl border-white/10 p-6 rounded-[2rem] hover:border-green-500/30 transition-all cursor-pointer relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 blur-[40px] rounded-full group-hover:bg-green-500/10 transition-all" />
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:border-green-500/20 transition-all">
          {icon}
        </div>
        <div className="text-[10px] font-black bg-green-500/10 text-green-500 px-2 py-1 rounded-lg border border-green-500/20 shadow-sm shadow-green-500/10">
          {trend}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.1em] mb-1">{title}</p>
        <h2 className="text-3xl font-black text-white tracking-tighter italic">{value}</h2>
      </div>
    </Card>
  </motion.div>
);

export default DashboardHome;