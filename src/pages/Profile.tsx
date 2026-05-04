import { motion } from "framer-motion";
import { 
  User, Mail, Phone, MapPin, Camera, 
  ShieldCheck, Smartphone, Globe, Save 
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ProfilePage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* 1. Header Section with Banner */}
      <div className="relative group">
        <div className="h-48 w-full rounded-[3rem] bg-gradient-to-r from-green-500/20 via-emerald-500/10 to-blue-500/20 border border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        </div>
        
        <div className="absolute -bottom-12 left-12 flex items-end gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] border-4 border-[#020617] bg-[#0f172a] overflow-hidden shadow-2xl">
              <img src="https://github.com/shadcn.png" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-1 right-1 p-2.5 bg-green-500 rounded-xl text-black hover:scale-110 transition-transform shadow-lg border-4 border-[#020617]">
              <Camera size={18} strokeWidth={3} />
            </button>
          </div>
          
          <div className="mb-4">
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Admin Ismi</h2>
            <p className="text-green-500 font-bold text-xs uppercase tracking-[0.3em]">Bosh ma'mur • ID: 7782</p>
          </div>
        </div>
      </div>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. Left Column: Personal Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-[#0f172a]/40 border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><User size={20}/></div>
              <h3 className="text-xl font-bold text-white">Shaxsiy ma'lumotlar</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">To'liq ism</label>
                <Input defaultValue="Admin Ismi" className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-green-500/50 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Email manzili</label>
                <Input defaultValue="admin@sport.uz" className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-green-500/50 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Telefon</label>
                <Input defaultValue="+998 90 123 45 67" className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-green-500/50 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Hudud</label>
                <Input defaultValue="Toshkent, O'zbekiston" className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-green-500/50 text-white" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
               <Button className="bg-green-500 hover:bg-green-400 text-black font-black px-8 rounded-xl gap-2 h-12 transition-all shadow-[0_10px_20px_-5px_rgba(34,197,94,0.3)]">
                 <Save size={18} /> O'zgarishlarni saqlash
               </Button>
            </div>
          </Card>

          <Card className="bg-[#0f172a]/40 border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><ShieldCheck size={20}/></div>
              <h3 className="text-xl font-bold text-white">Xavfsizlik</h3>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Smartphone className="text-gray-400" /></div>
                <div>
                  <p className="text-sm font-bold text-white">Ikki bosqichli autentifikatsiya</p>
                  <p className="text-xs text-gray-500 italic">Hisobingiz xavfsizligini oshiring</p>
                </div>
              </div>
              <button className="text-xs font-black text-green-500 uppercase tracking-widest hover:underline">Yoqish</button>
            </div>
          </Card>
        </div>

        {/* 3. Right Column: Stats/Activity */}
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform duration-700">
               <ShieldCheck size={120} />
            </div>
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Hisob holati</h4>
            <div className="text-2xl font-black text-white mb-4 italic uppercase tracking-tighter">Verified Pro</div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-gray-500">
                <span>Profil to'liqligi</span>
                <span className="text-green-500">85%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]" 
                />
              </div>
            </div>
          </Card>

          <Card className="bg-[#0f172a]/40 border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md">
            <h3 className="text-lg font-bold text-white mb-6">Tizimga kirish tarixi</h3>
            <div className="space-y-6">
              {[
                { device: "Chrome / Windows", time: "Hozir faol", status: "online" },
                { device: "Safari / iPhone 15 Pro", time: "2 soat oldin", status: "offline" },
                { device: "Desktop App", time: "Kecha, 18:42", status: "offline" }
              ].map((log, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    log.status === "online" ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-gray-700"
                  )} />
                  <div>
                    <p className="text-sm font-bold text-white">{log.device}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;