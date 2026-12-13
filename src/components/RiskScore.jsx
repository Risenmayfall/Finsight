export default function RiskScore({ risk }) {
  if (!risk) return null;

  return (
    <section className={`card tone-${risk.tone}`}>
      <h3>Risk skoru</h3>
      <div className="risk-head">
        <span className="risk-score">{risk.score}</span>
        <span>/ 100 · {risk.level} risk</span>
      </div>
      <div className="meter">
        <div className="meter-fill" style={{ width: `${risk.score}%` }} />
      </div>
      <ul className="reasons">
        {risk.reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="note">
        Skor yalnızca varlık dağılımına ve türüne bakan basit bir hesaptır, geçmiş fiyat
        dalgalanmasını içermez. Finansal tavsiye değildir.
      </p>
    </section>
  );
}