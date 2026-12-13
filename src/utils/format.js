// USD cinsinden bir tutarı seçili para birimine çevirip biçimlendirir
export function makeFormatters(currency, rate) {
  const locale = currency === "TRY" ? "tr-TR" : "en-US";
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });

  return {
    money: (usd) => (usd == null ? "-" : money.format(usd * rate)),
    compact: (usd) => compact.format(usd * rate),
  };
}