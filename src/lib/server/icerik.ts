import { dev } from '$app/env';
import { slugify } from '#lib/content/slug.js';
import {
	etiketler,
	ilgiliYazilar,
	projeleriDerle,
	seriler,
	yazilariDerle,
	zenDerle
} from '#lib/content/derle.ts';
import type { Proje, Yazi, ZenYazisi } from '#lib/content/sema.ts';

export * from '#lib/content/sema.ts';
export { slugify };

const yaziMetalari = import.meta.glob<Record<string, unknown>>('/src/content/yazilar/*/index.md', {
	eager: true,
	import: 'metadata'
});
const projeMetalari = import.meta.glob<Record<string, unknown>>(
	'/src/content/projeler/*/index.md',
	{ eager: true, import: 'metadata' }
);
const zenMetalari = import.meta.glob<Record<string, unknown>>('/src/content/zen/*/index.md', {
	eager: true,
	import: 'metadata'
});

export const yazilar: Yazi[] = yazilariDerle(yaziMetalari, dev);
export const projeler: Proje[] = projeleriDerle(projeMetalari);
export const zenYazilari: ZenYazisi[] = zenDerle(zenMetalari, dev);
export const tumEtiketler = etiketler(yazilar);
export const tumSeriler = seriler(yazilar);

/**
 * Arama motorlarının dizinine girecek etiket sayfaları: en az bu kadar yazısı olanlar.
 * Tek yazılık etiket sayfaları aynı tek yazıyı listeler; Google onları birbirinin kopyası sayıyordu.
 */
export const ETIKET_DIZIN_ESIGI = 2;
export const dizinlenenEtiket = (e: { sayi: number }) => e.sayi >= ETIKET_DIZIN_ESIGI;

/** Adres parçasıyla (yz-003) yazı bulur. */
export const yaziBul = (kimlik: string) => yazilar.find((y) => y.kimlik === kimlik);
export const zenBul = (slug: string) => zenYazilari.find((z) => z.slug === slug);
export const projeBul = (slug: string) => projeler.find((p) => p.slug === slug);
export const ilgili = (y: Yazi) => ilgiliYazilar(y, yazilar);
export const etiketliYazilar = (etiketSlug: string) =>
	yazilar.filter((y) => y.etiketler.some((e) => slugify(e) === etiketSlug));

/** Sayaç/damga API'sinin kabul ettiği anahtarlar: "yazi:<slug>" | "proje:<slug>". */
export const gecerliAnahtarlar = new Set([
	...yazilar.map((y) => `yazi:${y.slug}`),
	...projeler.map((p) => `proje:${p.slug}`)
]);
