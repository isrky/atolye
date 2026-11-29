---
baslik: "PUF! Ağaç Kaçışı"
ozet: Ağaca tırmanıp doğru tarafa dokunarak peşindeki ayıdan kaçtığın bir mobil oyun.
rol: Geliştirici
yigin: [Godot 4, GDScript, Android, iOS]
yil: 2026
durum: devam
baglantilar: {}
sira: 10
---

<script>
	import { Sekil } from '#lib/markdown/index.ts';
</script>

## Fikir

Ağaca tırmanıyorsun, her dalda doğru tarafa dokunman gerekiyor, ayı da hemen arkanda. Oyun önce bir HTML canvas oyunu olarak başladı, sonra Godot 4'e taşındı. Grafiklerin tamamı vektör çizimi olduğu için hafif renderer seçildi; oyun Vulkan desteği olmayan telefonlarda da çalışıyor.

<Sekil src="https://gorsel.isrky.com/projeler/puf-agac-kacisi/puf-ekranlar-00e1a23d.jpg" alt="PUF! oyunundan iki ekran: koyu ağaç gölgeleri önünde PUF! başlığı ve Başla düğmesi; sarı ağaç gövdesinde dala tutunan beyaz karakter ve 'Ayı uzakta' sayacı" altyazi="Oyunun tarayıcıda çalışan ilk sürümü: ana ekran ve tırmanışın başı." />

## İçerik

Günlük görevler ve giriş serisi, haftalık yıldız yolu, her gün aynı ağacı herkese veren "Günün Parkuru", günlük ayı ve onun huyu, 24 hayvanlık bir orman defteri ve büyüyen bir ağaç ev var.

## Test

Başsız çalışan bir duman testi oyunu baştan sona oynuyor ve 265 kontrolden geçiriyor. Bu test, her Android ve iOS derlemesinden önce CI'da çalışıyor.
