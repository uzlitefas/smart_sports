import { Card } from "@/components/ui/card";
import { Clock, MapPin, CheckCircle2 } from "lucide-react";

const Training = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-black text-white uppercase italic">Mashg'ulotlar Jadvali</h2>
    <div className="space-y-4">
      {[ 
        { time: "08:00 - 10:00", title: "Ertalabki yugurish va chigalyozdi", coach: "Ali Valiyev", location: "Markaziy Stadion" },
        { time: "14:00 - 16:00", title: "Asosiy texnik tayyorgarlik", coach: "Malika Orifova", location: "B zal" },
        { time: "18:00 - 20:00", title: "Krossfit va chidamlilik", coach: "Sardor Azimov", location: "A zal" }
      ].map((item, i) => (
        <Card key={i} className="bg-[#0f172a]/40 border-white/10 p-6 rounded-3xl hover:bg-white/5 transition-all flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="bg-green-500/10 p-4 rounded-2xl border border-green-500/20 text-green-500">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">{item.title}</h4>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={12} /> {item.location}</span>
                <span className="text-xs text-green-500 font-bold">{item.time}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden md:block">
                <p className="text-xs text-gray-500 uppercase font-bold">Murabbiy</p>
                <p className="text-sm font-bold text-white">{item.coach}</p>
             </div>
             <button className="bg-white/5 p-3 rounded-xl text-gray-400 hover:text-green-500"><CheckCircle2 /></button>
          </div>
        </Card>
      ))}
    </div>
  </div>
);
export default Training;