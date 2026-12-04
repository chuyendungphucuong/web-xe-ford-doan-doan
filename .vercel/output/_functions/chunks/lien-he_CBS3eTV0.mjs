import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/lien-he.astro
var lien_he_exports = /* @__PURE__ */ __exportAll({
	default: () => $$LienHe,
	file: () => $$file,
	url: () => $$url
});
var $$LienHe = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Liên Hệ & Địa Chỉ Showroom | ${siteConfig_default.brandName}`,
		"description": `Thông tin liên hệ và địa chỉ Showroom ${siteConfig_default.brandName} tại ${siteConfig_default.address.full}. Hotline/Zalo: ${siteConfig_default.hotlineDisplay}.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="container mx-auto px-4 max-w-5xl py-12"><div class="text-center mb-10"><h1 class="text-3xl sm:text-4xl font-black text-[#00095B] mb-3">Liên Hệ ${siteConfig_default.brandName}</h1><p class="text-slate-600 max-w-2xl mx-auto">Đăng ký lái thử, nhận báo giá lăn bánh và ưu đãi xe Ford mới nhất trực tiếp tại Showroom.</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><!-- Thông tin 1 Showroom duy nhất --><div class="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col justify-between"><div><span class="inline-block bg-[#00095B] text-white text-xs font-bold px-3.5 py-1 rounded-full mb-4">SHOWROOM CHÍNH HÃNG</span><h2 class="text-xl font-black text-[#00095B] mb-4">${siteConfig_default.brandName}</h2><div class="space-y-3 text-sm text-slate-700"><p><strong>Địa chỉ:</strong> ${siteConfig_default.address.full}</p><p><strong>Hotline / Zalo:</strong>${" "}<a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="text-[#00095B] font-extrabold hover:underline">${siteConfig_default.hotlineDisplay}</a></p><p><strong>Email:</strong>${" "}<a${addAttribute(`mailto:${siteConfig_default.email}`, "href")} class="text-[#0068D0] hover:underline">${siteConfig_default.email}</a></p><p><strong>Giờ làm việc:</strong> 08:00 – 18:00 (Tất cả các ngày trong tuần)</p></div></div><div class="mt-6 flex flex-col sm:flex-row gap-3"><a${addAttribute(siteConfig_default.address.mapUrl, "href")} target="_blank" rel="noopener noreferrer" class="flex-1 text-center border-2 border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white font-bold py-2.5 px-4 rounded-full text-sm transition">📍 Chỉ Đường Maps</a><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="flex-1 text-center bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold py-2.5 px-4 rounded-full text-sm transition">💬 Chat Zalo Ngay</a></div></div><!-- Khung gọi nhanh / nhận báo giá --><div class="bg-[#00095B] text-white rounded-3xl p-7 flex flex-col justify-center"><h2 class="text-2xl font-black mb-3">Nhận Báo Giá Lăn Bánh Nhanh</h2><p class="text-slate-300 text-sm mb-6 leading-relaxed">Gọi trực tiếp hoặc nhắn Zalo để nhận bảng tính lăn bánh chi tiết, chương trình ưu đãi tháng và lịch lái thử xe Ford Ranger, Everest, Territory, Transit, Explorer.</p><div class="space-y-3"><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="block w-full text-center bg-white text-[#00095B] hover:bg-slate-100 font-extrabold py-3.5 rounded-full text-base transition">📞 Gọi Hotline: ${siteConfig_default.hotlineDisplay}</a><a href="/tinh-lan-banh" class="block w-full text-center border border-white/40 hover:bg-white/10 text-white font-bold py-3 rounded-full text-sm transition">🧮 Tự Tính Giá Lăn Bánh Online</a></div></div></div></main>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/lien-he.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/lien-he.astro";
var $$url = "/lien-he";
//#endregion
//#region \0virtual:astro:page:src/pages/lien-he@_@astro
var page = () => lien_he_exports;
//#endregion
export { page };
