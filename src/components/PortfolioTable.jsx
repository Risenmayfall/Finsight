const TYPE_LABEL = { stock: "Hisse", currency: "Döviz", gold: "Altın" };

export default function PortfolioTable({ rows, loading, fmt, onRemove }) {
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
            <th className="num">Alış</th>
            <th className="num">Güncel</th>
            <th className="num">Değer</th>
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
              <td className="num">{fmt.money(r.buyPrice)}</td>
              <td className="num">
                {r.price != null ? (
                  fmt.money(r.price)
                ) : loading ? (
                  "…"
                ) : (
                  <span className="badge">Fiyat bulunamadı</span>
                )}
              </td>
              <td className="num">{fmt.money(r.value)}</td>
              <td className={`num ${r.pnl == null ? "" : r.pnl >= 0 ? "pos" : "neg"}`}>
                {fmt.money(r.pnl)}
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