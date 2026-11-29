---
baslik: "Telefonda Türkçe dikte: Gboard'dan Chirp'e"
ozet: Telefonda yavaş yazdığım için konuşarak yazmanın yolunu aradım. Türkçenin yapısı, ses tanıma modelleri ve açık kaynak lisansları beni FlorisBoard ile Google Chirp'e götürdü.
tarih: 2026-06-13
etiketler: [Android, Ses tanıma, Açık kaynak]
---

<script>
	import { Diyagram } from '#lib/markdown/index.ts';

	const akis = `flowchart LR
  ses["Konuşma"] --> klavye["FlorisBoard tabanlı klavye"]
  klavye --> chirp["Google Chirp 3"]
  chirp -- "bağlam ve üslupla çözülmüş metin" --> klavye
  klavye --> uyg["Açık olan uygulama"]`;
</script>

Bilgisayarda hızlı yazarım; dakikada 110 kelime civarı. Telefonda bu sayı 35'e düşüyor. Okul yolunda, otobüste ya da yürürken WhatsApp mesajlarına cevap vermek bu yüzden işkenceye dönüyordu. Çözümü konuşarak yazmakta aradım. Arayış beni Türkçenin yapısından gelen sorunlarla ve açık kaynak lisanslarının sınırlarıyla karşılaştırdı.

## Hazır çözümler neden yetmedi?

İlk olarak Gboard'u denedim. Türkçe dikte beklediğim kadar iyi değildi. Türkçe sondan eklemeli bir dil; bir kelimenin onlarca biçimi olabiliyor ve bu, ses tanıma motorunun doğru kelimeyi tahmin etmesini zorlaştırıyor.

Sonra çevrim dışı ve gizlilik odaklı bir seçenek aradım ve Futo Keyboard'u buldum. Futo, dikte için OpenAI'ın Whisper modelini cihazın üzerinde çalıştırıyor. İngilizcede çok iyiydi, Türkçede ise hayal kırıklığı. Modelin Türkçe eğitim verisi İngilizceye göre çok daha az ve bu doğruluğa açıkça yansıyor.

Başka bir hazır çözüm bulamayınca kendi çözümümü kurmaya karar verdim.

## Bağlamı anlayan bir model: Chirp

Ses tanıma modellerine bakarken Google'ın Chirp 3 modeline denk geldim. Chirp sesi yalnızca sözcük sözcük yazıya dökmüyor; konuşmanın konusunu, seçilen kelimeleri ve üslubu birlikte değerlendiriyor. Bağlamı hesaba katması, Türkçe gibi sondan eklemeli dillerde tutarlılığı belirgin biçimde artırıyor.

## Lisans meselesi

Önümde bir engel vardı: Daha önce hiç Android uygulaması yazmamıştım. Sıfırdan bir klavye yazmak aylar sürerdi. Bu yüzden açık kaynaklı bir klavyenin üzerine inşa etmeye karar verdim.

Baktığım projelerin çoğu GPL lisanslıydı. GPL, değiştirilmiş bir sürümü dağıttığınızda kendi kodunuzu da aynı lisansla açmanızı şart koşar. Benim durumumda bu önemliydi:

1. **Chirp ücretli bir API.** Her dikte isteğinin bir maliyeti var.
2. **Bu maliyeti cebimden karşılayamam.** Uygulamayı başkalarına açarsam, en azından API giderlerini karşılayacak küçük bir ücret ya da abonelik gerekecekti ve bunu yöneten kodu açık tutmak istemiyordum.

Sonunda FlorisBoard'da karar kıldım. FlorisBoard, Apache 2.0 lisanslı açık kaynaklı bir klavye. Bu lisans kodu değiştirmeye, değiştirilmiş sürümü kapalı kaynak olarak dağıtmaya ve ticari olarak kullanmaya izin veriyor. Tuş düzenleri, temalar ve dokunma algılama gibi klavyenin bütün mekaniği hazır; benim eklemem gereken yalnızca ses kısmıydı.

<Diyagram kod={akis} baslik="Sesin klavyeden metne yolu" />

Bu yazıyı yazdığımda Chirp ile FlorisBoard'u birbirine bağlayan kısım üzerinde çalışıyordum.
