import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as unescapeHTML, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as createAstro } from "./astro-global_DQozgHVf.mjs";
import { t as allVehicles } from "./vehicles_DhqTfTUO.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/danh-muc/[cat].astro
var _cat__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Cat,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://doanfordlongan.vn");
function getStaticPaths() {
	return [
		{ params: { cat: "ford-ranger" } },
		{ params: { cat: "ford-ranger-raptor" } },
		{ params: { cat: "ford-everest" } },
		{ params: { cat: "ford-territory" } },
		{ params: { cat: "ford-transit" } },
		{ params: { cat: "ford-mustang-mach-e" } },
		{ params: { cat: "tat-ca" } }
	];
}
var $$Cat = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Cat;
	const { cat } = Astro.params;
	const rawCat = String(cat || "tat-ca");
	const CATEGORY_SEO = {
		"ford-ranger": {
			title: "Bảng Giá Xe Ford Ranger 2026 & Thông Số Mới Nhất",
			h1: "Ford Ranger 2026 Chính Hãng",
			badge: "Vua Bán Tải Thế Hệ Mới",
			desc: "Cập nhật bảng giá, thông số kỹ thuật và ưu đãi Ford Ranger 2026 (XLS 4x2, XLS 4x4, Wildtrak 2.0L, Wildtrak 3.0L V6) tại Đoan Đoan Ford Long An. Hỗ trợ trả góp đến 80%.",
			intro: "Ford Ranger 2026 mang đến bước đột phá toàn diện với tùy chọn động cơ 2.0L Turbo Diesel (170 PS) và 3.0L Turbo V6 Lion (250 PS / 600 Nm), hộp số tự động 10 cấp, màn hình giải trí 12 inch SYNC 4A cùng gói công nghệ hỗ trợ người lái toàn diện.",
			highlights: [
				"4 phiên bản đa dạng: XLS 2.0L 4x2 AT, XLS 2.0L 4x4 AT, Wildtrak 2.0L 4x4 AT và Wildtrak 3.0L V6 4x4 AT.",
				"Trang bị đèn pha LED Matrix chống chói, Camera 360, 6 chế độ lái địa hình và cần số điện tử E-Shifter (trên bản 3.0L).",
				"Hỗ trợ tính giá lăn bánh chuẩn thuế bán tải, vay ngân hàng đến 80% và giao xe tận nhà tại Long An – Tây Ninh."
			],
			faqs: [{
				q: "Ford Ranger 2026 có mấy phiên bản được phân phối?",
				a: "Ford Ranger 2026 phân phối 4 phiên bản chính gồm: Ranger XLS 2.0L 4x2 AT, Ranger XLS 2.0L 4x4 AT, Ranger Wildtrak 2.0L 4x4 AT và phiên bản cao cấp Ranger Wildtrak 3.0L V6 4x4 AT."
			}, {
				q: "Mua Ford Ranger trả góp tại Đoan Đoan Ford Long An cần thủ tục gì?",
				a: "Đoan Đoan Ford Long An hỗ trợ vay ngân hàng đến 80% giá trị xe cho cả khách hàng cá nhân và doanh nghiệp, duyệt hồ sơ nhanh. Liên hệ Hotline/Zalo 0344 600 595 để nhận bảng tính chi tiết."
			}]
		},
		"ford-ranger-raptor": {
			title: "Ford Ranger Raptor 2026 3.0L V6 Twin-Turbo | Giá & Thông Số",
			h1: "Ford Ranger Raptor 2026",
			badge: "Siêu Bán Tải Hiệu Năng Cao",
			desc: "Khám phá Ford Ranger Raptor 2026 động cơ xăng 3.0L V6 Twin-Turbo EcoBoost 397 PS, treo FOX Live Valve 2.5 inch điện tử, 10 loa B&O tại Đoan Đoan Ford Long An.",
			intro: "Ford Ranger Raptor Mới là biểu tượng off-road hiệu năng cao với khối động cơ xăng EcoBoost Twin-Turbo 3.0L V6 mạnh 397 PS / 583 Nm, hệ thống treo điện tử FOX Live Valve 2.5 inch, khóa vi sai cả cầu trước lẫn cầu sau và dàn âm thanh 10 loa B&O.",
			highlights: [
				"Động cơ xăng 3.0L V6 Twin-Turbo EcoBoost (397 PS / 583 Nm) kết hợp hộp số tự động 10 cấp điện tử & lẫy chuyển số thể thao.",
				"Hệ thống treo FOX Live Valve 2.5 inch tự động điều chỉnh theo địa hình, khóa vi sai cầu trước & cầu sau, lốp địa hình LT285/70 R17.",
				"Nội thất thể thao cao cấp với đồng hồ 12.4 inch, màn hình 12 inch SYNC 4A, 10 loa B&O và nguồn điện 400W (220V)."
			],
			faqs: [{
				q: "Ford Ranger Raptor 2026 có gì khác biệt so với Ranger thường?",
				a: "Ranger Raptor 2026 sở hữu khung gầm gia cố riêng, động cơ xăng 3.0L V6 Twin-Turbo 397 mã lực, hệ thống treo FOX Live Valve 2.5 inch điện tử, khóa vi sai cầu trước & sau cùng dàn âm thanh 10 loa B&O."
			}, {
				q: "Có thể đặt cọc và xem xe Ford Ranger Raptor ở đâu tại Long An - Tây Ninh?",
				a: "Quý khách có thể đến trực tiếp Showroom Đoan Đoan Ford Long An tại 247C Quốc Lộ 1A, Phường Long An, Tỉnh Tây Ninh hoặc gọi 0344 600 595 để được hỗ trợ đặt xe sớm."
			}]
		},
		"ford-everest": {
			title: "Bảng Giá Xe Ford Everest Mới | Active, Sport, Platinum, Platinum+",
			h1: "Ford Everest Mới",
			badge: "SUV 7 Chỗ Đậm Chất Mỹ",
			desc: "Cập nhật bảng giá và thông số kỹ thuật Ford Everest Mới (Active, Sport, Platinum 4x2/4x4, Platinum+ 2.3L) kèm bảo hành 5 năm / 150.000 km tại Đoan Đoan Ford Long An.",
			intro: "Ford Everest Mới khẳng định vị thế SUV 7 chỗ dẫn đầu với 5 phiên bản từ Active, Sport, Platinum đến Platinum+ 2.3L EcoBoost (300 PS). Xe sở hữu không gian rộng rãi, màn hình 12 inch, gói an toàn ADAS toàn diện và chính sách bảo hành 5 năm hoặc 150.000 km.",
			highlights: [
				"5 phiên bản linh hoạt: Everest Active 2.0L, Sport 2.0L, Platinum 2.0L 4x2, Platinum 2.0L 4x4 và Platinum+ 2.3L AT 4x4.",
				"Bản Platinum+ trang bị động cơ xăng 2.3L EcoBoost (300 PS / 446 Nm), mâm 21 inch, cửa sổ trời toàn cảnh và 12 loa B&O.",
				"An tâm vận hành với chính sách bảo hành tiêu chuẩn lên tới 5 năm hoặc 150.000 km."
			],
			faqs: [{
				q: "Ford Everest Mới có những phiên bản nào?",
				a: "Ford Everest Mới có 5 phiên bản: Active 2.0L AT 4x2, Sport 2.0L AT 4x2, Platinum 2.0L AT 4x2, Platinum 2.0L AT 4x4 và bản cao cấp nhất Platinum+ 2.3L AT 4x4."
			}, {
				q: "Chính sách bảo hành của Ford Everest Mới là bao lâu?",
				a: "Khách hàng sở hữu Ford Everest Mới được hưởng gói bảo hành tiêu chuẩn lên tới 5 năm hoặc 150.000 km tùy điều kiện nào đến trước."
			}]
		},
		"ford-territory": {
			title: "Bảng Giá Xe Ford Territory Mới 2026 | Trend, Titanium, Titanium X, Platinum",
			h1: "Ford Territory Mới 2026",
			badge: "SUV 5 Chỗ Đô Thị Rộng Rãi",
			desc: "Báo giá lăn bánh và thông số Ford Territory Mới 2026 (Trend, Titanium, Titanium X, Platinum) động cơ 1.5L EcoBoost, cửa sổ trời toàn cảnh, bảo hành 5 năm tại Đoan Đoan Ford Long An.",
			intro: "Ford Territory Mới 2026 chinh phục gia đình trẻ nhờ khoang nội thất rộng rãi hàng đầu phân khúc, động cơ 1.5L EcoBoost (160 PS / 248 Nm), hộp số tự động 7 cấp, cửa sổ trời toàn cảnh Panorama cùng gói công nghệ hỗ trợ lái thông minh.",
			highlights: [
				"4 phiên bản: Territory Trend, Titanium, Titanium X và phiên bản cao cấp Platinum 1.5L AT với đèn định vị toàn dải & mâm 19 inch.",
				"Trang bị Camera 360, Ga tự động thích ứng (ACC) hỗ trợ dừng & đi khi ùn tắc, phanh khẩn cấp tự động và cảnh báo điểm mù.",
				"Bảo hành tiêu chuẩn lên đến 5 năm hoặc 150.000 km (áp dụng theo chính sách Ford Việt Nam)."
			],
			faqs: [{
				q: "Ford Territory 2026 tiêu thụ bao nhiêu lít xăng / 100 km?",
				a: "Theo thông số công bố của Ford Việt Nam, mức tiêu thụ nhiên liệu chu trình tổ hợp của Ford Territory 1.5L EcoBoost đạt khoảng 7,40 L/100 km."
			}, {
				q: "Phiên bản Ford Territory Platinum có gì nổi bật?",
				a: "Territory Platinum sở hữu dải đèn định vị toàn dải, chữ nổi trên nắp capo, ốp bậc cửa phát sáng, vành hợp kim 19 inch, ghế da thông gió và dàn âm thanh 10 loa cao cấp."
			}]
		},
		"ford-transit": {
			title: "Bảng Giá Xe Ford Transit Mới 16 - 18 Chỗ | Trend, Premium, Premium+",
			h1: "Ford Transit Mới (16 – 18 Chỗ)",
			badge: "Xe Thương Mại Dẫn Đầu Phân Khúc",
			desc: "Báo giá xe khách Ford Transit Hoàn Toàn Mới (Trend 16 chỗ, Premium 16 chỗ, Premium+ 18 chỗ) động cơ 2.3L 171 PS, màn hình đôi 12.3 inch tại Đoan Đoan Ford Long An.",
			intro: "Ford Transit Hoàn Toàn Mới là bước nhảy vọt cho doanh nghiệp vận tải hành khách với động cơ 2.3L Turbo Diesel (171 PS / 425 Nm), tùy chọn 16 chỗ và 18 chỗ rộng rãi, cửa trượt tích hợp bậc bước chân điện và màn hình đôi 12.3 inch.",
			highlights: [
				"3 phiên bản tối ưu kinh doanh: Transit Trend 16 chỗ, Transit Premium 16 chỗ và Transit Premium+ 18 chỗ (lốp sau đôi).",
				"Tiện nghi cao cấp: Cửa trượt điện & bậc bước chân điện, màn hình đôi 12.3 inch kết nối Apple CarPlay/Android Auto không dây, cổng sạc USB từng hàng ghế.",
				"Hỗ trợ giải pháp quản lý đội xe Upfleet và dịch vụ cứu hộ Ford 24/7 giúp tối ưu thời gian khai thác."
			],
			faqs: [{
				q: "Ford Transit Mới có mấy phiên bản và bao nhiêu chỗ ngồi?",
				a: "Ford Transit Hoàn Toàn Mới có 3 phiên bản: Transit Trend 16 chỗ, Transit Premium 16 chỗ (nóc cao, khoang rộng) và Transit Premium+ 18 chỗ."
			}, {
				q: "Lịch bảo dưỡng định kỳ của Ford Transit Mới là bao lâu?",
				a: "Định kỳ bảo dưỡng cho Ford Transit Mới là mỗi 10.000 km hoặc 6 tháng tùy điều kiện nào đến trước, giúp doanh nghiệp tiết kiệm tối đa chi phí vận hành."
			}]
		},
		"ford-mustang-mach-e": {
			title: "Ford Mustang Mach-E Premium AWD | Xe Điện e-SUV Chính Hãng",
			h1: "Ford Mustang Mach-E",
			badge: "e-SUV Thuần Điện Hiệu Năng Cao",
			desc: "Thông số kỹ thuật và tư vấn đặt xe điện Ford Mustang Mach-E Premium AWD công suất 395 PS, pin 88 kWh chạy 550 km (WLTP), 10 loa B&O tại Đoan Đoan Ford Long An.",
			intro: "Ford Mustang Mach-E kết hợp DNA thể thao huyền thoại của Mustang với công nghệ xe điện tiên tiến: dẫn động 4 bánh toàn thời gian AWD (395 PS / 676 Nm), phạm vi di chuyển 550 km mỗi lần sạc (WLTP), màn hình 15.5 inch và trần kính toàn cảnh.",
			highlights: [
				"Động cơ điện kép AWD đạt 395 PS / 676 Nm, pin khả dụng 88 kWh cho quãng đường di chuyển 550 km (chuẩn WLTP).",
				"Nội thất tương lai với màn hình cảm ứng 15.5 inch SYNC 4A, đồng hồ 10.2 inch, 10 loa B&O, mở cửa điện một chạm E-Latch và cốp trước tiện dụng.",
				"Hỗ trợ giải pháp sạc linh hoạt tại nhà (bộ sạc treo tường & sạc di động) và mạng lưới trạm sạc tại Đại lý Ford."
			],
			faqs: [{
				q: "Ford Mustang Mach-E chạy được bao nhiêu km cho một lần sạc đầy?",
				a: "Với dung lượng pin khả dụng 88 kWh, Ford Mustang Mach-E Premium AWD có quãng đường di chuyển ước tính lên tới 550 km mỗi lần sạc đầy theo tiêu chuẩn WLTP."
			}, {
				q: "Mustang Mach-E sạc điện bằng chuẩn nào và sạc ở đâu?",
				a: "Xe sử dụng cổng sạc chuẩn CCS2, hỗ trợ sạc tại nhà qua bộ sạc treo tường/sạc di động và sạc nhanh tại hệ thống Đại lý Ford cũng như trạm sạc công cộng đối tác."
			}]
		},
		"tat-ca": {
			title: "Bảng Giá Tất Cả Các Dòng Xe Ford Chính Hãng 2026",
			h1: "Kho Xe Ford Chính Hãng",
			badge: "Đoan Đoan Ford Long An",
			desc: "Xem đầy đủ các dòng xe Ford Ranger, Ranger Raptor, Everest, Territory, Transit và Mustang Mach-E mới nhất tại Đoan Đoan Ford Long An.",
			intro: "Khám phá toàn bộ dải sản phẩm xe Ford thế hệ mới đang được phân phối chính hãng tại Đoan Đoan Ford Long An. Hỗ trợ dự toán lăn bánh, vay trả góp và đăng ký lái thử tận nhà.",
			highlights: [
				"Đầy đủ các dòng xe: Ranger, Ranger Raptor, Everest, Territory, Transit và xe điện Mustang Mach-E.",
				"Tư vấn báo giá minh bạch, hỗ trợ thủ tục vay ngân hàng nhanh gọn.",
				"Showroom chính hãng tại 247C Quốc Lộ 1A, Phường Long An, Tỉnh Tây Ninh."
			],
			faqs: []
		}
	};
	const seo = CATEGORY_SEO[rawCat] || CATEGORY_SEO["tat-ca"];
	const filteredVehicles = rawCat === "tat-ca" ? allVehicles : allVehicles.filter((v) => v?.category === rawCat || v?.subKey === rawCat);
	const formatPrice = (price) => {
		if (!price || isNaN(price) || price <= 0) return "Liên hệ";
		return new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
	};
	const canonicalUrl = `${siteConfig_default.domain}/danh-muc/${rawCat}`;
	const schemaGraph = [{
		"@type": "BreadcrumbList",
		"itemListElement": [{
			"@type": "ListItem",
			"position": 1,
			"name": "Trang chủ",
			"item": `${siteConfig_default.domain}/`
		}, {
			"@type": "ListItem",
			"position": 2,
			"name": seo.h1,
			"item": canonicalUrl
		}]
	}];
	if (seo.faqs && seo.faqs.length > 0) schemaGraph.push({
		"@type": "FAQPage",
		"mainEntity": seo.faqs.map((item) => ({
			"@type": "Question",
			"name": item.q,
			"acceptedAnswer": {
				"@type": "Answer",
				"text": item.a
			}
		}))
	});
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${seo.title} | ${siteConfig_default.brandName}`,
		"description": seo.desc,
		"canonicalUrl": canonicalUrl
	}, { "default": ($$result) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify({
		"@context": "https://schema.org",
		"@graph": schemaGraph
	}))}<\/script>${maybeRenderHead($$result)}<main class="bg-white min-h-screen"><!-- 1. HERO GIỚI THIỆU CHUYÊN TRANG GỌN GÀNG --><section class="bg-gradient-to-r from-[#00095B] via-[#001489] to-[#002855] text-white py-6 sm:py-8 px-4"><div class="container mx-auto max-w-[1400px]"><nav class="text-xs text-sky-200/90 mb-2 flex items-center gap-2"><a href="/" class="hover:text-white transition">Trang chủ</a><span>/</span><span class="text-white font-semibold">${seo.h1}</span></nav><div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5"><div class="max-w-3xl"><h1 class="text-2xl sm:text-3xl font-black tracking-tight mb-2">${seo.h1}</h1><p class="text-slate-200 text-xs sm:text-sm leading-relaxed">${seo.intro}</p></div><div class="flex flex-wrap items-center gap-2.5 shrink-0"><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="bg-white text-[#00095B] hover:bg-slate-100 font-extrabold px-5 py-2.5 rounded-full text-xs sm:text-sm transition shadow">📞 ${siteConfig_default.hotlineDisplay}</a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm transition">💬 Zalo Báo Giá</a><a href="/tinh-lan-banh" class="border border-white/50 hover:bg-white/10 text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm transition">🧮 Lăn Bánh</a></div></div></div></section><!-- 2. DANH SÁCH PHIÊN BẢN --><section class="container mx-auto max-w-[1400px] px-4 py-8"><div class="flex flex-wrap items-end justify-between gap-3 mb-8"><div><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Các Phiên Bản Phân Phối</p><h2 class="text-2xl sm:text-3xl font-black text-[#00095B]">Danh Sách Phiên Bản ${seo.h1}</h2></div><span class="text-xs font-bold bg-slate-100 text-[#00095B] px-3.5 py-1.5 rounded-full">${filteredVehicles.length} phiên bản</span></div>${filteredVehicles.length > 0 ? renderTemplate`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${filteredVehicles.map((v) => renderTemplate`<article class="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:border-[#00095B]/40 transition flex flex-col"><a${addAttribute(`/san-pham/${v.slug}`, "href")} class="block aspect-[16/10] bg-slate-100 overflow-hidden relative"><img${addAttribute(v.images?.[0] || "/og-logo.jpg", "src")}${addAttribute(v.name, "alt")} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="w-full h-full object-contain p-2 hover:scale-105 transition duration-500"><div class="hidden w-full h-full items-center justify-center flex-col bg-slate-100 text-[#00095B] p-6 text-center"><span class="bg-[#00095B] text-white font-black italic px-3.5 py-0.5 rounded-full text-xs mb-2">Ford</span><span class="font-extrabold text-base">${v.name}</span></div></a><div class="p-6 flex flex-col flex-1 justify-between"><div><h3 class="text-xl font-black text-[#00095B] mb-2"><a${addAttribute(`/san-pham/${v.slug}`, "href")} class="hover:text-[#0068D0] transition">${v.name}</a></h3><p class="text-sm text-slate-600 line-clamp-3 mb-3 leading-relaxed">${v.summary}</p>${Array.isArray(v.colors) && v.colors.length > 0 && renderTemplate`<div class="flex items-center gap-1.5 mb-3"><span class="text-[11px] text-slate-500 mr-1">Màu sắc:</span>${v.colors.map((c) => renderTemplate`<span${addAttribute(c.name, "title")} class="w-4 h-4 rounded-full border border-slate-300 shadow-sm inline-block"${addAttribute(`background-color: ${c.hex};`, "style")}></span>`)}</div>`}</div><div><div class="border-t border-slate-100 pt-4 mb-4"><p class="text-xs text-slate-500">Giá niêm yết</p><p class="text-xl font-black text-[#00095B]">${formatPrice(Number(v.price))}</p>${v.promo && renderTemplate`<p class="text-xs text-[#0068D0] font-semibold mt-1">${v.promo}</p>`}</div><div class="grid grid-cols-2 gap-2.5"><a${addAttribute(`/san-pham/${v.slug}`, "href")} class="text-center bg-[#00095B] hover:bg-[#001489] text-white font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition">Xem Chi Tiết</a><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="text-center border-2 border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition">Nhận Báo Giá</a></div></div></div></article>`)}</div>` : renderTemplate`<div class="bg-slate-50 border border-slate-200 rounded-3xl p-8 text-center"><p class="text-base font-bold text-[#00095B] mb-2">Các phiên bản ${seo.h1} đang được cập nhật thông số chi tiết.</p><p class="text-sm text-slate-600 mb-5">Quý khách vui lòng gọi trực tiếp Hotline/Zalo ${siteConfig_default.hotlineDisplay} để nhận catalogue và bảng giá mới nhất.</p><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="inline-block bg-[#00095B] text-white font-bold px-6 py-3 rounded-full text-sm">📞 Gọi Ngay: ${siteConfig_default.hotlineDisplay}</a></div>`}</section><!-- 3. ĐIỂM NỔI BẬT & CÂU HỎI THƯỜNG GẶP (SEO & AI OVERVIEW) --><section class="bg-slate-50 border-t border-slate-200 py-14 px-4"><div class="container mx-auto max-w-5xl space-y-10"><div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8"><h2 class="text-xl sm:text-2xl font-black text-[#00095B] mb-4">Điểm Nổi Bật Của ${seo.h1} Tại ${siteConfig_default.brandName}</h2><ul class="space-y-3 text-sm sm:text-base text-slate-700">${seo.highlights.map((item) => renderTemplate`<li class="flex items-start gap-2.5"><span class="text-[#0068D0] font-black mt-0.5">✓</span><span>${item}</span></li>`)}</ul></div>${seo.faqs && seo.faqs.length > 0 && renderTemplate`<div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8"><h2 class="text-xl sm:text-2xl font-black text-[#00095B] mb-5">Câu Hỏi Thường Gặp Về ${seo.h1}</h2><div class="space-y-5">${seo.faqs.map((faq, idx) => renderTemplate`<div class="border-b border-slate-100 last:border-0 pb-4 last:pb-0"><h3 class="font-extrabold text-[#00095B] text-base mb-1.5">${idx + 1}. ${faq.q}</h3><p class="text-sm text-slate-600 leading-relaxed">${faq.a}</p></div>`)}</div></div>`}</div></section></main>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/danh-muc/[cat].astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/danh-muc/[cat].astro";
var $$url = "/danh-muc/[cat]";
//#endregion
//#region \0virtual:astro:page:src/pages/danh-muc/[cat]@_@astro
var page = () => _cat__exports;
//#endregion
export { page };
