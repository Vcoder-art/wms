import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b"]; // Equity, Debt, Gold

export default function PortfolioPie({ percentages }) {
  const data = [
    { name: "Equity", value: percentages.equity },
    { name: "Debt", value: percentages.debt },
    { name: "Gold", value: percentages.gold },
  ];

  return (
    <div className="w-full flex justify-center">
      {/* Smaller container */}
      <ResponsiveContainer width="130%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={60} // reduced radius
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip formatter={(val) => `${val.toFixed(2)}%`} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
