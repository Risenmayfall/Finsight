import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#4f8ef7", "#f7b84f", "#4fd1a5", "#e86a92", "#a07bf7", "#7bd0f7"];

export default function AllocationChart({ rows, fmt }) {
  // Aynı sembol birden fazla satırda olabilir, sembole göre topla (USD cinsinden)
  const totals = {};
  for (const r of rows) {
    if (r.value == null || r.value <= 0) continue;
    totals[r.symbol] = (totals[r.symbol] || 0) + r.value;
  }
  const data = Object.entries(totals).map(([name, value]) => ({ name, value }));

  if (data.length === 0) return null;

  return (
    <section className="card">
      <h3>Portföy dağılımı</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v) => fmt.money(v)}
              contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}