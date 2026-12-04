import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/chinh-sach-bao-mat.astro
var chinh_sach_bao_mat_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ChinhSachBaoMat,
	file: () => $$file,
	url: () => $$url
});
var $$ChinhSachBaoMat = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Chính Sách Bảo Mật Thông Tin | ${siteConfig_default.brandName}`,
		"description": `Cam kết bảo mật thông tin cá nhân, số điện thoại, email và hồ sơ dự toán mua xe Ford của khách hàng tại ${siteConfig_default.brandName}.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="bg-slate-50 min-h-screen py-12 px-4"><div class="container mx-auto max-w-4xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm"><div class="border-b border-slate-200 pb-5 mb-6"><span class="inline-block bg-[#00095B]/10 text-[#00095B] text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">Quy Định &amp; Cam Kết</span><h1 class="text-2xl sm:text-3xl font-black text-[#00095B]">Chính Sách Bảo Mật Thông Tin Khách Hàng</h1><p class="text-xs text-slate-500 mt-2">Đơn vị chủ quản: <strong>${siteConfig_default.brandName}</strong> • Website: <strong>${siteConfig_default.domain.replace(/^https?:\/\//, "")}</strong></p></div><div class="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed"><section><h2 class="text-lg font-extrabold text-[#00095B] mb-2">1. Mục đích thu thập thông tin</h2><p>Khi quý khách để lại thông tin (Họ tên, Số điện thoại/Zalo, Email, dòng xe Ford quan tâm) tại website <strong>${siteConfig_default.domain.replace(/^https?:\/\//, "")}</strong>, chúng tôi chỉ sử dụng dữ liệu này cho các mục đích hợp pháp sau:</p><ul class="list-disc pl-5 mt-2 space-y-1.5"><li>Tư vấn thông số kỹ thuật, gửi bảng báo giá lăn bánh và chương trình ưu đãi xe Ford mới nhất.</li><li>Hỗ trợ đặt lịch lái thử xe tại Showroom hoặc tận nhà theo yêu cầu.</li><li>Hỗ trợ kiểm tra hồ sơ vay trả góp ngân hàng và các thủ tục đăng ký, giao xe.</li></ul></section><section><h2 class="text-lg font-extrabold text-[#00095B] mb-2">2. Cam kết bảo mật tuyệt đối</h2><p><strong>${siteConfig_default.brandName}</strong> cam kết không bán, chia sẻ, trao đổi hoặc tiết lộ thông tin cá nhân của khách hàng cho bất kỳ bên thứ ba nào vì mục đích thương mại. Dữ liệu chỉ được lưu trữ nội bộ để bộ phận tư vấn bán hàng hỗ trợ trực tiếp cho quý khách.</p></section><section><h2 class="text-lg font-extrabold text-[#00095B] mb-2">3. Thời gian lưu trữ &amp; Quyền của khách hàng</h2><p>Thông tin của quý khách được lưu trữ trong suốt quá trình tư vấn, mua xe và chăm sóc hậu mãi. Quý khách có quyền yêu cầu kiểm tra, cập nhật hoặc xóa bỏ hoàn toàn thông tin cá nhân khỏi hệ thống bất kỳ lúc nào bằng cách liên hệ trực tiếp với chúng tôi.</p></section><section class="bg-slate-50 border border-slate-200 rounded-2xl p-5"><h2 class="text-base font-extrabold text-[#00095B] mb-2">4. Thông tin liên hệ đơn vị quản lý</h2><p class="font-bold text-slate-900">${siteConfig_default.shortName}</p><p class="mt-1">Địa chỉ Showroom: <strong>${siteConfig_default.address.full}</strong></p><p class="mt-1">Hotline / Zalo: <a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="font-extrabold text-[#00095B] hover:underline">${siteConfig_default.hotlineDisplay}</a></p><p class="mt-1">Email: <a${addAttribute(`mailto:${siteConfig_default.email}`, "href")} class="text-[#0068D0] hover:underline">${siteConfig_default.email}</a></p></section></div></div></main>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/chinh-sach-bao-mat.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/chinh-sach-bao-mat.astro";
var $$url = "/chinh-sach-bao-mat";
//#endregion
//#region \0virtual:astro:page:src/pages/chinh-sach-bao-mat@_@astro
var page = () => chinh_sach_bao_mat_exports;
//#endregion
export { page };
