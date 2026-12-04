import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/cam-on.astro
var cam_on_exports = /* @__PURE__ */ __exportAll({
	default: () => $$CamOn,
	file: () => $$file,
	url: () => $$url
});
var $$CamOn = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"noindex": true,
		"title": "Gửi Yêu Cầu Thành Công | Đoan Đoan Ford Long An",
		"description": "Cảm ơn quý khách đã gửi thông tin đến Đoan Đoan Ford Long An."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="max-w-2xl mx-auto px-4 py-16 text-center"><div class="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-slate-200 space-y-5"><div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto font-black">✓</div><h1 class="text-2xl sm:text-3xl font-extrabold text-blue-950">Gửi Yêu Cầu Thành Công!</h1><p class="text-slate-600 text-base leading-relaxed">Cảm ơn quý khách đã tin tưởng liên hệ với <strong>ĐOAN ĐOAN FORD LONG AN - ĐẠI LÝ XE FORD CHÍNH HÃNG</strong>.<br>Bộ phận Kinh doanh (<strong>Đoan Đoan Ford Long An - 0344 600 595</strong>) đã nhận được yêu cầu và sẽ liên hệ tư vấn báo giá chi tiết trong vòng <strong>15 phút</strong> tới.</p><div class="flex flex-col sm:flex-row gap-3 justify-center pt-2"><a href="https://zalo.me/0344600595" target="_blank" rel="noopener noreferrer" class="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition shadow">💬 Nhắn Zalo Ngay: 0344 600 595</a><a href="/tinh-lan-banh" class="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3 rounded-xl text-sm transition">🧮 Tự Tính Giá Lăn Bánh & In PDF</a><a href="/" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition">Quay Về Trang Chủ</a></div></div></div><script>
    (function () {
      try {
        if (!sessionStorage.getItem("pc_lead_converted_once")) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "generate_lead_success",
            lead_source: "doanfordlongan_web",
            currency: "VND",
            value: 1000000
          });
          sessionStorage.setItem("pc_lead_converted_once", "1");
        }
      } catch (e) {}
    })();
  <\/script>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/cam-on.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/cam-on.astro";
var $$url = "/cam-on";
//#endregion
//#region \0virtual:astro:page:src/pages/cam-on@_@astro
var page = () => cam_on_exports;
//#endregion
export { page };
