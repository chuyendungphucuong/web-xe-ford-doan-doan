import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as allVehicles } from "./vehicles_DhqTfTUO.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const formatPrice = (price) => {
		if (!price || isNaN(price)) return "Liên hệ";
		return new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
	};
	const fordLineup = [
		{
			slug: "ford-ranger",
			name: "Ford Ranger",
			segment: "Bán tải (Pickup)",
			group: "pickup",
			tagline: "Vua bán tải mạnh mẽ với động cơ 2.0L Turbo & 3.0L V6, hộp số tự động 10 cấp.",
			fallbackPrice: 726e6,
			badge: "Vua bán tải",
			image: "/images/ford-ranger.jpg"
		},
		{
			slug: "ford-ranger-raptor",
			name: "Ford Ranger Raptor",
			segment: "Siêu bán tải hiệu năng cao",
			group: "pickup",
			tagline: "Động cơ 3.0L V6 Twin-Turbo 397 PS, treo FOX Live Valve 2.5 inch, 10 loa B&O.",
			fallbackPrice: 1448e6,
			badge: "3.0L V6 EcoBoost",
			image: "/images/ford-ranger-raptor.jpg"
		},
		{
			slug: "ford-everest",
			name: "Ford Everest",
			segment: "SUV 7 chỗ",
			group: "suv",
			tagline: "SUV 7 chỗ đậm chất Mỹ, từ bản Active, Sport đến Platinum+ 2.3L EcoBoost.",
			fallbackPrice: 1129e6,
			badge: "SUV 7 chỗ",
			image: "/images/ford-everest.jpg"
		},
		{
			slug: "ford-territory",
			name: "Ford Territory",
			segment: "SUV 5 chỗ",
			group: "suv",
			tagline: "Thiết kế hiện đại, nội thất rộng rãi hàng đầu cùng cửa sổ trời toàn cảnh.",
			fallbackPrice: 739e6,
			badge: "SUV Đô thị",
			image: "/images/ford-territory.jpg"
		},
		{
			slug: "ford-transit",
			name: "Ford Transit",
			segment: "Thương mại 16–18 chỗ",
			group: "commercial",
			tagline: "Giải pháp vận chuyển hành khách tối ưu với bản 16 chỗ và 18 chỗ hoàn toàn mới.",
			fallbackPrice: 907e6,
			badge: "Xe thương mại",
			image: "/images/ford-transit.jpg"
		},
		{
			slug: "ford-mustang-mach-e",
			name: "Ford Mustang Mach-E",
			segment: "e-SUV thuần điện",
			group: "suv",
			tagline: "Xe điện hiệu năng cao AWD 395 PS, phạm vi 550 km/lần sạc, màn hình 15.5 inch.",
			fallbackPrice: 0,
			badge: "Thuần điện AWD",
			image: "/images/ford-mustang-mach-e.jpg"
		}
	].map((model) => {
		const matched = allVehicles.filter((v) => v?.category === model.slug || v?.subKey === model.slug || (v?.name || "").toLowerCase().includes(model.name.toLowerCase()));
		const validPrices = matched.map((v) => Number(v.price)).filter((p) => p > 0);
		const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : model.fallbackPrice;
		const firstImg = matched[0]?.images?.[0] || model.image;
		return {
			...model,
			displayPrice: minPrice,
			variantCount: matched.length,
			coverImage: firstImg
		};
	});
	const featuredVehicles = allVehicles.slice(0, 8);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${siteConfig_default.brandName} | Bảng Giá Xe Ford & Ưu Đãi Mới Nhất`,
		"description": `${siteConfig_default.brandName} phân phối chính hãng Ford Ranger, Ranger Raptor, Everest, Territory, Transit, Mustang Mach-E tại ${siteConfig_default.address.full}. Hỗ trợ trả góp, lái thử tận nhà. Hotline: ${siteConfig_default.hotlineDisplay}.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="bg-white"><!-- 1. HERO BANNER GỌN GÀNG PHONG CÁCH FORD --><section class="relative bg-gradient-to-r from-[#00095B] via-[#001489] to-[#002855] text-white overflow-hidden"><div class="container mx-auto px-4 max-w-[1400px] py-7 sm:py-9 relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5"><div class="max-w-2xl"><div class="flex items-center gap-2 mb-2"><span class="inline-block bg-white/15 border border-white/25 text-sky-200 text-[11px] font-bold tracking-wider uppercase px-3 py-0.5 rounded-full">${siteConfig_default.brandName} • Chính Hãng</span></div><h1 class="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight mb-2">Khám Phá Các Dòng Xe <span class="text-sky-300">Ford Thế Hệ Mới</span></h1><p class="text-slate-200 text-xs sm:text-sm leading-relaxed">Bảng giá niêm yết, ưu đãi mới nhất và dự toán lăn bánh chuẩn xác cho Ford Ranger, Ranger Raptor, Everest, Territory, Transit và Mustang Mach-E.</p></div><div class="flex flex-wrap items-center gap-2.5 shrink-0"><a href="#dong-xe-ford" class="bg-white text-[#00095B] hover:bg-slate-100 font-extrabold px-5 py-2.5 rounded-full text-xs sm:text-sm transition shadow">Xem Các Dòng Xe</a><a href="/tinh-lan-banh" class="border border-white/60 text-white hover:bg-white hover:text-[#00095B] font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm transition">🧮 Tính Lăn Bánh</a><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm transition">📞 ${siteConfig_default.hotlineDisplay}</a></div></div></section><!-- 2. THANH TIỆN ÍCH NHANH (GIỐNG FORD.COM.VN) --><section class="border-b border-slate-200 bg-slate-50"><div class="container mx-auto px-4 max-w-[1400px] py-4"><div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"><a href="#dong-xe-ford" class="bg-white border border-slate-200 hover:border-[#00095B] rounded-2xl p-4 flex items-center gap-3.5 transition group"><span class="w-11 h-11 rounded-full bg-[#00095B]/10 text-[#00095B] flex items-center justify-center text-xl shrink-0 group-hover:bg-[#00095B] group-hover:text-white transition">🚘</span><div><p class="font-bold text-[#00095B] text-sm">Bảng Giá Xe Ford</p><p class="text-xs text-slate-500">Cập nhật theo phiên bản</p></div></a><a href="/tinh-lan-banh" class="bg-white border border-slate-200 hover:border-[#00095B] rounded-2xl p-4 flex items-center gap-3.5 transition group"><span class="w-11 h-11 rounded-full bg-[#00095B]/10 text-[#00095B] flex items-center justify-center text-xl shrink-0 group-hover:bg-[#00095B] group-hover:text-white transition">🧮</span><div><p class="font-bold text-[#00095B] text-sm">Tính Giá Lăn Bánh</p><p class="text-xs text-slate-500">Dự toán chi phí nhanh</p></div></a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="bg-white border border-slate-200 hover:border-[#00095B] rounded-2xl p-4 flex items-center gap-3.5 transition group"><span class="w-11 h-11 rounded-full bg-[#00095B]/10 text-[#00095B] flex items-center justify-center text-xl shrink-0 group-hover:bg-[#00095B] group-hover:text-white transition">🔑</span><div><p class="font-bold text-[#00095B] text-sm">Đăng Ký Lái Thử</p><p class="text-xs text-slate-500">Hỗ trợ lái thử tận nhà</p></div></a><a href="/lien-he" class="bg-white border border-slate-200 hover:border-[#00095B] rounded-2xl p-4 flex items-center gap-3.5 transition group"><span class="w-11 h-11 rounded-full bg-[#00095B]/10 text-[#00095B] flex items-center justify-center text-xl shrink-0 group-hover:bg-[#00095B] group-hover:text-white transition">📍</span><div><p class="font-bold text-[#00095B] text-sm">Showroom Chính Hãng</p><p class="text-xs text-slate-500">Phường Long An, Tây Ninh</p></div></a></div></div></section><!-- 3. KHÁM PHÁ 5 DÒNG XE FORD --><section id="dong-xe-ford" class="container mx-auto px-4 max-w-[1400px] py-10"><div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"><div><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Dòng Xe Phân Phối</p><h2 class="text-2xl sm:text-4xl font-black text-[#00095B]">Khám Phá Các Dòng Xe Ford</h2></div><!-- Bộ lọc phân khúc --><div class="flex flex-wrap gap-2" id="fordFilterTabs"><button type="button" data-filter="all" class="filter-tab active bg-[#00095B] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition">Tất cả (6)</button><button type="button" data-filter="pickup" class="filter-tab bg-slate-100 text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition">Bán tải</button><button type="button" data-filter="suv" class="filter-tab bg-slate-100 text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition">SUV 5–7 chỗ</button><button type="button" data-filter="commercial" class="filter-tab bg-slate-100 text-slate-700 hover:bg-slate-200 px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition">Thương mại</button></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="fordModelGrid">${fordLineup.map((car) => renderTemplate`<article${addAttribute(car.group, "data-group")} class="ford-model-card bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:border-[#00095B]/40 transition flex flex-col"><a${addAttribute(`/danh-muc/${car.slug}`, "href")} class="relative block bg-slate-100 aspect-[16/10] overflow-hidden"><img${addAttribute(car.coverImage, "src")}${addAttribute(car.name, "alt")} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="w-full h-full object-contain p-2 hover:scale-105 transition duration-500"><div class="hidden w-full h-full items-center justify-center flex-col bg-gradient-to-br from-slate-100 to-slate-200 text-[#00095B] p-6 text-center"><span class="bg-[#00095B] text-white font-black italic px-4 py-1 rounded-full text-sm mb-2">Ford</span><span class="font-black text-xl">${car.name}</span></div><span class="absolute top-3.5 left-3.5 bg-[#00095B] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">${car.badge}</span></a><div class="p-6 flex flex-col flex-1 justify-between"><div><p class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">${car.segment}</p><h3 class="text-2xl font-black text-[#00095B] mb-2"><a${addAttribute(`/danh-muc/${car.slug}`, "href")} class="hover:text-[#0068D0] transition">${car.name}</a></h3><p class="text-sm text-slate-600 leading-relaxed mb-4">${car.tagline}</p></div><div><div class="border-t border-slate-100 pt-4 mb-5"><p class="text-xs text-slate-500">Giá niêm yết từ</p><p class="text-xl font-black text-[#00095B]">${formatPrice(car.displayPrice)}</p>${car.variantCount > 0 && renderTemplate`<p class="text-xs text-[#0068D0] font-semibold mt-0.5">Đang có ${car.variantCount} phiên bản</p>`}</div><div class="grid grid-cols-2 gap-2.5"><a${addAttribute(`/danh-muc/${car.slug}`, "href")} class="text-center bg-[#00095B] hover:bg-[#001489] text-white font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition">Xem Phiên Bản</a><a href="/tinh-lan-banh" class="text-center border-2 border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white font-bold py-2.5 px-4 rounded-full text-xs sm:text-sm transition">Tính Lăn Bánh</a></div></div></div></article>`)}</div></section><!-- 4. DANH SÁCH PHIÊN BẢN CỤ THỂ (TỰ HIỆN KHI ĐÃ NHẬP XE VÀO JSON) -->${featuredVehicles.length > 0 && renderTemplate`<section class="bg-slate-50 border-y border-slate-200 py-14"><div class="container mx-auto max-w-[1400px] px-4"><div class="bg-gradient-to-r from-[#00095B] via-[#001489] to-[#002855] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg"><div class="space-y-3 max-w-2xl"><span class="inline-block bg-white/15 text-sky-200 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full">Xe Đã Qua Sử Dụng & Thu Cũ Đổi Mới</span><h2 class="text-2xl sm:text-4xl font-black leading-tight">Kho Xe Đã Qua Sử Dụng Chính Hãng & Thu Cũ Đổi Mới</h2><p class="text-slate-200 text-sm sm:text-base">Thẩm định minh bạch tận nơi, thủ tục sang tên nhanh gọn, hỗ trợ tất toán ngân hàng và ưu đãi riêng khi đổi sang các dòng xe Ford thế hệ mới.</p></div><div class="flex flex-wrap gap-3 shrink-0"><a href="/xe-da-qua-su-dung" class="bg-white text-[#00095B] hover:bg-sky-100 font-extrabold px-7 py-3.5 rounded-full text-sm transition shadow-md">Xem Xe Cũ & Định Giá →</a></div></div></div></section>`}<!-- 5. LÝ DO CHỌN ĐOAN ĐOAN FORD LONG AN --><section class="container mx-auto px-4 max-w-[1400px] py-16"><div class="text-center max-w-2xl mx-auto mb-12"><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Cam Kết Dịch Vụ</p><h2 class="text-2xl sm:text-4xl font-black text-[#00095B]">Trải Nghiệm Mua Xe Ford Chuẩn Chính Hãng</h2></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><div class="bg-slate-50 border border-slate-200 rounded-3xl p-6"><div class="text-2xl mb-3">💰</div><h3 class="font-extrabold text-[#00095B] text-lg mb-2">Giá Niêm Yết Minh Bạch</h3><p class="text-sm text-slate-600 leading-relaxed">Báo giá rõ ràng theo từng phiên bản, cập nhật đầy đủ ưu đãi tiền mặt và gói phụ kiện chính hãng.</p></div><div class="bg-slate-50 border border-slate-200 rounded-3xl p-6"><div class="text-2xl mb-3">🏦</div><h3 class="font-extrabold text-[#00095B] text-lg mb-2">Hỗ Trợ Trả Góp Đến 80%</h3><p class="text-sm text-slate-600 leading-relaxed">Liên kết trực tiếp các ngân hàng lớn, duyệt hồ sơ nhanh cho cả khách hàng cá nhân và doanh nghiệp.</p></div><div class="bg-slate-50 border border-slate-200 rounded-3xl p-6"><div class="text-2xl mb-3">🚗</div><h3 class="font-extrabold text-[#00095B] text-lg mb-2">Lái Thử &amp; Giao Xe Tận Nhà</h3><p class="text-sm text-slate-600 leading-relaxed">Sẵn xe lái thử tại showroom hoặc mang xe đến tận nhà theo lịch hẹn của quý khách.</p></div><div class="bg-slate-50 border border-slate-200 rounded-3xl p-6"><div class="text-2xl mb-3">🛡️</div><h3 class="font-extrabold text-[#00095B] text-lg mb-2">Bảo Hành Toàn Quốc</h3><p class="text-sm text-slate-600 leading-relaxed">Hưởng trọn chính sách bảo hành 3 năm hoặc 100.000 km tại hệ thống đại lý Ford trên toàn quốc.</p></div></div></section><!-- 6. BANNER SHOWROOM DUY NHẤT & ĐĂNG KÝ TƯ VẤN --><section class="container mx-auto px-4 max-w-[1400px] pb-8"><div class="bg-[#00095B] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"><div class="max-w-2xl"><span class="inline-block bg-white/15 text-sky-200 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">Showroom Chính Hãng</span><h2 class="text-2xl sm:text-3xl font-black mb-3">${siteConfig_default.brandName}</h2><p class="text-slate-200 text-sm sm:text-base mb-2">📍 Địa chỉ: <strong>${siteConfig_default.address.full}</strong></p><p class="text-slate-300 text-sm">Liên hệ trực tiếp để nhận báo giá lăn bánh tốt nhất trong tháng và đặt lịch xem xe thực tế tại Showroom.</p></div><div class="flex flex-wrap gap-3 shrink-0"><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="bg-white text-[#00095B] hover:bg-slate-100 font-extrabold px-6 py-3.5 rounded-full text-sm transition shadow">📞 Gọi ${siteConfig_default.hotlineDisplay}</a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold px-6 py-3.5 rounded-full text-sm transition">💬 Nhắn Zalo Báo Giá</a><a${addAttribute(siteConfig_default.address.mapUrl, "href")} target="_blank" rel="noopener noreferrer" class="border border-white/40 hover:bg-white/10 text-white font-bold px-6 py-3.5 rounded-full text-sm transition">🗺️ Chỉ Đường Maps</a></div></div></section></main><script>
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.ford-model-card');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');

        tabs.forEach((t) => {
          t.classList.remove('bg-[#00095B]', 'text-white');
          t.classList.add('bg-slate-100', 'text-slate-700');
        });
        tab.classList.remove('bg-slate-100', 'text-slate-700');
        tab.classList.add('bg-[#00095B]', 'text-white');

        cards.forEach((card) => {
          const group = card.getAttribute('data-group');
          if (filter === 'all' || group === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  <\/script>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/index.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
