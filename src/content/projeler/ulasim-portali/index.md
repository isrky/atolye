---
baslik: Denizli Ulaşım Portalı
ozet: Günde on binlerce kişinin kullandığı şehir ulaşım portalının SvelteKit ile yeniden yazımı ve kurum personeli için sıfırdan bir yönetim paneli.
rol: Tam yığın geliştirici, Denizli Ulaşım A.Ş.
yigin: [SvelteKit, TypeScript, MapLibre GL JS, GTFS, Playwright]
yil: 2026
durum: yayinda
baglantilar: {}
one_cikan: true
sira: 2
---

<script>
	import { Diyagram, Sekil } from '#lib/markdown/index.ts';

	const gtfs = `flowchart LR
  hat["Hatlar, duraklar, güzergâhlar"] --> paket["GTFS paketi"]
  sefer["Sefer saatleri"] --> paket
  paket -- "doğrulama ve kabul" --> gt["Google Transit"]
  gt --> gm["Google Haritalar'da yol tarifi"]`;
</script>

Bu, Denizli Büyükşehir Belediyesi Ulaşım A.Ş.'deki işimin bir özeti. Kuruma ait altyapı ve güvenlik ayrıntılarını bilerek dışarıda bıraktım.

## Google Haritalar

Denizli'nin şehir içi otobüs ağını GTFS (General Transit Feed Specification) biçiminde modelledim ve Google Transit'e kabul ettirdim. Şehrin bütün hatları, güzergâhları ve sefer saatleri artık Google Haritalar'da görünüyor.

<Diyagram kod={gtfs} baslik="Şehrin otobüs verisinin Google Haritalar'a yolu" />

<Sekil src="https://gorsel.isrky.com/projeler/ulasim-portali/google-haritalar-toplu-tasima-9260a7e6.jpg" alt="Google Haritalar'da Pamukkale Üniversitesi'nden Denizli Şehir Hastanesi'ne toplu taşıma tarifi: solda 930, 910 ve 320 numaralı otobüslerle seçenekler, sağda haritada güzergâhlar" altyazi="Google Haritalar'da Denizli için toplu taşıma tarifi. Hatlar ve sefer saatleri bu GTFS verisinden geliyor." />

## Portalın yeniden yazımı

<Sekil src="https://gorsel.isrky.com/projeler/ulasim-portali/portal-ana-sayfa-b4e9bbd6.jpg" alt="Denizli Ulaşım Portalı'nın ana sayfası: göl manzaralı arka plan üzerinde hat veya durak arama kutusu, altında Akıllı Durak, Favorilerim ve Kalkış Saatleri kısayolları ile duyurular" altyazi="Portalın ana sayfası. Görünüm vatandaşların alıştığı hâliyle kaldı, arkasındaki her şey yeniden yazıldı." />

Vatandaşların alıştığı görünümü koruyarak portalın arkasındaki altyapıyı SvelteKit ile baştan yazdım. Geçiş hizmet kesilmeden yapıldı. Arama motorlarında kayıtlı eski adreslerin ve belediyenin mobil uygulamasından açılan ekranların yeni sistemde de çalışması için gerçek kullanım kayıtlarına bakıp eksik kalan adresleri tamamladım.

Eski harita sisteminin yerine MapLibre GL JS ile yeni bir harita altyapısı kurdum. Güzergâhlar gidiş ve dönüş yönüyle, duraklar ve araçların anlık konumu tek haritada görünüyor. Garajda bekleyen ya da güzergâh dışındaki araçlar eleniyor.

<Sekil src="https://gorsel.isrky.com/projeler/ulasim-portali/portal-hat-haritasi-9384f946.jpg" alt="Portalın canlı haritasında 320 numaralı hattın güzergâhı: gidiş mavi, dönüş kırmızı çizgiyle, duraklar D işaretiyle Denizli haritası üzerinde" altyazi="320 numaralı hattın gidiş ve dönüş güzergâhı, MapLibre GL JS ile çizilen yeni haritada." />

Bakiye sorgulama ve yükleme sayfalarını yeniledim, NFC ile kart numarasının otomatik okunmasını ekledim. Talep ve şikâyet formuna takip numarası ve durum sorgulama geldi. Durak ekranları için de eski bir WebView'ın (Chrome 44, ES5) sınırları içinde çalışan bir kiosk gösterim sistemi yazdım.

## Yönetim paneli

Kurum personeli için rol tabanlı bir yönetim panelini sıfırdan kurdum. Duyurular, dolum noktaları ve portal görselleri buradan yönetiliyor. Çağrı merkezine ya da portala gelen talepler kayda alınıp ilgili birime atanıyor, sonuç kısa mesajla vatandaşa bildirilebiliyor. Yol çalışması nedeniyle kapanan bölgeler ve geçici güzergâhlar harita üzerinde çiziliyor.

Panelde e-posta doğrulamalı iki aşamalı giriş, birim bazlı yetkilendirme ve değiştirilemez işlem kayıtları var. Hassas kişisel veriler KVKK gereği tarayıcıya hiç gönderilmiyor; bunu sağlayan arka uç (BFF) katmanını ve Playwright testlerini de ben yazdım.

## Durum

Portal ve panel kurumun kendi altyapısında canlı olarak hizmet veriyor. Kaynak kod kuruma ait.
