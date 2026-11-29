---
baslik: wa-brain
ozet: Kendi WhatsApp hesabıma bağlanan, Türkçe mesajları komut olarak yorumlayıp takvim, görev ve not işlerini yapan kişisel asistan.
rol: Tek geliştirici
yigin: [Node.js, Baileys, OpenRouter, Nextcloud, Docker]
yil: 2026
durum: arsiv
baglantilar: {}
sira: 8
---

<script>
	import { Diyagram } from '#lib/markdown/index.ts';

	const akis = `flowchart LR
  mesaj["Kendime gönderdiğim mesaj"] --> ses{"Sesli mi?"}
  ses -- "evet" --> stt["Speech-to-Text"] --> model
  ses -- "hayır" --> model["Dil modeli (OpenRouter)"]
  model -- "araç çağrısı" --> araclar["Takvim, görev, not, kişi (Nextcloud)"]
  araclar -- "sonuç" --> model
  model --> yanit["WhatsApp'ta yanıt"]`;
</script>

## Ne yapıyor?

Kendime gönderdiğim mesajları doğal Türkçe komutlar olarak yorumluyor. Büyük dil modelinin araç çağırma özelliğiyle takvim, görev, not ve kişi işlemlerini Nextcloud üzerinde yapıyor. Modele 14 araç ve web araması tanımlı.

<Diyagram kod={akis} baslik="Bir mesajın wa-brain içindeki yolu" />

- **Sesli mesajlar:** Google Cloud Speech-to-Text ile metne çevriliyor ve yazılı mesajlarla aynı akıştan geçiyor.
- **Otomasyon kuralları:** Bir koşul listesi ve sırayla çalışan adımlardan oluşuyor. Kural, gelen bir mesajla ya da zamanlamayla tetikleniyor. Yeni bir kuralı doğal dille tarif etmek yetiyor.
- **Günlük özet:** "Bugün gelen mesajları özetle" denince her sohbet için tek satırlık bir özet ve varsa yapılacak iş önerisi çıkıyor.

## Sınırlar

Baileys resmî olmayan bir WhatsApp istemci kütüphanesi. Bu yüzden wa-brain yalnızca kişisel kullanım için, tek bir hesapla çalışıyor. Mart ile Mayıs 2026 arasında geliştirdim; Node.js'in yerleşik test koşucusuyla yazılmış 65 testi var.
