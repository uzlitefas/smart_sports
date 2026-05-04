import { Card } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

const Results = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-black text-white uppercase italic">Musobaqa Natijalari</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-8 rounded-[2.5rem] border border-yellow-500/20 text-center">
         <Trophy className="mx-auto text-yellow-500 mb-4" size={48} />
         <h2 className="text-4xl font-black text-white">42</h2>
         <p className="text-yellow-500 font-bold uppercase text-xs tracking-widest mt-2">Oltin Medallar</p>
      </div>
      <div className="bg-gradient-to-br from-gray-400/20 to-slate-500/20 p-8 rounded-[2.5rem] border border-gray-400/20 text-center">
         <Medal className="mx-auto text-gray-400 mb-4" size={48} />
         <h2 className="text-4xl font-black text-white">28</h2>
         <p className="text-gray-400 font-bold uppercase text-xs tracking-widest mt-2">Kumush Medallar</p>
      </div>
      <div className="bg-gradient-to-br from-orange-800/20 to-red-900/20 p-8 rounded-[2.5rem] border border-orange-800/20 text-center">
         <Award className="mx-auto text-orange-800 mb-4" size={48} />
         <h2 className="text-4xl font-black text-white">15</h2>
         <p className="text-orange-800 font-bold uppercase text-xs tracking-widest mt-2">Bronza Medallar</p>
      </div>
    </div>
    
    <Card className="bg-[#0f172a]/40 border-white/10 rounded-[2.5rem] p-8">
      <h3 className="text-xl font-bold text-white mb-6">Oxirgi g'alabalar</h3>
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-sm font-bold text-white font-mono italic">Xalqaro Turnir - 2026</span>
            <span className="text-xs text-green-400 font-black">+ 250 Ball</span>
          </div>
        ))}
      </div>
    </Card>
  </div>
);
export default Results;