import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "node:fs";
import path from "node:path";
//#region src/pages/api/save-vehicles.ts
var save_vehicles_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request }) => {
	try {
		const data = await request.json();
		const filePath = path.resolve("src/data/vehicles.json");
		fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
		return new Response(JSON.stringify({
			success: true,
			message: "Đã lưu dữ liệu thành công!"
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
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/save-vehicles@_@ts
var page = () => save_vehicles_exports;
//#endregion
export { page };
