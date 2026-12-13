// Varlık türüne göre kabaca risk puanı (0-100). Bu değerler varsayımdır.
const TYPE_RISK = { stock: 70, gold: 40, currency: 25 };

export function calculateRisk(rows) {
  const priced = rows.filter((r) => r.value != null && r.value > 0);
  const total = priced.reduce((sum, r) => sum + r.value, 0);
  if (priced.length === 0 || total === 0) return null;

  // Aynı sembolün ve aynı türün değerlerini topla
  const bySymbol = {};
  const byType = {};
  for (const r of priced) {
    bySymbol[r.symbol] = (bySymbol[r.symbol] || 0) + r.value;
    byType[r.type] = (byType[r.type] || 0) + r.value;
  }

  const weights = Object.entries(bySymbol).map(([symbol, v]) => ({
    symbol,
    weight: v / total,
  }));

  // 1) Yoğunlaşma: ağırlıkların kareleri toplamı (HHI), 0-100'e çevrilir
  const concentration = weights.reduce((s, w) => s + w.weight ** 2, 0) * 100;

  // 2) Tür riski: türlerin değer ağırlığına göre ortalama riski
  const typeRisk = Object.entries(byType).reduce(
    (s, [type, v]) => s + (v / total) * (TYPE_RISK[type] ?? 50),
    0
  );

  const score = Math.round(0.5 * concentration + 0.5 * typeRisk);
  const level = score < 35 ? "Düşük" : score < 60 ? "Orta" : "Yüksek";
  const tone = score < 35 ? "low" : score < 60 ? "mid" : "high";

  // Skorun nedenlerini insan diliyle yaz
  const reasons = [];
  const top = weights.reduce((a, b) => (b.weight > a.weight ? b : a));
  if (top.weight > 0.5) {
    reasons.push(`Portföyün %${Math.round(top.weight * 100)} kadarı tek varlıkta (${top.symbol}).`);
  }
  if (weights.length < 3) {
    reasons.push(`Yalnızca ${weights.length} farklı varlık var, çeşitlendirme düşük.`);
  }
  const stockShare = (byType.stock || 0) / total;
  if (stockShare > 0.6) {
    reasons.push(`Portföyün %${Math.round(stockShare * 100)} kadarı hisselerde, hisseler daha oynak olma eğiliminde.`);
  }
  const skipped = rows.length - priced.length;
  if (skipped > 0) {
    reasons.push(`${skipped} varlığın fiyatı alınamadığı için hesaba katılmadı.`);
  }
  if (reasons.length === 0) reasons.push("Dağılım dengeli görünüyor.");

  return { score, level, tone, reasons };
}