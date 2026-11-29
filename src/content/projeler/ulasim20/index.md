---
baslik: ulasim20
ozet: Denizli toplu taşıması için kamuya açık verilerle tek başıma geliştirdiğim bağımsız web ve Android uygulaması.
rol: Tek geliştirici
yigin: [React, Vite, TypeScript, Hono, Cloudflare Workers, MapLibre GL JS, Capacitor, Nx]
yil: 2025
durum: yayinda
baglantilar: { kaynak: "https://github.com/isrky/ulasim20-nx", canli: "https://ulasim20.com" }
one_cikan: true
sira: 3
---

<script>
	import { Diyagram, Sekil } from '#lib/markdown/index.ts';

	const mimari = `flowchart LR
  web["Web (React, Vite)"] --> api["API (Hono, Cloudflare Workers)"]
  mobil["Android (Capacitor)"] --> api
  api --> veri["Kamuya açık ulaşım verisi"]
  api --> raptor["Yolculuk planlama (RAPTOR)"]
  web -. "aynı kod" .-> mobil`;
</script>

## Ne yapıyor?

Resmî portaldan bağımsız, kamuya açık verilerle çalışan bir ulaşım uygulaması. Canlı otobüs takibi, durak ve hat bilgisi, aktarmalı yolculuk planlama, kart bakiyesi sorgulama ve nöbetçi eczaneler aynı yerde. Web sürümü Cloudflare üzerinde yayında. Aynı kod tabanı Capacitor ile Android uygulamasına da paketleniyor.

<Sekil src="https://gorsel.isrky.com/projeler/ulasim20/ulasim20-ekranlar-8593bf4f.jpg" alt="ulasim20.com'dan iki ekran: solda hat ve durak arama kutusuyla ana sayfa, sağda 320 numaralı hattın 46 duraklık listesi ve sıradaki kalkış saati" altyazi="ulasim20.com'un ana sayfası ve 320 numaralı hattın durak listesi." />

## Nasıl kurulu?

<Diyagram kod={mimari} baslik="ulasim20'nin uygulamaları ve API'si" />

- Nx tabanlı bir monorepo: üç uygulama (web, arka uç, mobil) ve 30'dan fazla paylaşılan kütüphane.
- Ön yüz React, Vite ve TypeScript ile yazıldı. Harita MapLibre GL JS ile çiziliyor.
- Arka uç Cloudflare Workers üzerinde Hono ile çalışan sunucusuz bir API.
- Yolculuk planlama RAPTOR algoritmasına dayanıyor.
- Testler Playwright ve Vitest ile, derleme ve dağıtım GitHub Actions ile yapılıyor.

## Rakamlar

Dokuz aydan uzun süren bir çalışma: 26.000'i aşkın satır kod ve 310'dan fazla commit. Bu proje sırasında kurduğum temaslar, sonradan şehir kartı araştırmasına ve bugünkü işime uzandı.
