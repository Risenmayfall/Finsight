import { useState } from "react";
import { useNews } from "../hooks/useNews";

export default function NewsFeed() {
  const [lang, setLang] = useState("en");
  const { articles, loading, error } = useNews(lang);

  return (
    <section className="card">
      <h3>Finans haberleri</h3>
      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <option value="en">English</option>
        <option value="tr">Türkçe</option>
      </select>

      {loading && <p className="muted">Haberler yükleniyor...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && articles.length === 0 && <p className="muted">Haber bulunamadı.</p>}

      <ul className="news-list">
        {articles.map((a) => (
          <li key={a.url}>
            <a href={a.url} target="_blank" rel="noopener noreferrer">
              <strong>{a.title}</strong>
            </a>
            <div className="news-meta">
              {a.source} · {new Date(a.publishedAt).toLocaleString("tr-TR")}
            </div>
            {a.description && <p>{a.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}