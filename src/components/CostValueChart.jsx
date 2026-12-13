import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

export default function CostValueChart({ rows, fmt }) {
  const data = rows
    .filter((r) => r.value != null)
    .map((r) => ({ name: r.symbol, cost: r.cost, value: r.value })); // USD cinsinden

  if (data.length === 0) return null;

  return (
    <section className="card">
      <h3>Maliyet ve güncel değer</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis tickFormatter={fmt.compact} />
            <Tooltip
              formatter={(v) => fmt.money(v)}
              contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              labelStyle={{ color: "var(--text)" }}
            />
            <Legend />
            <Bar dataKey="cost" name="Maliyet" fill="#8884d8" />
            <Bar dataKey="value" name="Güncel değer" fill="#4fd1a5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}