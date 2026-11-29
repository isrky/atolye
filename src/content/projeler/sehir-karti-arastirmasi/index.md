---
baslik: Şehir kartı güvenlik araştırması
ozet: Kendi toplu taşıma kartım üzerinde yürüttüğüm, MIFARE Classic tabanlı bir sistemdeki zafiyet zincirini ortaya koyan araştırma ve sorumlu bildirim süreci.
rol: Bağımsız araştırmacı
yigin: [NFC/RFID, MIFARE Classic, PN532, libnfc]
yil: 2025
durum: arsiv
baglantilar: {}
sira: 7
---

<script>
	import { Diyagram } from '#lib/markdown/index.ts';

	const zincir = `flowchart LR
  u["Üretici<br/>statik nonce,<br/>donanım arka kapısı"] --> k["Kriptografi<br/>kırık Crypto-1"]
  k --> b["Bütünleştirme<br/>şifresiz alanlar,<br/>doğrulamasız güven"]
  b --> s["Sonuç<br/>kopyalanabilen kart,<br/>fark edilmeyen değişiklik"]`;
</script>

Bu sayfa, araştırmayı anlatan raporumun kısa bir özeti. Kurum ve firma adlarını, kötüye kullanılabilecek işlemsel ayrıntıları (anahtarlar, alan eşlemeleri, adım adım yöntemler) bilerek yazmıyorum. Bütün denemeleri yalnızca kendi kartım üzerinde, etkisini en aza indirerek yaptım ve yolculuk ücretini sonunda ödedim.

## Başlangıç

NFC'ye ilgim uzun süre kuramsal düzeyde kaldı. İncelemeye en elverişli nesne, her gün kullandığım şehir kartıydı. Amacım kartın hangi verileri nasıl sakladığını ve ne kadar güvenli olduğunu temel ilkelerden yola çıkarak anlamaktı.

Telefonla başladım, kısa sürede donanımın sınırına geldim. Bu işte kullanılan Proxmark gibi cihazlar kolay bulunmuyor ve bir öğrenci bütçesinin epey üzerinde. Ben de PN532 NFC modülünü bir USB-UART köprüsüyle bilgisayara bağladım ve libnfc ile çalıştım. Modül ilk denemede bilgisayarla konuşmadı; kırk dakika sonra RX ve TX hatlarını çapraz değil düz bağladığımı fark ettim. O günden kalan ders şu: Bir olasılığı, ne kadar emin olursam olayım, sınamadan elemiyorum.

## Kart neden açılabiliyor?

Kart, MIFARE Classic ailesinden FM11RF08S yongasını kullanıyor. Bu ailedeki donanım arka kapısını Ağustos 2024'te Quarkslab'den Philippe Teuwen kamuoyuna duyurdu. Arka kapı yongaya üretim sırasında yerleştirildiği için yazılım güncellemesiyle giderilemiyor. Topluluğun bu bulguya dayanarak geliştirdiği açık kaynaklı aracı PN532 için derledim; araç bir gece çalıştı ve sabaha karşı bütün sektör anahtarları çıkmıştı.

Kopyayı almak işin yarısıydı. Ham veriyi anlamlandırmak için kartın çevrim içi bakiye sorgulamasından dönen bilgileri karttaki on altılık veriyle karşılaştırdım. Sistem düzeyinde iki bulgu çıktı:

- Kart sahibinin adı ve kart türü gibi bazı alanlar kartta şifresiz duruyordu.
- Sistem karttaki çevrim dışı veriye koşulsuz güveniyordu. Kart ile sunucudaki kayıt arasındaki tutarsızlığı yakalayan bir doğrulama ya da kara liste o dönemde yoktu.

Bu iki bulgunun sonucunu kendi kartımda, tek seferlik denemelerle doğruladım.

<Diyagram kod={zincir} baslik="Zafiyet zinciri: tek bir kusur değil, üst üste binen üç katman" />

## Bildirim

Bulguları zaman sırasıyla belgeledim ve yerel ulaşım işletmesiyle yüz yüze görüştüm. Benden zafiyeti gerçek bir araç üzerinde göstermem istendi, gösterdim. Belgeleri ertesi gün teslim ettim. Kurum durumu tutanağa bağlayıp teknik yükleniciye iletti. Yüklenici değiştirilmiş kartları tespit edip kullanıma kapatan bir kara liste düzeneği kurdu ve kendi sorumluluğundaki kısmı giderdi; benim kartım da bu düzenekle kapatıldı. Yeni aldığım kart üzerinde hiçbir çalışma yapmadım.

Yonga ve şifreleme katmanındaki sorunlar ise tek bir kurumun çözebileceği türden değil; bu kart ailesini kullanan her sistemi ilgilendiriyor. Süreçte ODTÜ'de siber güvenlik alanında çalışan bir akademisyenle de temas kuruldu. Araştırmanın ardından aynı işletmede tam yığın geliştirici olarak çalışmaya başladım.
