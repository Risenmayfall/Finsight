const TYPE_LABEL = { stock: "Hisse", currency: "Döviz", gold: "Altın" };

const fmt = (n) =>
  n == null
    ? "-"
    : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PortfolioTable({ rows, loading, onRemove }) {
  if (rows.length === 0) {
    return <p className="muted">Portföyün şu an boş. Yukarıdan bir varlık ekle.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Tür</th>
            <th>Sembol</th>
            <th className="num">Miktar</th>
            <th className="num">Alış (USD)</th>
            <th className="num">Güncel (USD)</th>
            <th className="num">Değer (USD)</th>
            <th className="num">Kâr/Zarar</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{TYPE_LABEL[r.type] ?? r.type}</td>
              <td>{r.symbol}</td>
              <td className="num">{r.amount}</td>
              <td className="num">{fmt(r.buyPrice)}</td>
              <td className="num">
                {r.price != null ? (
                  fmt(r.price)
                ) : loading ? (
                  "…"
                ) : (
                  <span className="badge">Fiyat bulunamadı</span>
                )}
              </td>
              <td className="num">{fmt(r.value)}</td>
              <td className={`num ${r.pnl == null ? "" : r.pnl >= 0 ? "pos" : "neg"}`}>
                {fmt(r.pnl)}
              </td>
              <td>
                <button className="danger" onClick={() => onRemove(r.id)}>Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}