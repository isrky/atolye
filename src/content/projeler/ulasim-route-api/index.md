---
baslik: ulasim-route-api
ozet: Denizli otobüs ağında başlangıç ve varış noktası arasındaki aktarmalı yolculukları hesaplayan bir arka uç servisi.
rol: Tek geliştirici
yigin: [Node.js, TypeScript, Fastify, PostgreSQL, PostGIS, Redis, GraphHopper]
yil: 2026
durum: arsiv
baglantilar: { kaynak: "https://github.com/isrky/ulasim-route-api" }
sira: 6
---

<script>
	import { Diyagram } from '#lib/markdown/index.ts';

	const akis = `flowchart LR
  kaynak["Belediyenin toplu taşıma veri servisi"] -- "düzenli eşitleme" --> db[("PostgreSQL + PostGIS")]
  kaynak -- "canlı konumlar" --> redis[("Redis")]
  db --> grafik["Bellekteki ulaşım ağı"]
  grafik --> motor["McRAPTOR"]
  gh["GraphHopper (yürüme)"] --> motor
  motor --> yanit["Aktarmalı yolculuk seçenekleri"]
  redis --> yanit`;
</script>

## Ne yapıyor?

Servis, belediyenin toplu taşıma veri servisiyle entegre çalışıyor: hat, durak, sefer ve canlı araç bilgilerini düzenli aralıklarla alıyor, bu verilerden bellekte bir ulaşım ağı grafiği kuruyor. Bir yolculuk sorulduğunda kalkış saatine, en fazla aktarma sayısına ve yürüme mesafesine göre seçenekler döndürüyor. Her otobüs bacağına canlı varış bilgisi ekleniyor.

<Diyagram kod={akis} baslik="Verinin servisten yolculuk önerisine yolu" />

## Yönlendirme motoru

RAPTOR algoritmasının çok ölçütlü sürümü olan McRAPTOR'u sıfırdan yazdım. Algoritma turlar hâlinde çalışıyor, her tur bir aktarmaya karşılık geliyor. Duraklar arası seyahat süreleri canlı araç verisinden öğreniliyor. Bekleme süreleri, son yedi günün kalkış saatlerinden çıkarılan sefer aralıklarına göre hesaplanıyor.

Yürüme süreleri OpenStreetMap verisiyle çalışan GraphHopper'dan geliyor. GraphHopper yanıt vermezse servis kuş uçuşu mesafeyle çalışmaya devam ediyor ve bağlantıyı dakikada bir yeniden deniyor.

## Kalite

TypeScript sıkı modda, istek ve yanıt şemaları TypeBox ile tanımlı ve aynı şemalardan OpenAPI belgesi üretiliyor. Vitest ile yazılmış 66 birim testi algoritmayı, grafik kurulumunu ve süre tahminini kapsıyor.

Mart 2026'da kişisel proje olarak yazdım. Kaynak kodu GitHub'da açık.
