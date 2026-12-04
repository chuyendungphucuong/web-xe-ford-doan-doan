import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as unescapeHTML, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as createAstro } from "./astro-global_DQozgHVf.mjs";
import { t as allVehicles } from "./vehicles_DhqTfTUO.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/components/CompareVariants.astro
createAstro("https://doanfordlongan.vn");
var $$CompareVariants = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CompareVariants;
	const { variants = [], currentSlug = "", modelName = "Các Phiên Bản" } = Astro.props;
	const formatPrice = (price) => {
		if (!price || isNaN(price) || price <= 0) return "Liên hệ";
		return new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
	};
	const getThumb = (v) => v?.images && v.images[0] || v?.colors && v.colors[0] && (v.colors[0].images && v.colors[0].images[0] || v.colors[0].image) || "/logo.webp";
	const specKeys = [];
	const variantSpecMaps = variants.map((v) => {
		const map = {};
		const add = (k, val) => {
			const key = String(k || "").trim();
			const value = String(val || "").trim();
			if (!key) return;
			if (!specKeys.includes(key)) specKeys.push(key);
			map[key] = value || "—";
		};
		if (v?.chassisSpecs && typeof v.chassisSpecs === "object") for (const [k, val] of Object.entries(v.chassisSpecs)) add(k, val);
		if (v?.specialSpecs && typeof v.specialSpecs === "object") for (const [k, val] of Object.entries(v.specialSpecs)) add(k, val);
		if (Array.isArray(v?.specs)) {
			for (const item of v.specs) if (item?.label) add(item.label, item.value);
		}
		return map;
	});
	const rows = specKeys.map((key) => ({
		key,
		values: variantSpecMaps.map((m) => m[key] || "—")
	}));
	const compId = "cmp_" + Math.random().toString(36).slice(2, 8);
	return renderTemplate`${variants.length >= 2 && renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(compId, "id")} class="container mx-auto max-w-[1400px] px-4 py-12 border-t border-slate-200"><div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5"><div><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">So Sánh Trực Quan</p><h2 class="text-2xl sm:text-3xl font-black text-[#00095B]">So Sánh Thông Số ${modelName}</h2></div><label class="inline-flex items-center gap-2.5 cursor-pointer select-none bg-slate-100 hover:bg-slate-200/80 px-4 py-2.5 rounded-full transition self-start sm:self-auto"><input type="checkbox" class="cmp-diff-toggle w-4 h-4 accent-[#00095B] cursor-pointer" onchange="window.__updateCmpTable(this)"><span class="text-xs sm:text-sm font-bold text-[#00095B]">Chỉ hiện điểm khác biệt</span><span class="cmp-diff-status text-[11px] font-semibold text-[#0068D0]"></span></label></div><!-- Thanh chọn phiên bản muốn so sánh -->${variants.length > 2 && renderTemplate`<div class="mb-5 bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 sm:p-4"><div class="flex flex-wrap items-center gap-2"><span class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mr-1">Chọn phiên bản so sánh:</span>${variants.map((v, idx) => renderTemplate`<label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#00095B] cursor-pointer select-none text-xs font-bold text-[#00095B] transition shadow-2xs"><input type="checkbox" checked${addAttribute(idx, "data-col-idx")} class="cmp-var-cb w-3.5 h-3.5 accent-[#00095B] cursor-pointer" onchange="window.__updateCmpTable(this)"><span>${v.name}</span></label>`)}</div><p class="cmp-var-hint text-[11px] text-amber-700 font-semibold mt-2 hidden">Vui lòng giữ lại ít nhất 2 phiên bản để so sánh.</p></div>`}<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table class="w-full table-fixed text-left border-collapse min-w-[760px]"><thead><tr class="border-b border-slate-200 bg-slate-50/80"><th class="sticky left-0 z-20 bg-slate-50 p-4 w-44 sm:w-56 text-xs font-extrabold uppercase tracking-wider text-slate-500 border-r border-slate-200">Hạng mục so sánh</th>${variants.map((v, idx) => {
		const isCurrent = v.slug === currentSlug;
		const thumb = getThumb(v);
		return renderTemplate`<th${addAttribute(idx, "data-col")}${addAttribute(`p-4 align-top border-r last:border-r-0 border-slate-200 ${isCurrent ? "bg-sky-50/70" : ""}`, "class")}><a${addAttribute(`/san-pham/${v.slug}`, "href")} class="group block space-y-2"><div class="h-32 sm:h-40 w-full rounded-xl bg-white border border-slate-200/80 overflow-hidden p-2 flex items-center justify-center"><img${addAttribute(thumb, "src")}${addAttribute(v.name, "alt")} class="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition"></div><div>${isCurrent && renderTemplate`<span class="inline-block bg-[#00095B] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full mb-1">Đang xem</span>`}<div class="text-sm font-black text-[#00095B] group-hover:text-[#0068D0] leading-snug">${v.name}</div><div class="text-sm font-black text-[#0068D0] mt-1">${formatPrice(Number(v.price))}</div></div></a></th>`;
	})}</tr></thead><tbody class="divide-y divide-slate-200/80 text-xs sm:text-sm">${rows.map((row) => renderTemplate`<tr class="hover:bg-slate-50/70 transition"><td class="sticky left-0 z-10 bg-white p-3.5 font-bold text-slate-700 border-r border-slate-200">${row.key}</td>${row.values.map((val, idx) => {
		const isCurrent = variants[idx]?.slug === currentSlug;
		return renderTemplate`<td${addAttribute(idx, "data-col")}${addAttribute(`p-3.5 text-slate-700 border-r last:border-r-0 border-slate-200/70 ${isCurrent ? "bg-sky-50/40 font-semibold text-[#00095B]" : ""}`, "class")}>${val}</td>`;
	})}</tr>`)}</tbody></table></div><p class="text-[11px] text-slate-400 mt-2.5 sm:hidden">← Vuốt ngang bảng để xem đầy đủ các phiên bản →</p></section><script>
    if (!window.__updateCmpTable) {
      window.__updateCmpTable = function (el) {
        const sec = el.closest("section");
        if (!sec) return;

        const cbs = Array.from(sec.querySelectorAll(".cmp-var-cb"));
        const hint = sec.querySelector(".cmp-var-hint");

        // Nếu có thanh chọn phiên bản, đảm bảo luôn còn ít nhất 2 bản
        let activeCols = [];
        if (cbs.length > 0) {
          activeCols = cbs
            .filter((cb) => cb.checked)
            .map((cb) => cb.getAttribute("data-col-idx"));

          if (activeCols.length < 2 && el.classList.contains("cmp-var-cb")) {
            el.checked = true;
            if (hint) {
              hint.classList.remove("hidden");
              clearTimeout(hint.__t);
              hint.__t = setTimeout(() => hint.classList.add("hidden"), 2500);
            }
            return;
          }
          if (hint) hint.classList.add("hidden");

          // Ẩn/hiện các cột theo phiên bản đang chọn
          sec.querySelectorAll("[data-col]").forEach((cell) => {
            const colIdx = cell.getAttribute("data-col");
            cell.style.display = activeCols.includes(colIdx) ? "" : "none";
          });
        } else {
          // Trường hợp chỉ có đúng 2 phiên bản
          const ths = sec.querySelectorAll("thead th[data-col]");
          activeCols = Array.from(ths).map((th) => th.getAttribute("data-col"));
        }

        // Lọc "Chỉ hiện điểm khác biệt" dựa trên các cột đang hiển thị
        const onlyDiff = !!sec.querySelector(".cmp-diff-toggle")?.checked;
        const rows = Array.from(sec.querySelectorAll("tbody tr"));
        let hiddenCount = 0;

        rows.forEach((tr) => {
          const vals = activeCols.map((colIdx) => {
            const td = tr.querySelector(\`td[data-col="\${colIdx}"]\`);
            return (td?.textContent || "").toLowerCase().replace(/\\s+/g, " ").trim();
          });
          const nonEmpty = vals.filter((v) => v && v !== "—" && v !== "-");
          const isSame = nonEmpty.length <= 1 || nonEmpty.every((v) => v === nonEmpty[0]);

          if (onlyDiff && isSame) {
            tr.style.display = "none";
            hiddenCount++;
          } else {
            tr.style.display = "";
          }
        });

        const status = sec.querySelector(".cmp-diff-status");
        if (status) {
          if (!onlyDiff) {
            status.textContent = "";
          } else if (hiddenCount > 0) {
            status.textContent = \`(Đã ẩn \${hiddenCount}/\${rows.length} mục giống)\`;
          } else {
            status.textContent = \`(Tất cả \${rows.length} mục đều có điểm khác)\`;
          }
        }
      };
    }
  <\/script>`}`;
}, "/Users/hoangvudl/web-xe-ford/src/components/CompareVariants.astro", void 0);
//#endregion
//#region src/pages/san-pham/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://doanfordlongan.vn");
function getStaticPaths() {
	return allVehicles.map((vehicle) => ({
		params: { slug: vehicle.slug },
		props: { vehicle }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const vehicle = Astro.props?.vehicle || allVehicles.find((v) => v.slug === slug);
	if (!vehicle) return Astro.redirect("/danh-muc/tat-ca");
	const formatPrice = (price) => {
		if (!price || isNaN(price) || price <= 0) return "Liên hệ";
		return new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
	};
	const images = Array.isArray(vehicle?.images) && vehicle.images.length > 0 ? vehicle.images : ["/og-logo.jpg"];
	const currentModelKey = vehicle.subKey || vehicle.subCategory || vehicle.category;
	const sameModelVariants = allVehicles.filter((v) => (v.subKey || v.subCategory || v.category) === currentModelKey);
	const relatedVehicles = allVehicles.filter((v) => v.slug !== vehicle.slug).slice(0, 4);
	const chassisEntries = Object.entries(vehicle?.chassisSpecs || {});
	const specialEntries = Object.entries(vehicle?.specialSpecs || {});
	const faqs = Array.isArray(vehicle?.faqs) ? vehicle.faqs : [];
	const colors = Array.isArray(vehicle?.colors) ? vehicle.colors : [];
	const canonicalUrl = `${siteConfig_default.domain}/san-pham/${vehicle.slug}`;
	const fullImages = images.map((img) => img.startsWith("http") ? img : `${siteConfig_default.domain}${img.startsWith("/") ? "" : "/"}${img}`);
	const schemaGraph = [{
		"@type": "BreadcrumbList",
		"itemListElement": [
			{
				"@type": "ListItem",
				"position": 1,
				"name": "Trang chủ",
				"item": `${siteConfig_default.domain}/`
			},
			{
				"@type": "ListItem",
				"position": 2,
				"name": vehicle.subCategory || "Xe Ford",
				"item": `${siteConfig_default.domain}/danh-muc/${vehicle.category || "tat-ca"}`
			},
			{
				"@type": "ListItem",
				"position": 3,
				"name": vehicle.name,
				"item": canonicalUrl
			}
		]
	}, {
		"@type": "Product",
		"name": vehicle.name,
		"image": fullImages,
		"description": vehicle.summary || vehicle.name,
		"brand": {
			"@type": "Brand",
			"name": "Ford"
		},
		"offers": {
			"@type": "Offer",
			"url": canonicalUrl,
			"priceCurrency": "VND",
			"price": Number(vehicle.price) > 0 ? Number(vehicle.price) : void 0,
			"availability": "https://schema.org/InStock",
			"seller": {
				"@type": "AutoDealer",
				"name": siteConfig_default.brandName,
				"url": siteConfig_default.domain
			}
		}
	}];
	if (faqs.length > 0) schemaGraph.push({
		"@type": "FAQPage",
		"mainEntity": faqs.map((f) => ({
			"@type": "Question",
			"name": f.question,
			"acceptedAnswer": {
				"@type": "Answer",
				"text": f.answer
			}
		}))
	});
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${vehicle.name} | Giá & Thông Số | ${siteConfig_default.brandName}`,
		"description": vehicle.summary || `${vehicle.name} chính hãng tại ${siteConfig_default.brandName}. Hotline/Zalo: ${siteConfig_default.hotlineDisplay}.`,
		"image": images[0],
		"canonicalUrl": canonicalUrl
	}, { "default": ($$result) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify({
		"@context": "https://schema.org",
		"@graph": schemaGraph
	}))}<\/script>${maybeRenderHead($$result)}<main class="bg-white min-h-screen pb-16"><!-- BREADCRUMB --><div class="bg-slate-50 border-b border-slate-200"><div class="container mx-auto max-w-[1400px] px-4 py-3.5 text-xs text-slate-500 flex flex-wrap items-center gap-2"><a href="/" class="hover:text-[#00095B] transition">Trang chủ</a><span>/</span><a${addAttribute(`/danh-muc/${vehicle.category || "tat-ca"}`, "href")} class="hover:text-[#00095B] transition">${vehicle.subCategory || "Các dòng xe Ford"}</a><span>/</span><span class="text-[#00095B] font-bold">${vehicle.name}</span></div></div><!-- 1. KHỐI TỔNG QUAN SẢN PHẨM (ẢNH + GIÁ + CHỌN PHIÊN BẢN + CTA) --><section class="container mx-auto max-w-[1400px] px-4 py-8 sm:py-12"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"><!-- Cột trái: Hình ảnh --><div class="lg:col-span-7 space-y-3 lg:sticky lg:top-24"><div id="mainGalleryBox" class="bg-slate-100 rounded-3xl overflow-hidden aspect-[16/10] border border-slate-200 relative group"><button type="button" id="btnPrevImg" aria-label="Ảnh trước" class="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#00095B] shadow-md flex items-center justify-center text-2xl font-bold transition opacity-90 hover:opacity-100 cursor-pointer">‹</button><button type="button" id="btnNextImg" aria-label="Ảnh tiếp theo" class="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#00095B] shadow-md flex items-center justify-center text-2xl font-bold transition opacity-90 hover:opacity-100 cursor-pointer">›</button><span id="imgCounterBadge" class="absolute bottom-3 right-3 z-10 bg-black/60 text-white text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">1 / 1</span><img id="mainVehicleImg"${addAttribute(images[0], "src")}${addAttribute(vehicle.name, "alt")} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="w-full h-full object-contain p-2"><div class="hidden w-full h-full items-center justify-center flex-col bg-gradient-to-br from-slate-100 to-slate-200 text-[#00095B] p-8 text-center"><span class="bg-[#00095B] text-white font-black italic px-4 py-1 rounded-full text-sm mb-3">Ford</span><span class="font-black text-2xl">${vehicle.name}</span><span class="text-xs text-slate-500 mt-1">Hình ảnh thực tế đang được cập nhật</span></div></div><div id="vehicleThumbsContainer"${addAttribute(JSON.stringify(images), "data-default-images")} class="flex items-center gap-2 overflow-x-auto pb-1.5 scroll-smooth">${images.length > 1 && images.map((img, idx) => renderTemplate`<button type="button"${addAttribute(idx, "data-thumb-idx")}${addAttribute(`thumb-btn aspect-[16/10] rounded-xl overflow-hidden border-2 transition cursor-pointer bg-slate-100 ${idx === 0 ? "border-[#00095B]" : "border-slate-200 hover:border-[#00095B]"}`, "class")}><img${addAttribute(img, "src")}${addAttribute(`${vehicle.name} - Ảnh ${idx + 1}`, "alt")} class="w-full h-full object-contain p-2"></button>`)}</div><!-- 4 Ô Quyền lợi & Cam kết --><div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2"><div class="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex flex-col gap-1"><span class="text-base">🛡️</span><span class="text-xs font-extrabold text-[#00095B] leading-tight">Bảo hành chính hãng</span><span class="text-[11px] text-slate-500">Theo tiêu chuẩn Ford VN</span></div><div class="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex flex-col gap-1"><span class="text-base">🏦</span><span class="text-xs font-extrabold text-[#00095B] leading-tight">Hỗ trợ vay đến 80%</span><span class="text-[11px] text-slate-500">Thủ tục nhanh, lãi ưu đãi</span></div><div class="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex flex-col gap-1"><span class="text-base">🚗</span><span class="text-xs font-extrabold text-[#00095B] leading-tight">Lái thử tận nhà</span><span class="text-[11px] text-slate-500">Trải nghiệm thực tế miễn phí</span></div><div class="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex flex-col gap-1"><span class="text-base">📄</span><span class="text-xs font-extrabold text-[#00095B] leading-tight">Đăng ký &amp; giao xe</span><span class="text-[11px] text-slate-500">Hỗ trợ trọn gói tận nơi</span></div></div></div><!-- Cột phải: Thông tin chính & CTA --><div class="lg:col-span-5 space-y-4"><div><span class="inline-block bg-[#00095B]/10 text-[#00095B] text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">${vehicle.subCategory || "Ford Chính Hãng"}</span><h1 class="text-2xl sm:text-4xl font-black text-[#00095B] leading-tight">${vehicle.name}</h1><p class="text-sm text-slate-600 mt-3 leading-relaxed">${vehicle.summary}</p></div><!-- Khối giá niêm yết --><div class="bg-slate-50 border border-slate-200 rounded-3xl p-6"><p class="text-xs font-bold uppercase tracking-wider text-slate-500">Giá niêm yết</p><p class="text-3xl font-black text-[#00095B] mt-1">${formatPrice(Number(vehicle.price))}</p>${vehicle.promo && renderTemplate`<div class="mt-3 bg-[#0068D0]/10 border border-[#0068D0]/20 text-[#00095B] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-2xl">🎁 ${vehicle.promo}</div>`}</div><!-- Chọn màu ngoại thất -->${colors.length > 0 && renderTemplate`<div><p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">Màu ngoại thất: <strong id="selectedColorName" class="text-[#00095B]">${colors[0].name}</strong></p><div class="flex flex-wrap items-center gap-2.5">${colors.map((c, idx) => renderTemplate`<button type="button"${addAttribute(c.name, "title")}${addAttribute(c.name, "data-color-name")}${addAttribute(c.image || "", "data-color-img")}${addAttribute(JSON.stringify(Array.isArray(c.images) && c.images.length > 0 ? c.images : c.image ? [c.image] : []), "data-color-images")}${addAttribute(`color-swatch-btn w-8 h-8 rounded-full border-2 cursor-pointer transition shadow-sm ${idx === 0 ? "ring-2 ring-[#00095B] ring-offset-2 border-slate-300" : "border-slate-300 hover:scale-110"}`, "class")}${addAttribute(`background-color: ${c.hex};`, "style")}></button>`)}</div></div>`}<!-- Thanh chuyển đổi nhanh giữa các phiên bản cùng dòng xe -->${sameModelVariants.length > 1 && renderTemplate`<div><p class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">Chọn phiên bản ${vehicle.subCategory} khác:</p><div class="flex flex-wrap gap-2">${sameModelVariants.map((item) => {
		const isCurrent = item.slug === vehicle.slug;
		return renderTemplate`<a${addAttribute(`/san-pham/${item.slug}`, "href")}${addAttribute(`px-3.5 py-2 rounded-full text-xs font-bold border transition ${isCurrent ? "bg-[#00095B] text-white border-[#00095B]" : "bg-white text-slate-700 border-slate-300 hover:border-[#00095B] hover:text-[#00095B]"}`, "class")}>${item.name.replace(/^Ford\s+/i, "")}</a>`;
	})}</div></div>`}<!-- Cụm nút hành động --><div class="space-y-3"><a${addAttribute(`tel:${siteConfig_default.hotlineRaw}`, "href")} class="block w-full text-center bg-[#00095B] hover:bg-[#001489] text-white font-extrabold py-3.5 px-6 rounded-full text-base transition shadow-md">📞 Gọi Nhận Báo Giá: ${siteConfig_default.hotlineDisplay}</a><div class="grid grid-cols-2 gap-3"><a${addAttribute(siteConfig_default.zaloUrl, "href")} target="_blank" rel="noopener noreferrer" class="text-center bg-[#0068D0] hover:bg-[#0052A3] text-white font-bold py-3 px-4 rounded-full text-sm transition">💬 Nhắn Zalo</a><a href="/tinh-lan-banh" class="text-center border-2 border-[#00095B] text-[#00095B] hover:bg-[#00095B] hover:text-white font-bold py-3 px-4 rounded-full text-sm transition">🧮 Tính Lăn Bánh</a></div></div><!-- Thông tin 1 Showroom duy nhất --><div class="border-t border-slate-200 pt-4 text-xs text-slate-600 space-y-1.5"><p>📍 <strong>Showroom:</strong> ${siteConfig_default.address.full}</p><p>✓ Hỗ trợ vay trả góp ngân hàng đến 80% • Đăng ký lái thử tận nhà.</p></div></div></div></section><!-- 2. THÔNG SỐ KỸ THUẬT CHI TIẾT -->${(chassisEntries.length > 0 || specialEntries.length > 0) && renderTemplate`<section class="bg-slate-50 border-y border-slate-200 py-14 px-4"><div class="container mx-auto max-w-[1400px]"><div class="mb-8"><p class="text-xs font-extrabold uppercase tracking-widest text-[#0068D0] mb-1">Thông Số Chính Hãng</p><h2 class="text-2xl sm:text-3xl font-black text-[#00095B]">Thông Số Kỹ Thuật ${vehicle.name}</h2></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6">${chassisEntries.length > 0 && renderTemplate`<div class="bg-white border border-slate-200 rounded-3xl overflow-hidden"><div class="bg-[#00095B] text-white px-6 py-4 font-extrabold text-sm uppercase tracking-wider">Động Cơ, Vận Hành &amp; Kích Thước</div><div class="divide-y divide-slate-100 text-sm">${chassisEntries.map(([label, val]) => renderTemplate`<div class="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"><span class="sm:col-span-5 text-slate-500 font-semibold">${label}</span><span class="sm:col-span-7 text-slate-900 font-bold">${String(val)}</span></div>`)}</div></div>`}${specialEntries.length > 0 && renderTemplate`<div class="bg-white border border-slate-200 rounded-3xl overflow-hidden"><div class="bg-[#00095B] text-white px-6 py-4 font-extrabold text-sm uppercase tracking-wider">Trang Bị, Tiện Nghi &amp; An Toàn</div><div class="divide-y divide-slate-100 text-sm">${specialEntries.map(([label, val]) => renderTemplate`<div class="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"><span class="sm:col-span-5 text-slate-500 font-semibold">${label}</span><span class="sm:col-span-7 text-slate-900 font-bold">${String(val)}</span></div>`)}</div></div>`}</div></div></section>`}<!-- 3. BÀI VIẾT ĐÁNH GIÁ & CÂU HỎI THƯỜNG GẶP --><section class="container mx-auto max-w-5xl px-4 py-14 space-y-12">${vehicle.description && renderTemplate`<article class="prose prose-slate max-w-none prose-headings:text-[#00095B] prose-headings:font-black prose-a:text-[#0068D0]"><div>${unescapeHTML(vehicle.description)}</div></article>`}${faqs.length > 0 && renderTemplate`<div class="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8"><h2 class="text-xl sm:text-2xl font-black text-[#00095B] mb-5">Câu Hỏi Thường Gặp Về ${vehicle.name}</h2><div class="space-y-4">${faqs.map((faq, idx) => renderTemplate`<div class="bg-white border border-slate-200 rounded-2xl p-5"><h3 class="font-extrabold text-[#00095B] text-base mb-1.5">${idx + 1}. ${faq.question}</h3><p class="text-sm text-slate-600 leading-relaxed">${faq.answer}</p></div>`)}</div></div>`}</section><!-- 4. CÁC MẪU XE FORD KHÁC -->${relatedVehicles.length > 0 && renderTemplate`<section class="container mx-auto max-w-[1400px] px-4 pt-6"><h2 class="text-2xl font-black text-[#00095B] mb-6">Các Phiên Bản Xe Ford Khác</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">${relatedVehicles.map((rel) => renderTemplate`<a${addAttribute(`/san-pham/${rel.slug}`, "href")} class="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition flex flex-col"><div class="aspect-[16/10] bg-slate-100 overflow-hidden"><img${addAttribute(rel.images?.[0] || "/og-logo.jpg", "src")}${addAttribute(rel.name, "alt")} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" class="w-full h-full object-contain p-2"><div class="hidden w-full h-full items-center justify-center bg-slate-100 text-[#00095B] font-black text-sm p-4 text-center">${rel.name}</div></div><div class="p-4 flex flex-col flex-1 justify-between"><h3 class="font-extrabold text-[#00095B] text-sm mb-2 line-clamp-2">${rel.name}</h3><p class="text-base font-black text-[#00095B]">${formatPrice(Number(rel.price))}</p></div></a>`)}</div></section>`}</main><script>
    const swatchBtns = document.querySelectorAll(".color-swatch-btn");
    const colorNameEl = document.getElementById("selectedColorName");
    const mainImgEl = document.getElementById("mainVehicleImg");
    const mainBoxEl = document.getElementById("mainGalleryBox");
    const thumbsContainer = document.getElementById("vehicleThumbsContainer");
    const btnPrev = document.getElementById("btnPrevImg");
    const btnNext = document.getElementById("btnNextImg");
    const counterBadge = document.getElementById("imgCounterBadge");

    const defaultImages = JSON.parse(thumbsContainer?.getAttribute("data-default-images") || "[]");
    let currentIndex = 0;
    let currentGallery = defaultImages;
    let autoPlayTimer = null;

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (currentGallery.length <= 1) return;
      autoPlayTimer = setInterval(() => {
        setMainImage((currentIndex + 1) % currentGallery.length, false);
      }, 4000);
    }

    function setMainImage(idx, resetTimer = true) {
      if (!currentGallery.length || !mainImgEl) return;
      currentIndex = (idx >= 0 && idx < currentGallery.length) ? idx : 0;
      mainImgEl.src = currentGallery[currentIndex];
      mainImgEl.style.display = "block";
      if (mainImgEl.nextElementSibling) mainImgEl.nextElementSibling.style.display = "none";

      if (counterBadge) {
        counterBadge.textContent = \`\${currentIndex + 1} / \${currentGallery.length}\`;
        counterBadge.style.display = currentGallery.length > 1 ? "inline-block" : "none";
      }
      if (btnPrev) btnPrev.style.display = currentGallery.length > 1 ? "flex" : "none";
      if (btnNext) btnNext.style.display = currentGallery.length > 1 ? "flex" : "none";

      thumbsContainer?.querySelectorAll(".thumb-btn").forEach((btn, i) => {
        if (i === currentIndex) {
          btn.classList.add("border-[#00095B]", "ring-2", "ring-[#00095B]/30", "opacity-100");
          btn.classList.remove("border-slate-200", "opacity-75");
          const thumbBox = btn.parentElement;
          if (thumbBox) {
            const targetLeft = btn.offsetLeft - (thumbBox.clientWidth / 2) + (btn.clientWidth / 2);
            thumbBox.scrollTo({ left: targetLeft, behavior: "smooth" });
          }
        } else {
          btn.classList.remove("border-[#00095B]", "ring-2", "ring-[#00095B]/30", "opacity-100");
          btn.classList.add("border-slate-200", "opacity-75");
        }
      });

      if (resetTimer) startAutoPlay();
    }

    function renderGallery(imgList, keepIndex = true) {
      const validList = Array.isArray(imgList) && imgList.length > 0 ? imgList : defaultImages;
      currentGallery = validList;
      const targetIdx = (keepIndex && currentIndex < currentGallery.length) ? currentIndex : 0;

      if (thumbsContainer) {
        if (currentGallery.length <= 1) {
          thumbsContainer.innerHTML = "";
        } else {
          thumbsContainer.innerHTML = currentGallery.map((url, idx) => \`
            <button
              type="button"
              data-thumb-idx="\${idx}"
              class="thumb-btn w-20 sm:w-24 shrink-0 aspect-[16/10] rounded-xl overflow-hidden border-2 transition cursor-pointer bg-slate-100 \${idx === targetIdx ? "border-[#00095B] ring-2 ring-[#00095B]/30 opacity-100" : "border-slate-200 opacity-75 hover:opacity-100 hover:border-[#00095B]"}"
            >
              <img src="\${url}" alt="Góc chụp \${idx + 1}" class="w-full h-full object-contain p-2" />
            </button>
          \`).join("");

          thumbsContainer.querySelectorAll(".thumb-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              setMainImage(Number(btn.getAttribute("data-thumb-idx") || 0), true);
            });
          });
        }
      }
      setMainImage(targetIdx, true);
    }

    btnPrev?.addEventListener("click", () => {
      if (currentGallery.length <= 1) return;
      setMainImage((currentIndex - 1 + currentGallery.length) % currentGallery.length, true);
    });

    btnNext?.addEventListener("click", () => {
      if (currentGallery.length <= 1) return;
      setMainImage((currentIndex + 1) % currentGallery.length, true);
    });

    mainBoxEl?.addEventListener("mouseenter", stopAutoPlay);
    mainBoxEl?.addEventListener("mouseleave", startAutoPlay);

    if (swatchBtns.length > 0) {
      const firstImgs = JSON.parse(swatchBtns[0].getAttribute("data-color-images") || "[]");
      renderGallery(firstImgs.length > 0 ? firstImgs : defaultImages, false);
    } else {
      renderGallery(defaultImages, false);
    }

    swatchBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-color-name");
        const colorImgs = JSON.parse(btn.getAttribute("data-color-images") || "[]");

        swatchBtns.forEach((b) => b.classList.remove("ring-2", "ring-[#00095B]", "ring-offset-2"));
        btn.classList.add("ring-2", "ring-[#00095B]", "ring-offset-2");

        if (colorNameEl && name) colorNameEl.textContent = name;
        renderGallery(colorImgs, true);
      });
    });
  <\/script>${renderComponent($$result, "CompareVariants", $$CompareVariants, {
		"variants": sameModelVariants,
		"currentSlug": vehicle.slug,
		"modelName": vehicle.subCategory || "Các Phiên Bản"
	})}` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/san-pham/[slug].astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/san-pham/[slug].astro";
var $$url = "/san-pham/[slug]";
//#endregion
//#region \0virtual:astro:page:src/pages/san-pham/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
