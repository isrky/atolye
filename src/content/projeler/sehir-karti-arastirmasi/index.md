---
baslik: Şehir kartı güvenlik araştırması
ozet: MIFARE Classic tabanlı bir toplu taşıma kartında bulduğum zafiyet zinciri ve sorumlu bildirim süreci.
rol: Bağımsız araştırmacı
yigin: [NFC/RFID, MIFARE Classic, PN532, libnfc]
yil: 2025
durum: arsiv
baglantilar: {}
sira: 7
---

## Başlangıç

NFC'ye ilgim uzun süre kuramsal düzeyde kaldı. İncelemeye en elverişli nesne, her gün kullandığım şehir kartıydı. Amacım kartın hangi verileri nasıl sakladığını ve ne kadar güvenli olduğunu temel ilkelerden yola çıkarak anlamaktı.

Telefonla başladım, kısa sürede donanımın sınırına geldim. Sektörde kullanılan cihazlar bir öğrenci bütçesinin üzerindeydi; bu yüzden PN532 okuyucu ve libnfc ile kendi ortamımı kurdum.

## Bulgu

Eskimiş bir şifreleme algoritması, yongaya üretici tarafından yerleştirilmiş bir donanım arka kapısı ve sistemde şifresiz tutulan bazı veriler bir araya gelince ciddi bir zafiyet zinciri oluşuyordu. Bütün denemeleri yalnızca kendi kartım üzerinde, etkisini en aza indirerek yaptım.

## Bildirim

Bulguları sorumlu bildirim ilkelerine uyarak ilgili kuruma ilettim, kurum kendi sorumluluğundaki kısmı giderdi. Süreçte ODTÜ'de siber güvenlik alanında çalışan bir akademisyenle de temas kuruldu. Kötüye kullanıma imkân verecek ayrıntıları bilerek paylaşmıyorum.
