---
baslik: fosfor ve Seyyah
ozet: Soru çözerek ve hatırlayarak çalışmaya dayalı bir sınav hazırlık altyapısı. Turist rehberliği sınavı için hazırladığım Seyyah sürümü hedefmks.com'da yayında.
rol: Geliştirici
yigin: [SvelteKit, Svelte 5, mdsvex, Tailwind CSS, daisyUI, Cloudflare Workers]
yil: 2026
durum: yayinda
baglantilar: { kaynak: "https://github.com/isrky/fosfor-public", canli: "https://hedefmks.com" }
one_cikan: true
sira: 4
---

<script>
	import { Sekil } from '#lib/markdown/index.ts';
</script>

## Problem

Sınava hazırlanan öğrencilerin çoğu konu anlatımını tekrar tekrar okur. Okumak tanıdıklık hissi verir, ama bilginin sınavda hatırlanıp hatırlanmayacağını göstermez.

## İki parça

**fosfor** genel altyapı: dersler, öğrenme bileşenleri, ilerleme kaydı ve tekrar sistemi. **Seyyah** bu altyapının Turist Rehberliği Mesleğe Kabul Sınavı (MKS) için hazırlanmış sürümü. Aynı depoda ayrı bir dalda duruyor, kendi alan adında ayrı bir uygulama olarak çalışıyor ve altyapıdaki değişiklikleri ana daldan alıyor. Site, bir seyahatname gibi tasarlandı: her kurs Anadolu'dan bir durağa bağlı, biten kurs pasaporta mühür olarak basılıyor.

Seyyah'ta şu an 18 kurs ve 140'tan fazla ders var. Bunlara ek olarak kurs bazında soru bankaları, iki çıkmış sınav ve gerçek sınavdaki ağırlıklara göre karışan 100 soruluk süreli denemeler bulunuyor.

<Sekil src="https://gorsel.isrky.com/projeler/fosfor/seyyah-ana-sayfa-57c75897.jpg" alt="Seyyah'ın ana sayfası: solda 'Anadolu'yu anlatmadan önce çözerek öğren' başlığı, sağda beş şıklı bir deneme sorusu, altta İstanbul'dan Kapadokya'ya uzanan kalem çizimi bir panorama" altyazi="Seyyah'ın ana sayfası. Ziyaretçi daha ilk ekranda bir soru çözüyor." />

## Yaklaşım

İki tekniğe dayanıyor: geri çağırma (bilgiyi okumak yerine hatırlamaya çalışmak) ve aralıklı tekrar (tekrarları günlere yaymak).

- **Kilitli adımlar:** Dersin sonraki bölümü, öğrenci önündeki soruyu doğru cevaplamadan açılmıyor.
- **Güven işaretleme:** Her cevapla birlikte "Eminim" ya da "Tahmin ediyorum" seçiliyor. Yanlışlar ve tahminle bulunan doğrular hata defterine düşüyor.
- **Aralıklı tekrar:** Beş kutulu bir Leitner sistemi. Kutuların aralıkları 1, 2, 4, 8 ve 16 gün.
- **Kaynak denetimi:** Sorular ve dersler kaynak gösteriyor. Sınavın kullandığı yazımlardan farklı bir yazım ya da şıkkı harfle anan bir açıklama derlemeyi durduruyor.

<Sekil src="https://gorsel.isrky.com/projeler/fosfor/seyyah-ders-f4062085.jpg" alt="Seyyah'ta 'Grek tapınağı, plan tipleri ve sütun düzenleri' dersi: ilerleme çubuğu, ilk bölüm ve sağ kenarda el yazısıyla dersin hedefleri" altyazi="Bir ders sayfası. Hedefler kenarda el yazısıyla duruyor, bölümler soru çözüldükçe açılıyor." />

## Mimari

Dersler Markdown dosyaları olarak yazılıyor ve mdsvex ile Svelte bileşenine dönüşüyor. Küçük bir Vite ön işlemcisi, derslerdeki etkileşimli bileşenlerin içe aktarmalarını kendisi ekliyor; ders yazan kişi yalnızca metin ve etiket yazıyor. Sitenin tamamı derleme sırasında üretiliyor ve Cloudflare Workers üzerinden statik dosya olarak sunuluyor.

Sunucu tarafında veritabanı yok. Öğrencinin ilerlemesi tarayıcıda tutuluyor ve JSON olarak dışa aktarılabiliyor. Tek sunucu kodu, öğrencinin bir hatayı bildirdiği uç nokta.

## Durum

Seyyah hedefmks.com'da yayında ve sitenin teşekkürler sayfasında geliştiriciler arasında adım geçiyor. Genel fosfor altyapısının kaynak kodu GitHub'da açık. Seyyah'a özgü içerik ise ayrı, kapalı bir dalda duruyor.
