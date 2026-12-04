import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as allVehicles } from "./vehicles_DhqTfTUO.mjs";
import { t as navigation_default } from "./navigation_BPrli1EE.mjs";
import { t as posts_default } from "./posts_BYl05krb.mjs";
//#region src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
function escapeXml(unsafe) {
	return String(unsafe || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
async function GET({ site }) {
	const baseUrl = site ? site.href.replace(/\/$/, "") : "https://doanfordlongan.vn";
	const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	const urlMap = /* @__PURE__ */ new Map();
	const addUrl = (path, priority, changefreq, lastmod) => {
		if (!path) return;
		const fullUrl = path.startsWith("http") ? path : baseUrl + (path.startsWith("/") ? path : "/" + path);
		if (!urlMap.has(fullUrl)) urlMap.set(fullUrl, {
			loc: fullUrl,
			priority,
			changefreq,
			lastmod: lastmod || today
		});
	};
	addUrl("/", "1.0", "daily", today);
	addUrl("/san-pham", "0.9", "daily", today);
	addUrl("/tin-tuc", "0.8", "daily", today);
	addUrl("/tinh-lan-banh", "0.8", "weekly", today);
	(Array.isArray(navigation_default?.mainMenu) ? navigation_default.mainMenu : []).forEach((item) => {
		if (item?.url && item.url.startsWith("/") && !item.url.includes("#")) addUrl(item.url, "0.8", "weekly", today);
		if (Array.isArray(item?.children)) item.children.forEach((sub) => {
			if (sub?.url && sub.url.startsWith("/") && !sub.url.includes("#")) addUrl(sub.url, "0.8", "weekly", today);
		});
	});
	(Array.isArray(allVehicles) ? allVehicles : []).forEach((v) => {
		if (v && v.slug) addUrl("/san-pham/" + v.slug, "0.9", "weekly", v.updatedAt || today);
	});
	(Array.isArray(posts_default) ? posts_default : []).forEach((p) => {
		if (p && p.slug) {
			let postDate = today;
			if (p.publishedAt && /^\d{4}-\d{2}-\d{2}$/.test(p.publishedAt)) postDate = p.publishedAt;
			addUrl("/tin-tuc/" + p.slug, "0.7", "monthly", postDate);
		}
	});
	let xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
	xml += "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
	for (const item of urlMap.values()) {
		xml += "  <url>\n";
		xml += "    <loc>" + escapeXml(item.loc) + "</loc>\n";
		xml += "    <lastmod>" + escapeXml(item.lastmod) + "</lastmod>\n";
		xml += "    <changefreq>" + item.changefreq + "</changefreq>\n";
		xml += "    <priority>" + item.priority + "</priority>\n";
		xml += "  </url>\n";
	}
	xml += "</urlset>";
	return new Response(xml, {
		status: 200,
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600"
		}
	});
}
//#endregion
//#region \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
//#endregion
export { page };
