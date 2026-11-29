---
baslik: NixOS'te sıfır baytlık bir X11 paketi
ozet: Kurulu olduğu hâlde "yok" denen bir paket, üç günlük yanlış yerde arama ve bozuk bir sistemde çalışmayı sürdürebilmenin nedeni.
tarih: 2026-06-10
etiketler: [NixOS, Linux, Hata ayıklama]
---

<script>
	import { Not, Diyagram } from '#lib/markdown/index.ts';

	const izolasyon = `flowchart LR
  subgraph yeni["Yeni derleme"]
    d["Yeniden yapılandırma denemesi"] --> x["0 baytlık X11 dosyası"] --> h["Derleme yarıda kalıyor"]
  end
  subgraph eski["Çalışan sürüm"]
    s["Önceki sürüm"] --> m["Masaüstü, Firefox, Discord"] --> ok["Çalışmaya devam ediyor"]
  end`;
</script>

Linux'ta bir güncellemeden sonra sistemin açılmaması çoğu zaman saatler süren bir hata ayıklama demek. Geçenlerde NixOS'te tam bu türden bir hatayla karşılaştım. Fark şuydu: Hata sürerken bilgisayarımı kullanmaya devam edebildim.

## Arch Linux'tan NixOS'e

Uzun süre Arch Linux kullandım. Güncel paketleri ve sistem üzerindeki tam denetimi seviyordum, ama bir sorun kronikleşmişti: `pacman -Syu` ile güncelleyip yeniden başlattığımda zaman zaman siyah bir ekranla karşılaşıyordum. Sistemi yeniden ayağa kaldırmak bazen saatlerimi alıyordu. Okul, sınavlar ve kendi projelerim varken işletim sistemi tamir etmek motivasyonumu epey düşürüyordu.

Sürekli güncellenen bir dağıtımdan vazgeçmek istemiyordum, ama Arch kadar kırılgan olmayan bir şey arıyordum. openSUSE de aklımdaydı; sonunda NixOS'i denemeye karar verdim. Yapılandırmadaki her değişikliğin sisteme yeni bir sürüm (generation) eklemesi fikri hoşuma gitmişti.

NixOS'e sıfırdan başlayıp bütün yapılandırmayı tek başına yazmak zor. Ben GitHub'da beğendiğim, düzenli bir yapılandırmayı alıp kendi ihtiyaçlarıma göre değiştirdim. Böylece sistemi öğrenirken projelerimden geri kalmadım. Bugün kullandığım yapılandırma hâlâ o temelin üzerinde duruyor: [isrky-nixos](/projeler/isrky-nixos).

NixOS'te en çok sevdiğim iki şey:

- **Bütün sistem tek bir yapılandırmada.** Uygulamalar, ayarlar, servisler aynı yerde tanımlı. Yeni bir bilgisayara ya da format sonrasına bu dosyayla dönmek yeterli.
- **Paket havuzu çok geniş.** Nixpkgs, Linux dünyasının en büyük paket depolarından biri.

## Kurulu olduğu hâlde "yok" denen paket

Yapılandırmaya birkaç yeni paket ekleyip sistemi yeniden derlemek istedim. Derleme, yeni paketlerin ihtiyaç duyduğu bir paketin bulunmadığını söyleyip yarıda kesildi. İşin tuhafı, "yok" denen paket bilgisayarımda zaten kuruluydu.

Hatayı üç gün boyunca yapılandırma dosyamda aradım. Satır satır baktım, bir şey bulamadım. Üçüncü günün sonunda kendime şunu söyledim: Bir hatayı üç gündür aynı yerde arayıp bulamıyorsan, yanlış yerde arıyorsun.

Gözümü yapılandırmadan çekip paketin kendisine baktım. X11'e ait dosya sistemde duruyordu ama içi boştu: boyutu tam 0 bayttı ve son değiştirilme tarihi 1970'i gösteriyordu, yani Unix zamanının başlangıcını. İçeriği bir şekilde silinmişti. Paketi onarıp yeniden derlediğimde sorun hemen çözüldü.

<Not tur="ipucu" baslik="Benzer bir durumda">

`nix-store --verify --check-contents` komutu Nix deposundaki her yolun içeriğini kayıtlı özetiyle karşılaştırır ve bozuk olanları listeler. Aynı komuta `--repair` eklemek bozuk yolları yeniden indirip onarır.

</Not>

## Bilgisayar nasıl çalışmaya devam etti?

X11, Linux'ta grafik arayüzün temel parçalarından biri. Sıradan bir dağıtımda bu paket bozulduğunda masaüstü çöker, terminale ulaşmak bile zorlaşır. Bense hatanın çözümünü Firefox'ta aradım ve bu arada Discord'da arkadaşlarımla yazıştım.

Bunu sağlayan, NixOS'in sürümleri birbirinden ayırması. Çalışan sistem, kurulduğu anda kullandığı paketlere bağlı kalır. Yeni bir derlemenin yarıda kalması onu etkilemez. Hata yalnızca yeni bir sürüm oluşturmamı engelliyordu; o an kullandığım sürüme dokunmuyordu.

<Diyagram kod={izolasyon} baslik="Yarıda kalan derleme, çalışan sürüme dokunmuyor" />

## Aklımda kalan iki şey

1. **Bir hatayı günlerce aynı yerde arayıp bulamıyorsan, başka yere bak.** En alakasız görünen yer bile olabilir.
2. **Kritik bir anda yarı yolda bırakmayan bir sistem paha biçilmez.** Bir sunumdan ya da görüşmeden hemen önce "bilgisayar açılmadı" stresi yaşamamak, NixOS'te kalmam için yeterli bir neden.
