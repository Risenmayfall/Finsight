const fmt = (n) =>
  n == null
    ? "-"
    : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PortfolioTable({ rows, onRemove }) {
  if (rows.length === 0) return <p>Portföyün şu an boş.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Tür</th>
          <th>Sembol</th>
          <th>Miktar</th>
          <th>Alış (USD)</th>
          <th>Güncel (USD)</th>
          <th>Değer (USD)</th>
          <th>Kâr/Zarar</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{r.type}</td>
            <td>{r.symbol}</td>
            <td>{r.amount}</td>
            <td>{fmt(r.buyPrice)}</td>
            <td>{fmt(r.price)}</td>
            <td>{fmt(r.value)}</td>
            <td style={{ color: r.pnl >= 0 ? "green" : "crimson" }}>{fmt(r.pnl)}</td>
            <td>
              <button onClick={() => onRemove(r.id)}>Sil</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}