import { useState } from "react";

export default function PortfolioForm({ onAdd, currency = "USD", rate = 1 }) {
    const [type, setType] = useState("stock");
    const [symbol, setSymbol] = useState("");
    const [amount, setAmount] = useState("");
    const [buyPrice, setBuyPrice] = useState("");

    function handleSubmit(e) {
        e.preventDefault(); // Sayfanın yenilenmesini engelle
        if (!symbol.trim() || Number(amount) <= 0 || Number(buyPrice) <= 0) return;

        onAdd({
            id: crypto.randomUUID(),
            type,
            symbol: symbol.trim().toUpperCase(),
            amount: Number(amount),
            buyPrice: Number(buyPrice) / rate, // girilen değeri USD'ye çevirip sakla
        });

        // Formu temizle
        setSymbol("");
        setAmount("");
        setBuyPrice("");
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
        <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="stock">Hisse</option>
        <option value="currency">Döviz</option>
        <option value="gold">Altın</option>
        </select>
        <input
        placeholder="Sembol (AAPL, EUR, XAU)"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        />
        <input
        type="number"
        step="any"
        placeholder="Miktar"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        />
        <input
        type="number"
        step="any"
        placeholder={`Alış fiyatı (${currency === "TRY" ? "TL" : "USD"})`}
        value={buyPrice}
        onChange={(e) => setBuyPrice(e.target.value)}
        />
        <button type="submit">Ekle</button>
        </form>
    );
}