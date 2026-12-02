import { useState } from "react";
import { useNews } from "../hooks/useNews";

export default function NewsFeed() {
  const [lang, setLang] = useState("en");
  const { articles, loading, error } = useNews(lang);

  return (
    <section style={{ marginTop: 32 }}>
      <h3>Finans haberleri</h3>
      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <option value="en">English</option>
        <option value="tr">Türkçe</option>
      </select>

      {loading && <p>Haberler yükleniyor...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {!loading && !error && articles.length === 0 && <p>Haber bulunamadı.</p>}

      <ul style={{ listStyle: "none", padding: 0, textAlign: "left" }}>
        {articles.map((a) => (
          <li key={a.url} style={{ marginBottom: 16 }}>
            <a href={a.url} target="_blank" rel="noopener noreferrer">
              <strong>{a.title}</strong>
            </a>
            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {a.source} · {new Date(a.publishedAt).toLocaleString("tr-TR")}
            </div>
            {a.description && <p style={{ margin: "4px 0" }}>{a.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}