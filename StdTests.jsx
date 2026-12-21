// ══════════════════════════════════════════════════════════════════
// 📏 الاختبارات المعيارية — رفع ملف نتائج المدارس (Excel) ← نتيجة كل طالب في حسابه
// ← تحليل المدرسة ومقارنتها بالمدارس الأخرى ومدى التحسن ← تقرير مطبوع / PDF
// قاعدة البيانات:
//   school-std/t/{tid}  = { title, grade, at, by, mno, school, cols, reg, schools, me, rows }
//   school-std/idx/{sid} = { tid: 1 }  (لإظهار التبويب في حساب الطالب)
//   school-std/cfg       = { mno }
// لا تُحفظ في الكود أي أسماء أو أرقام — كل البيانات تُرفع من الموقع
// ══════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo } from "react";

const NODE = "school-std";
const NV = "#0b2545", GD = "#c9a227";
const ar = v => String(v ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const f1 = v => v == null || isNaN(v) ? "—" : ar((Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, ""));
const nn = s => String(s || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
const BANDS = [["متميز", 90, "#15803d"], ["متقدم", 75, "#2563eb"], ["متوسط", 50, "#d97706"], ["دون المتوسط", 0, "#dc2626"]];
const band = v => BANDS.findIndex(b => v >= b[1]);
const colC = v => v == null ? "#94a3b8" : v >= 90 ? "#15803d" : v >= 75 ? "#2563eb" : v >= 50 ? "#d97706" : "#dc2626";
const GR = { "الأول": "1", "الثاني": "2", "الثالث": "3" };

// ── قراءة الملف ──
function parseSheet(XLSX, wb) {
  const ws = wb.Sheets[wb.SheetNames[0]]; const A = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null, raw: true });
  const hi = A.findIndex(r => r && r.some(c => String(c || "").trim() === "اسم الطالب")); if (hi < 0) throw new Error("لم أجد عمود «اسم الطالب» في الملف");
  const H = A[hi].map(c => String(c || "").trim()); const G = (A[hi - 1] || []).map(c => (c == null ? null : String(c).trim())); let cur = "";
  const grp = H.map((_, i) => { if (G[i]) cur = G[i]; return cur; });
  const ix = n => H.findIndex(h => h === n);
  const I = { sch: ix("المدرسة"), mno: ix("الرقم الوزاري"), gr: ix("الصف"), name: ix("اسم الطالب"), id: ix("رقم الهوية") };
  const cols = []; H.forEach((h, i) => { if (/^(ال)?نسبة/.test(h)) { const tot = /إجمال|اجمال|الكلية|المجموع/.test(h); cols.push({ k: "c" + i, i, label: tot ? "الإجمالي" : h.replace(/^(ال)?نسبة\s*/, ""), kind: tot ? "total" : "subj" }); } else if (/^مجال/.test(h)) cols.push({ k: "c" + i, i, label: h.replace(/^مجال\s*/, ""), kind: "dom", subj: String(grp[i] || "").replace(/^مجالات\s*(ال)?/, "") }); });
  cols.forEach(c => { if (c.kind === "subj") c.label = c.label.replace(/^ال/, ""); }); cols.sort((a, b) => (a.kind === "total") - (b.kind === "total"));
  if (!cols.length) throw new Error("لم أجد أعمدة النسب في الملف");
  const rows = []; for (let r = hi + 1; r < A.length; r++) { const x = A[r]; if (!x || !x[I.name]) continue; const v = {}; cols.forEach(c => { const n = +x[c.i]; v[c.k] = isFinite(n) && x[c.i] !== null && x[c.i] !== "" ? Math.round(n * 10) / 10 : null; }); rows.push({ sch: String(x[I.sch] || "").trim(), mno: String(x[I.mno] || "").trim(), gr: String(x[I.gr] || ""), name: String(x[I.name]).trim(), id4: String(x[I.id] || "").replace(/\D/g, "").slice(-4), v }); }
  return { cols: cols.map(({ i, ...c }) => c), rows };
}
function aggregate(P, mno) {
  const { cols, rows } = P; const S = {}; rows.forEach(r => { (S[r.mno] = S[r.mno] || { mno: r.mno, name: r.sch, L: [] }).L.push(r); });
  const mOf = L => Object.fromEntries(cols.map(c => [c.k, (() => { const a = L.map(r => r.v[c.k]).filter(v => v != null); const m = mean(a); return m == null ? null : Math.round(m * 10) / 10; })()]));
  const bOf = (L, k) => { const b = [0, 0, 0, 0]; L.forEach(r => { const v = r.v[k]; if (v != null) b[band(v)]++; }); return b; };
  const tk = (cols.find(c => c.kind === "total") || cols[0]).k;
  const schools = Object.values(S).map(s => ({ mno: s.mno, name: s.name, n: s.L.length, m: mOf(s.L) })).sort((a, b) => (b.m[tk] ?? -1) - (a.m[tk] ?? -1));
  const rank = {}; cols.forEach(c => { const L = schools.filter(s => s.m[c.k] != null).sort((a, b) => b.m[c.k] - a.m[c.k]); const i = L.findIndex(s => s.mno === mno); rank[c.k] = [i + 1, L.length]; });
  const mine = S[mno] ? S[mno].L : [];
  return { tk, reg: { n: rows.length, nSch: schools.length, m: mOf(rows), b: bOf(rows, tk) }, schools, me: { n: mine.length, m: mOf(mine), b: bOf(mine, tk), rank }, mine };
}
function matchRoster(mine, ros, grade) {
  const L = []; Object.entries(obj(ros)).forEach(([ck, r]) => { if (grade && !ck.startsWith(grade + "-")) return; (Array.isArray(r && r.students) ? r.students : Object.values(obj(r && r.students))).forEach(s => s && s.name && L.push({ ck, sid: String(s.id), t: nn(s.name).split(" "), n4: String(s.n4 || "") })); });
  const used = new Set();
  return mine.map(r => { const t = nn(r.name).split(" "); const ok = (s, k) => s.t[0] === t[0] && (k < 2 || s.t[1] === t[1]) && !used.has(s.sid);
    let c = L.filter(s => r.id4 && s.n4 === r.id4 && ok(s, 2)); if (c.length !== 1) c = L.filter(s => r.id4 && s.n4 === r.id4 && ok(s, 1)); if (c.length !== 1) c = L.filter(s => ok(s, 2)); const m = c.length === 1 ? c[0] : null; if (m) used.add(m.sid);
    return { name: r.name, id4: r.id4, v: r.v, ...(m ? { sid: m.sid, ck: m.ck } : {}) }; });
}

const CSS = `
.st{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a;display:grid;gap:14px}
.st-hero{border-radius:24px;padding:20px;color:#fff;background:radial-gradient(60% 120% at 100% 0%,#2563eb88,transparent 60%),linear-gradient(135deg,#0b2545,#13315c 60%,#1e4b8f);box-shadow:0 22px 44px -28px #0b2545}
.st-c{background:#fff;border:1px solid #e6edf5;border-radius:20px;padding:16px;box-shadow:0 12px 26px -22px #0b2545;min-width:0}
.st-c h3{margin:0 0 12px;font-size:16px;font-weight:900;color:#0b2545;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.st-c h3 small{margin-inline-start:auto;color:#64748b;font-size:12px;font-weight:700}
.st-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.st-k>div{background:#fff;border:1px solid #e6edf5;border-radius:18px;padding:12px;text-align:center}.st-k b{display:block;font-size:24px;font-weight:900}.st-k small{font-size:12.5px;font-weight:800;color:#64748b}
.st-b{border:1px solid #cbd5e1;background:#fff;border-radius:12px;padding:8px 14px;font-weight:800;cursor:pointer;font-family:inherit;font-size:14px}.st-b.p{background:#0b2545;color:#fde68a;border-color:#0b2545}.st-b.g{background:#15803d;color:#fff;border-color:#15803d}
.st-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}@media(max-width:820px){.st-g2{grid-template-columns:minmax(0,1fr)}}
.st table{width:100%;border-collapse:collapse;font-size:13.5px}.st th{background:#0b2545;color:#fff;padding:8px;white-space:nowrap}.st td{padding:7px;border-bottom:1px solid #eef2f7;text-align:center}
.st-tag{display:inline-block;border-radius:99px;padding:2px 10px;font-weight:900;font-size:12px;white-space:nowrap}
`;

// ── رسوم SVG (تُستخدم في الصفحة والتقرير المطبوع) ──
function svgPair(items, w = 640) { // items: [{l, a (المدرسة), b (المنطقة)}]
  const rh = 34, H = items.length * rh + 30, x0 = 170, W = w - x0 - 60, sx = v => (v || 0) / 100 * W;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">
  ${[0, 25, 50, 75, 100].map(t => `<line x1="${w - x0 - sx(t)}" x2="${w - x0 - sx(t)}" y1="6" y2="${H - 22}" stroke="#e2e8f0" stroke-dasharray="3 3"/><text x="${w - x0 - sx(t)}" y="${H - 6}" font-size="10" fill="#94a3b8" text-anchor="middle">${ar(t)}٪</text>`).join("")}
  ${items.map((it, i) => { const y = 10 + i * rh; return `<text x="${w - 6}" y="${y + 17}" font-size="13" font-weight="800" fill="#0f172a" text-anchor="end">${it.l}</text>
    <rect x="${w - x0 - sx(it.a)}" y="${y}" width="${sx(it.a)}" height="12" rx="6" fill="${GD}"/><text x="${w - x0 - sx(it.a) - 4}" y="${y + 10}" font-size="11" font-weight="900" fill="#7a5a0c" text-anchor="end">${f1(it.a)}٪</text>
    <rect x="${w - x0 - sx(it.b)}" y="${y + 14}" width="${sx(it.b)}" height="10" rx="5" fill="#94a3b8"/><text x="${w - x0 - sx(it.b) - 4}" y="${y + 23}" font-size="10" fill="#475569" text-anchor="end">${f1(it.b)}٪</text>`; }).join("")}
  </svg>`;
}
function svgRank(schools, mno, tk, w = 640) {
  const n = schools.length, H = 190, bw = Math.max(2, (w - 20) / n), i0 = schools.findIndex(s => s.mno === mno);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">
  ${[50, 75, 100].map(t => `<line x1="10" x2="${w - 10}" y1="${H - 24 - t * 1.4}" y2="${H - 24 - t * 1.4}" stroke="#e2e8f0" stroke-dasharray="3 3"/><text x="${w - 8}" y="${H - 27 - t * 1.4}" font-size="10" fill="#94a3b8" text-anchor="end">${ar(t)}٪</text>`).join("")}
  ${schools.map((s, i) => { const v = s.m[tk] || 0, h = v * 1.4, x = w - 10 - (i + 1) * bw; const me = i === i0; return `<rect x="${x}" y="${H - 24 - h}" width="${Math.max(1, bw - 1)}" height="${h}" fill="${me ? GD : "#cbd5e1"}"${me ? ' stroke="#7a5a0c" stroke-width="1"' : ""}/>`; }).join("")}
  ${i0 >= 0 ? (() => { const x = w - 10 - (i0 + .5) * bw, v = schools[i0].m[tk] || 0; return `<line x1="${x}" x2="${x}" y1="${H - 24 - v * 1.4 - 4}" y2="22" stroke="#7a5a0c" stroke-width="1.5"/><rect x="${Math.min(w - 150, Math.max(4, x - 72))}" y="2" width="144" height="20" rx="10" fill="${NV}"/><text x="${Math.min(w - 78, Math.max(76, x))}" y="16" font-size="11.5" font-weight="900" fill="#fde68a" text-anchor="middle">مدرستنا: ${ar(i0 + 1)} من ${ar(n)}</text>`; })() : ""}
  <text x="${w - 10}" y="${H - 6}" font-size="11" font-weight="800" fill="#15803d" text-anchor="end">الأعلى</text><text x="10" y="${H - 6}" font-size="11" font-weight="800" fill="#b91c1c">الأدنى</text></svg>`;
}
function svgBands(me, reg, w = 640) {
  const tot = a => a.reduce((s, x) => s + x, 0) || 1; const row = (y, a, l) => { let x = w - 120; return `<text x="${w - 6}" y="${y + 20}" font-size="13" font-weight="900" fill="#0f172a" text-anchor="end">${l}</text>` + a.map((c, i) => { const ww = c / tot(a) * (w - 130); x -= ww; return `<rect x="${x}" y="${y}" width="${ww}" height="30" fill="${BANDS[i][2]}"/>${ww > 34 ? `<text x="${x + ww / 2}" y="${y + 20}" font-size="12" font-weight="900" fill="#fff" text-anchor="middle">${ar(Math.round(c / tot(a) * 100))}٪</text>` : ""}`; }).join(""); };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 120" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${row(6, me, "مدرستنا")}${row(44, reg, "كل المدارس")}
  ${BANDS.map((b, i) => `<rect x="${w - 16 - i * 150}" y="96" width="12" height="12" rx="3" fill="${b[2]}"/><text x="${w - 20 - i * 150}" y="106" font-size="11.5" fill="#334155" text-anchor="end">${b[0]} ${b[1] ? `(${ar(b[1])}٪+)` : "(أقل من ٥٠٪)"}</text>`).join("")}</svg>`;
}
function svgHist(vals, w = 640) {
  const B = Array(10).fill(0); vals.forEach(v => { if (v != null) B[Math.min(9, Math.floor(v / 10))]++; }); const mx = Math.max(1, ...B), H = 170, bw = (w - 30) / 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="100%" style="direction:ltr;font-family:Tajawal,Cairo,sans-serif">${B.map((c, i) => { const h = c / mx * (H - 50), x = w - 15 - (i + 1) * bw; return `<rect x="${x + 3}" y="${H - 26 - h}" width="${bw - 6}" height="${h}" rx="6" fill="${colC(i * 10 + 5)}"/>${c ? `<text x="${x + bw / 2}" y="${H - 30 - h}" font-size="12" font-weight="900" fill="#0f172a" text-anchor="middle">${ar(c)}</text>` : ""}<text x="${x + bw / 2}" y="${H - 8}" font-size="10.5" fill="#64748b" text-anchor="middle">${ar(i * 10)}–${ar(i * 10 + 9 + (i === 9))}</text>`; }).join("")}</svg>`;
}
const Svg = ({ html }) => <div style={{ width: "100%" }} dangerouslySetInnerHTML={{ __html: html }} />;

// ── السرد التلقائي لواقع المدرسة ──
function narrative(T, prev) {
  const { cols, me, reg, tk } = T; const subj = cols.filter(c => c.kind === "subj"), dom = cols.filter(c => c.kind === "dom");
  const d = me.m[tk] - reg.m[tk]; const [r, of] = me.rank[tk] || [];
  const strong = dom.map(c => ({ c, d: (me.m[c.k] ?? 0) - (reg.m[c.k] ?? 0) })).sort((a, b) => b.d - a.d);
  const bt = a => a.reduce((s, x) => s + x, 0) || 1;
  const P = [];
  P.push(`شارك من مدرستنا ${ar(me.n)} طالباً في «${T.title}» ضمن ${ar(reg.n)} طالباً من ${ar(reg.nSch)} مدرسة. بلغ متوسط المدرسة الإجمالي ${f1(me.m[tk])}٪ مقابل ${f1(reg.m[tk])}٪ لمتوسط المدارس، أي ${d >= 0 ? "أعلى" : "أدنى"} بفارق ${f1(Math.abs(d))} نقطة، وجاءت المدرسة في المرتبة ${ar(r)} من ${ar(of)}${of ? ` (أعلى من ${ar(Math.round((of - r) / of * 100))}٪ من المدارس)` : ""}.`);
  P.push(subj.map(c => `في ${c.label} بلغ متوسط المدرسة ${f1(me.m[c.k])}٪ (المدارس ${f1(reg.m[c.k])}٪، الترتيب ${ar((me.rank[c.k] || [])[0])})`).join("، و") + ".");
  if (strong.length) P.push(`أبرز نقاط القوة مقارنة بالمدارس: ${strong.filter(x => x.d > 0).slice(0, 2).map(x => `${x.c.label} (+${f1(x.d)})`).join("، ") || "لا يوجد تفوق واضح"}. وأبرز ما يحتاج معالجة: ${strong.slice(-2).reverse().map(x => `${x.c.label} (${f1(me.m[x.c.k])}٪)`).join("، ")}.`);
  P.push(`توزيع المستويات: ${ar(me.b[0])} طالباً متميزاً (${ar(Math.round(me.b[0] / bt(me.b) * 100))}٪)، و${ar(me.b[3])} طالباً دون ٥٠٪ (${ar(Math.round(me.b[3] / bt(me.b) * 100))}٪) مقابل ${ar(Math.round(reg.b[3] / bt(reg.b) * 100))}٪ في المدارس.`);
  if (prev) { const dd = me.m[tk] - prev.me.m[prev.tk]; const dr = (prev.me.rank[prev.tk] || [])[0] - r; P.push(`مقارنة بـ«${prev.title}»: ${dd >= 0 ? "تحسّن" : "تراجع"} المتوسط الإجمالي ${f1(Math.abs(dd))} نقطة، و${dr > 0 ? `تقدّم ترتيب المدرسة ${ar(dr)} مراكز` : dr < 0 ? `تراجع ترتيب المدرسة ${ar(-dr)} مراكز` : "بقي الترتيب كما هو"}.`); }
  else P.push("هذه أول نتيجة معيارية مسجلة لهذا الصف؛ ستُقاس نسبة التحسن تلقائياً عند رفع نتيجة الفترة التالية.");
  return { P, strong, d, r, of };
}
const RECS = d => d.slice(-3).reverse().map(x => `معالجة مجال «${x.c.label}»: خطة علاجية قصيرة بأسئلة مماثلة للاختبار المعياري، ومتابعة أسبوعية لأداء الطلاب فيه.`).concat(["تكثيف التدريب على نمط الأسئلة المعيارية عبر منصة الاختبارات التدريبية في الموقع.", "مجموعات دعم للطلاب دون ٥٠٪، وبرنامج إثرائي للمتميزين للمحافظة على مستواهم.", "مشاركة أولياء الأمور بنتائج أبنائهم وخطة التحسين."]);

function reportHtml(T, prev, api) {
  const { cols, me, reg, tk, schools, rows } = T; const N = narrative(T, prev); const subj = cols.filter(c => c.kind !== "dom"), dom = cols.filter(c => c.kind === "dom");
  const today = (() => { try { return api.hijri(new Date()); } catch { return ""; } })();
  const cls = {}; rows.forEach(r => { if (!r.ck) return; (cls[r.ck] = cls[r.ck] || []).push(r.v[tk]); });
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير ${T.title}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:12mm}*{box-sizing:border-box}body{font-family:Tajawal,Cairo,sans-serif;color:#0f172a;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv{background:linear-gradient(135deg,#0b2545,#13315c 60%,#1e4b8f);color:#fff;border-radius:18px;padding:22px 26px;position:relative;overflow:hidden}.cv h1{margin:10px 0 4px;font-size:30px;font-weight:900}.cv p{margin:0;color:#dbe4f3;font-weight:700}
.hd{display:flex;gap:14px;align-items:center}.hd img{width:70px;height:70px;border-radius:14px;background:#fff;object-fit:contain}.hd div{font-size:13px;font-weight:700;line-height:1.6;color:#dbe4f3}.hd b{color:#fff;font-size:16px}
h2{font-size:18px;font-weight:900;color:#0b2545;margin:18px 0 8px;display:flex;gap:8px;align-items:center}h2:before{content:"";width:7px;height:22px;border-radius:4px;background:${GD}}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}.k div{background:#fff;color:#0f172a;border-radius:14px;padding:10px;text-align:center}.k b{display:block;font-size:22px;font-weight:900}.k small{font-size:11.5px;font-weight:800;color:#64748b}
.intro{background:#fdf8ea;border:1px solid #f1e3b0;border-radius:14px;padding:12px 16px;font-size:13.5px;line-height:2;font-weight:600}.intro p{margin:0 0 6px}
.box{border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;break-inside:avoid;margin-bottom:10px}
table{width:100%;border-collapse:collapse;font-size:12px}th{background:#0b2545;color:#fff;padding:6px}td{padding:5px;border-bottom:1px solid #eef2f7;text-align:center}tr:nth-child(even) td{background:#f8fafc}
ul{margin:4px 0;padding-inline-start:20px;font-size:13px;line-height:1.9;font-weight:600}.sig{display:flex;justify-content:space-between;margin-top:26px;font-weight:800;font-size:13.5px}
.pg{break-before:page}.keep{break-inside:avoid}h2{break-after:avoid}.bar{position:fixed;top:10px;left:10px}@media print{.bar{display:none}}</style></head><body>
<div class="bar"><button onclick="print()" style="background:#0b2545;color:#fde68a;border:0;border-radius:10px;padding:10px 16px;font-weight:900;font-family:inherit;cursor:pointer">🖨️ طباعة / حفظ PDF</button></div>
<div class="cv"><div class="hd">${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}<div>المملكة العربية السعودية — وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br><b>${api.school || T.school}</b></div></div>
<h1>تقرير تحليل نتائج ${T.title}</h1><p>${T.gradeName || ""} • ${ar(me.n)} طالباً من المدرسة • مقارنة بـ${ar(reg.nSch)} مدرسة (${ar(reg.n)} طالباً) • ${today}</p>
<div class="k"><div><b style="color:${colC(me.m[tk])}">${f1(me.m[tk])}٪</b><small>متوسط المدرسة</small></div><div><b>${f1(reg.m[tk])}٪</b><small>متوسط المدارس</small></div><div><b style="color:${N.d >= 0 ? "#15803d" : "#dc2626"}">${N.d >= 0 ? "+" : "−"}${f1(Math.abs(N.d))}</b><small>الفارق عن المدارس</small></div><div><b style="color:${NV}">${ar(N.r)} / ${ar(N.of)}</b><small>ترتيب المدرسة</small></div></div></div>
<h2>مقدمة: واقع المدرسة</h2><div class="intro">${N.P.map(p => `<p>${p}</p>`).join("")}</div>
<div class="keep"><h2>الترتيب في كل مادة ومجال</h2><table><tr><th>المادة / المجال</th><th>مدرستنا</th><th>المدارس</th><th>الفارق</th><th>الترتيب</th></tr>${subj.concat(dom).map(c => { const dd = (me.m[c.k] ?? 0) - (reg.m[c.k] ?? 0); return `<tr><td style="text-align:right;font-weight:800">${c.kind === "dom" ? `مجال ${c.label} <small style="color:#64748b">(${c.subj || ""})</small>` : c.label}</td><td style="font-weight:900;color:${colC(me.m[c.k])}">${f1(me.m[c.k])}٪</td><td>${f1(reg.m[c.k])}٪</td><td style="font-weight:900;color:${dd >= 0 ? "#15803d" : "#dc2626"}">${dd >= 0 ? "+" : "−"}${f1(Math.abs(dd))}</td><td>${ar((me.rank[c.k] || [])[0])} / ${ar((me.rank[c.k] || [])[1])}</td></tr>`; }).join("")}</table></div>
<h2>المواد والمجالات: المدرسة مقابل المدارس</h2><div class="box">${svgPair(subj.concat(dom).map(c => ({ l: c.kind === "dom" ? `${c.label}` : `${c.label} ★`, a: me.m[c.k], b: reg.m[c.k] })))}<div style="font-size:11.5px;color:#64748b;font-weight:700">■ ذهبي: مدرستنا • ■ رمادي: متوسط المدارس • ★ المادة/الإجمالي</div></div>
<div class="keep"><h2>موقع المدرسة بين المدارس (المتوسط الإجمالي)</h2><div class="box">${svgRank(schools, T.mno, tk)}</div></div>
<div class="keep"><h2>توزيع الطلاب على المستويات</h2><div class="box">${svgBands(me.b, reg.b)}</div></div>
<div class="keep"><h2>توزيع درجات طلاب المدرسة (النسبة الإجمالية)</h2><div class="box">${svgHist(rows.map(r => r.v[tk]))}</div></div>

${Object.keys(cls).length > 1 ? `<h2>المقارنة بين الفصول</h2><table><tr><th>الفصل</th><th>عدد المختبرين</th><th>المتوسط الإجمالي</th></tr>${Object.entries(cls).sort().map(([ck, a]) => `<tr><td>${api.className ? api.className(ck) : ck}</td><td>${ar(a.length)}</td><td style="font-weight:900;color:${colC(mean(a.filter(v => v != null)))}">${f1(mean(a.filter(v => v != null)))}٪</td></tr>`).join("")}</table>` : ""}
<div class="keep"><h2>التوصيات</h2><div class="box"><ul>${RECS(N.strong).map(r => `<li>${r}</li>`).join("")}</ul></div></div>
<div class="pg"></div>
<h2>نتائج طلاب المدرسة</h2><table><tr><th>#</th><th>الطالب</th><th>الفصل</th>${subj.concat(dom).map(c => `<th>${c.label}</th>`).join("")}<th>المستوى</th></tr>${[...rows].sort((a, b) => (b.v[tk] ?? -1) - (a.v[tk] ?? -1)).map((r, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right;font-weight:800;white-space:nowrap">${r.name}</td><td style="white-space:nowrap">${r.ck && api.className ? api.className(r.ck) : "—"}</td>${subj.concat(dom).map(c => `<td style="color:${colC(r.v[c.k])};font-weight:${c.k === tk ? 900 : 700}">${f1(r.v[c.k])}</td>`).join("")}<td style="color:${colC(r.v[tk])};font-weight:900">${r.v[tk] == null ? "—" : BANDS[band(r.v[tk])][0]}</td></tr>`).join("")}</table>
<div class="sig"><span>معدّ التقرير: ............................</span><span>مدير المدرسة: ${api.principal || "............................"}</span></div>
</body></html>`;
}

// ══════════ صفحة الإدارة ══════════
export function StdAdmin({ api }) {
  const [L, setL] = useState(null); const [cur, setCur] = useState(""); const [busy, setBusy] = useState(""); const [P, setP] = useState(null); const [pick, setPick] = useState(""); const [title, setTitle] = useState(""); const [msg, setMsg] = useState(""); const [sk, setSk] = useState("tot");
  const load = async () => { const t = obj(await api.maGet(`${NODE}/t`)); const a = Object.values(t).filter(x => x && x.id).sort((x, y) => (y.at || 0) - (x.at || 0)); setL(a); if (!cur && a[0]) setCur(a[0].id); };
  useEffect(() => { load(); }, []);
  const onFile = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; setBusy("⏳ قراءة الملف…"); setMsg("");
    try { const XLSX = await api.xlsx(); const wb = XLSX.read(await f.arrayBuffer(), { type: "array" }); const p = parseSheet(XLSX, wb); const S = {}; p.rows.forEach(r => { S[r.mno] = S[r.mno] || { mno: r.mno, name: r.sch, n: 0 }; S[r.mno].n++; });
      const cfg = obj(await api.maGet(`${NODE}/cfg`)); const me = cfg.mno && S[cfg.mno] ? cfg.mno : (Object.values(S).find(s => /عبد\s?المجيد/.test(s.name)) || {}).mno || "";
      const base = f.name.replace(/\.xlsx?$/i, "").replace(/[._]+/g, " "); const gw = (p.rows[0] && p.rows[0].gr) || ""; const per = /(^|\s)ح\s?1/.test(base) ? " — الفترة الأولى" : /(^|\s)ح\s?2/.test(base) ? " — الفترة الثانية" : /(^|\s)ح\s?3/.test(base) ? " — الفترة الثالثة" : ""; setTitle(`الاختبار المعياري${/تشخيص/.test(base) ? " التشخيصي" : ""} — ${gw}${per}`);
      setP({ ...p, S: Object.values(S).sort((a, b) => a.name.localeCompare(b.name, "ar")), file: f.name }); setPick(me); setBusy(""); } catch (err) { setBusy(""); setMsg("⚠️ " + (err.message || "تعذّرت قراءة الملف")); } };
  const save = async () => { if (!P || !pick) return; setBusy("⏳ التحليل والمطابقة مع كشوف الطلاب…");
    const A = aggregate(P, pick); const gw = (P.rows.find(r => r.mno === pick) || P.rows[0] || {}).gr || ""; const grade = Object.entries(GR).find(([w]) => gw.includes(w)); const ros = await api.maGet("school-mroster");
    const rows = matchRoster(A.mine, ros, grade ? grade[1] : ""); const id = "s" + Date.now().toString(36);
    const T = { id, title: title || "الاختبار المعياري", gradeName: gw, grade: grade ? grade[1] : "", at: Date.now(), file: P.file, mno: pick, school: (P.S.find(s => s.mno === pick) || {}).name || "", cols: P.cols, tk: A.tk, reg: A.reg, schools: A.schools, me: A.me, rows };
    const ok = await api.maPut(`${NODE}/t/${id}`, T); await api.maPut(`${NODE}/cfg/mno`, pick);
    for (const r of rows) if (r.sid) await api.maPut(`${NODE}/idx/${r.sid}/${id}`, 1);
    setBusy(""); setP(null); setMsg(ok ? `✅ حُفظت النتائج: ${ar(rows.length)} طالباً من المدرسة، ظهرت النتيجة في حساب ${ar(rows.filter(r => r.sid).length)} منهم${rows.some(r => !r.sid) ? ` • ${ar(rows.filter(r => !r.sid).length)} لم يُطابَقوا مع كشوف الفصول` : ""}` : "⚠️ تعذّر الحفظ"); setCur(id); load(); };
  const del = async id => { if (!window.confirm("حذف هذا الاختبار ونتائجه من الموقع؟")) return; const t = (L || []).find(x => x.id === id); await api.maPut(`${NODE}/t/${id}`, null); for (const r of (t && t.rows) || []) if (r.sid) await api.maPut(`${NODE}/idx/${r.sid}/${id}`, null); setCur(""); load(); };
  const T = (L || []).find(x => x.id === cur);
  const prev = T && (L || []).filter(x => x.id !== T.id && x.grade === T.grade && (x.at || 0) < (T.at || 0) && x.me && x.tk).sort((a, b) => b.at - a.at)[0];
  return <div className="st" dir="rtl"><style>{CSS}</style>
    <div className="st-hero"><div style={{ fontSize: 22, fontWeight: 900 }}>📏 الاختبارات المعيارية — تحليل النتائج ومقارنة المدارس</div><div style={{ fontWeight: 700, color: "#dbe4f3", marginTop: 6, lineHeight: 1.8 }}>ارفع ملف نتائج المدارس كما يصل من الإدارة (Excel) — تُستخرج نتائج مدرستنا، وتظهر نتيجة كل طالب في حسابه، ويُحلَّل أداء المدرسة ويُقارن بالمدارس الأخرى، مع تقرير جاهز للطباعة و PDF.</div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}><label className="st-b p" style={{ background: GD, color: NV, borderColor: GD }}>📥 رفع ملف نتائج<input type="file" accept=".xlsx,.xls" hidden onChange={onFile} /></label>{(L || []).map(t => <button key={t.id} className="st-b" style={{ background: cur === t.id ? "#fff" : "#ffffff22", color: cur === t.id ? NV : "#fff", borderColor: "#ffffff55" }} onClick={() => setCur(t.id)}>{t.title}</button>)}</div></div>
    {busy && <div className="st-c" style={{ fontWeight: 900, textAlign: "center" }}>{busy}</div>}
    {msg && <div className="st-c" style={{ fontWeight: 900, color: msg[0] === "✅" ? "#15803d" : "#b91c1c" }}>{msg}</div>}
    {P && <div className="st-c" style={{ border: `2px solid ${GD}` }}><h3>🧾 تأكيد بيانات الملف<small>{ar(P.rows.length)} طالباً • {ar(P.S.length)} مدرسة • {ar(P.cols.length)} عموداً</small></h3>
      <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}><label style={{ fontWeight: 800, fontSize: 13.5 }}>عنوان الاختبار<input value={title} onChange={e => setTitle(e.target.value)} style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }} /></label>
        <label style={{ fontWeight: 800, fontSize: 13.5 }}>مدرستنا في الملف<select value={pick} onChange={e => setPick(e.target.value)} style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }}><option value="">— اختر —</option>{P.S.map(s => <option key={s.mno} value={s.mno}>{s.name} ({ar(s.n)})</option>)}</select></label></div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", margin: "10px 0" }}>الأعمدة: {P.cols.map(c => c.label).join(" • ")}</div>
      <div style={{ display: "flex", gap: 8 }}><button className="st-b g" disabled={!pick} onClick={save}>✅ حفظ وتحليل وإضافة النتائج للطلاب</button><button className="st-b" onClick={() => setP(null)}>إلغاء</button></div></div>}
    {L && !L.length && !P && <div className="st-c" style={{ textAlign: "center", fontWeight: 800, color: "#64748b", padding: 30 }}>لا توجد نتائج معيارية بعد — ارفع ملف النتائج للبدء.</div>}
    {T && <StdView T={T} prev={prev} api={api} sk={sk} setSk={setSk} onDel={() => del(T.id)} />}
  </div>;
}
function StdView({ T, prev, api, sk, setSk, onDel }) {
  const { cols, me, reg, tk, schools, rows } = T; const N = useMemo(() => narrative(T, prev), [T, prev]); const subj = cols.filter(c => c.kind !== "dom"), dom = cols.filter(c => c.kind === "dom");
  const top = Math.round(me.b[0] / Math.max(1, me.n) * 100), low = Math.round(me.b[3] / Math.max(1, me.n) * 100);
  const cls = {}; rows.forEach(r => { if (r.ck) (cls[r.ck] = cls[r.ck] || []).push(r); });
  const sorted = [...rows].sort((a, b) => sk === "name" ? a.name.localeCompare(b.name, "ar") : sk === "cls" ? String(a.ck || "").localeCompare(String(b.ck || "")) : (b.v[sk === "tot" ? tk : sk] ?? -1) - (a.v[sk === "tot" ? tk : sk] ?? -1));
  const print = () => api.print(reportHtml(T, prev, api));
  return <>
    <div className="st-k">{[[f1(me.m[tk]) + "٪", "متوسط المدرسة", colC(me.m[tk])], [f1(reg.m[tk]) + "٪", "متوسط المدارس", "#475569"], [(N.d >= 0 ? "▲ +" : "▼ −") + f1(Math.abs(N.d)), "الفارق عن المدارس", N.d >= 0 ? "#15803d" : "#dc2626"], [`${ar(N.r)} / ${ar(N.of)}`, "ترتيب المدرسة", NV], [ar(top) + "٪", "متميزون (٩٠٪+)", "#15803d"], [ar(low) + "٪", "دون ٥٠٪", "#dc2626"]].map(([v, l, c]) => <div key={l}><b style={{ color: c }}>{v}</b><small>{l}</small></div>)}</div>
    <div className="st-c" style={{ background: "linear-gradient(135deg,#fffbeb,#fff)", border: "2px solid #fde68a" }}><h3>🧭 واقع المدرسة<small>{T.title}</small><button className="st-b p" style={{ marginInlineStart: 8 }} onClick={print}>🖨️ التقرير الكامل / PDF</button></h3>{N.P.map((p, i) => <p key={i} style={{ margin: "0 0 6px", lineHeight: 2, fontWeight: 700, fontSize: 14 }}>{p}</p>)}</div>
    <div className="st-g2">
      <div className="st-c"><h3>📊 المواد والمجالات<small>ذهبي: مدرستنا • رمادي: المدارس</small></h3><Svg html={svgPair(subj.concat(dom).map(c => ({ l: c.kind === "dom" ? c.label : c.label + " ★", a: me.m[c.k], b: reg.m[c.k] })))} /></div>
      <div className="st-c" style={{ display: "grid", gap: 14, alignContent: "start" }}><div><h3>🏫 موقع المدرسة بين {ar(schools.length)} مدرسة</h3><Svg html={svgRank(schools, T.mno, tk)} /></div><div><h3>🎚️ توزيع المستويات</h3><Svg html={svgBands(me.b, reg.b)} /></div></div>
    </div>
    <div className="st-g2">
      <div className="st-c"><h3>📈 توزيع درجات الطلاب</h3><Svg html={svgHist(rows.map(r => r.v[tk]))} /></div>
      <div className="st-c"><h3>💡 القوة والاحتياج والتوصيات</h3>
        {N.strong.map(x => <div key={x.c.k} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr) 60px", gap: 8, alignItems: "center", marginBottom: 7, fontSize: 13, fontWeight: 800 }}><span>{x.c.label} <small style={{ color: "#94a3b8" }}>• {x.c.subj}</small></span><div style={{ height: 10, borderRadius: 99, background: "#eef2f7", position: "relative" }}><i style={{ position: "absolute", top: 0, bottom: 0, [x.d >= 0 ? "right" : "left"]: "50%", width: `${Math.min(50, Math.abs(x.d) * 3)}%`, background: x.d >= 0 ? "#16a34a" : "#dc2626", borderRadius: 99 }} /></div><b style={{ color: x.d >= 0 ? "#15803d" : "#dc2626", textAlign: "center" }}>{x.d >= 0 ? "+" : "−"}{f1(Math.abs(x.d))}</b></div>)}
        <ul style={{ margin: "8px 0 0", paddingInlineStart: 18, fontSize: 13, lineHeight: 1.9, fontWeight: 700 }}>{RECS(N.strong).slice(0, 4).map((r, i) => <li key={i}>{r}</li>)}</ul></div>
    </div>
    {prev && <div className="st-c"><h3>📉📈 مدى التحسن مقارنة بـ«{prev.title}»</h3><div className="st-k">{cols.filter(c => prev.me.m[c.k] != null || prev.cols.some(p => p.label === c.label)).map(c => { const pc = prev.cols.find(p => p.label === c.label); const pv = pc ? prev.me.m[pc.k] : null; const dd = pv == null ? null : me.m[c.k] - pv; return <div key={c.k}><small>{c.label}</small><b style={{ color: dd == null ? "#94a3b8" : dd >= 0 ? "#15803d" : "#dc2626" }}>{dd == null ? "—" : (dd >= 0 ? "▲ +" : "▼ −") + f1(Math.abs(dd))}</b><small>{f1(pv)}٪ ← {f1(me.m[c.k])}٪</small></div>; })}</div></div>}
    <div className="st-c"><h3>🏅 الترتيب في كل مادة ومجال</h3><div style={{ overflowX: "auto" }}><table><thead><tr><th>المادة / المجال</th><th>مدرستنا</th><th>المدارس</th><th>الفارق</th><th>الترتيب</th></tr></thead><tbody>{subj.concat(dom).map(c => { const dd = (me.m[c.k] ?? 0) - (reg.m[c.k] ?? 0); return <tr key={c.k}><td style={{ textAlign: "right", fontWeight: 800 }}>{c.kind === "dom" ? `مجال ${c.label}` : c.label}</td><td style={{ fontWeight: 900, color: colC(me.m[c.k]) }}>{f1(me.m[c.k])}٪</td><td>{f1(reg.m[c.k])}٪</td><td style={{ fontWeight: 900, color: dd >= 0 ? "#15803d" : "#dc2626" }}>{dd >= 0 ? "+" : "−"}{f1(Math.abs(dd))}</td><td>{ar((me.rank[c.k] || [])[0])} / {ar((me.rank[c.k] || [])[1])}</td></tr>; })}</tbody></table></div></div>
    {Object.keys(cls).length > 1 && <div className="st-c"><h3>🏫 المقارنة بين الفصول</h3><div className="st-k">{Object.entries(cls).sort().map(([ck, a]) => { const m = mean(a.map(r => r.v[tk]).filter(v => v != null)); return <div key={ck}><small>{api.className ? api.className(ck) : ck}</small><b style={{ color: colC(m) }}>{f1(m)}٪</b><small>{ar(a.length)} طالباً</small></div>; })}</div></div>}
    <div className="st-c"><h3>👥 نتائج طلاب المدرسة<small>{ar(rows.filter(r => r.sid).length)} من {ar(rows.length)} ظاهرة في حسابات الطلاب</small></h3><div style={{ overflowX: "auto" }}><table><thead><tr><th>#</th><th style={{ cursor: "pointer" }} onClick={() => setSk("name")}>الطالب</th><th style={{ cursor: "pointer" }} onClick={() => setSk("cls")}>الفصل</th>{subj.concat(dom).map(c => <th key={c.k} style={{ cursor: "pointer" }} onClick={() => setSk(c.k === tk ? "tot" : c.k)}>{c.label}{(sk === c.k || (sk === "tot" && c.k === tk)) ? " ▾" : ""}</th>)}<th>المستوى</th></tr></thead><tbody>
      {sorted.map((r, i) => <tr key={i}><td style={{ color: "#94a3b8" }}>{ar(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 800, whiteSpace: "nowrap" }}>{r.name}{!r.sid && <span title="لم يُطابق مع كشوف الفصول" style={{ color: "#d97706" }}> ⚠️</span>}</td><td style={{ whiteSpace: "nowrap" }}>{r.ck && api.className ? api.className(r.ck) : "—"}</td>{subj.concat(dom).map(c => <td key={c.k} style={{ color: colC(r.v[c.k]), fontWeight: c.k === tk ? 900 : 700 }}>{f1(r.v[c.k])}</td>)}<td>{r.v[tk] == null ? "—" : <span className="st-tag" style={{ background: BANDS[band(r.v[tk])][2] + "18", color: BANDS[band(r.v[tk])][2] }}>{BANDS[band(r.v[tk])][0]}</span>}</td></tr>)}
    </tbody></table></div><div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}><button className="st-b p" onClick={print}>🖨️ التقرير الكامل / PDF</button><button className="st-b" style={{ color: "#b91c1c", marginInlineStart: "auto" }} onClick={onDel}>🗑️ حذف الاختبار</button></div></div>
  </>;
}

// ══════════ حساب الطالب ══════════
export function StdStudent({ api, me }) {
  const [L, setL] = useState(null);
  useEffect(() => { let on = true; (async () => { const ix = obj(await api.maGet(`${NODE}/idx/${me.sid}`)); const out = []; for (const id of Object.keys(ix)) { const t = await api.maGet(`${NODE}/t/${id}`); const r = t && (t.rows || []).find(x => String(x.sid) === String(me.sid)); if (r) out.push({ t, r }); } if (on) setL(out.sort((a, b) => (b.t.at || 0) - (a.t.at || 0))); })().catch(() => on && setL([])); return () => { on = false; }; }, [me && me.sid]);
  if (!L) return <div style={{ textAlign: "center", padding: 20, color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ تحميل نتائجك…</div>;
  if (!L.length) return <div style={{ textAlign: "center", padding: 20, color: "#64748b", fontWeight: 800 }}>لا توجد لك نتائج في الاختبارات المعيارية حتى الآن.</div>;
  return <div className="st" dir="rtl"><style>{CSS}</style>{L.map(({ t, r }) => { const tk = t.tk; const v = r.v[tk]; const B = v == null ? null : BANDS[band(v)]; const subj = t.cols.filter(c => c.kind === "subj"), dom = t.cols.filter(c => c.kind === "dom"); const weak = dom.filter(c => r.v[c.k] != null).sort((a, b) => r.v[a.k] - r.v[b.k]).slice(0, 2); const strong = dom.filter(c => r.v[c.k] != null && r.v[c.k] >= 80).sort((a, b) => r.v[b.k] - r.v[a.k]).slice(0, 2);
    return <div key={t.id} style={{ display: "grid", gap: 12 }}>
      <div className="st-hero"><div style={{ fontSize: 13, fontWeight: 800, color: "#fde68a" }}>📏 {t.title}</div><div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8, flexWrap: "wrap" }}><div style={{ fontSize: 48, fontWeight: 900, lineHeight: 1 }}>{f1(v)}٪</div><div><div style={{ fontWeight: 900, fontSize: 18 }}>نتيجتك الإجمالية</div>{B && <span className="st-tag" style={{ background: "#fff", color: B[2], marginTop: 6 }}>{B[0]}</span>}</div></div></div>
      <div className="st-k">{subj.map(c => <div key={c.k}><small>{c.label}</small><b style={{ color: colC(r.v[c.k]) }}>{f1(r.v[c.k])}٪</b><small>متوسط مدرستك {f1(t.me.m[c.k])}٪</small></div>)}</div>
      <div className="st-c"><h3>🧩 نتيجتك في كل مجال<small>مقارنة بمتوسط مدرستك</small></h3>{dom.map(c => <div key={c.k} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,2fr) 56px", gap: 10, alignItems: "center", marginBottom: 9, fontSize: 13.5, fontWeight: 800 }}><span>{c.label} <small style={{ color: "#94a3b8" }}>• {c.subj}</small></span><div style={{ height: 12, borderRadius: 99, background: "#eef2f7", position: "relative" }}><i style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${r.v[c.k] || 0}%`, background: colC(r.v[c.k]), borderRadius: 99 }} /><i title="متوسط المدرسة" style={{ position: "absolute", top: -3, bottom: -3, right: `${t.me.m[c.k] || 0}%`, width: 3, background: NV, borderRadius: 2 }} /></div><b style={{ color: colC(r.v[c.k]), textAlign: "center" }}>{f1(r.v[c.k])}٪</b></div>)}<div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>▍ الخط الكحلي = متوسط طلاب مدرستك</div></div>
      <div className="st-c" style={{ background: "linear-gradient(135deg,#fffbeb,#fff)", border: "2px solid #fde68a" }}><h3>📋 ماذا تفعل الآن؟</h3><ul style={{ margin: 0, paddingInlineStart: 18, lineHeight: 2, fontWeight: 700, fontSize: 13.5 }}>
        {strong.length > 0 && <li>💪 أحسنت في {strong.map(c => `«${c.label}»`).join(" و")} — حافظ على هذا المستوى.</li>}
        {weak.filter(c => r.v[c.k] < 75).map(c => <li key={c.k}>🎯 ركّز على مجال «{c.label}» ({c.subj}): نسبتك {f1(r.v[c.k])}٪ — راجع دروسه وتدرّب على أسئلته في منصة الاختبارات التدريبية.</li>)}
        <li>{v >= 90 ? "🌟 مستواك متميز، استمر بالمراجعة المنتظمة." : v >= 75 ? "👏 مستواك متقدم، عالج المجالات الأضعف لتصل إلى التميز." : "📚 خصّص وقتاً يومياً للمراجعة، واطلب من معلمك أسئلة إضافية في المجالات الضعيفة."}</li></ul></div>
    </div>; })}</div>;
}
