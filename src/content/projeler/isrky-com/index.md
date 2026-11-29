---
baslik: isrky.com
ozet: Bu site. Markdown dosyalarından beslenen, Cloudflare üzerinde çalışan kişisel atölyem.
rol: Tasarım ve geliştirme
yigin: [SvelteKit, Svelte 5, mdsvex, daisyUI, Cloudflare Workers, D1]
yil: 2026
durum: devam
baglantilar: { kaynak: "https://github.com/isrky/atolye", canli: "https://isrky.com" }
sira: 5
---

<script>
	import { Sekil } from '#lib/markdown/index.ts';
</script>

## Problem

Hazır şablonlar bana göre değildi, bir içerik yönetim sistemiyle uğraşmak da istemedim. Depoda duran, git ile yönetilen ama ziyaret edildiğinde canlı hissettiren bir yer istiyordum.

<Sekil src="https://gorsel.isrky.com/projeler/isrky-com/isrky-com-ana-sayfa-0e949520.jpg" alt="isrky.com'un ana sayfası: koyu kareli zemin üzerinde büyük harflerle İsmail Sarıkaya, sarı bir yapışkan notta 'şu an: gündüz Denizli'nin otobüsleri, akşam Godot'ta iki küçük oyun' yazısı ve defter ile tezgâh sayaçları" altyazi="Sitenin ana sayfası, gece temasıyla." />

## Yaklaşım

- Her yazı ve proje bir Markdown dosyası; ön bilgi derleme anında doğrulanıyor.
- Sayfalar derleme anında üretiliyor, Worker yalnızca sayaç API'sini çalıştırıyor.
- Görüntülenme sayaçları ve damgalar Cloudflare D1'de tutuluyor; ham IP adresi saklanmıyor.
- Tasarım dili: neobrütalist bir mühendis tezgâhı.

## Sonuç

Yeni bir yazı = yeni bir klasör + `git push`.
