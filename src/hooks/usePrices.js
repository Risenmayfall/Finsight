import { useState, useEffect, useCallback } from "react";
import { toApiSymbol, fetchPrices } from "../services/prices";

export function usePrices(assets) {
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Tekrarsız, sıralı sembol listesi. Dizi yerine string yapıyoruz (aşağıda açıklıyorum)
  // Portföyde varlık varsa TL kurunu da (USD/TRY) her seferinde isteriz
  const symbolSet = new Set(assets.map(toApiSymbol).filter(Boolean));
  if (assets.length > 0) symbolSet.add("USD/TRY");
  const symbolKey = [...symbolSet].sort().join(",");

  const refresh = useCallback(async () => {
    if (!symbolKey) return;
    setLoading(true);
    setError(null);
    try {
      setPrices(await fetchPrices(symbolKey.split(",")));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [symbolKey]);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 60_000);
    return () => clearInterval(id); // Temizlik: eski zamanlayıcıyı durdur
  }, [refresh]);

  return { prices, loading, error, refresh };
}