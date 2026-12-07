import type { APIRoute } from "astro";
import fs from "node:fs";
import path from "node:path";

function loadAllVehicles() {
  const dir = path.resolve(process.cwd(), "src/data/categories");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  const items: any[] = [];
  for (const file of files) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      if (Array.isArray(parsed)) {
        items.push(...parsed);
      }
    } catch {
      // Bỏ qua file JSON lỗi nếu có
    }
  }
  return items;
}

export const GET: APIRoute = async () => {
  const vehicles = loadAllVehicles();
  return new Response(JSON.stringify({ ok: true, count: vehicles.length, vehicles }), {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
