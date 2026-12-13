# FinSight

Hayali yatırım portföyünü canlı piyasa verileriyle takip eden bir web uygulaması.

**Canlı:** https://finsight-jpiyvigf3-risen8.vercel.app/
**Kod:** https://github.com/Risenmayfall/finsight

## Özellikler

- Hisse, döviz ve altın içeren portföy oluşturma (tarayıcıda saklanır)
- Canlı fiyatlarla toplam değer ve kâr/zarar hesabı
- Portföy dağılımı (pasta) ve maliyet/değer karşılaştırması (çubuk) grafikleri
- Varlık dağılımına dayalı basit risk skoru
- Finans haberleri (İngilizce / Türkçe)
- USD / TL görünümü
- Açık / koyu tema
- Mobil uyumlu arayüz

## Teknolojiler

React (Vite), Recharts, Vercel serverless fonksiyonları, Twelve Data (fiyatlar), GNews (haberler)

## Mimari

API anahtarları tarayıcıya gitmesin diye fiyat ve haber istekleri `api/` klasöründeki
serverless fonksiyonlar üzerinden yapılır. Bu fonksiyonlar yanıtları Vercel'in CDN'inde
kısa süre saklar (fiyatlar 60 sn, haberler 15 dk). Bu, ücretsiz API limitlerini korur.

```
api/          Sunucu tarafı (anahtarlar burada kullanılır)
src/
  components/ Arayüz bileşenleri
  hooks/      useLocalStorage, usePrices, useNews, useTheme
  services/   Varlıkları API sembollerine çevirme
  utils/      Portföy hesabı, risk skoru, para biçimlendirme
```

## Yerelde çalıştırma

Node.js 22 LTS gerekir.

```bash
npm install
npm install -g vercel
```

Proje köküne `.env.local` dosyası oluştur:

```
TWELVE_DATA_API_KEY=...
GNEWS_API_KEY=...
```

Sonra `npm run dev` yerine şunu çalıştır (`/api` klasörü için gerekli):

```bash
vercel dev
```

## Tasarım kararları ve sınırlamalar

- **Haber kaynağı:** Yönergede önerilen NewsAPI'nin ücretsiz planı yalnızca geliştirme
  ortamında kullanılabiliyor, canlı yayın için ücretli plan gerekiyor. Bu yüzden GNews
  kullanıldı. Ücretsiz planda haberler yaklaşık 12 saat gecikmeli geliyor.
- **Fiyat limitleri:** Twelve Data ücretsiz planı dakikada 8 isteğe izin verir, bu yüzden
  portföyde en fazla 7 farklı sembol (TL kuru dahil) güvenle çalışır.
- **Altın:** XAU/USD paritesi üzerinden, ons fiyatıyla hesaplanır.
- **Para birimi:** Alış fiyatı USD girilir. TL görünümü bugünkü kurla çevirir, alış
  tarihindeki kuru bilmediği için TL cinsinden kâr/zarar yaklaşıktır.
- **Risk skoru:** Varlık yoğunlaşması ve varlık türünün (hisse, altın, döviz) sabit risk
  puanlarına dayanan basit bir hesaptır. Fiyat oynaklığını içermez.
  Finansal tavsiye değildir.

## Yol haritası

- Firebase ile kullanıcı girişi ve portföyün bulutta saklanması
- Geçmiş fiyatlara dayalı gerçek oynaklık ölçümü
- Alış tarihindeki kurla TL kâr/zarar