import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "fs";
import path from "path";
//#region src/pages/api/update-menu.js
var update_menu_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
async function POST({ request }) {
	try {
		const { mainMenu } = await request.json();
		if (!mainMenu || !Array.isArray(mainMenu)) return new Response(JSON.stringify({
			success: false,
			message: "Dữ liệu menu không hợp lệ."
		}), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const navFilePath = path.resolve(process.cwd(), "src/data/navigation.json");
		const newNavData = { mainMenu };
		fs.writeFileSync(navFilePath, JSON.stringify(newNavData, null, 2), "utf-8");
		return new Response(JSON.stringify({
			success: true,
			message: "Đã cập nhật và áp dụng Menu thành công!"
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		return new Response(JSON.stringify({
			success: false,
			message: error.message
		}), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
}
//#endregion
//#region \0virtual:astro:page:src/pages/api/update-menu@_@js
var page = () => update_menu_exports;
//#endregion
export { page };
