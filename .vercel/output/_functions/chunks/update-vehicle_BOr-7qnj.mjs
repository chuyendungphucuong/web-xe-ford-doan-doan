import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "fs";
import path from "path";
//#region src/pages/api/update-vehicle.js
var update_vehicle_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
function resolveTargetCategoryFile(subKey, category, name) {
	const sk = String(subKey || "").toLowerCase().trim();
	const cat = String(category || "").toLowerCase().trim();
	const nm = String(name || "").toLowerCase();
	if (cat === "xe-khach" || sk.includes("khach") || sk.endsWith("-cho") || sk.includes("limousine")) {
		if (sk === "xe-16-29-cho" || /\b(1[6-9]|2[0-9])\s*chỗ/.test(nm)) return "xe-khach-16-cho.json";
		return "xe-khach-29-47-cho.json";
	}
	if (sk === "bon-thuc-pham") return "xe-bon-cam.json";
	if (sk === "bon-nuoc" || sk === "bon-hut-chat-thai") return "xe-bon-chuyen-dung.json";
	if (sk === "xe-cau") return "xe-cau.json";
	if (sk === "cuu-ho" || sk === "xe-cuu-ho-giao-thong") return "xe-cuu-ho.json";
	if (sk === "nang-dau") return "xe-nang-dau.json";
	return "xe-moi-truong-nang.json";
}
async function POST({ request }) {
	try {
		const { slug, name, brand, price, minPrice, promo, customBadges, videoUrl, summary, description, images, colors, chassisSpecs, specialSpecs, subCategory, subKey, category, isFeatured, faqs, upgradeOptions } = await request.json();
		if (!slug) return new Response(JSON.stringify({
			success: false,
			message: "Vui lòng cung cấp mã định danh (slug)."
		}), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const categoriesDir = path.resolve(process.cwd(), "src/data/categories");
		if (!fs.existsSync(categoriesDir)) fs.mkdirSync(categoriesDir, { recursive: true });
		const files = fs.readdirSync(categoriesDir).filter((f) => f.endsWith(".json"));
		let updated = false;
		for (const file of files) {
			const filePath = path.join(categoriesDir, file);
			let vehicles = [];
			try {
				vehicles = JSON.parse(fs.readFileSync(filePath, "utf-8"));
			} catch (e) {
				vehicles = [];
			}
			const index = vehicles.findIndex((v) => v.slug === slug);
			if (index !== -1) {
				if (name !== void 0) vehicles[index].name = name;
				if (brand !== void 0) vehicles[index].brand = brand;
				if (price !== void 0 && price !== "") vehicles[index].price = parseFloat(price);
				if (minPrice !== void 0 && minPrice !== "") vehicles[index].minPrice = parseFloat(minPrice);
				if (promo !== void 0) vehicles[index].promo = promo;
				if (customBadges !== void 0) vehicles[index].customBadges = customBadges;
				if (videoUrl !== void 0) vehicles[index].videoUrl = videoUrl;
				if (summary !== void 0) vehicles[index].summary = summary;
				if (description !== void 0) vehicles[index].description = description;
				if (subCategory !== void 0) vehicles[index].subCategory = subCategory;
				if (subKey !== void 0 && subKey !== "") vehicles[index].subKey = subKey;
				if (category !== void 0 && category !== "") vehicles[index].category = category;
				if (images !== void 0) vehicles[index].images = images;
				if (colors !== void 0) {
					vehicles[index].colors = colors;
					const firstColor = Array.isArray(colors) ? colors.find((c) => c.images && c.images.length > 0 || c.image) : null;
					if (!(Array.isArray(vehicles[index].images) && vehicles[index].images.length > 0) && firstColor) vehicles[index].images = firstColor.images && firstColor.images.length > 0 ? firstColor.images : [firstColor.image];
				}
				if (chassisSpecs !== void 0) vehicles[index].chassisSpecs = chassisSpecs;
				if (specialSpecs !== void 0) vehicles[index].specialSpecs = specialSpecs;
				if (faqs !== void 0) vehicles[index].faqs = faqs;
				if (upgradeOptions !== void 0) vehicles[index].upgradeOptions = Array.isArray(upgradeOptions) ? upgradeOptions : [];
				if (isFeatured !== void 0) vehicles[index].isFeatured = Boolean(isFeatured);
				fs.writeFileSync(filePath, JSON.stringify(vehicles, null, 2), "utf-8");
				updated = true;
				break;
			}
		}
		if (!updated) {
			const targetFile = resolveTargetCategoryFile(subKey, category, name);
			const targetPath = path.join(categoriesDir, targetFile);
			let vehicles = [];
			if (fs.existsSync(targetPath)) try {
				vehicles = JSON.parse(fs.readFileSync(targetPath, "utf-8"));
			} catch (e) {
				vehicles = [];
			}
			const parsedPrice = price !== void 0 && price !== "" ? parseFloat(price) : 0;
			const newProduct = {
				slug,
				name: name || "",
				brand: brand || "Đoan Đoan Ford",
				price: parsedPrice,
				minPrice: minPrice !== void 0 && minPrice !== "" ? parseFloat(minPrice) : parsedPrice,
				promo: promo || "Tặng 100% Bảo hiểm Thân Vỏ & Miễn phí bảo dưỡng định kỳ 2 năm",
				customBadges: Array.isArray(customBadges) ? customBadges : [],
				videoUrl: videoUrl || "",
				summary: summary || "",
				description: description || "",
				subCategory: subCategory || "Xe Ford",
				subKey: subKey || "xe-tai-chuyen-dung",
				category: category || "xe-tai-chuyen-dung",
				images: Array.isArray(images) ? images : [],
				colors: Array.isArray(colors) ? colors : [],
				showrooms: ["247C Quốc Lộ 1A, Phường Long An, Tỉnh Tây Ninh"],
				chassisSpecs: chassisSpecs || {},
				specialSpecs: specialSpecs || {},
				faqs: Array.isArray(faqs) ? faqs : [],
				upgradeOptions: Array.isArray(upgradeOptions) ? upgradeOptions : [],
				isFeatured: Boolean(isFeatured)
			};
			vehicles.unshift(newProduct);
			fs.writeFileSync(targetPath, JSON.stringify(vehicles, null, 2), "utf-8");
			return new Response(JSON.stringify({
				success: true,
				message: `Đã tạo mới sản phẩm vào nhóm ${targetFile} thành công!`
			}), {
				status: 200,
				headers: { "Content-Type": "application/json" }
			});
		}
		return new Response(JSON.stringify({
			success: true,
			message: "Đã cập nhật thông tin sản phẩm thành công!"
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
//#region \0virtual:astro:page:src/pages/api/update-vehicle@_@js
var page = () => update_vehicle_exports;
//#endregion
export { page };
