// /hakkimda sayfası (özgeçmiş) bu dosyadan beslenir.
// `ornek: true` yapılırsa sayfanın başında "Örnek içerik" uyarısı çıkar.

export type Deneyim = {
	rol: string;
	sirket: string;
	yer: string;
	baslangic: string;
	/** Boş bırakılırsa "Bugün" yazılır. */
	bitis?: string;
	ciktilar: string[];
};

export type BeceriGrubu = { grup: string; ogeler: string[] };

export type Egitim = { okul: string; bolum: string; donem: string };

export const hakkimda = {
	ornek: false,
	ozet: 'Web uygulamaları, toplu taşıma verisi ve ağ güvenliği üzerine çalışan tam yığın geliştirici.',
	durum: 'Yeni projelere açık',
	/** Kimlik plakasındaki "Odak" satırı. */
	odak: 'Web · harita · güvenlik',
	calismaDilleri: 'Türkçe, İngilizce',
	bio: [
		'Denizli Büyükşehir Belediyesi Ulaşım A.Ş. bünyesinde tam yığın geliştirici olarak çalışıyorum. Şehrin otobüs ağını Google Haritalar’a taşıdım, günde on binlerce kişinin kullandığı ulaşım portalını SvelteKit ile baştan yazdım ve kurum personelinin kullandığı yönetim panelini kurdum. Bir yandan da lisede son sınıftayım.',
		'Bu işe biraz alışılmadık bir yoldan geldim. Kendi şehir kartım üzerinde bir güvenlik araştırması yaptım, bulgularımı sorumlu bildirim ilkelerine uyarak ilgili kuruma ilettim ve sistemdeki açığın kurum tarafındaki kısmı giderildi. Bugünkü işim, o süreçte kurduğum temaslardan çıktı.',
		'İş dışında kendi projelerimi geliştiriyorum: okullardaki etkileşimli tahtalar için bir filo yönetim sistemi, soru çözerek çalışmaya dayalı bir sınav hazırlık sitesi, Godot ile yazdığım mobil oyunlar. Sunucularımı kendim kurup yönetiyorum, bilgisayarımda NixOS kullanıyorum.'
	],
	deneyim: [
		{
			rol: 'Tam Yığın Geliştirici',
			sirket: 'Denizli Büyükşehir Belediyesi Ulaşım A.Ş.',
			yer: 'Denizli',
			baslangic: '2026',
			ciktilar: [
				'Denizli’nin şehir içi otobüs ağını GTFS biçiminde modelleyip Google Transit’e kabul ettirdim. Şehrin bütün hatları, güzergâhları ve sefer saatleri artık Google Haritalar’da görünüyor.',
				'Günde on binlerce kişinin kullandığı Denizli Ulaşım Portalı’nı SvelteKit ile yeniden yazdım. Görsel tasarım korundu, geçiş hizmet kesilmeden yapıldı.',
				'Duyurular, dolum noktaları ve vatandaş talepleri için rol tabanlı bir yönetim paneli kurdum. Ofis çalışanı, çağrı merkezi ve yönetici için üç ayrı yetki seviyesi var.',
				'Canlı araç takibini ve harita altyapısını MapLibre GL JS ile kurdum. Böylece site dış bir coğrafi bilgi sistemine bağımlı olmaktan çıktı.',
				'KVKK gereği hassas kişisel verilerin tarayıcıya hiç ulaşmaması için bir arka uç (BFF) katmanı yazdım. Uçtan uca ve entegrasyon testlerini Playwright ile hazırladım.',
				'Durak ekranları için eski bir WebView’ın (Chrome 44, ES5) sınırları içinde çalışan bir kiosk gösterim sistemi geliştirdim.'
			]
		}
	] as Deneyim[],
	beceriler: [
		{
			grup: 'Diller',
			ogeler: ['TypeScript', 'JavaScript', 'HTML/CSS', 'Go', 'Bash', 'Python (temel)']
		},
		{
			grup: 'Ön yüz',
			ogeler: ['SvelteKit (Svelte 5)', 'React', 'Vite', 'Tailwind CSS', 'daisyUI']
		},
		{
			grup: 'Arka uç ve veri',
			ogeler: ['Node.js', 'Bun', 'Hono', 'Fastify', 'PostgreSQL', 'Drizzle ORM', 'Cloudflare D1']
		},
		{ grup: 'Harita', ogeler: ['MapLibre GL JS', 'GTFS', 'GeoJSON', 'RAPTOR'] },
		{
			grup: 'Altyapı',
			ogeler: [
				'Cloudflare Workers',
				'Docker',
				'Nginx',
				'Caddy',
				'Oracle Cloud',
				'NixOS',
				'GitHub Actions'
			]
		},
		{
			grup: 'Güvenlik',
			ogeler: [
				'Ağ güvenliği',
				'TLS ve DPI analizi',
				'WireGuard',
				'NFC/RFID (MIFARE)',
				'Tersine mühendislik',
				'Sorumlu bildirim'
			]
		},
		{ grup: 'Test', ogeler: ['Playwright', 'Vitest', 'Testing Library'] }
	] satisfies BeceriGrubu[],
	egitim: [
		{
			okul: 'Denizli Durmuş Ali Çoban Anadolu Lisesi',
			bolum: 'Lise, son sınıf',
			donem: '2023 – 2027'
		}
	] satisfies Egitim[],
	// static/cv.pdf eklenince `hazir: true` yap. Telefon numarası olmayan bir sürüm koy.
	cv: { href: '/cv.pdf', hazir: false }
};
