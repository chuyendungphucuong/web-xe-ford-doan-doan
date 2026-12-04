import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "node:fs";
import path from "node:path";
//#region src/pages/api/update-financial.js
var update_financial_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
async function POST({ request }) {
	try {
		const body = await request.json();
		const targetPath = path.resolve(process.cwd(), "src/data/financial-settings.json");
		fs.writeFileSync(targetPath, JSON.stringify(body, null, 2), "utf8");
		return new Response(JSON.stringify({
			success: true,
			message: "Đã cập nhật biểu phí lăn bánh thành công!"
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		return new Response(JSON.stringify({
			success: false,
			error: err.message
		}), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
}
//#endregion
//#region \0virtual:astro:page:src/pages/api/update-financial@_@js
var page = () => update_financial_exports;
//#endregion
export { page };
