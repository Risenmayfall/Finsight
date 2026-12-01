import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

export default function CostValueChart({ rows }) {
  const data = rows
    .filter((r) => r.value != null)
    .map((r) => ({
      name: r.symbol,
      cost: Number(r.cost.toFixed(2)),
      value: Number(r.value.toFixed(2)),
    }));

  if (data.length === 0) return null;

  return (
  <section style={{ marginTop: 32 }}>
    <h3>Maliyet ve güncel değer</h3>
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="name" tick={{ fill: "#ccc" }} />
          <YAxis tick={{ fill: "#ccc" }} />
          <Tooltip
            formatter={(v) => `$${v.toLocaleString("en-US")}`}
            contentStyle={{ background: "#222", border: "1px solid #555" }}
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