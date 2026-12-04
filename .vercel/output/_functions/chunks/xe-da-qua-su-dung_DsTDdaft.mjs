import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, h as defineScriptVars, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/data/categories/xe-da-qua-su-dung.json
var xe_da_qua_su_dung_default = [{
	"slug": "ford-ranger-wildtrak-2023-luot-mau",
	"name": "Ford Ranger Wildtrak 2.0L 4x4 2023 (Xe Mẫu)",
	"category": "xe-da-qua-su-dung",
	"subCategory": "Xe Đã Qua Sử Dụng",
	"subKey": "xe-da-qua-su-dung",
	"price": 845e6,
	"promo": "Odo 28.000 km • Bảo hành hãng • Bao test toàn quốc",
	"shortDesc": "Xe gia đình đi kỹ, lịch sử bảo dưỡng hãng đầy đủ, cam kết không đâm đụng, không ngập nước, hỗ trợ vay ngân hàng đến 70%.",
	"images": ["/logo.webp"],
	"colors": [],
	"specs": [
		{
			"label": "Năm sản xuất",
			"value": "2023"
		},
		{
			"label": "Số KM đã đi (Odo)",
			"value": "28.000 km"
		},
		{
			"label": "Hộp số",
			"value": "Tự động 10 cấp"
		},
		{
			"label": "Nhiên liệu",
			"value": "Dầu (Diesel)"
		},
		{
			"label": "Cam kết",
			"value": "Không đâm đụng, không ngập nước, chuẩn Odo"
		}
	]
}];
//#endregion
//#region src/pages/xe-da-qua-su-dung.astro
var xe_da_qua_su_dung_exports = /* @__PURE__ */ __exportAll({
	default: () => $$XeDaQuaSuDung,
	file: () => $$file,
	url: () => $$url
});
var $$XeDaQuaSuDung = createComponent(($$result, $$props, $$slots) => {
	const hotline = siteConfig_default.phone || "0344 600 595";
	const hotlineClean = hotline.replace(/\D/g, "");
	const zaloUrl = siteConfig_default.zalo || `https://zalo.me/${hotlineClean}`;
	const formatPrice = (price) => price && price > 0 ? price.toLocaleString("vi-VN") + " VNĐ" : "Liên hệ báo giá";
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Xe Đã Qua Sử Dụng & Thu Cũ Đổi Mới | ${siteConfig_default.shortName}`,
		"description": "Kho xe Ford và các dòng ô tô đã qua sử dụng chính hãng, kiểm định chất lượng 167 điểm. Nhận thu mua xe cũ giá cao, hỗ trợ thu cũ đổi mới."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="bg-gradient-to-r from-[#00095B] via-[#001489] to-[#002855] text-white py-12 sm:py-16"><div class="container mx-auto max-w-[1200px] px-4 text-center space-y-4"><span class="inline-block bg-white/15 text-sky-200 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full">Chính Hãng • Kiểm Định Chất Lượng</span><h1 class="text-3xl sm:text-5xl font-black tracking-tight">Xe Đã Qua Sử Dụng &amp; Thu Cũ Đổi Mới</h1><p class="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">Kho xe lướt tuyển chọn, cam kết không đâm đụng, không ngập nước, bảo hành rõ ràng. Đồng thời nhận thu mua xe cũ giá cao và hỗ trợ đổi lên xe Ford mới.</p><div class="flex flex-wrap justify-center gap-3 pt-2"><a href="#kho-xe-cu" class="bg-white text-[#00095B] hover:bg-sky-100 font-extrabold px-6 py-3 rounded-full text-sm transition">Xem Xe Đang Bán (${xe_da_qua_su_dung_default.length})</a><a href="#dinh-gia-xe-cu" class="bg-[#0068D0] text-white hover:bg-sky-500 font-extrabold px-6 py-3 rounded-full text-sm transition">Định Giá Bán Xe Cũ →</a></div></div></section><section id="kho-xe-cu" class="container mx-auto max-w-[1400px] px-4 py-12 sm:py-16"><div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"><div><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Kho Xe Lướt Tuyển Chọn</p><h2 class="text-2xl sm:text-4xl font-black text-[#00095B]">Xe Đã Qua Sử Dụng Đang Bán</h2></div><a href="#dinh-gia-xe-cu" class="text-sm font-bold text-[#0068D0] hover:underline">Bạn có xe cũ cần bán? Gửi định giá ngay →</a></div>${xe_da_qua_su_dung_default.length > 0 ? renderTemplate`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${xe_da_qua_su_dung_default.map((car) => renderTemplate`<div class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"><a${addAttribute(`/san-pham/${car.slug}`, "href")} class="block aspect-[16/10] bg-slate-100 overflow-hidden relative"><img${addAttribute(car.images && car.images[0] || "/logo.webp", "src")}${addAttribute(car.name, "alt")} class="w-full h-full object-contain p-2 hover:scale-105 transition duration-300"><span class="absolute top-3 left-3 bg-[#00095B] text-white text-[11px] font-extrabold px-3 py-1 rounded-full">Xe Đã Qua Sử Dụng</span></a><div class="p-6 flex flex-col flex-1 justify-between space-y-4"><div class="space-y-2"><a${addAttribute(`/san-pham/${car.slug}`, "href")} class="block text-lg font-black text-[#00095B] hover:text-[#0068D0] transition">${car.name}</a>${car.promo && renderTemplate`<p class="inline-block bg-sky-50 text-[#0068D0] text-xs font-bold px-3 py-1 rounded-lg">${car.promo}</p>`}<p class="text-sm text-slate-600 line-clamp-2">${car.shortDesc}</p></div><div class="pt-3 border-t border-slate-100 space-y-3"><div><span class="block text-[11px] font-bold uppercase text-slate-400">Giá bán tham khảo</span><span class="text-xl font-black text-[#00095B]">${formatPrice(Number(car.price))}</span></div><div class="grid grid-cols-2 gap-2.5"><a${addAttribute(`/san-pham/${car.slug}`, "href")} class="text-center border border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white font-bold py-2.5 rounded-full text-xs transition">Xem Chi Tiết</a><a${addAttribute(zaloUrl, "href")} target="_blank" rel="noopener" class="text-center bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold py-2.5 rounded-full text-xs transition">Hỏi Mua Qua Zalo</a></div></div></div></div>`)}</div>` : renderTemplate`<div class="bg-slate-50 border border-slate-200 rounded-3xl p-10 text-center space-y-3"><p class="text-lg font-black text-[#00095B]">Kho xe lướt đang được cập nhật mẫu mới</p><p class="text-sm text-slate-600">Nhắn Zalo hoặc gọi trực tiếp ${hotline} để nhận danh sách xe cũ vừa về showroom chưa kịp đăng web.</p></div>`}</section><section id="dinh-gia-xe-cu" class="bg-slate-50 border-t border-slate-200 py-14"><div class="container mx-auto max-w-[1200px] px-4"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"><div class="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm"><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Thu Cũ Đổi Mới</p><h2 class="text-2xl font-black text-[#00095B] mb-1">Nhận Định Giá Xe Cũ Nhanh</h2><p class="text-sm text-slate-500 mb-6">Điền nhanh thông tin xe bạn muốn bán hoặc đổi lên xe Ford mới, hệ thống sẽ chuyển thẳng sang Zalo tư vấn để báo giá tốt nhất.</p><form id="tradeInForm" class="space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Hãng &amp; Dòng xe *</label><input type="text" id="tiModel" required placeholder="VD: Ford Ranger XLS, Mazda CX-5..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></div><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Năm sản xuất *</label><input type="number" id="tiYear" required min="2005" max="2026" placeholder="VD: 2022" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></div></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Số KM đã đi (Odo)</label><input type="text" id="tiOdo" placeholder="VD: 35.000 km" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></div><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Nhu cầu của bạn</label><select id="tiNeed" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#00095B]"><option value="Bán đứt xe cũ">Bán đứt xe cũ</option><option value="Thu cũ đổi xe Ford mới">Thu cũ đổi xe Ford mới</option><option value="Cần thẩm định giá tham khảo">Cần thẩm định giá tham khảo</option></select></div></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Số điện thoại / Zalo *</label><input type="tel" id="tiPhone" required placeholder="Nhập số điện thoại liên hệ" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></div><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Khu vực xem xe</label><input type="text" id="tiLocation" placeholder="VD: Long An, TP.HCM, Tiền Giang..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></div></div><div><label class="block text-xs font-bold text-slate-700 mb-1.5">Ghi chú thêm (Tình trạng xe, giá mong muốn...)</label><textarea id="tiNote" rows="2" placeholder="VD: Xe gia đình đi kỹ, bảo dưỡng hãng đầy đủ..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#00095B]"></textarea></div><button type="submit" class="w-full bg-[#00095B] hover:bg-[#001489] text-white font-extrabold py-3.5 rounded-full text-sm transition cursor-pointer shadow-md">Gửi Thông Tin Định Giá Qua Zalo Ngay</button><p id="tiFeedback" class="hidden text-xs text-emerald-700 font-semibold text-center"></p></form></div><div class="lg:col-span-5 space-y-5"><div class="bg-white border border-slate-200 rounded-3xl p-6 space-y-4"><h3 class="text-lg font-black text-[#00095B]">Cam Kết Tại ${siteConfig_default.shortName}</h3><ul class="space-y-3 text-sm text-slate-700"><li class="flex gap-2.5"><span class="text-[#0068D0] font-black">✓</span><span><strong>Định giá sát thị trường:</strong> Không ép giá, ưu đãi thêm khi đổi lên xe Ford mới.</span></li><li class="flex gap-2.5"><span class="text-[#0068D0] font-black">✓</span><span><strong>Xem xe tận nơi:</strong> Hỗ trợ thẩm định trực tiếp tại Long An, TP.HCM và các tỉnh lân cận.</span></li><li class="flex gap-2.5"><span class="text-[#0068D0] font-black">✓</span><span><strong>Thủ tục gọn nhẹ:</strong> Hỗ trợ tất toán ngân hàng (nếu xe đang vay) và công chứng sang tên trọn gói.</span></li><li class="flex gap-2.5"><span class="text-[#0068D0] font-black">✓</span><span><strong>Giải ngân 1 lần:</strong> Chuyển khoản ngay sau khi hoàn tất thủ tục.</span></li></ul></div><div class="bg-[#00095B] text-white rounded-3xl p-6 space-y-3"><p class="text-xs font-extrabold uppercase tracking-wider text-sky-300">Cần Tư Vấn Nhanh?</p><p class="text-sm text-slate-200">Gọi trực tiếp hoặc gửi ảnh đăng kiểm &amp; ảnh xe qua Zalo để nhận báo giá trong 15 phút.</p><div class="flex flex-wrap gap-3 pt-1"><a${addAttribute(`tel:${hotlineClean}`, "href")} class="bg-white text-[#00095B] font-extrabold px-5 py-2.5 rounded-full text-xs hover:bg-sky-100 transition">📞 Gọi ${hotline}</a><a${addAttribute(zaloUrl, "href")} target="_blank" rel="noopener" class="bg-[#0068D0] text-white font-extrabold px-5 py-2.5 rounded-full text-xs hover:bg-sky-500 transition">💬 Nhắn Zalo Gửi Ảnh Xe</a></div></div></div></div></div></section><script>(function(){${defineScriptVars({ zaloUrl })}
    document.getElementById("tradeInForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const model = document.getElementById("tiModel")?.value?.trim() || "";
      const year = document.getElementById("tiYear")?.value?.trim() || "";
      const odo = document.getElementById("tiOdo")?.value?.trim() || "Chưa rõ";
      const need = document.getElementById("tiNeed")?.value || "";
      const phone = document.getElementById("tiPhone")?.value?.trim() || "";
      const loc = document.getElementById("tiLocation")?.value?.trim() || "Chưa rõ";
      const note = document.getElementById("tiNote")?.value?.trim() || "";

      const msg = [
        "YÊU CẦU ĐỊNH GIÁ THU MUA XE CŨ:",
        \`- Xe: \${model} (\${year})\`,
        \`- Odo: \${odo}\`,
        \`- Nhu cầu: \${need}\`,
        \`- Khu vực: \${loc}\`,
        \`- SĐT: \${phone}\`,
        note ? \`- Ghi chú: \${note}\` : ""
      ].filter(Boolean).join("\\n");

      navigator.clipboard?.writeText(msg).catch(() => {});
      const fb = document.getElementById("tiFeedback");
      if (fb) {
        fb.textContent = "✅ Đã sao chép thông tin xe & đang mở Zalo tư vấn (bạn chỉ cần dán và gửi)!";
        fb.classList.remove("hidden");
      }
      window.open(zaloUrl, "_blank");
    });
  })();<\/script>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/xe-da-qua-su-dung.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/xe-da-qua-su-dung.astro";
var $$url = "/xe-da-qua-su-dung";
//#endregion
//#region \0virtual:astro:page:src/pages/xe-da-qua-su-dung@_@astro
var page = () => xe_da_qua_su_dung_exports;
//#endregion
export { page };
