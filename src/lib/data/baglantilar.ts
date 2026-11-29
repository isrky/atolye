// Priz paneli: /baglantilar sayfasındaki bağlantılar.
export type Baglanti = {
	ad: string;
	kullanici: string;
	href: string;
	aciklama: string;
	grup: 'kod' | 'sosyal' | 'iletisim' | 'okuma';
	ikon: 'git-branch' | 'briefcase-business' | 'mail' | 'rss' | 'at-sign' | 'book-open' | 'code-xml';
	one?: boolean;
};

export const GRUPLAR = {
	kod: 'Kod',
	sosyal: 'Sosyal',
	iletisim: 'İletişim',
	okuma: 'Okuma'
} as const;

export const baglantilar: Baglanti[] = [
	{
		ad: 'GitHub',
		kullanici: '@isrky',
		href: 'https://github.com/isrky',
		aciklama: 'Açık depolarım, deneylerim ve bu sitenin kaynak kodu.',
		grup: 'kod',
		ikon: 'git-branch',
		one: true
	},
	{
		ad: 'LinkedIn',
		kullanici: 'in/ismail-sarıkaya',
		href: 'https://www.linkedin.com/in/ismail-sar%C4%B1kaya-a637463b3',
		aciklama: 'İş deneyimim ve özgeçmişim.',
		grup: 'sosyal',
		ikon: 'briefcase-business'
	},
	{
		ad: 'E-posta',
		kullanici: 'merhaba@isrky.com',
		href: 'mailto:merhaba@isrky.com',
		aciklama: 'İş teklifi, proje fikri ya da bir soru için.',
		grup: 'iletisim',
		ikon: 'mail',
		one: true
	},
	{
		ad: 'RSS',
		kullanici: '/rss.xml',
		href: '/rss.xml',
		aciklama: 'Yeni yazılar RSS okuyucuna gelsin.',
		grup: 'okuma',
		ikon: 'rss'
	}
];
