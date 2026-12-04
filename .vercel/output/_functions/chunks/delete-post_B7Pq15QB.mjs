import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "fs";
import path from "path";
//#region src/pages/api/delete-post.js
var delete_post_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
async function POST({ request }) {
	try {
		const { slug } = await request.json();
		if (!slug) return new Response(JSON.stringify({
			success: false,
			message: "Thiếu định danh bài viết (slug)."
		}), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const postsFilePath = path.resolve(process.cwd(), "src/data/posts.json");
		if (!fs.existsSync(postsFilePath)) return new Response(JSON.stringify({
			success: false,
			message: "Không tìm thấy kho dữ liệu bài viết."
		}), {
			status: 404,
			headers: { "Content-Type": "application/json" }
		});
		let posts = JSON.parse(fs.readFileSync(postsFilePath, "utf-8"));
		const postIndex = posts.findIndex((p) => p.slug === slug);
		if (postIndex === -1) return new Response(JSON.stringify({
			success: false,
			message: "Không tìm thấy bài viết cần xóa."
		}), {
			status: 404,
			headers: { "Content-Type": "application/json" }
		});
		const targetPost = posts[postIndex];
		const imagesToDelete = [];
		if (targetPost.image && targetPost.image.startsWith("/images/posts/")) imagesToDelete.push(targetPost.image);
		if (targetPost.content) {
			const imgRegex = /src="(\/images\/posts\/[^"]+)"/g;
			let match;
			while ((match = imgRegex.exec(targetPost.content)) !== null) imagesToDelete.push(match[1]);
		}
		imagesToDelete.forEach((imgPath) => {
			const fullPath = path.resolve(process.cwd(), "public", imgPath.replace(/^\//, ""));
			if (fs.existsSync(fullPath)) try {
				fs.unlinkSync(fullPath);
			} catch (err) {
				console.error("Không thể xóa file ảnh:", fullPath);
			}
		});
		posts.splice(postIndex, 1);
		fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), "utf-8");
		return new Response(JSON.stringify({
			success: true,
			message: "Đã xóa bài viết và dọn dẹp hình ảnh liên quan thành công!"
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
//#region \0virtual:astro:page:src/pages/api/delete-post@_@js
var page = () => delete_post_exports;
//#endregion
export { page };
