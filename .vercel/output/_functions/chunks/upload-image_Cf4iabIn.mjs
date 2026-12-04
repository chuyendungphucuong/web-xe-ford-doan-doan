import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "fs";
import path from "path";
import sharp from "sharp";
//#region src/pages/api/upload-image.js
var upload_image_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var normalize = (str) => String(str || "ford").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
async function POST({ request }) {
	try {
		const formData = await request.formData();
		const rawFile = formData.get("file") || formData.get("image");
		const prefix = formData.get("prefix") || formData.get("slug") || formData.get("title") || "ford-xe";
		if (!rawFile || typeof rawFile === "string") return new Response(JSON.stringify({ error: "Không tìm thấy file ảnh" }), { status: 400 });
		const buffer = Buffer.from(await rawFile.arrayBuffer());
		const outDir = path.join(process.cwd(), "public", "images");
		if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
		const cleanName = `${normalize(prefix)}-${Date.now().toString().slice(-5)}.webp`;
		const outPath = path.join(outDir, cleanName);
		await sharp(buffer).rotate().resize({
			width: 1200,
			withoutEnlargement: true
		}).webp({ quality: 82 }).toFile(outPath);
		const url = `/images/${cleanName}`;
		return new Response(JSON.stringify({
			success: true,
			url,
			path: url,
			fileName: cleanName
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		return new Response(JSON.stringify({ error: err.message }), { status: 500 });
	}
}
//#endregion
//#region \0virtual:astro:page:src/pages/api/upload-image@_@js
var page = () => upload_image_exports;
//#endregion
export { page };
