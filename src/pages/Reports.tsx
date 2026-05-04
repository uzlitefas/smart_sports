import { Card } from "@/components/ui/card";
import { FileText, Download, Share2, Mail } from "lucide-react";

const Reports = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-black text-white uppercase italic">Hisobotlar Markazi</h2>
    <div className="grid md:grid-cols-2 gap-6">
      {[ 
        { name: "Haftalik samaradorlik", type: "PDF", size: "2.4 MB" },
        { name: "Sportchilar davomati", type: "EXCEL", size: "1.1 MB" },
        { name: "Moliyaviy xarajatlar", type: "PDF", size: "4.8 MB" },
        { name: "Inventar holati", type: "PDF", size: "0.9 MB" }
      ].map((doc, i) => (
        <Card key={i} className="bg-[#0f172a]/40 border-white/10 p-6 rounded-3xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500"><FileText /></div>
            <div>
              <h4 className="font-bold text-white text-sm">{doc.name}</h4>
              <p className="text-[10px] text-gray-500 font-bold uppercase">{doc.type} • {doc.size}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white"><Download size={16}/></button>
            <button className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white"><Share2 size={16}/></button>
          </div>
        </Card>
      ))}
    </div>
  </div>
);
export default Reports;