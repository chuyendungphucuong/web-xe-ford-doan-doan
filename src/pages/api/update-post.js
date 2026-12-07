import fs from 'fs';
import path from 'path';

export async function POST({ request }) {
  try {
    const data = await request.json();
    const {
      slug,
      title,
      category,
      author,
      excerpt,
      summary,
      faqs,
      image,
      videoUrl,
      date,
      updatedAt,
      content
    } = data;

    if (!slug || !title) {
      return new Response(JSON.stringify({ success: false, message: 'Vui lòng nhập đầy đủ Tiêu đề và Slug bài viết.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const postsFilePath = path.resolve(process.cwd(), 'src/data/posts.json');
    let posts = [];
    if (fs.existsSync(postsFilePath)) {
      posts = JSON.parse(fs.readFileSync(postsFilePath, 'utf-8'));
    }

    const index = posts.findIndex((p) => p.slug === slug);
    const todayIso = new Date().toISOString().slice(0, 10);
    const cleanFaqs = Array.isArray(faqs)
      ? faqs
          .filter((f) => f && (f.q || f.question) && (f.a || f.answer))
          .map((f) => ({
            q: String(f.q || f.question).trim(),
            a: String(f.a || f.answer).trim()
          }))
      : [];

    if (index !== -1) {
      posts[index] = {
        ...posts[index],
        title,
        category: category || posts[index].category || 'Kinh Nghiệm & Tư Vấn',
        author: author || posts[index].author || 'Đoan Đoan Ford Long An',
        excerpt: excerpt !== undefined ? excerpt : (posts[index].excerpt || ''),
        summary: summary !== undefined ? summary : (posts[index].summary || ''),
        faqs: Array.isArray(faqs) ? cleanFaqs : (posts[index].faqs || []),
        image: image || posts[index].image || '/og-logo.jpg',
        videoUrl: videoUrl !== undefined ? videoUrl : (posts[index].videoUrl || ''),
        date: date || posts[index].date || todayIso,
        updatedAt: updatedAt || todayIso,
        content: content !== undefined ? content : posts[index].content
      };
    } else {
      const newPost = {
        slug,
        title,
        category: category || 'Kinh Nghiệm & Tư Vấn',
        date: date || todayIso,
        updatedAt: updatedAt || todayIso,
        author: author || 'Đoan Đoan Ford Long An',
        views: '1 lượt xem',
        excerpt: excerpt || '',
        summary: summary || '',
        faqs: cleanFaqs,
        image: image || '/og-logo.jpg',
        videoUrl: videoUrl || '',
        content: content || ''
      };
      posts.unshift(newPost);
    }

    fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf-8');

    return new Response(JSON.stringify({ success: true, message: 'Đã lưu bài viết chuẩn SEO & AI Overviews thành công!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
