// components/dashboard/Chart.tsx
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Yan", value: 40 },
  { name: "Fev", value: 60 },
  { name: "Mar", value: 80 },
  { name: "Apr", value: 70 },
  { name: "May", value: 100 },
];

const ChartComponent = () => {
  return (
    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#888" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#00FFC6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;