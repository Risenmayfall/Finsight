export default async function handler(req, res) {
    const key = process.env.TWELVE_DATA_API_KEY;
    const symbols = (req.query.symbols || "").split(",").filter(Boolean);

    if (!key) return res.status(500).json({error: "API anahtarı tanımlı değil" });
    if (symbols.length === 0) return res.status(200).json({});

    const url =
    "https://api.twelvedata.com/price" +
    `?symbol=${encodeURIComponent(symbols.join(","))}&apikey=${key}`;

    try {
        const r = await fetch(url);
        const data = await r.json();

        // Tek sembolde cevap { price: "..." }, çoklu sembolde {SEMBOL: { price } } gelir
        // İkisini aynı biçime getiriyoruz
        const entries = symbols.length === 1 ? { [symbols[0]]: data } : data;

        const prices = {};
        for (const [symbol, value] of Object.entries(entries)) {
            const n = Number(value?.price);
            if (Number.isFinite(n)) prices[symbol] = n;
        }

        // Vercel'in CDN'i cevabı 60 saniye saklar, böylece kredi harcamayız
        res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");
        res.status(200).json(prices);
    }   catch {
        res.status(502).json({error: "Fiyat servisine ulaşılamadı" });
    }
}