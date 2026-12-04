import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "node:fs";
import path from "node:path";
//#region src/pages/api/get-data.ts
var get_data_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
function loadAllVehicles() {
	const dir = path.resolve(process.cwd(), "src/data/categories");
	if (!fs.existsSync(dir)) return [];
	const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
	const items = [];
	for (const file of files) try {
		const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
		if (Array.isArray(parsed)) items.push(...parsed);
	} catch {}
	return items;
}
var GET = async () => {
	const vehicles = loadAllVehicles();
	return new Response(JSON.stringify({
		ok: true,
		count: vehicles.length,
		vehicles
	}), {
		status: 200,
		headers: { "Content-Type": "application/json; charset=utf-8" }
	});
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/get-data@_@ts
var page = () => get_data_exports;
//#endregion
export { page };
