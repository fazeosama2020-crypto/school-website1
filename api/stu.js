// 🔒 غياب الطلاب بالأسماء — مكان مقفل للإدارة فقط
// • البيانات في Firebase تحت /sec/stu/{يوم} — قاعدة Firebase تمنع قراءتها وكتابتها من الخارج ("sec": {".read": false, ".write": false})
// • هذا الخادم وحده يصل إليها بالمفتاح السري FB_SECRET (Firebase ← إعدادات المشروع ← حسابات الخدمة ← أسرار قاعدة البيانات)
// • كلمة مرور الإدارة STU_PASS (تضبط في Vercel ← Settings ← Environment Variables) تُطلب من الإضافة ومن صفحة الموقع
const ROOT = "https://school-faza-default-rtdb.firebaseio.com";
const SITE = ["https://school-website1-sigma.vercel.app"];
const clean = v => { if (Array.isArray(v)) return v.map(clean); if (v && typeof v === "object") { const o = {}; for (const [k, x] of Object.entries(v)) o[String(k).replace(/[.#$\[\]\/]/g, "_").slice(0, 200)] = clean(x); return o; } return typeof v === "string" ? v.slice(0, 300) : v; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
module.exports = async function handler(req, res) {
  const origin = req.headers.origin || "";
  if (SITE.includes(origin) || origin.startsWith("chrome-extension://")) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS"); res.setHeader("Access-Control-Allow-Headers", "Content-Type"); res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const SEC = process.env.FB_SECRET, PASS = process.env.STU_PASS;
  if (!SEC || !PASS) return res.status(200).json({ ok: false, code: "setup", msg: "لم تُضبط FB_SECRET أو STU_PASS في إعدادات Vercel" });
  const b = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  if (String(b.pass || "") !== PASS) { await sleep(1200); return res.status(200).json({ ok: false, code: "pass", msg: "كلمة المرور غير صحيحة" }); }
  try {
    if (b.kind === "ping") return res.status(200).json({ ok: true });
    if (b.kind === "put") { const day = String(b.day || ""); if (!/^\d{4}-\d\d-\d\d$/.test(day) || !b.data || typeof b.data !== "object") return res.status(200).json({ ok: false, msg: "بيانات غير صالحة" });
      const r = await fetch(`${ROOT}/sec/stu/${day}.json?auth=${encodeURIComponent(SEC)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...clean(b.data), at: Date.now() }) });
      return res.status(200).json({ ok: r.ok, code: r.ok ? "" : "fb" + r.status }); }
    if (b.kind === "get") { const from = /^\d{4}-\d\d-\d\d$/.test(b.from || "") ? b.from : "2026-08-01", to = /^\d{4}-\d\d-\d\d$/.test(b.to || "") ? b.to : "2099-12-31";
      const r = await fetch(`${ROOT}/sec/stu.json?auth=${encodeURIComponent(SEC)}&orderBy=${encodeURIComponent('"$key"')}&startAt=${encodeURIComponent(`"${from}"`)}&endAt=${encodeURIComponent(`"${to}"`)}`);
      const v = await r.json(); return res.status(200).json({ ok: r.ok, days: v && typeof v === "object" ? v : {} }); }
    return res.status(200).json({ ok: false, msg: "طلب غير معروف" });
  } catch (e) { return res.status(200).json({ ok: false, msg: e.message }); }
};
