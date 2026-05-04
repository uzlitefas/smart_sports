// components/dashboard/StatCard.tsx
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  title: string;
  value: string;
};

const StatCard = ({ title, value }: Props) => {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardContent className="p-6">
        <p className="text-gray-400">{title}</p>
        <h2 className="text-2xl font-bold text-white">
          {value}
        </h2>
      </CardContent>
    </Card>
  );
};

export default StatCard;