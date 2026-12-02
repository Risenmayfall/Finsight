export default async function handler(req, res) {
  const key = process.env.GNEWS_API_KEY;
  if (!key) return res.status(500).json({ error: "API anahtarı tanımlı değil" });

  // Sadece izin verdiğimiz dilleri kabul ediyoruz
  const lang = req.query.lang === "tr" ? "tr" : "en";

  const url =
    "https://gnews.io/api/v4/top-headlines" +
    `?category=business&lang=${lang}&max=10&apikey=${key}`;

  try {
    const r = await fetch(url);
    const data = await r.json();

    if (!r.ok) {
      return res
        .status(r.status)
        .json({ error: data?.errors?.[0] || "Haber servisi hata verdi" });
    }

    // GNews'in source alanı nesnedir ({id, name, url}). Sadece adını metin olarak alıyoruz.
    const articles = (data.articles || []).map((a) => ({
      title: a.title,
      description: a.description,
      url: a.url,
      publishedAt: a.publishedAt,
      source: a.source?.name ?? "",
    }));

    // 15 dakika cache. Sadece başarılı cevaplara uygulanıyor
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=1800");
    res.status(200).json(articles);
  } catch {
    res.status(502).json({ error: "Haber servisine ulaşılamadı" });
  }
}