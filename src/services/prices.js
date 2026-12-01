// Varlığımızı Twelve Data'nın anladığı sembole çevirir
export function toApiSymbol(asset) {
  if (asset.type === "gold") return "XAU/USD";
  if (asset.type === "currency") {
    if (asset.symbol === "USD") return null; // USD'nin USD karşılığı her zaman 1
    if (asset.symbol === "TRY") return "USD/TRY"; // Bu paritenin tersini alacağız
    return `${asset.symbol}/USD`; // EUR -> EUR/USD
  }
  return asset.symbol; // Hisse: AAPL
}

// Varlığın 1 biriminin USD fiyatını verir, bulunamazsa null
export function getUsdPrice(asset, prices) {
  if (asset.type === "currency" && asset.symbol === "USD") return 1;
  const price = prices[toApiSymbol(asset)];
  if (price == null) return null;
  if (asset.type === "currency" && asset.symbol === "TRY") return 1 / price;
  return price;
}

export async function fetchPrices(symbols) {
  const res = await fetch(`/api/prices?symbols=${encodeURIComponent(symbols.join(","))}`);
  if (!res.ok) throw new Error("Fiyatlar alınamadı");
  return res.json();
}