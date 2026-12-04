import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as unescapeHTML, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as createAstro } from "./astro-global_DQozgHVf.mjs";
import { t as posts_default } from "./posts_BYl05krb.mjs";
import { t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/tin-tuc/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://doanfordlongan.vn");
function getStaticPaths() {
	return (Array.isArray(posts_default) ? posts_default.filter((p) => !p?.isHidden) : []).map((post) => ({
		params: { slug: post.slug },
		props: { post }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const posts = Array.isArray(posts_default) ? posts_default.filter((p) => !p?.isHidden) : [];
	const post = Astro.props?.post || posts.find((p) => p.slug === slug);
	if (!post) return Astro.redirect("/404");
	const cleanContent = (post.content || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/<img(?![^>]*\balt=)([^>]*)>/gi, `<img alt="${(post.title || "Đoan Đoan Ford Long An").replace(/"/g, "&quot;")}" loading="lazy"$1>`);
	const related = posts.filter((p) => p.slug !== slug).slice(0, 3);
	function extractPostYouTubeId(url) {
		if (!url || typeof url !== "string") return null;
		const m = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|v\/|e(?:mbed)?\/|.*[?&]v=|shorts\/)|youtu\.be\/)([^"&?\/\s]{11})/i);
		return m ? m[1] : null;
	}
	const postYtId = extractPostYouTubeId(post?.videoUrl || post?.youtubeUrl || "");
	const postImageUrl = post.image ? post.image.startsWith("http") ? post.image : `https://doanfordlongan.vn${post.image}` : "https://doanfordlongan.vn/Logo.png";
	function toIsoDate(rawDate) {
		if (!rawDate || typeof rawDate !== "string") return (/* @__PURE__ */ new Date()).toISOString();
		const dmy = rawDate.trim().match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
		if (dmy) {
			const [_, d, m, y] = dmy;
			return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}T08:00:00+07:00`;
		}
		const parsed = new Date(rawDate);
		return isNaN(parsed.getTime()) ? "2026-11-17T08:00:00+07:00" : parsed.toISOString();
	}
	const isoPublished = toIsoDate(post.date);
	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		"headline": post.title,
		"description": post.excerpt || post.summary || post.title,
		"image": [postImageUrl],
		"datePublished": isoPublished,
		"dateModified": isoPublished,
		"author": {
			"@type": "Person",
			"name": post.author || "Đoan Đoan Ford Long An",
			"url": "https://doanfordlongan.vn/gioi-thieu"
		},
		"publisher": {
			"@type": "Organization",
			"name": "Đoan Đoan Ford Long An",
			"logo": {
				"@type": "ImageObject",
				"url": "https://doanfordlongan.vn/Logo.png"
			}
		},
		"mainEntityOfPage": {
			"@type": "WebPage",
			"@id": `https://doanfordlongan.vn/tin-tuc/${post.slug}`
		}
	};
	const newsBreadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		"itemListElement": [
			{
				"@type": "ListItem",
				"position": 1,
				"name": "Trang chủ",
				"item": "https://doanfordlongan.vn/"
			},
			{
				"@type": "ListItem",
				"position": 2,
				"name": "Kiến thức & Tin tức",
				"item": "https://doanfordlongan.vn/tin-tuc"
			},
			{
				"@type": "ListItem",
				"position": 3,
				"name": post.title,
				"item": `https://doanfordlongan.vn/tin-tuc/${post.slug}`
			}
		]
	};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${post.title} | Kiến thức Đoan Đoan Ford Long An`,
		"description": post.excerpt || post.summary || post.title,
		"image": post.image
	}, { "default": ($$result) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(articleSchema))}<\/script><script type="application/ld+json">${unescapeHTML(JSON.stringify(newsBreadcrumbSchema))}<\/script>${maybeRenderHead($$result)}<main class="container mx-auto px-4 py-8 max-w-7xl"><nav class="text-sm text-gray-500 mb-6"><a href="/" class="hover:text-blue-600">Trang chủ</a> &gt;<a href="/tin-tuc" class="hover:text-blue-600">Kiến thức &amp; Tin tức</a> &gt;<span class="text-gray-900 font-semibold break-words leading-snug">${post.category}</span></nav><div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><article class="lg:col-span-8 bg-white p-6 lg:p-10 rounded-2xl shadow-sm border border-gray-100 space-y-6"><div><span class="inline-block bg-blue-100 text-blue-800 text-xs font-extrabold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">${post.category}</span><h1 class="text-2xl lg:text-4xl font-extrabold text-gray-900 leading-snug mb-4">${post.title}</h1><div class="flex flex-wrap items-center gap-4 text-xs text-gray-500 border-b pb-4"><span>📅 ${post.date}</span><span>✍️ ${post.author}</span>${post.views && renderTemplate`<span>👁️ ${post.views}</span>`}</div></div>${post.image && renderTemplate`<div class="overflow-hidden rounded-xl border border-gray-200"><img${addAttribute(post.image, "src")}${addAttribute(post.title, "alt")} width="800" height="420" fetchpriority="high" decoding="async" class="w-full max-h-[420px] object-cover"></div>`}${post.summary && renderTemplate`<p class="text-base lg:text-lg font-semibold text-slate-700 bg-slate-50 p-4 rounded-xl border-l-4 border-blue-600 leading-relaxed">${post.summary}</p>`}${postYtId && renderTemplate`<div class="my-6 bg-slate-900 rounded-2xl p-4 sm:p-6 text-white shadow-xl"><div class="flex flex-wrap items-center justify-between gap-2 mb-3"><span class="font-bold text-sm sm:text-base flex items-center gap-2"><span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white text-xs">▶</span>🎬 Video Thực Tế Minh Họa Trong Bài Viết</span><a${addAttribute(`https://www.youtube.com/watch?v=${postYtId}`, "href")} target="_blank" rel="noopener noreferrer" class="text-xs text-amber-400 hover:underline">Mở YouTube ↗</a></div><div class="yt-facade relative w-full overflow-hidden rounded-xl bg-black aspect-video cursor-pointer group border border-slate-700 shadow-xl"${addAttribute(postYtId, "data-yt-id")} title="Bấm để phát video thực tế"><img${addAttribute(`https://i.ytimg.com/vi/${postYtId}/hqdefault.jpg`, "src")} alt="Video thực tế Đoan Đoan Ford Long An" loading="lazy" class="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-300"><div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/60"></div><div class="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none"><div class="flex items-center gap-2 bg-slate-950/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-lg shadow-md"><span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span><span class="text-[11px] sm:text-xs font-extrabold text-white tracking-wider uppercase">ĐOAN ĐOAN FORD LONG AN</span></div><div class="bg-red-600/95 text-white text-[11px] sm:text-xs font-black px-3 py-1.5 rounded-lg shadow-md border border-red-400/40 flex items-center gap-1.5"><span>📞 Hotline/Zalo: 0344 600 595</span></div></div><button type="button" aria-label="Phát video" class="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-200 z-10 ring-4 ring-white/25"><svg class="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg></button><div class="absolute bottom-3 left-3.5 right-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 z-10 pointer-events-none"><div class="space-y-0.5 max-w-xl"><p class="text-white font-extrabold text-xs sm:text-sm break-words leading-snug drop-shadow">${post?.title || "Video Thực Tế Đoan Đoan Ford Long An"}</p><p class="text-amber-300 font-bold text-[11px] sm:text-xs break-words leading-snug">Quay thực tế tại xưởng &amp; bãi xe Đoan Đoan Ford • Giao xe toàn quốc</p></div><div class="flex items-center gap-1.5 shrink-0"><span class="text-[11px] text-slate-200 font-medium hidden sm:inline">🎬 Bấm để xem</span><span class="bg-red-600 px-2.5 py-0.5 rounded text-white text-[11px] font-extrabold shadow">YouTube HD</span></div></div></div></div>`}<!-- NỘI DUNG CHI TIẾT BÀI VIẾT (HỖ TRỢ ĐẦY ĐỦ BẢNG BIỂU & HÌNH ẢNH) --><div class="prose max-w-none text-gray-800 leading-relaxed space-y-4 text-base
                 [&amp;_h2]:text-xl [&amp;_h2]:lg:text-2xl [&amp;_h2]:font-extrabold [&amp;_h2]:text-slate-900 [&amp;_h2]:mt-6 [&amp;_h2]:mb-3
                 [&amp;_h3]:text-lg [&amp;_h3]:font-bold [&amp;_h3]:text-blue-900 [&amp;_h3]:mt-5 [&amp;_h3]:mb-2
                 [&amp;_ul]:list-disc [&amp;_ul]:pl-6 [&amp;_ul]:space-y-1.5
                 [&amp;_ol]:list-decimal [&amp;_ol]:pl-6 [&amp;_ol]:space-y-1.5
                 [&amp;_a]:text-blue-600 [&amp;_a]:font-semibold hover:[&amp;_a]:underline
                 [&amp;_img]:max-w-full [&amp;_img]:h-auto [&amp;_img]:rounded-xl [&amp;_img]:my-5 [&amp;_img]:mx-auto [&amp;_img]:border [&amp;_img]:border-gray-200
                 [&amp;_table]:w-full [&amp;_table]:border-collapse [&amp;_table]:my-5 [&amp;_table]:text-sm [&amp;_table]:bg-white [&amp;_table]:shadow-sm [&amp;_table]:rounded-xl [&amp;_table]:overflow-hidden
                 [&amp;_th]:bg-blue-900 [&amp;_th]:text-white [&amp;_th]:font-bold [&amp;_th]:p-3 [&amp;_th]:border [&amp;_th]:border-slate-300 [&amp;_th]:text-left
                 [&amp;_td]:p-3 [&amp;_td]:border [&amp;_td]:border-slate-200 [&amp;_td]:align-top
                 [&amp;_tr:nth-child(even)_td]:bg-slate-50">${unescapeHTML(cleanContent)}</div></article><!-- CỘT PHẢI: TƯ VẤN & BÀI VIẾT LIÊN QUAN --><aside class="lg:col-span-4 space-y-6"><div class="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-2xl shadow-lg space-y-4"><span class="bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider">Hỗ Trợ Trực Tuyến 24/7</span><h2 class="text-xl font-extrabold leading-snug">Cần Tư Vấn Cấu Hình Xe &amp; Thủ Tục Trả Góp?</h2><p class="text-xs sm:text-sm text-blue-100 leading-relaxed">Đội ngũ kỹ sư và chuyên viên Đoan Đoan Ford Long An sẵn sàng hỗ trợ báo giá lăn bánh và hồ sơ ngân hàng lên đến 80% - 85%.</p><div class="space-y-2.5 pt-1"><a href="tel:0344600595" class="block w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-4 rounded-xl text-center transition text-sm shadow">📞 Gọi Hotline: 0344 600 595</a><a href="https://zalo.me/0344600595" target="_blank" rel="noopener noreferrer" class="block w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-center transition text-sm">💬 Nhắn Zalo Nhận Báo Giá</a><a href="/tinh-lan-banh" class="block w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2.5 px-4 rounded-xl text-center transition text-xs sm:text-sm">🧮 Công Cụ Tính Giá Lăn Bánh</a></div></div>${related.length > 0 && renderTemplate`<div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4"><h2 class="text-lg font-extrabold text-gray-900 border-b pb-3">Bài Viết Liên Quan</h2><div class="space-y-4">${related.map((item) => renderTemplate`<a${addAttribute(`/tin-tuc/${item.slug}`, "href")} class="group flex gap-3 items-start">${item.image && renderTemplate`<img${addAttribute(item.image, "src")}${addAttribute(item.title, "alt")} width="80" height="64" loading="lazy" decoding="async" class="w-20 h-16 object-cover rounded-lg border shrink-0">`}<div class="space-y-1"><h3 class="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-blue-600 transition break-words leading-snug">${item.title}</h3><p class="text-[11px] text-gray-400">${item.date}</p></div></a>`)}</div></div>`}</aside></div><!-- === START INLINE YOUTUBE AUTO-EMBED === --><script>
      function initInlineYouTubeEmbeds() {
        document.addEventListener("click", function (e) {
          const facade = e.target.closest && e.target.closest(".yt-facade");
          if (!facade || facade.dataset.loaded === "1") return;
          const vid = facade.getAttribute("data-yt-id");
          if (!vid) return;
          facade.dataset.loaded = "1";
          facade.innerHTML = \`<iframe class="w-full h-full border-0" src="https://www.youtube.com/embed/\${vid}?autoplay=1&rel=0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>\`;
        });

        function getYtId(url) {
          if (!url || typeof url !== "string") return null;
          const m = url.match(/(?:youtube\\.com\\/(?:[^\\/]+\\/.+\\/|v\\/|e(?:mbed)?\\/|.*[?&]v=|shorts\\/)|youtu\\.be\\/)([^"&?\\/\\s]{11})/i);
          return m ? m[1] : null;
        }

        function buildFacadeElement(vid) {
          const pageHeading = document.querySelector("h1")?.textContent?.trim() || "Video Thực Tế Đoan Đoan Ford Long An";
          const wrap = document.createElement("div");
          wrap.className = "my-6 not-prose";
          wrap.innerHTML = \`
            <div class="yt-facade relative w-full overflow-hidden rounded-2xl bg-black aspect-video cursor-pointer group border border-slate-700 shadow-xl" data-yt-id="\${vid}" title="Bấm để xem video">
              <img src="https://i.ytimg.com/vi/\${vid}/hqdefault.jpg" alt="YouTube Video" loading="lazy" class="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-300" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/60"></div>

              <div class="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none">
                <div class="flex items-center gap-2 bg-slate-950/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-lg shadow-md">
                  <span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
                  <span class="text-[11px] sm:text-xs font-extrabold text-white tracking-wider uppercase">ĐOAN ĐOAN FORD LONG AN</span>
                </div>
                <div class="bg-red-600/95 text-white text-[11px] sm:text-xs font-black px-3 py-1.5 rounded-lg shadow-md border border-red-400/40">
                  📞 Hotline/Zalo: 0344 600 595
                </div>
              </div>

              <button type="button" aria-label="Phát video" class="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-200 z-10 ring-4 ring-white/25">
                <svg class="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </button>

              <div class="absolute bottom-3 left-3.5 right-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 z-10 pointer-events-none">
                <div class="space-y-0.5 max-w-xl">
                  <p class="text-white font-extrabold text-xs sm:text-sm break-words leading-snug drop-shadow">\${pageHeading}</p>
                  <p class="text-amber-300 font-bold text-[11px] sm:text-xs">Quay thực tế tại xưởng &amp; bãi xe Đoan Đoan Ford • Hỗ trợ trả góp 85%</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="text-[11px] text-slate-200 font-medium hidden sm:inline">🎬 Bấm để xem</span>
                  <span class="bg-red-600 px-2.5 py-0.5 rounded text-white text-[11px] font-extrabold shadow">YouTube HD</span>
                </div>
              </div>
            </div>
          \`;
          return wrap;
        }

        document.querySelectorAll(".prose a[href*='youtube.com'], .prose a[href*='youtu.be']").forEach(a => {
          const vid = getYtId(a.getAttribute("href"));
          if (!vid || a.dataset.ytProcessed === "1") return;
          a.dataset.ytProcessed = "1";

          const parentP = a.closest("p");
          if (parentP && parentP.textContent.trim() === a.textContent.trim()) {
            parentP.replaceWith(buildFacadeElement(vid));
          } else if (parentP && !parentP.dataset.hasVideoBelow) {
            parentP.dataset.hasVideoBelow = "1";
            parentP.after(buildFacadeElement(vid));
          }
        });

        document.querySelectorAll(".prose p").forEach(p => {
          if (p.children.length === 0) {
            const txt = p.textContent.trim();
            if (/^https?:\\/\\/(?:www\\.)?(?:youtube\\.com|youtu\\.be)\\//i.test(txt)) {
              const vid = getYtId(txt);
              if (vid) p.replaceWith(buildFacadeElement(vid));
            }
          }
        });
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initInlineYouTubeEmbeds);
      } else {
        initInlineYouTubeEmbeds();
      }
      document.addEventListener("astro:page-load", initInlineYouTubeEmbeds);
    <\/script><!-- === END INLINE YOUTUBE AUTO-EMBED === --></main>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/tin-tuc/[slug].astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/tin-tuc/[slug].astro";
var $$url = "/tin-tuc/[slug]";
//#endregion
//#region \0virtual:astro:page:src/pages/tin-tuc/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
