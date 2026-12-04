import { C as unescapeHTML, a as Fragment, c as renderSlot, d as renderTemplate, i as renderComponent, m as addAttribute, p as renderHead } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as createAstro } from "./astro-global_DQozgHVf.mjs";
import { t as navigation_default } from "./navigation_BPrli1EE.mjs";
var siteConfig_default = {
	brandName: "Đoan Đoan Ford Long An",
	shortName: "ĐOAN ĐOAN FORD LONG AN",
	tagline: "Tư Vấn Báo Giá & Lái Thử Xe Ford Chính Hãng",
	domain: "https://doanfordlongan.vn",
	hotlineDisplay: "0344 600 595",
	hotlineRaw: "0344600595",
	zaloUrl: "https://zalo.me/0344600595",
	email: "lienhe@doanfordlongan.vn",
	authorName: "Đoan Đoan Ford Long An",
	gtmId: "",
	address: {
		"street": "247C Quốc Lộ 1A, Phường Long An",
		"locality": "Phường Long An",
		"region": "Tỉnh Tây Ninh",
		"full": "247C Quốc Lộ 1A, Phường Long An, Tỉnh Tây Ninh",
		"postalCode": "850000",
		"country": "VN",
		"mapUrl": "https://www.google.com/maps/search/?api=1&query=247C+Qu%E1%BB%91c+L%E1%BB%99+1A,+Ph%C6%B0%E1%BB%9Dng+Long+An,+T%E1%BB%89nh+T%C3%A2y+Ninh"
	},
	sameAs: ["https://zalo.me/0344600595", "https://www.tiktok.com/@doan.hotvitmuoi"],
	tiktokUrl: "https://www.tiktok.com/@doan.hotvitmuoi"
};
//#endregion
//#region src/layouts/BaseLayout.astro
createAstro("https://doanfordlongan.vn");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const rawImg = Astro.props?.image || "/og-logo.jpg";
	const resolvedOgImage = rawImg.startsWith("http") ? rawImg : `${siteConfig_default.domain}${rawImg.startsWith("/") ? "" : "/"}${rawImg}?v=2026`;
	const { title = `${siteConfig_default.shortName} - ${siteConfig_default.tagline}`, description = `${siteConfig_default.brandName} chuyên tư vấn báo giá, lái thử và giao xe Ford Ranger, Everest, Territory, Transit, Explorer chính hãng. Hỗ trợ trả góp, thủ tục nhanh gọn. Hotline/Zalo: ${siteConfig_default.hotlineDisplay}.`, image = "/og-logo.jpg" } = Astro.props;
	const navigation = Array.isArray(navigation_default?.mainMenu) ? navigation_default.mainMenu : [];
	const canonicalURL = Astro.props.canonicalUrl || new URL(Astro.url.pathname, siteConfig_default.domain).toString();
	const phoneIntl = siteConfig_default.hotlineRaw.startsWith("0") ? `+84${siteConfig_default.hotlineRaw.slice(1)}` : siteConfig_default.hotlineRaw;
	return renderTemplate`<html lang="vi"><head><link rel="canonical"${addAttribute(canonicalURL, "href")}>${Astro.props.noindex && renderTemplate`<meta name="robots" content="noindex, nofollow">`}${siteConfig_default.gtmId && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<script async${addAttribute(`https://www.googletagmanager.com/gtm.js?id=${siteConfig_default.gtmId}`, "src")}><\/script><script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag("js", new Date());
      <\/script>` })}`}<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><!-- Open Graph / Zalo / Facebook Preview --><meta property="og:type" content="website"><meta property="og:url"${addAttribute(canonicalURL, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(resolvedOgImage, "content")}><meta property="og:image:secure_url"${addAttribute(resolvedOgImage, "content")}><meta name="twitter:image"${addAttribute(resolvedOgImage, "content")}><meta property="og:site_name"${addAttribute(siteConfig_default.brandName, "content")}><meta property="og:locale" content="vi_VN"><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><script src="https://cdn.tailwindcss.com"><\/script><style>
    :root {
      --ford-blue: #00095B;
      --ford-blue-hover: #001489;
      --ford-accent: #0068D0;
    }
    @keyframes pulseRingFord {
      0% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(0, 9, 91, 0.55); }
      70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(0, 9, 91, 0); }
      100% { transform: scale(0.96); box-shadow: 0 0 0 0 rgba(0, 9, 91, 0); }
    }
    .hotline-pulse {
      animation: pulseRingFord 2.2s infinite;
    }
    @media print {
      .no-print { display: none !important; }
    }
    html, body {
      max-width: 100%;
      overflow-x: clip;
    }
    @supports not (overflow-x: clip) {
      html, body { overflow-x: hidden; }
    }
    header, main, footer { max-width: 100vw; }
    @media (max-width: 767px) {
      table { display: block; max-width: 100%; overflow-x: auto; }
      img, video, iframe { max-width: 100%; }
    }
  </style><!-- GLOBAL ENTITY SCHEMA CHO GOOGLE & AI OVERVIEW --><script type="application/ld+json">${unescapeHTML(JSON.stringify({
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "AutoDealer",
			"@id": `${siteConfig_default.domain}/#organization`,
			"name": siteConfig_default.brandName,
			"url": siteConfig_default.domain,
			"logo": `${siteConfig_default.domain}/logo.webp`,
			"image": `${siteConfig_default.domain}/og-logo.jpg`,
			"telephone": phoneIntl,
			"email": siteConfig_default.email,
			"priceRange": "$$",
			"address": {
				"@type": "PostalAddress",
				"streetAddress": siteConfig_default.address.street,
				"addressLocality": siteConfig_default.address.locality,
				"addressRegion": siteConfig_default.address.region,
				"postalCode": siteConfig_default.address.postalCode,
				"addressCountry": siteConfig_default.address.country
			},
			"areaServed": "VN",
			"knowsAbout": [
				"Ford Ranger",
				"Ford Everest",
				"Ford Territory",
				"Ford Transit",
				"Ford Explorer"
			],
			"hasMap": siteConfig_default.address.mapUrl,
			"sameAs": siteConfig_default.sameAs
		}, {
			"@type": "WebSite",
			"@id": `${siteConfig_default.domain}/#website`,
			"url": siteConfig_default.domain,
			"name": siteConfig_default.brandName,
			"publisher": { "@id": `${siteConfig_default.domain}/#organization` }
		}]
	}))}<\/script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&display=swap" rel="stylesheet"><link rel="icon" type="image/png" href="/favicon.png">${renderHead($$result)}</head><body class="bg-white font-sans text-slate-900 antialiased pb-16 sm:pb-0"><!-- HEADER PHONG CÁCH FORD.COM.VN --><header class="bg-white border-b border-slate-200 sticky top-0 z-40 no-print"><div class="container mx-auto px-4 max-w-[1400px] flex items-center justify-between gap-4 h-20"><!-- Logo Thương Hiệu --><a href="/" class="flex items-center gap-3 shrink-0 min-w-0"><img src="/logo.webp"${addAttribute(siteConfig_default.shortName, "alt")} class="h-10 sm:h-11 w-auto object-contain"><div class="flex flex-col"><span class="text-base xl:text-lg 2xl:text-xl font-black text-[#00095B] leading-none tracking-tight">${siteConfig_default.shortName}</span><span class="text-[10px] font-semibold text-slate-500 tracking-wide mt-0.5 hidden sm:block">${siteConfig_default.tagline}</span></div></a><!-- Menu Máy Tính (Desktop) --><nav class="hidden xl:flex items-center gap-4 2xl:gap-6">${navigation.map((menu) => renderTemplate`<div class="relative group py-4"><a${addAttribute(menu.url, "href")} class="flex items-center gap-1 whitespace-nowrap shrink-0 text-[14px] font-bold text-[#00095B] hover:text-[#0068D0] transition py-2">${menu.title} ${menu.children && "▾"}</a>${menu.children && Array.isArray(menu.children) && renderTemplate`<div class="absolute top-full left-0 w-64 bg-white shadow-xl rounded-2xl py-2 border border-slate-100 hidden group-hover:block z-50">${menu.children.map((sub) => renderTemplate`<a${addAttribute(sub.url, "href")} class="block px-4 py-2.5 hover:bg-slate-50 whitespace-nowrap shrink-0 text-[14px] font-semibold text-slate-800 hover:text-[#00095B] transition">${sub.title}</a>`)}</div>`}</div>`)}</nav><!-- Cụm nút bên phải: Zalo, Hotline & Menu Di Động --><div class="flex items-center gap-2 sm:gap-3 shrink-0"><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="hidden sm:flex border-2 border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white rounded-full transition items-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-1.5 text-xs xl:text-sm font-bold"><span>Zalo Tư Vấn</span></a><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="bg-[#00095B] hover:bg-[#001489] text-white rounded-full transition shadow-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 px-4 sm:px-5 py-2 text-xs xl:text-sm font-bold tracking-tight"><span>📞 ${siteConfig_default.hotlineDisplay}</span></a><button type="button" id="btnMobileMenu" aria-label="Mở menu điều hướng" class="xl:hidden p-2 rounded-full border border-slate-300 text-[#00095B] hover:bg-slate-100 transition cursor-pointer shrink-0"><svg id="iconMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg><svg id="iconMenuClose" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></div><!-- Menu Di Động --><div id="mobileMenuDrawer" class="hidden xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl max-h-[80vh] overflow-y-auto">${navigation.map((menu, idx) => renderTemplate`<div class="border-b border-slate-100 last:border-0 pb-2"><div class="flex items-center justify-between"><a${addAttribute(menu.url, "href")} class="py-2 font-bold text-[#00095B] text-sm flex-1">${menu.title}</a>${menu.children && Array.isArray(menu.children) && renderTemplate`<button type="button"${addAttribute(`mobSub-${idx}`, "data-target")} class="btn-mob-sub px-3 py-1.5 text-xs font-bold bg-slate-100 text-[#00095B] rounded-full cursor-pointer">Mở rộng ▾</button>`}</div>${menu.children && Array.isArray(menu.children) && renderTemplate`<div${addAttribute(`mobSub-${idx}`, "id")} class="hidden pl-4 mt-1 space-y-1 border-l-2 border-[#00095B] bg-slate-50 rounded-r-xl py-2">${menu.children.map((sub) => renderTemplate`<a${addAttribute(sub.url, "href")} class="block py-2 px-3 text-xs font-semibold text-slate-700 hover:text-[#00095B]">• ${sub.title}</a>`)}</div>`}</div>`)}</div></header>${renderSlot($$result, $$slots["default"])}<!-- FOOTER XANH ĐEN CHUẨN FORD --><footer class="bg-[#00095B] text-slate-200 py-14 px-4 mt-20 no-print"><div class="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10 text-sm"><div><div class="flex items-center gap-2.5 mb-3"><img src="/logo.webp"${addAttribute(siteConfig_default.shortName, "alt")} class="h-9 w-auto object-contain bg-white rounded-lg px-2 py-1"><span class="text-lg font-black text-white tracking-tight">${siteConfig_default.shortName}</span></div><p class="leading-relaxed text-slate-300 mb-4">Tư vấn báo giá, lái thử và bàn giao các dòng xe Ford chính hãng: Ranger, Everest, Territory, Transit, Explorer. Hỗ trợ trả góp ngân hàng lãi suất ưu đãi.</p><div class="flex flex-wrap items-center gap-4"><a href="/xe-da-qua-su-dung" class="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white underline underline-offset-4 transition">Xe đã qua sử dụng &amp; Thu cũ đổi mới</a><a href="/chinh-sach-bao-mat" class="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white underline underline-offset-4 transition">Chính sách bảo mật thông tin</a></div></div><div><p class="text-white font-bold text-base mb-4">Địa chỉ Showroom</p><p class="leading-relaxed text-slate-200"><a${addAttribute(siteConfig_default.address.mapUrl, "href")} target="_blank" rel="noopener noreferrer" class="hover:text-sky-300 hover:underline transition">📍 ${siteConfig_default.address.full} ↗</a></p><p class="text-xs text-slate-400 mt-2">Giờ làm việc: 08:00 – 18:00 (Thứ 2 – Chủ Nhật)</p></div><div><p class="text-white font-bold text-base mb-4">Liên hệ tư vấn 24/7</p><p class="mb-2">Hotline / Zalo: <a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="text-white font-extrabold hover:text-sky-300">${siteConfig_default.hotlineDisplay}</a></p><p class="mb-2">Email: <a${addAttribute(`mailto:${siteConfig_default.email}`, "href")} class="text-slate-200 hover:text-white hover:underline">${siteConfig_default.email}</a></p>${siteConfig_default.tiktokUrl && renderTemplate`<p class="mb-5">TikTok: <a${addAttribute(siteConfig_default.tiktokUrl, "href")} target="_blank" rel="noopener noreferrer" class="text-sky-300 font-bold hover:text-white hover:underline">@doan.hotvitmuoi ↗</a></p>`}<a href="/tinh-lan-banh" class="inline-block bg-white text-[#00095B] hover:bg-slate-100 text-xs font-extrabold px-5 py-2.5 rounded-full transition">🧮 Dự Toán Giá Lăn Bánh Xe Ford</a></div></div></footer><!-- CỤM NÚT NỔI DESKTOP --><div class="hidden sm:flex fixed right-5 bottom-6 z-40 flex-col gap-2.5 no-print"><a href="/tinh-lan-banh" class="bg-white hover:bg-slate-100 text-[#00095B] border border-slate-300 font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-xs transition hover:-translate-x-1"><span>🧮</span><span>Tính Lăn Bánh</span></a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-xs transition hover:-translate-x-1"><span class="bg-white text-[#0068D0] font-black px-1.5 py-0.5 rounded-full text-[10px]">Zalo</span><span>Chat Báo Giá</span></a><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="hotline-pulse bg-[#00095B] hover:bg-[#001489] text-white font-extrabold px-4 py-3 rounded-full shadow-xl flex items-center gap-2 text-xs transition"><span>📞</span><span>${siteConfig_default.hotlineDisplay}</span></a></div><!-- THANH CÔNG CỤ DI ĐỘNG --><div class="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-2xl grid grid-cols-3 gap-1.5 p-2 no-print"><a href="/tinh-lan-banh" class="bg-slate-100 text-[#00095B] font-bold py-2 rounded-full flex items-center justify-center gap-1 text-xs"><span>🧮</span><span>Tính Giá</span></a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="bg-[#0068D0] text-white font-bold py-2 rounded-full flex items-center justify-center gap-1 text-xs"><span>💬</span><span>Zalo</span></a><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="bg-[#00095B] text-white font-bold py-2 rounded-full flex items-center justify-center gap-1 text-xs"><span>📞</span><span>Gọi Ngay</span></a></div><script>
    const btnMobileMenu = document.getElementById('btnMobileMenu');
    const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
    const iconOpen = document.getElementById('iconMenuOpen');
    const iconClose = document.getElementById('iconMenuClose');

    btnMobileMenu?.addEventListener('click', () => {
      const isHidden = mobileMenuDrawer.classList.contains('hidden');
      mobileMenuDrawer.classList.toggle('hidden', !isHidden);
      iconOpen.classList.toggle('hidden', isHidden);
      iconClose.classList.toggle('hidden', !isHidden);
    });

    document.querySelectorAll('.btn-mob-sub').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = e.currentTarget.getAttribute('data-target');
        document.getElementById(targetId)?.classList.toggle('hidden');
      });
    });
  <\/script></body></html>`;
}, "/Users/hoangvudl/web-xe-ford/src/layouts/BaseLayout.astro", void 0);
//#endregion
export { siteConfig_default as n, $$BaseLayout as t };
