import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import fs from "fs";
import path from "path";
//#region src/pages/api/update-post.js
var update_post_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
async function POST({ request }) {
	try {
		const { slug, title, category, author, summary, image, videoUrl, content } = await request.json();
		if (!slug || !title) return new Response(JSON.stringify({
			success: false,
			message: "Vui lòng nhập đầy đủ Tiêu đề và Slug bài viết."
		}), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const postsFilePath = path.resolve(process.cwd(), "src/data/posts.json");
		let posts = [];
		if (fs.existsSync(postsFilePath)) posts = JSON.parse(fs.readFileSync(postsFilePath, "utf-8"));
		const index = posts.findIndex((p) => p.slug === slug);
		const currentDate = (/* @__PURE__ */ new Date()).toLocaleDateString("vi-VN", {
			day: "2-digit",
			month: "long",
			year: "numeric"
		});
		if (index !== -1) posts[index] = {
			...posts[index],
			title,
			category: category || "Kinh Nghiệm Vận Tải & Đầu Tư",
			author: author || "Đoan Đoan Ford Long An",
			summary: summary || "",
			image: image || posts[index].image,
			videoUrl: videoUrl || "",
			content: content || posts[index].content
		};
		else {
			const newPost = {
				slug,
				title,
				category: category || "Kinh Nghiệm Vận Tải & Đầu Tư",
				date: currentDate,
				author: author || "Đoan Đoan Ford Long An",
				views: "1 lượt xem",
				summary: summary || "",
				image: image || "/Logo.png",
				content: content || ""
			};
			posts.unshift(newPost);
		}
		fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), "utf-8");
		return new Response(JSON.stringify({
			success: true,
			message: "Đã lưu bài viết thành công!"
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
//#region \0virtual:astro:page:src/pages/api/update-post@_@js
var page = () => update_post_exports;
//#endregion
export { page };
