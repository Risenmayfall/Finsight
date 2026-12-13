import { useLocalStorage } from "./hooks/useLocalStorage";
import { usePrices } from "./hooks/usePrices";
import { useTheme } from "./hooks/useTheme";
import { calculatePortfolio } from "./utils/portfolio";
import { calculateRisk } from "./utils/risk";
import { makeFormatters } from "./utils/format";
import PortfolioForm from "./components/PortfolioForm";
import PortfolioTable from "./components/PortfolioTable";
import AllocationChart from "./components/AllocationChart";
import CostValueChart from "./components/CostValueChart";
import RiskScore from "./components/RiskScore";
import NewsFeed from "./components/NewsFeed";

export default function App() {
  const [assets, setAssets] = useLocalStorage("finsight-assets", []);
  const [currency, setCurrency] = useLocalStorage("finsight-currency", "USD");
  const [theme, toggleTheme] = useTheme();
  const { prices, loading, error, refresh } = usePrices(assets);
  const { rows, totalValue, totalCost, totalPnl } = calculatePortfolio(assets, prices);
  const risk = calculateRisk(rows);

  // TL seçiliyse ve kur geldiyse çevir, gelmediyse USD'ye geri dön
  const tryRate = prices["USD/TRY"];
  const showTry = currency === "TRY" && tryRate != null;
  const fmt = makeFormatters(showTry ? "TRY" : "USD", showTry ? tryRate : 1);
  const rateMissing = currency === "TRY" && tryRate == null && assets.length > 0 && !loading;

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
        <div className="header-actions">
          <div className="segmented" role="group" aria-label="Para birimi">
            {["USD", "TRY"].map((c) => (
              <button
                key={c}
                className={currency === c ? "active" : ""}
                onClick={() => setCurrency(c)}
              >
                {c === "TRY" ? "TL" : "USD"}
              </button>
            ))}
          </div>
          <button className="ghost" onClick={toggleTheme}>
            {theme === "dark" ? "Açık tema" : "Koyu tema"}
          </button>
          <button onClick={refresh} disabled={loading}>
            {loading ? "Yükleniyor..." : "Fiyatları yenile"}
          </button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}
      {rateMissing && <p className="error">TL kuru alınamadı, tutarlar USD gösteriliyor.</p>}
      {showTry && (
        <p className="muted">
          1 USD = {tryRate.toLocaleString("tr-TR", { maximumFractionDigits: 4 })} TL ·
          Tüm tutarlar güncel kurla çevrilir.
        </p>
      )}

      <section className="card">
        <h2>Varlık ekle</h2>
        <PortfolioForm
          onAdd={addAsset}
          currency={showTry ? "TRY" : "USD"}
          rate={showTry ? tryRate : 1}
        />
      </section>

      <section className="summary">
        <div className="card stat">
          <span className="stat-label">Toplam değer</span>
          <span className="stat-value">{fmt.money(totalValue)}</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Toplam kâr/zarar</span>
          <span className={`stat-value ${pnlTone}`}>{fmt.money(totalPnl)}</span>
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
        <PortfolioTable rows={rows} loading={loading} fmt={fmt} onRemove={removeAsset} />
      </section>

      <div className="grid-2">
        <AllocationChart rows={rows} fmt={fmt} />
        <CostValueChart rows={rows} fmt={fmt} />
      </div>

      <RiskScore risk={risk} />
      <NewsFeed />
    </div>
  );
}