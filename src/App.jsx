import { useLocalStorage } from "./hooks/useLocalStorage";
import { usePrices } from "./hooks/usePrices";
import { calculatePortfolio } from "./utils/portfolio";
import { calculateRisk } from "./utils/risk";
import PortfolioForm from "./components/PortfolioForm";
import PortfolioTable from "./components/PortfolioTable";
import AllocationChart from "./components/AllocationChart";
import CostValueChart from "./components/CostValueChart";
import RiskScore from "./components/RiskScore";
import NewsFeed from "./components/NewsFeed";

const usd = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function App() {
  const [assets, setAssets] = useLocalStorage("finsight-assets", []);
  const { prices, loading, error, refresh } = usePrices(assets);
  const { rows, totalValue, totalCost, totalPnl } = calculatePortfolio(assets, prices);
  const risk = calculateRisk(rows);

  const pnlPct = totalCost > 0 ? (totalPnl / totalCost) * 100 : 0;
  const pnlTone = totalPnl >= 0 ? "pos" : "neg";

  const addAsset = (asset) => setAssets((prev) => [...prev, asset]);
  const removeAsset = (id) => setAssets((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>FinSight</h1>
          <p className="subtitle">Hayali yatırım portföyünü canlı verilerle takip et</p>
        </div>
        <button onClick={refresh} disabled={loading}>
          {loading ? "Yükleniyor..." : "Fiyatları yenile"}
        </button>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="card">
        <h2>Varlık ekle</h2>
        <PortfolioForm onAdd={addAsset} />
      </section>

      <section className="summary">
        <div className="card stat">
          <span className="stat-label">Toplam değer</span>
          <span className="stat-value">{usd(totalValue)}</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Toplam kâr/zarar</span>
          <span className={`stat-value ${pnlTone}`}>{usd(totalPnl)}</span>
          <span className={pnlTone}>
            {pnlPct >= 0 ? "+" : ""}
            {pnlPct.toFixed(2)}%
          </span>
        </div>
        <div className="card stat">
          <span className="stat-label">Varlık sayısı</span>
          <span className="stat-value">{assets.length}</span>
        </div>
      </section>

      <section className="card">
        <h2>Portföyüm</h2>
        <PortfolioTable rows={rows} loading={loading} onRemove={removeAsset} />
      </section>

      <div className="grid-2">
        <AllocationChart rows={rows} />
        <CostValueChart rows={rows} />
      </div>

      <RiskScore risk={risk} />
      <NewsFeed />
    </div>
  );
}