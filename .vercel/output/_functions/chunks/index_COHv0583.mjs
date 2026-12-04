import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { t as createAstro } from "./astro-global_DQozgHVf.mjs";
//#region src/pages/san-pham/index.astro
var san_pham_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://doanfordlongan.vn");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const catParam = Astro.url.searchParams.get("cat")?.trim();
	if (catParam && catParam !== "all") return Astro.redirect(`/danh-muc/${encodeURIComponent(catParam)}`, 301);
	return Astro.redirect("/danh-muc/xe-tai-chuyen-dung", 301);
}, "/Users/hoangvudl/web-xe-ford/src/pages/san-pham/index.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/san-pham/index.astro";
var $$url = "/san-pham";
//#endregion
//#region \0virtual:astro:page:src/pages/san-pham/index@_@astro
var page = () => san_pham_exports;
//#endregion
export { page };
