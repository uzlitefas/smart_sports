import { Card } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Dush', fizika: 85, texnika: 70 },
  { name: 'Sesh', fizika: 88, texnika: 75 },
  { name: 'Chor', fizika: 92, texnika: 80 },
  { name: 'Pay', fizika: 90, texnika: 85 },
  { name: 'Jum', fizika: 95, texnika: 82 },
];

const pieData = [
  { name: 'Boks', value: 400 }, { name: 'Dzyudo', value: 300 },
  { name: 'Suzish', value: 300 }, { name: 'Gimnastika', value: 200 },
];
const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

const Analytics = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-black text-white uppercase italic">Kengaytirilgan Analitika</h2>
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="bg-[#0f172a]/40 border-white/10 p-6 rounded-[2rem]">
        <h3 className="text-lg font-bold text-white mb-6">Fizika vs Texnika (Haftalik)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#4b5563" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Line type="monotone" dataKey="fizika" stroke="#22c55e" strokeWidth={3} />
              <Line type="monotone" dataKey="texnika" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="bg-[#0f172a]/40 border-white/10 p-6 rounded-[2rem]">
        <h3 className="text-lg font-bold text-white mb-6">Sport turlari bo'yicha qamrov</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value">
                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  </div>
);
export default Analytics;