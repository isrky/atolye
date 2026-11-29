---
baslik: Tebeşir
ozet: Okullardaki etkileşimli tahtaları tek bir konsoldan izlemek, yönetmek ve uzaktan onarmak için bir filo yönetim sistemi.
rol: Kurucu geliştirici (Arif ile birlikte)
yigin: [Go, Bun, SvelteKit, PostgreSQL, TimescaleDB, Drizzle, Docker]
yil: 2026
durum: devam
baglantilar:
  kaynak: https://github.com/isrky/smartboard-fleet-management
one_cikan: true
sira: 1
---

<script>
	import { Diyagram } from '#lib/markdown/index.ts';

	const mimari = `flowchart LR
  ajan["Ajan (Go)<br/>her tahtada"] -- "WebSocket, Ed25519" --> gecit["Ağ geçidi (Bun)"]
  gecit --> db[("PostgreSQL + TimescaleDB")]
  konsol["Web konsolu (SvelteKit)"] --> db
  db -- "LISTEN/NOTIFY" --> konsol
  gecit -- "uyarı" --> bildirim["E-posta, Telegram, webhook"]
  konsol -- "Server-Sent Events" --> tarayici["Bilgi işlem ekibi"]`;
</script>

## Problem

Bir okulda onlarca, bir ilçede yüzlerce etkileşimli tahta var. Pardus ETAP ile çalışan bu tahtalardan biri bozulduğunda bilgi işlem ekibi genellikle durumu öğretmenin şikâyetiyle öğreniyor, sonra da sınıfa gidip sorunu yerinde çözmek zorunda kalıyor.

## Ne yapıyor?

Tebeşir'in web konsolu her tahtanın anlık durumunu gösteriyor. Tek bir tahtaya ya da bir okulun bütün tahtalarına aynı anda komut gönderilebiliyor, yazılımlar güncel tutulabiliyor, bir sorun öğretmen fark etmeden uyarı olarak geliyor ve tahtanın ekranı tarayıcıdan uzaktan açılabiliyor.

Sistem dört parçadan oluşuyor:

<Diyagram kod={mimari} baslik="Tebeşir'in parçaları ve aralarındaki bağlantılar" />

- **Ajan (Go):** Tahtaya `.deb` paketi olarak kuruluyor. Sunucuya kendisi bağlandığı için okulun NAT arkasında da çalışıyor. Telemetri ve envanter gönderiyor, imzalı komutları ve güncellemeleri uyguluyor.
- **Ağ geçidi (Bun):** Bütün ajan bağlantılarını WebSocket üzerinden yönetiyor. Ed25519 ile kimlik doğrulama, komut iletimi, uzak masaüstü aktarımı ve uyarı motoru burada.
- **Web konsolu (SvelteKit):** Türkçe ve İngilizce arayüz, rol tabanlı yetkilendirme, canlı güncellemeler için Server-Sent Events.
- **Veritabanı:** PostgreSQL ve TimescaleDB. Konsol ile ağ geçidi `LISTEN/NOTIFY` üzerinden haberleşiyor.

## Güvenlik

Tahtada paylaşılan bir gizli anahtar yok. Her tahta kayıt sırasında kendi anahtarını üretiyor, sunucunun anahtarını sabitliyor ve imzası doğrulanmayan hiçbir betiği ya da güncellemeyi çalıştırmıyor. Uzak masaüstü ve terminal oturumları kısa ömürlü biletlerle açılıyor, veri değiştiren her işlem denetim kaydına yazılıyor.

## Benim payım

Projeyi Eylül 2026'da başlattım. İlk sürümün mimarisini ve kodunu yazdım: ajan, ağ geçidi, web konsolu, protokol ve veritabanı şeması. Üretime dağıtımı, GitHub Actions ile ajan sürümlerinin yayımlanmasını, kısa kodlu kayıt ile tek satırlık kurulumu, bağlantı hızına göre kalite ayarlayan uzak masaüstünü ve tarayıcıdan terminal erişimini de ben kurdum. Arif Android ve iOS istemcilerini, zamanlanmış komutları, dosya gönderimini ve ağ geçidinin sertleştirilmesini üstlendi.

## Durum

Sistem, test erişimi verdiğimiz bazı okullarda kullanılıyor. Kaynak kod özel bir depoda duruyor.
