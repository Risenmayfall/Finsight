import { useLocalStorage } from "./hooks/useLocalStorage";
import { usePrices } from "./hooks/usePrices";
import { calculatePortfolio } from "./utils/portfolio";
import PortfolioForm from "./components/PortfolioForm";
import PortfolioTable from "./components/PortfolioTable";
import AllocationChart from "./components/AllocationChart";
import CostValueChart from "./components/CostValueChart";
import NewsFeed from "./components/NewsFeed";

export default function App() {
  const [assets, setAssets] = useLocalStorage("finsight-assets", []);
  const { prices, loading, error, refresh } = usePrices(assets);
  const { rows, totalValue, totalPnl } = calculatePortfolio(assets, prices);

  const addAsset = (asset) => setAssets((prev) => [...prev, asset]);
  const removeAsset = (id) => setAssets((prev) => prev.filter((a) => a.id !== id));

  return (
    <main>
      <h1>FinSight</h1>
      <PortfolioForm onAdd={addAsset} />

      <h2>Toplam değer: ${totalValue.toFixed(2)}</h2>
      <p>Toplam kâr/zarar: ${totalPnl.toFixed(2)}</p>
      <button onClick={refresh} disabled={loading}>
        {loading ? "Yükleniyor..." : "Fiyatları yenile"}
      </button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <PortfolioTable rows={rows} onRemove={removeAsset} />
      <AllocationChart rows={rows} />
      <CostValueChart rows={rows} />
      <NewsFeed />
    </main>
  );
}