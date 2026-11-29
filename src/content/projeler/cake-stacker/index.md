---
baslik: Cake Stacker
ozet: Sallanan bir kancadan pasta katlarını üst üste bıraktığın, kulenin gerçekten fizikle ayakta durduğu bir mobil oyun.
rol: Tek geliştirici
yigin: [Godot 4, GDScript, Rapier2D, Android]
yil: 2026
durum: devam
baglantilar: {}
sira: 9
---

<script>
	import { Sekil } from '#lib/markdown/index.ts';
</script>

## Fikir

Pasta katları sallanan bir kancadan bırakılıyor, ıskalayan kat aşağı düşüyor. Oyunun asıl derdi fizik: kuledeki her kat canlı bir cisim. Hiçbir kat sabitlenmiyor, kuleyi temastan başka bir şey ayakta tutmuyor. Ağırlık merkezi tabanın dışına kayan kule yıkılıyor.

<Sekil src="https://gorsel.isrky.com/projeler/cake-stacker/cake-stacker-ekranlar-d12bffb8.jpg" alt="Cake Stacker'dan üç ekran: başlık ekranı, on katlık bir kule ve otuz iki katlık bir kulenin ardından oyun sonu tablosu" altyazi="Başlık ekranı, on kat ve otuz iki katta biten bir oyun." />

## Neden Rapier2D?

Godot'nun yerleşik 2D fizik motoruyla kule yirminci kat civarında dağılıyordu ve ayarlanacak bir şey kalmamıştı. Rapier2D'ye geçip temas ayarlarını inceltince ortalanmış bir oyunda kırk kata yaklaşmak mümkün oldu. Bir ara her katı yerine geri çeken bir kuvvet denedim; kuleyi yıkılmaz yaptığı ve oyunu bozduğu için geri aldım.

## Durum

Tarif bölümleri, yıldız haritası, günlük ve haftalık modlar, kış etkinliği gibi içerikler eklendi. Google Play'e çıkmak için imzalama adımı kaldı.
