import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as posts_default } from "./posts_BYl05krb.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/tin-tuc/index.astro
var tin_tuc_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const categories = [
		"Tất cả",
		"Giá Xe & Ưu Đãi",
		"Đánh Giá & So Sánh",
		"Kinh Nghiệm & Tư Vấn",
		"Tin Thị Trường"
	];
	const sortedPosts = [...posts_default].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Tin Tức & Kiến Thức Xe Ford | ${siteConfig_default.shortName}`,
		"description": "Cập nhật bảng giá xe Ford mới nhất tại Long An, bài viết đánh giá so sánh các phiên bản, kinh nghiệm mua xe trả góp và tin tức thị trường ô tô."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="bg-gradient-to-r from-[#00095B] via-[#001489] to-[#002855] text-white py-12 sm:py-16"><div class="container mx-auto max-w-[1200px] px-4 text-center space-y-3"><span class="inline-block bg-white/15 text-sky-200 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full">Cẩm Nang Ô Tô Ford</span><h1 class="text-3xl sm:text-5xl font-black tracking-tight">Tin Tức &amp; Đánh Giá Xe Ford</h1><p class="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">Bảng giá lăn bánh thực tế, so sánh chuyên sâu các phiên bản, kinh nghiệm trả góp và tin thị trường mới nhất từ ${siteConfig_default.shortName}.</p></div></section><section class="container mx-auto max-w-[1320px] px-4 py-10 sm:py-14"><!-- Thanh nút lọc danh mục --><div class="flex flex-wrap items-center justify-center gap-2.5 mb-10" id="newsCatTabs">${categories.map((cat, idx) => renderTemplate`<button type="button"${addAttribute(cat, "data-cat")}${addAttribute(`news-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${idx === 0 ? "bg-[#00095B] text-white border-[#00095B] shadow-sm" : "bg-white text-slate-700 border-slate-200 hover:border-[#00095B] hover:text-[#00095B]"}`, "class")}>${cat}</button>`)}</div><!-- Danh sách bài viết --><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" id="newsGrid">${sortedPosts.map((post) => renderTemplate`<article${addAttribute(post.category, "data-post-cat")} class="news-card bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"><a${addAttribute(`/tin-tuc/${post.slug}`, "href")} class="block aspect-[16/10] bg-slate-50 overflow-hidden relative p-3"><img${addAttribute(post.image || "/og-logo.jpg", "src")}${addAttribute(post.title, "alt")} loading="lazy" class="w-full h-full object-contain hover:scale-105 transition duration-300"><span class="absolute top-3.5 left-3.5 bg-[#0068D0] text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm">${post.category}</span></a><div class="p-6 flex flex-col flex-1 justify-between space-y-4"><div class="space-y-2.5"><div class="text-xs text-slate-400 font-medium flex items-center gap-2"><span>📅 ${post.date}</span><span>•</span><span>✍️ ${post.author || siteConfig_default.shortName}</span></div><h2 class="text-lg font-black text-[#00095B] leading-snug line-clamp-2"><a${addAttribute(`/tin-tuc/${post.slug}`, "href")} class="hover:text-[#0068D0] transition">${post.title}</a></h2><p class="text-sm text-slate-600 line-clamp-3 leading-relaxed">${post.excerpt || post.summary}</p></div><div class="pt-3 border-t border-slate-100"><a${addAttribute(`/tin-tuc/${post.slug}`, "href")} class="inline-flex items-center gap-1 text-sm font-extrabold text-[#0068D0] hover:text-[#00095B] transition">Đọc chi tiết →</a></div></div></article>`)}</div><p id="newsEmptyMsg" class="hidden text-center text-slate-500 text-sm py-12">Chưa có bài viết nào trong chuyên mục này.</p></section><script>
    (() => {
      const tabs = document.querySelectorAll(".news-tab");
      const cards = document.querySelectorAll(".news-card");
      const emptyMsg = document.getElementById("newsEmptyMsg");

      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          const selected = btn.getAttribute("data-cat");

          tabs.forEach((t) => {
            const active = t === btn;
            t.className = active
              ? "news-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer bg-[#00095B] text-white border-[#00095B] shadow-sm"
              : "news-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer bg-white text-slate-700 border-slate-200 hover:border-[#00095B] hover:text-[#00095B]";
          });

          let visible = 0;
          cards.forEach((card) => {
            const match = selected === "Tất cả" || card.getAttribute("data-post-cat") === selected;
            card.style.display = match ? "" : "none";
            if (match) visible++;
          });

          if (emptyMsg) emptyMsg.classList.toggle("hidden", visible > 0);
        });
      });
    })();
  <\/script>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/tin-tuc/index.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/tin-tuc/index.astro";
var $$url = "/tin-tuc";
//#endregion
//#region \0virtual:astro:page:src/pages/tin-tuc/index@_@astro
var page = () => tin_tuc_exports;
//#endregion
export { page };
