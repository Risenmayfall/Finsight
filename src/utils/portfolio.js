import { getUsdPrice } from "../services/prices";

export function calculatePortfolio(assets, prices) {
  const rows = assets.map((a) => {
    const price = getUsdPrice(a, prices);
    const cost = a.amount * a.buyPrice;
    const value = price == null ? null : a.amount * price;
    const pnl = value == null ? null : value - cost;
    return { ...a, price, cost, value, pnl };
  });

  // Fiyatı gelmeyen varlıkları toplamdan çıkarıyoruz, yoksa kâr/zarar yanlış çıkar
  const priced = rows.filter((r) => r.value != null);
  const totalValue = priced.reduce((sum, r) => sum + r.value, 0);
  const totalCost = priced.reduce((sum, r) => sum + r.cost, 0);

  return { rows, totalValue, totalCost, totalPnl: totalValue - totalCost };
}