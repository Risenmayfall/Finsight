import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#4f8ef7", "#f7b84f", "#4fd1a5", "#e86a92", "#a07bf7", "#7bd0f7"];

export default function AllocationChart({ rows }) {
  // Aynı sembol birden fazla satırda olabilir, sembole göre topla
  const totals = {};
  for (const r of rows) {
    if (r.value == null || r.value <= 0) continue;
    totals[r.symbol] = (totals[r.symbol] || 0) + r.value;
  }
  const data = Object.entries(totals).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2)),
  }));

  if (data.length === 0) return null;

  return (
  <section style={{ marginTop: 32 }}>
    <h3>Portföy dağılımı</h3>
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} label>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => `$${v.toLocaleString("en-US")}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </section>
);
}