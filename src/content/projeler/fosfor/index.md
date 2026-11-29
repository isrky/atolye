---
baslik: fosfor
ozet: Sınava hazırlanan öğrencilerin konu anlatımını okuyup geçmek yerine soru çözerek ve hatırlayarak çalıştığı bir site.
rol: Tasarım ve geliştirme, tek geliştirici
yigin: [SvelteKit, Svelte 5, mdsvex, Tailwind CSS, daisyUI, Cloudflare Workers]
yil: 2026
durum: devam
baglantilar: {}
one_cikan: true
sira: 4
---

## Problem

Sınava hazırlanan öğrencilerin çoğu konu anlatımını tekrar tekrar okur. Okumak tanıdıklık hissi verir, ama bilginin sınavda hatırlanıp hatırlanmayacağını göstermez.

## Yaklaşım

fosfor iki tekniğe dayanıyor: geri çağırma (bilgiyi okumak yerine hatırlamaya çalışmak) ve aralıklı tekrar (tekrarları günlere yaymak).

- **Kilitli adımlar:** Dersin sonraki bölümü, öğrenci önündeki soruyu doğru cevaplamadan açılmıyor.
- **Güven işaretleme:** Her cevapla birlikte "Eminim" ya da "Tahmin ediyorum" seçiliyor. Yanlışlar ve tahminle bulunan doğrular hata defterine düşüyor.
- **Aralıklı tekrar:** Beş kutulu bir Leitner sistemi. Kutuların aralıkları 1, 2, 4, 8 ve 16 gün.
- **Tahmin ve açıklama:** Öğrenci açıklamayı görmeden önce bir tahmin yazıyor, sonra konuyu kendi cümleleriyle anlatıp örnek cevapla karşılaştırıyor.

## Mimari

Dersler Markdown dosyaları olarak yazılıyor ve mdsvex ile Svelte bileşenine dönüşüyor. Küçük bir Vite ön işlemcisi, derslerdeki etkileşimli bileşenlerin içe aktarmalarını kendisi ekliyor; ders yazan kişi yalnızca metin ve etiket yazıyor. Sitenin tamamı derleme sırasında üretiliyor ve Cloudflare Workers üzerinden statik dosya olarak sunuluyor.

Sunucu tarafında veritabanı yok. Öğrencinin ilerlemesi tarayıcıda, sürüm numarası taşıyan tek bir kayıtta tutuluyor ve JSON olarak dışa aktarılabiliyor. Kısa cevaplar karşılaştırılırken metin Türkçe kurallarına göre küçük harfe çevriliyor, böylece "İ" ve "ı" içeren cevaplar doğru değerlendiriliyor.

## Durum

Öğrenme altyapısı ve testleri tamam. Şu an iki kursta dört ders var. Sırada ders içeriğini genişletmek, cihazlar arası eşitleme için isteğe bağlı bir hesap sistemi ve sürekli entegrasyon var.
