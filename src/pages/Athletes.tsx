import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, UserPlus } from "lucide-react";

const Athletes = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-2xl font-black text-white uppercase italic">Sportchilar Bazasi</h2>
        <p className="text-gray-500 text-sm">Jami: 1,226 nafar ro'yxatga olingan</p>
      </div>
      <button className="bg-green-500 p-3 rounded-xl text-black hover:scale-105 transition-transform">
        <UserPlus size={20} strokeWidth={3} />
      </button>
    </div>

    <div className="flex gap-4 mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <Input className="bg-white/5 border-white/10 pl-10 h-12 rounded-xl text-white" placeholder="Ism yoki ID bo'yicha qidirish..." />
      </div>
      <button className="bg-white/5 border border-white/10 px-4 rounded-xl text-gray-400 hover:text-white flex items-center gap-2">
        <Filter size={18} /> Filtr
      </button>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i} className="bg-[#0f172a]/40 border-white/10 p-6 rounded-[2rem] hover:border-green-500/50 transition-all group">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 flex items-center justify-center text-xl font-bold text-white border border-white/5">SK</div>
            <div>
              <h4 className="font-bold text-white group-hover:text-green-400 transition-colors">Sardor Komilov</h4>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Og'ir Atletika</p>
            </div>
          </div>
          <div className="space-y-2 pt-4 border-t border-white/5">
            <div className="flex justify-between text-xs"><span className="text-gray-500">Reyting:</span> <span className="text-green-400 font-bold">#12</span></div>
            <div className="flex justify-between text-xs"><span className="text-gray-500">Holati:</span> <span className="text-blue-400 font-bold">Sog'lom</span></div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);
export default Athletes;