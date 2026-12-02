import { useState, useEffect } from "react";

// Her dil için tek bir istek (Promise) saklarız.
// İkinci çağrı yeni istek atmaz, aynı sonucu bekler.
const cache = new Map();

function fetchNews(lang) {
  if (!cache.has(lang)) {
    const promise = fetch(`/api/news?lang=${lang}`).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Haberler alınamadı");
      return data;
    });
    // Hata olursa cache'ten sil ki sonra tekrar denenebilsin
    promise.catch(() => cache.delete(lang));
    cache.set(lang, promise);
  }
  return cache.get(lang);
}

export function useNews(lang) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchNews(lang)
      .then((data) => {
        if (!cancelled) setArticles(data);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return { articles, loading, error };
}