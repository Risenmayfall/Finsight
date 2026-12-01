import { useState } from "react";

export default function PortfolioForm({ onAdd}) {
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
            buyPrice: Number(buyPrice),
        });

        // Formu temizle
        setSymbol("");
        setAmount("");
        setBuyPrice("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="stock">Hisse</option>
                <option value="currency">Döviz</option>
                <option value="gold">Altın</option>
            </select>
            <input
                placeholder="Sembol (AAPL, USD, XAU)"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
            />
            <input
                type="number"
                placeholder="Miktar"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <input
                type="number"
                placeholder="Alış fiyatı"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
            />
            <button type="submit">Ekle</button>
        </form>
    );
}