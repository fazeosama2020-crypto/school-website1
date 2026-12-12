// ═══════════════════════════════════════════════════════════════════════════
//  📑 الاستراتيجيات المعتمدة + تقرير تطبيق استراتيجية (للمعلم والإدارة)
//  • ⚖️ موازنة الكتاب بالدليل العملي (معتمد • مساند • بحذر • مستبعد)
//  • المعلم يختار استراتيجية أو أكثر لدرسه ← يرى كيف يطبقها ← يرفع الشواهد ← يطبع تقريراً احترافياً
// ═══════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { STRATS } from "./StratData.js";
import { PRO, PRIO, SUPPORT, DROP, CAUTION, SUBJN, GRADEN } from "./StratProData.js";

const NAVY = "#0f2847", GOLD = "#c9a227";
const REC = "school-strat/pro", IMG = "school-strat/proimg";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fill = (t, m) => String(t || "").replace(/\{م\}/g, m || "الدرس");
const hij = (d, o = { day: "numeric", month: "long", year: "numeric" }) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", o).format(d); } catch { return ""; } };
const tdy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const P = id => PRO.find(x => x.id === id);
const LIB = Object.fromEntries(STRATS.map(s => [s.id, s]));
const squeeze = (file, max = 1400, q = 0.8) => new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = rej; fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)); }; im.src = fr.result; }; fr.readAsDataURL(file); });

// ═════ رسوم توضيحية (SVG أصلية) — كل مشهد في مربع 120×90
const SK = "#f3d2b3";
const man = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-17" r="7" fill="${SK}"/><path d="M-6 -21 Q0 -27 6 -21 Q4 -24 0 -24 Q-4 -24 -6 -21Z" fill="#3f2a1d"/><path d="M-11 8 Q-11 -8 0 -8 Q11 -8 11 8Z" fill="${c}"/></g>`;
const tch = (x, y, s = 1.15) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-17" r="7" fill="${SK}"/><path d="M-7 -19 Q0 -28 7 -19 L7 -14 Q8 -10 5 -9 L-5 -9 Q-8 -10 -7 -14Z" fill="#fff" stroke="#cbd5e1" stroke-width=".6"/><path d="M-12 8 Q-12 -8 0 -8 Q12 -8 12 8Z" fill="${NAVY}"/><path d="M-3 -8 L0 0 L3 -8" fill="#fff"/></g>`;
const ST = ["#0f766e", "#c2410c", "#7c3aed", "#0369a1"];
const bub = (x, y, w, t, c = "#fff") => `<g><rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${c}" stroke="#94a3b8" stroke-width=".8"/><text x="${x + w / 2}" y="${y + 11.5}" text-anchor="middle" font-size="9" font-weight="800" fill="${NAVY}">${t}</text></g>`;
const paper = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#94a3b8"/>`;
const ln = (x, y, w, c = "#cbd5e1") => `<rect x="${x}" y="${y}" width="${w}" height="2.2" rx="1.1" fill="${c}"/>`;
const tick = (x, y, c = "#16a34a") => `<path d="M${x} ${y} l3 3 l6 -7" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const SC = {
  board: () => `<rect x="38" y="8" width="74" height="44" rx="4" fill="#14532d" stroke="#a16207" stroke-width="2.5"/><text x="75" y="26" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">٣س + ٥ = ٢٠</text>${ln(52, 34, 46, "#bbf7d0")}${ln(52, 41, 30, "#bbf7d0")}${tch(22, 74)}<path d="M33 52 L46 40" stroke="${NAVY}" stroke-width="2.5" stroke-linecap="round"/>`,
  together: () => `<rect x="66" y="8" width="48" height="30" rx="3" fill="#14532d" stroke="#a16207" stroke-width="2"/>${ln(74, 18, 32, "#bbf7d0")}${ln(74, 26, 22, "#bbf7d0")}${tch(98, 76)}${man(22, 80, ST[0], .9)}${man(46, 80, ST[1], .9)}${man(70, 82, ST[2], .8)}${bub(8, 44, 30, "الخطوة؟")}${bub(40, 50, 26, "✓", "#dcfce7")}`,
  solo: () => `${paper(30, 22, 52, 40)}${ln(37, 31, 38)}${ln(37, 39, 30)}${ln(37, 47, 34)}${tick(70, 52)}<rect x="22" y="60" width="76" height="6" rx="2" fill="#a16207"/>${man(60, 86, ST[0], .95)}<path d="M84 30 l10 -14 l4 3 l-10 14 l-5 1z" fill="#f59e0b" stroke="#78350f" stroke-width=".6"/>`,
  check: () => `<rect x="26" y="10" width="68" height="62" rx="6" fill="#fffbeb" stroke="${GOLD}" stroke-width="2"/><text x="60" y="24" text-anchor="middle" font-size="9" font-weight="900" fill="${NAVY}">بطاقة الخروج</text>${[0, 1, 2].map(i => `<rect x="34" y="${31 + i * 13}" width="8" height="8" rx="2" fill="#fff" stroke="#16a34a"/>${tick(35, 36 + i * 13)}${ln(47, 34 + i * 13, 38)}`).join("")}`,
  quiz: () => `${paper(20, 10, 60, 66)}${[0, 1, 2].map(i => `<circle cx="30" cy="${24 + i * 18}" r="5" fill="${NAVY}"/><text x="30" y="${27 + i * 18}" text-anchor="middle" font-size="7" fill="#fff" font-weight="900">${ar(i + 1)}</text>${ln(39, 22 + i * 18, 34)}${ln(39, 28 + i * 18, 22)}`).join("")}<circle cx="96" cy="40" r="16" fill="#fff" stroke="#7c3aed" stroke-width="3"/><path d="M96 40 V30 M96 40 L104 44" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"/>`,
  loop: () => `<path d="M60 14 A28 28 0 1 1 33 46" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><path d="M27 40 L33 48 L40 41" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${[["اليوم", 60, 9], ["بعد يومين", 96, 50], ["بعد أسبوع", 50, 82]].map(([t, x, y]) => bub(x - 22, y - 8, 44, t)).join("")}`,
  think: () => `${man(34, 84, ST[0], 1.1)}<ellipse cx="80" cy="30" rx="32" ry="20" fill="#fff" stroke="#94a3b8"/><circle cx="52" cy="56" r="4" fill="#fff" stroke="#94a3b8"/><circle cx="45" cy="64" r="2.5" fill="#fff" stroke="#94a3b8"/><text x="80" y="35" text-anchor="middle" font-size="16" font-weight="900" fill="#0f766e">؟ ← 💡</text>`,
  pair: () => `${man(36, 84, ST[0])}${man(84, 84, ST[1])}<path d="M10 22 h44 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-30 l-8 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6z" fill="#ecfeff" stroke="#0891b2"/>${ln(16, 31, 34, "#67e8f9")}${ln(16, 37, 24, "#67e8f9")}<path d="M66 12 h44 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-6 v8 l-8 -8 h-30 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6z" fill="#fff7ed" stroke="#c2410c"/>${ln(72, 21, 34, "#fdba74")}${ln(72, 27, 22, "#fdba74")}`,
  share: () => `${man(60, 52, ST[2], 1.05)}${bub(36, 10, 48, "إجابتنا…", "#f5f3ff")}${[18, 42, 78, 102].map((x, i) => man(x, 88, ST[(i + 1) % 4], .7)).join("")}`,
  group: () => `<ellipse cx="60" cy="54" rx="30" ry="14" fill="#a16207"/><ellipse cx="60" cy="51" rx="30" ry="14" fill="#d97706"/>${paper(50, 44, 20, 13)}${man(60, 34, ST[0], .8)}${man(22, 58, ST[1], .8)}${man(98, 58, ST[2], .8)}${man(60, 88, ST[3], .8)}${[["قارئ", 60, 6], ["مسجل", 18, 30], ["متحدث", 102, 30], ["مراجع", 96, 80]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="8" font-weight="900" fill="${NAVY}">${t}</text>`).join("")}`,
  cards: () => `${[20, 60, 100].map((x, i) => `${man(x, 86, ST[i], .9)}<rect x="${x - 4}" y="${44}" width="3" height="24" fill="#78350f"/><rect x="${x - 13}" y="22" width="22" height="22" rx="3" fill="${i === 1 ? "#fee2e2" : "#dcfce7"}" stroke="${i === 1 ? "#dc2626" : "#16a34a"}" stroke-width="1.6"/><text x="${x - 2}" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${NAVY}">${i === 1 ? "ب" : "أ"}</text>`).join("")}`,
  sort: () => `${[["متقن", "#dcfce7", "#16a34a", 8], ["قريب", "#fef9c3", "#ca8a04", 44], ["إعادة", "#fee2e2", "#dc2626", 80]].map(([t, b, c, x]) => `<rect x="${x}" y="30" width="32" height="46" rx="4" fill="${b}" stroke="${c}" stroke-width="1.5"/><text x="${x + 16}" y="24" text-anchor="middle" font-size="9" font-weight="900" fill="${c}">${t}</text>${paper(x + 5, 38, 22, 12)}${paper(x + 5, 55, 22, 12)}`).join("")}`,
  stairs: () => `${[0, 1, 2, 3].map(i => `<rect x="${12 + i * 24}" y="${70 - i * 14}" width="24" height="${14 + i * 14}" fill="${["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b"][i]}"/>`).join("")}<path d="M12 50 L60 26" stroke="#78350f" stroke-width="2.5" stroke-dasharray="1 0"/><path d="M60 26 L84 14" stroke="#78350f" stroke-width="2.5" stroke-dasharray="4 4"/>${man(96, 30, ST[0], .85)}<text x="34" y="44" font-size="8" font-weight="900" fill="#78350f">دعم</text>`,
  example: () => `${paper(24, 8, 72, 72)}<text x="60" y="22" text-anchor="middle" font-size="9" font-weight="900" fill="${NAVY}">مثال محلول</text>${[0, 1, 2].map(i => `${ln(34, 30 + i * 14, 40)}${tick(78, 33 + i * 14)}`).join("")}`,
  example2: () => `${paper(24, 8, 72, 72)}<text x="60" y="22" text-anchor="middle" font-size="9" font-weight="900" fill="${NAVY}">أكمل الخطوة</text>${ln(34, 30, 40)}${tick(78, 33)}<rect x="34" y="42" width="44" height="9" rx="2" fill="#fff7ed" stroke="#c2410c" stroke-dasharray="3 2"/><text x="56" y="49.5" text-anchor="middle" font-size="8" fill="#c2410c" font-weight="900">؟</text>${ln(34, 58, 40)}`,
  error: () => `${paper(24, 10, 72, 66)}${ln(34, 24, 44)}${ln(34, 36, 44)}<rect x="32" y="45" width="48" height="10" rx="2" fill="#fee2e2"/>${ln(36, 49, 40, "#f87171")}<circle cx="88" cy="50" r="10" fill="none" stroke="#dc2626" stroke-width="2.5"/><path d="M84 46 l8 8 M92 46 l-8 8" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>${ln(34, 64, 30)}`,
  puzzle: () => `<circle cx="38" cy="42" r="24" fill="#f0fdf4" stroke="#15803d" stroke-width="2.5"/><text x="38" y="53" text-anchor="middle" font-size="30" font-weight="900" fill="#15803d">؟</text><path d="M66 42 h14" stroke="#15803d" stroke-width="3" stroke-linecap="round"/><path d="M76 36 l6 6 l-6 6" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 22 a14 14 0 0 1 8 25 v7 h-16 v-7 a14 14 0 0 1 8 -25z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/><rect x="93" y="56" width="14" height="5" rx="2" fill="#94a3b8"/>`,
  flask: () => `<path d="M30 12 h16 M33 12 v20 L18 70 a5 5 0 0 0 5 7 h30 a5 5 0 0 0 5 -7 L43 32 v-20" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/><path d="M22 60 L54 60 L58 70 a5 5 0 0 1 -5 7 h-30 a5 5 0 0 1 -5 -7z" fill="#22d3ee" opacity=".7"/><circle cx="34" cy="52" r="2.5" fill="#22d3ee"/><circle cx="40" cy="44" r="2" fill="#22d3ee"/><rect x="66" y="20" width="46" height="50" rx="3" fill="#fff" stroke="#94a3b8"/>${[0, 1, 2, 3].map(i => `<line x1="66" x2="112" y1="${32 + i * 10}" y2="${32 + i * 10}" stroke="#cbd5e1"/>`).join("")}<line x1="89" x2="89" y1="20" y2="70" stroke="#cbd5e1"/>`,
  chart: () => `<line x1="20" y1="76" x2="108" y2="76" stroke="${NAVY}" stroke-width="2"/><line x1="20" y1="10" x2="20" y2="76" stroke="${NAVY}" stroke-width="2"/>${[22, 36, 50, 62].map((h, i) => `<rect x="${30 + i * 19}" y="${76 - h}" width="12" height="${h}" rx="2" fill="${["#67e8f9", "#22d3ee", "#06b6d4", "#0891b2"][i]}"/>`).join("")}<path d="M36 50 L55 38 L74 26 L93 14" stroke="#c2410c" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`,
  map: () => `${[[60, 44, "المفهوم", NAVY, "#fff"], [22, 16, "", "#ede9fe", NAVY], [98, 16, "", "#ede9fe", NAVY], [22, 74, "", "#ede9fe", NAVY], [98, 74, "؟", "#fff7ed", "#c2410c"]].map(([x, y]) => `<line x1="60" y1="44" x2="${x}" y2="${y}" stroke="#9333ea" stroke-width="1.6"/>`).join("")}${[[60, 44, "المفهوم", NAVY, "#fff", 46], [22, 16, "", "#ede9fe", NAVY, 32], [98, 16, "", "#ede9fe", NAVY, 32], [22, 74, "", "#ede9fe", NAVY, 32], [98, 74, "؟", "#fff7ed", "#c2410c", 32]].map(([x, y, t, b, c, w]) => `<rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="9" fill="${b}" stroke="#9333ea"/>${t ? `<text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="9" font-weight="900" fill="${c}">${t}</text>` : ln(x - 10, y - 1, 20, "#c4b5fd")}`).join("")}<text x="42" y="33" font-size="7" fill="#7c3aed" font-weight="800">يؤدي إلى</text>`,
  stations: () => `${[[14, 8, "١"], [66, 8, "٢"], [66, 50, "٣"], [14, 50, "٤"]].map(([x, y, t], i) => `<rect x="${x}" y="${y}" width="40" height="32" rx="6" fill="${["#ffedd5", "#e0f2fe", "#dcfce7", "#f5f3ff"][i]}" stroke="#c2410c" stroke-width="1.4"/><text x="${x + 20}" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="900" fill="${NAVY}">${t}</text>`).join("")}<path d="M56 24 h8 M86 42 v6 M64 66 h-8 M34 48 v-6" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/>`,
  talk: () => `${tch(30, 80, 1.2)}<ellipse cx="82" cy="30" rx="34" ry="22" fill="#eef2ff" stroke="#4338ca"/><circle cx="50" cy="56" r="4" fill="#eef2ff" stroke="#4338ca"/><text x="82" y="27" text-anchor="middle" font-size="8.5" font-weight="900" fill="#4338ca">ماذا أعرف؟</text><text x="82" y="40" text-anchor="middle" font-size="8.5" font-weight="900" fill="#4338ca">هل إجابتي منطقية؟</text>`,
};
export const flowSvg = (scenes, col = NAVY, h = 118) => { const n = scenes.length, W = 140, G = 24, tw = n * W + (n - 1) * G;
  const items = scenes.map(([s, lb], i) => { const x = tw - (i + 1) * W - i * G; return `<g transform="translate(${x} 0)"><rect x="2" y="2" width="${W - 4}" height="${h - 4}" rx="14" fill="#fff" stroke="${col}" stroke-opacity=".35" stroke-width="1.5"/><g transform="translate(10 4)">${(SC[s] || SC.check)()}</g><rect x="10" y="${h - 26}" width="${W - 20}" height="19" rx="9.5" fill="${col}"/><text x="${W / 2}" y="${h - 12.5}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${esc(lb)}</text><circle cx="${W - 14}" cy="14" r="10" fill="${GOLD}"/><text x="${W - 14}" y="18" text-anchor="middle" font-size="11" font-weight="900" fill="${NAVY}">${ar(i + 1)}</text></g>${i < n - 1 ? `<path d="M${x - 4} ${h / 2 - 8} l-${G - 10} 8 l${G - 10} 8z" fill="${GOLD}"/>` : ""}`; }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tw} ${h}" width="100%" font-family="Tajawal,Cairo,sans-serif" direction="rtl">${items}</svg>`; };

// ═════ التوصيات حسب نسبة الإتقان
const recsOf = r => { const S = arr(r.strats).map(P).filter(Boolean); const out = []; const pct = r.n && r.ok !== "" && r.ok != null ? Math.round(+r.ok / +r.n * 100) : null;
  if (pct != null) { if (pct < 60) out.push(`نسبة الإتقان ${ar(pct)}٪: إعادة نمذجة المهارة بمثال أبسط في بداية الحصة التالية، وتكوين مجموعة دعم قصيرة للطلاب غير المتقنين.`); else if (pct < 80) out.push(`نسبة الإتقان ${ar(pct)}٪: معالجة نمط الخطأ الأكثر شيوعاً في بداية الحصة التالية، وتدريب إضافي قصير مع سقالة للطلاب القريبين من الإتقان.`); else out.push(`نسبة الإتقان ${ar(pct)}٪: الانتقال للمهارة التالية، وتقديم سؤال تعليل أو تطبيق في سياق جديد للمتقنين.`); }
  S.forEach(s => s.recs.forEach(x => out.push(x)));
  out.push("إعادة سؤال الهدف بعد أسبوع بصياغة مختلفة (استرجاع متباعد) للتأكد من ثبات التعلم.");
  return [...new Set(out)].slice(0, 5); };

// ═════ طباعة التقرير
const RCSS = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Tajawal,Cairo,sans-serif;color:#0f172a;background:#e5e7eb;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bar{position:sticky;top:0;z-index:9;background:${NAVY};color:#fff;padding:10px;text-align:center;font-weight:800}.bar button{font-family:inherit;font-weight:900;border:none;border-radius:10px;padding:8px 22px;background:${GOLD};color:#3b2a00;cursor:pointer;margin-right:10px}
@media print{.bar{display:none}body{background:#fff}.pg{margin:0!important;box-shadow:none!important}}
.pg{width:210mm;height:297mm;margin:6mm auto;background:#fff;position:relative;overflow:hidden;page-break-after:always;box-shadow:0 4mm 10mm rgba(0,0,0,.15);padding:0 12mm}
.fr{position:absolute;inset:5mm;border:.6mm solid ${NAVY};border-radius:3mm;pointer-events:none}.fr2{position:absolute;inset:6.4mm;border:.25mm solid ${GOLD};border-radius:2mm;pointer-events:none}
.hd{margin:0 -12mm;height:34mm;background:linear-gradient(135deg,#0b1f3a,${NAVY} 55%,#1e3a6b);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16mm;position:relative}
.hd:after{content:"";position:absolute;bottom:0;left:0;right:0;height:1.6mm;background:linear-gradient(90deg,${GOLD},#f5d77a,${GOLD})}
.hd .r{font-size:9.5pt;font-weight:800;line-height:1.6}.hd .r b{color:#f5d77a}.hd img{height:20mm}.hd .lg{height:19mm;width:19mm;border-radius:50%;background:#fff;border:.6mm solid #f5d77a;object-fit:contain}
.hd .c{position:absolute;left:50%;transform:translateX(-50%);text-align:center}.hd .c img{filter:brightness(0) invert(1);height:17mm}
.t1{text-align:center;margin-top:6mm}.t1 h1{display:inline-block;margin:0;font-size:21pt;color:${NAVY};font-weight:900;border-bottom:.8mm solid ${GOLD};padding:0 5mm 1mm}.t1 div{font-size:10.5pt;color:#475569;font-weight:800;margin-top:1.5mm}
.info{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:5mm;border:.35mm solid #b8c4d6;border-radius:2.5mm;overflow:hidden}
.info div{padding:2mm 2.5mm;border-left:.25mm solid #d5dde8;border-bottom:.25mm solid #d5dde8;min-height:13mm}.info div:nth-child(4n){border-left:none}.info small{display:block;font-size:7.6pt;color:#64748b;font-weight:800}.info b{font-size:10.5pt;color:${NAVY}}
.info .w2{grid-column:span 2}.dot{display:inline-block;min-width:30mm;border-bottom:.3mm dotted #94a3b8;height:5mm}
.h{font-size:12pt;font-weight:900;color:${NAVY};margin:5mm 0 2mm;display:flex;gap:2mm;align-items:center}.h:before{content:"";width:2.4mm;height:5.5mm;border-radius:1mm;background:${GOLD}}
.gl{margin:0;padding:0;list-style:none;display:grid;gap:1.4mm}.gl li{font-size:10.5pt;font-weight:700;display:flex;gap:2mm;align-items:flex-start;line-height:1.7}.gl li:before{content:"◆";color:${GOLD};font-size:8pt;margin-top:1mm}
.sc{border:.35mm solid #d5dde8;border-radius:3mm;padding:3mm;margin-bottom:3mm;break-inside:avoid}.sc .tt{display:flex;align-items:center;gap:2.5mm}.sc .ic{width:10mm;height:10mm;border-radius:2.5mm;display:grid;place-items:center;font-size:15pt;color:#fff}.sc .tt b{font-size:12.5pt}.sc .tt small{display:block;color:#64748b;font-weight:800;font-size:8.5pt}.sc p{margin:2mm 0;font-size:9.8pt;line-height:1.75;font-weight:600}
.why{background:#f8fafc;border-right:1mm solid ${GOLD};padding:1.6mm 3mm;border-radius:1.5mm;font-size:9.5pt;font-weight:700;line-height:1.7}
.stp{counter-reset:s;margin:0;padding:0;list-style:none;display:grid;gap:1.8mm}.stp li{counter-increment:s;display:flex;gap:2.5mm;font-size:10.3pt;font-weight:700;line-height:1.75}.stp li:before{content:counter(s,arabic-indic);flex:0 0 7mm;height:7mm;border-radius:50%;background:${NAVY};color:#f5d77a;display:grid;place-items:center;font-weight:900;font-size:10pt}
.exb{background:linear-gradient(135deg,#fffbeb,#fff);border:.35mm solid #f3d98a;border-radius:2.5mm;padding:2.5mm 3.5mm;font-size:10pt;font-weight:700;line-height:1.75}.exb b{color:#a16207}
table{width:100%;border-collapse:collapse;font-size:9.4pt}th{background:${NAVY};color:#fff;padding:1.8mm;font-weight:900}td{border:.25mm solid #c8d2e0;padding:1.6mm 2mm;font-weight:700;line-height:1.6}td.c{text-align:center;color:${NAVY};font-weight:900;white-space:nowrap}tr:nth-child(even) td{background:#f8fafc}
.two{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.box{border:.35mm solid #d5dde8;border-radius:2.5mm;padding:2.5mm 3mm;font-size:9.6pt;font-weight:700;line-height:1.75}.box b{color:${NAVY}}.av{border-color:#fecaca;background:#fff7f7}.av b{color:#b91c1c}
.ev{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm}.ev figure{margin:0;border:.35mm solid #c8d2e0;border-radius:2.5mm;overflow:hidden;height:42mm;display:flex;flex-direction:column}.ev img{width:100%;flex:1;min-height:0;object-fit:cover;display:block}.ev .em{flex:1;display:grid;place-items:center;color:#94a3b8;font-weight:800;font-size:10pt;background:repeating-linear-gradient(45deg,#f8fafc 0 6mm,#f1f5f9 6mm 12mm);text-align:center}.ev figcaption{font-size:8.5pt;font-weight:800;padding:1.2mm 2mm;background:#eef2f7;color:${NAVY};text-align:center;min-height:6mm}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm}.kp>div{border:.35mm solid #d5dde8;border-radius:2.5mm;text-align:center;padding:2mm}.kp b{display:block;font-size:16pt;color:${NAVY}}.kp small{font-size:8pt;font-weight:800;color:#64748b}
.pb{height:3.5mm;background:#e2e8f0;border-radius:2mm;overflow:hidden;margin-top:1.5mm}.pb i{display:block;height:100%;background:linear-gradient(90deg,#16a34a,#4ade80)}
.lines{background:repeating-linear-gradient(transparent 0 6.6mm,#cbd5e1 6.6mm 6.9mm);min-height:14mm;max-height:21mm;overflow:hidden;font-size:10pt;font-weight:700;line-height:6.9mm;white-space:pre-wrap}
.sg{margin:4mm 2mm 0;display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;text-align:center;font-size:10pt;font-weight:800}.sg i{display:block;height:9mm;border-bottom:.3mm dashed #94a3b8;margin-bottom:1mm}.sg b{display:block;color:#64748b;font-size:8.5pt}
.ft{position:absolute;bottom:8mm;right:12mm;left:12mm;display:flex;justify-content:space-between;border-top:.4mm solid ${NAVY};padding-top:1.3mm;font-size:7.8pt;font-weight:700;color:#64748b}
.chips{display:flex;gap:2mm;flex-wrap:wrap;justify-content:center;margin-top:3mm}.chips span{border-radius:9mm;padding:1mm 4mm;font-size:9.5pt;font-weight:900;color:#fff}`;
export async function reportHtml(api, r, imgs = {}) {
  const S = arr(r.strats).map(P).filter(Boolean); const m = (r.topic || r.lesson || "").trim(); const subj = SUBJN[r.subj] || r.subjTxt || ""; const sch = (api.SP && api.SP.name) || "";
  const d = r.date ? new Date(r.date + "T12:00:00") : null; const dot = v => v ? esc(v) : `<span class="dot"></span>`;
  const head = `<div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${esc((api.SP && api.SP.region) || "الإدارة العامة للتعليم بمحافظة جدة")}<br><b>${esc(sch)}</b></div><div class="c">${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div>${api.schoolLogo ? `<img class="lg" src="${api.schoolLogo}">` : "<span></span>"}</div><div class="fr"></div><div class="fr2"></div>`;
  const foot = (p) => `<div class="ft"><span>${esc(sch)}</span><span>تقرير تطبيق استراتيجية تدريس${r.by ? " — " + esc(r.by) : ""}</span><span>صفحة ${ar(p)}</span></div>`;
  const goals = arr(r.goals).filter(x => String(x).trim()); const G = goals.length ? goals : S.flatMap(s => s.goals.map(g => fill(g, m)));
  let pg = 1;
  let h = `<section class="pg">${head}<div class="t1"><h1>تقرير تطبيق استراتيجية تدريس</h1><div>الفصل الدراسي الأول — العام الدراسي ١٤٤٨هـ</div></div>
  <div class="chips">${S.map(s => `<span style="background:${s.col}">${s.ic} ${esc(s.n)}</span>`).join("")}</div>
  <div class="info"><div class="w2"><small>اسم المعلم</small><b>${dot(r.by)}</b></div><div><small>المادة</small><b>${dot(subj)}</b></div><div><small>الصف / الفصل</small><b>${dot([GRADEN[r.grade], r.clsN].filter(Boolean).join(" — "))}</b></div>
    <div class="w2"><small>عنوان الدرس</small><b>${dot(r.lesson)}</b></div><div><small>الموضوع / المهارة</small><b>${dot(r.topic)}</b></div><div><small>الوحدة</small><b>${dot(r.unit)}</b></div>
    <div><small>التاريخ الهجري</small><b>${d ? hij(d) : dot("")}</b></div><div><small>التاريخ الميلادي</small><b>${d ? ar(d.toLocaleDateString("en-GB")) : dot("")}</b></div><div><small>اليوم / الحصة</small><b>${d ? d.toLocaleDateString("ar-SA", { weekday: "long" }) : ""}${r.period ? " — الحصة " + esc(r.period) : d ? "" : dot("")}</b></div><div><small>عدد الطلاب</small><b>${r.n ? ar(r.n) : dot("")}</b></div></div>
  <div class="h">أهداف الدرس</div><ul class="gl">${G.map(g => `<li>${esc(g)}</li>`).join("")}</ul>
  <div class="h">الاستراتيجية المختارة ومبرر الاختيار</div>
  ${S.map(s => `<div class="sc"><div class="tt"><div class="ic" style="background:${s.col}">${s.ic}</div><div><b style="color:${s.col}">${esc(s.n)}</b><small>${esc(s.sub)} • ${esc(s.when)} • ${esc(s.t)}</small></div></div><p>${esc(s.idea)}</p>${S.length === 1 ? `<div style="margin:2mm 0">${flowSvg(s.scenes, s.col)}</div>` : ""}<div class="why"><b>لماذا تناسب هذا الدرس؟</b> ${esc(s.why)}</div></div>`).join("")}
  ${foot(pg)}</section>`;
  for (const s of S) { pg++;
    const ex = s.ex[r.subj] || Object.values(s.ex)[0];
    h += `<section class="pg">${head}<div class="t1" style="margin-top:4mm"><h1 style="font-size:16pt;color:${s.col}">${s.ic} كيف أطبّق «${esc(s.n)}» في درسي؟</h1><div>${m ? `الموضوع: ${esc(m)} • ` : ""}الزمن المقترح: ${esc(s.t)}</div></div>
    ${S.length > 1 ? `<div style="margin-top:4mm">${flowSvg(s.scenes, s.col, 112)}</div>` : ""}
    <div class="h">خطوات التطبيق للمعلم</div><ol class="stp">${s.steps.map(x => `<li>${esc(fill(x, m))}</li>`).join("")}</ol>
    <div class="h">مثال تطبيقي${subj ? " في " + esc(subj) : ""}</div><div class="exb"><b>مثال: </b>${esc(ex)}</div>
    <div class="h">توزيع زمن الحصة (٤٥ دقيقة)</div><table><tr><th style="width:15mm">الزمن</th><th style="width:30mm">المرحلة</th><th>ما يفعله المعلم</th><th>ما يفعله الطالب</th></tr>${s.plan.map(([t, a, b, c]) => `<tr><td class="c">${ar(t)} د</td><td class="c" style="color:${s.col}">${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</table>
    <div class="two" style="margin-top:4mm"><div class="box"><b>✔ مؤشرات نجاح التطبيق</b><ul class="gl" style="margin-top:1mm">${s.success.map(x => `<li style="font-size:9.5pt">${esc(x)}</li>`).join("")}</ul></div><div class="box av"><b>⚠ تجنّب</b><div style="margin-top:1mm">${esc(s.avoid)}</div>${arr(SUPPORT[s.id]).filter(k => LIB[k]).length ? `<div style="margin-top:2mm;color:#0f172a"><b style="color:${NAVY}">أدوات مساندة من المكتبة: </b>${arr(SUPPORT[s.id]).filter(k => LIB[k]).map(k => esc(LIB[k].n)).join("، ")}</div>` : ""}</div></div>
    ${foot(pg)}</section>`; }
  pg++; const pct = r.n && r.ok !== "" && r.ok != null ? Math.round(+r.ok / +r.n * 100) : null; const E = arr(r.ev); const slots = Math.max(4, E.length);
  h += `<section class="pg">${head}<div class="h" style="margin-top:6mm">شواهد التطبيق</div>
  <div class="ev">${Array.from({ length: Math.min(slots, 4) }).map((_, i) => { const e = E[i]; const src = e && imgs[e.id]; return `<figure>${src ? `<img src="${src}">` : `<div class="em">📷<br>مكان الشاهد ${ar(i + 1)}</div>`}<figcaption>${e && e.cap ? esc(e.cap) : "&nbsp;"}</figcaption></figure>`; }).join("")}</div>
  <div class="h">وصف التنفيذ</div><div class="lines">${esc(r.notes || "")}</div>
  <div class="h">أثر التطبيق (بطاقة الخروج)</div><div class="kp"><div><b>${r.n ? ar(r.n) : "—"}</b><small>عدد الطلاب</small></div><div><b>${r.ok !== "" && r.ok != null ? ar(r.ok) : "—"}</b><small>أجابوا صحيحاً</small></div><div><b>${pct != null ? ar(pct) + "٪" : "—"}</b><small>نسبة الإتقان</small><div class="pb"><i style="width:${pct || 0}%"></i></div></div><div><b style="font-size:11pt;padding-top:2mm">${pct == null ? "—" : pct >= 80 ? "متقن" : pct >= 60 ? "قريب من الإتقان" : "يحتاج إعادة تعليم"}</b><small>الحكم</small></div></div>
  ${r.refl ? `<div class="h">تأمل المعلم</div><div class="box">${esc(r.refl)}</div>` : ""}
  <div class="h">التوصيات</div><ul class="gl">${[...(r.recs ? String(r.recs).split("\n").filter(Boolean) : []), ...recsOf(r)].slice(0, 5).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <div class="sg"><div><i></i>معلم المادة<b>${esc(r.by || "")}</b></div><div><i></i>وكيل الشؤون التعليمية<b>&nbsp;</b></div><div><i></i>مدير المدرسة<b>${esc((api.SP && (api.SP.principal || api.SP.manager)) || "")}</b></div></div>
  ${foot(pg)}</section>`;
  return h;
}
async function printReport(api, r) {
  const ids = arr(r.ev).map(e => e.id); let imgs = {}; if (r.id && ids.length) { try { imgs = obj(await api.get(`${IMG}/${r.id}`)); } catch {} }
  const body = await reportHtml(api, r, imgs);
  const html = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير تطبيق استراتيجية${r.by ? " — " + esc(r.by) : ""}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet"><base href="${location.origin}/"><style>${RCSS}</style></head><body><div class="bar">تقرير تطبيق استراتيجية تدريس <button onclick="print()">🖨 طباعة / حفظ PDF</button></div>${body}<script>(async()=>{try{await document.fonts.ready}catch(e){}await Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));setTimeout(()=>print(),500)})()</script></body></html>`;
  if (api.print) { api.print(html); return; }
  const w = window.open("", "_blank"); if (!w) { alert("اسمح بفتح النوافذ المنبثقة للطباعة"); return; } w.document.write(html); w.document.close();
}

// ═════ الواجهة
const CSS = `.sp{display:grid;gap:12px}.sp *{box-sizing:border-box}
.sp-hero{background:linear-gradient(135deg,#0b1f3a,${NAVY} 60%,#1e3a6b);color:#fff;border-radius:22px;padding:16px 18px;position:relative;overflow:hidden}.sp-hero:after{content:"";position:absolute;bottom:0;left:0;right:0;height:4px;background:linear-gradient(90deg,${GOLD},#f5d77a,${GOLD})}
.sp-hero h3{margin:0;font-size:20px;font-weight:900}.sp-hero small{opacity:.88;font-weight:700}
.sp-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.sp-tab{border:none;border-radius:999px;padding:8px 14px;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;background:rgba(255,255,255,.12);color:#fff}.sp-tab.on{background:${GOLD};color:${NAVY}}
.sp-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:14px;display:grid;gap:10px;box-shadow:0 2px 10px rgba(15,40,71,.05)}
.sp-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.sp-s{border:2px solid #e2e8f0;border-radius:16px;padding:12px;background:#fff;cursor:pointer;text-align:right;font-family:inherit;display:grid;gap:6px;transition:.15s}.sp-s:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(15,40,71,.1)}.sp-s.on{border-color:${GOLD};background:#fffbeb;box-shadow:0 0 0 3px #fde68a}
.sp-s b{font-size:15px}.sp-s small{color:#64748b;font-weight:700;font-size:12px;line-height:1.6}
.sp-b{border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 14px;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;background:#fff;color:${NAVY}}.sp-b.d{background:${NAVY};color:#f5d77a;border-color:${NAVY}}.sp-b.g{background:${GOLD};color:${NAVY};border-color:${GOLD}}.sp-b.r{color:#b91c1c;border-color:#fecaca}.sp-b:disabled{opacity:.5}
.sp-in{width:100%;padding:9px 12px;border-radius:12px;border:1.5px solid #cbd5e1;font-family:inherit;font-size:14px;font-weight:700;background:#fff}
.sp-l{display:grid;gap:4px;font-weight:900;font-size:12.5px;color:${NAVY}}
.sp-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.sp-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sp-ph figure{margin:0;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;position:relative;background:#f8fafc}.sp-ph img{width:100%;height:115px;object-fit:cover;display:block}.sp-ph input{width:100%;border:none;border-top:1px solid #e2e8f0;padding:6px;font-family:inherit;font-size:12px;font-weight:700}.sp-ph .x{position:absolute;top:5px;left:5px;border:none;border-radius:8px;background:#dc2626;color:#fff;font-weight:900;cursor:pointer;width:24px;height:24px}
.sp-up{border:2px dashed #94a3b8;border-radius:12px;min-height:150px;display:grid;place-items:center;text-align:center;font-weight:900;color:#475569;cursor:pointer;background:#f8fafc}
.sp-col{border-radius:16px;padding:12px;display:grid;gap:6px;align-content:start}.sp-col h4{margin:0;font-size:15px}.sp-it{background:#fff;border-radius:12px;padding:8px 10px;font-size:13px;font-weight:700;line-height:1.7;border:1px solid rgba(0,0,0,.06)}.sp-it b{font-size:13.5px}
.sp-svg svg{display:block}`;

export function StratPro({ api, me = {} }) {
  const [tab, setTab] = useState("new"); const [R, setR] = useState(null); const [classes, setClasses] = useState([]);
  const blank = () => ({ id: "", by: me.name || "", subj: "", grade: "", ck: "", clsN: "", unit: "", lesson: "", topic: "", date: tdy(), period: "", strats: [], goals: [], notes: "", n: "", ok: "", refl: "", recs: "", ev: [] });
  const [r, setRr] = useState(blank); const [img, setImg] = useState({}); const [up, setUp] = useState(false); const [busy, setBusy] = useState(""); const [view, setView] = useState(null); const [flt, setFlt] = useState({ q: "", s: "" });
  const set = (k, v) => setRr(o => ({ ...o, [k]: v }));
  const load = () => api.get(REC).then(v => setR(Object.values(obj(v)).sort((a, b) => (b.at || 0) - (a.at || 0)))).catch(() => setR([]));
  useEffect(() => { load(); if (api.roster) api.roster().then(x => setClasses(Object.keys(obj(x)).sort())).catch(() => {}); }, []);
  const m = (r.topic || r.lesson || "").trim();
  const sugg = useMemo(() => { const p = PRIO[r.subj] || []; return [...PRO].sort((a, b) => { const ia = p.indexOf(a.id), ib = p.indexOf(b.id); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); }); }, [r.subj]);
  const togS = id => setRr(o => { const has = o.strats.includes(id); if (!has && o.strats.length >= 3) { alert("اختر ٣ استراتيجيات كحد أقصى"); return o; } const strats = has ? o.strats.filter(x => x !== id) : [...o.strats, id]; return { ...o, strats, goals: strats.flatMap(i => P(i).goals.map(g => fill(g, (o.topic || o.lesson || "").trim()))).slice(0, 4) }; });
  const addImgs = async files => { const room = 4 - r.ev.length; if (room <= 0) return; setUp(true); const add = []; const s2 = {};
    for (const f of [...files].slice(0, room)) { if (!/^image\//.test(f.type)) continue; try { const d = await squeeze(f); const id = "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); s2[id] = d; add.push({ id, cap: "" }); } catch {} }
    setImg(o => ({ ...o, ...s2 })); setRr(o => ({ ...o, ev: [...o.ev, ...add] })); setUp(false); };
  const save = async () => { if (!r.strats.length) { alert("اختر استراتيجية واحدة على الأقل"); return null; } if (!r.lesson.trim()) { alert("اكتب عنوان الدرس"); return null; }
    setBusy("save"); const id = r.id || "p" + Date.now().toString(36); const x = { ...r, id, by: r.by || me.name || "", clsN: r.ck ? (api.cls ? api.cls(r.ck) : r.ck) : r.clsN, at: r.at || Date.now(), upd: Date.now() };
    for (const e of x.ev) if (img[e.id] && !e.up) { await api.put(`${IMG}/${id}/${e.id}`, img[e.id]); e.up = 1; }
    const ok = await api.put(`${REC}/${id}`, x); setBusy(""); if (ok === false) { alert("⚠️ تعذّر الحفظ"); return null; }
    setRr(x); setR(L => [x, ...arr(L).filter(y => y.id !== id)]); return x; };
  const openRec = async x => { setRr({ ...blank(), ...x, ev: arr(x.ev), goals: arr(x.goals), strats: arr(x.strats) }); setTab("new"); try { setImg(obj(await api.get(`${IMG}/${x.id}`))); } catch { setImg({}); } window.scrollTo({ top: 0, behavior: "smooth" }); };
  const del = async x => { if (!window.confirm("حذف التقرير؟")) return; await api.put(`${REC}/${x.id}`, null); await api.put(`${IMG}/${x.id}`, null); setR(L => L.filter(y => y.id !== x.id)); };
  const mine = arr(R).filter(x => api.admin || x.by === me.name).filter(x => (!flt.s || arr(x.strats).includes(flt.s)) && (!flt.q || `${x.by} ${x.lesson} ${x.topic} ${SUBJN[x.subj] || ""}`.includes(flt.q)));
  const Tb = (k, l) => <button className={`sp-tab ${tab === k ? "on" : ""}`} onClick={() => { setTab(k); setView(null); }}>{l}</button>;

  return <div className="sp"><style>{CSS}</style>
    <div className="sp-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 38 }}>📑</span><div style={{ flex: 1 }}><h3>الاستراتيجيات المعتمدة وتقرير التطبيق</h3><small>١٢ استراتيجية واقعية مختارة بعد موازنة كتاب «٢٠٠ فكرة تدريسية» بالدليل العملي للمرحلة المتوسطة — اختر لدرسك، طبّق، ارفع الشواهد، واطبع تقريراً احترافياً</small></div></div>
      <div className="sp-tabs">{Tb("new", "✍️ تقرير جديد")}{Tb("lib", "📘 الاستراتيجيات المعتمدة")}{Tb("cmp", "⚖️ الموازنة مع الكتاب")}{Tb("list", api.admin ? `📊 تقارير المعلمين (${ar(arr(R).length)})` : `🗂️ تقاريري (${ar(arr(R).filter(x => x.by === me.name).length)})`)}</div></div>

    {tab === "new" && <>
      <div className="sp-card"><b style={{ color: NAVY, fontSize: 16 }}>١) بيانات الدرس</b>
        <div className="sp-f">
          <label className="sp-l">اسم المعلم<input className="sp-in" value={r.by} disabled={!api.admin && !!me.name} onChange={e => set("by", e.target.value)} /></label>
          <label className="sp-l">المادة<select className="sp-in" value={r.subj} onChange={e => set("subj", e.target.value)}><option value="">— اختر —</option>{Object.entries(SUBJN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="sp-l">الصف<select className="sp-in" value={r.grade} onChange={e => set("grade", e.target.value)}><option value="">— اختر —</option>{Object.entries(GRADEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="sp-l">الفصل{classes.length ? <select className="sp-in" value={r.ck} onChange={e => set("ck", e.target.value)}><option value="">—</option>{classes.filter(c => !r.grade || c.split("-")[0] === r.grade).map(c => <option key={c} value={c}>{api.cls ? api.cls(c) : c}</option>)}</select> : <input className="sp-in" value={r.clsN} onChange={e => set("clsN", e.target.value)} />}</label>
          <label className="sp-l">الوحدة<input className="sp-in" value={r.unit} onChange={e => set("unit", e.target.value)} /></label>
          <label className="sp-l">عنوان الدرس<input className="sp-in" value={r.lesson} placeholder="مثال: حل المعادلات ذات الخطوتين" onChange={e => set("lesson", e.target.value)} /></label>
          <label className="sp-l">الموضوع / المهارة<input className="sp-in" value={r.topic} placeholder="المهارة المستهدفة" onChange={e => set("topic", e.target.value)} /></label>
          <label className="sp-l">التاريخ<input type="date" className="sp-in" value={r.date} onChange={e => set("date", e.target.value)} /><small style={{ color: "#64748b" }}>{r.date ? hij(new Date(r.date + "T12:00:00")) : ""}</small></label>
          <label className="sp-l">الحصة<select className="sp-in" value={r.period} onChange={e => set("period", e.target.value)}><option value="">—</option>{["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة"].map(x => <option key={x}>{x}</option>)}</select></label>
        </div></div>

      <div className="sp-card"><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY, fontSize: 16 }}>٢) اختر الاستراتيجية المناسبة (١–٣)</b>{r.subj && <small style={{ color: "#a16207", fontWeight: 800 }}>⭐ مرتبة حسب أولوية «{SUBJN[r.subj]}» في الدليل</small>}</div>
        <div className="sp-g">{sugg.map(s => { const on = r.strats.includes(s.id); const top = (PRIO[r.subj] || []).slice(0, 3).includes(s.id); return <button key={s.id} className={`sp-s ${on ? "on" : ""}`} onClick={() => togS(s.id)}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 40, height: 40, borderRadius: 12, background: s.col, display: "grid", placeItems: "center", fontSize: 21 }}>{s.ic}</span><div style={{ flex: 1 }}><b style={{ color: s.col }}>{s.n}</b><small style={{ display: "block" }}>{s.sub}</small></div>{on ? <span style={{ fontSize: 20 }}>✅</span> : top ? <span title="أولوية للمادة">⭐</span> : null}</div>
          <small>{s.when} • {s.t}</small></button>; })}</div></div>

      {r.strats.map(id => { const s = P(id); return <div key={id} className="sp-card" style={{ borderColor: s.col + "55" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ width: 46, height: 46, borderRadius: 14, background: s.col, display: "grid", placeItems: "center", fontSize: 24 }}>{s.ic}</span><div style={{ flex: 1 }}><b style={{ fontSize: 17, color: s.col }}>كيف أطبّق «{s.n}»{m ? ` في درس «${m}»` : ""}؟</b><small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>{s.idea}</small></div></div>
        <div className="sp-svg" dangerouslySetInnerHTML={{ __html: flowSvg(s.scenes, s.col) }} />
        <ol style={{ margin: 0, paddingRight: 22, display: "grid", gap: 6, fontWeight: 700, lineHeight: 1.8 }}>{s.steps.map((x, i) => <li key={i}>{fill(x, m)}</li>)}</ol>
        <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "8px 12px", fontWeight: 700 }}><b style={{ color: "#a16207" }}>مثال{r.subj ? ` في ${SUBJN[r.subj]}` : ""}: </b>{s.ex[r.subj] || Object.values(s.ex)[0]}</div>
        <div style={{ background: "#fff7f7", border: "1px solid #fecaca", borderRadius: 12, padding: "8px 12px", fontWeight: 700 }}><b style={{ color: "#b91c1c" }}>⚠ تجنّب: </b>{s.avoid}</div></div>; })}

      {r.strats.length > 0 && <div className="sp-card"><b style={{ color: NAVY, fontSize: 16 }}>٣) الأهداف والتنفيذ والشواهد</b>
        <label className="sp-l">أهداف الدرس (سطر لكل هدف — مقترحة تلقائياً ويمكن تعديلها)<textarea className="sp-in" style={{ minHeight: 80, lineHeight: 1.9 }} value={r.goals.join("\n")} onChange={e => set("goals", e.target.value.split("\n"))} /></label>
        <label className="sp-l">وصف التنفيذ<textarea className="sp-in" style={{ minHeight: 90, lineHeight: 1.9 }} value={r.notes} placeholder="كيف نُفّذت الاستراتيجية؟ كيف تفاعل الطلاب؟" onChange={e => set("notes", e.target.value)} /></label>
        <div className="sp-f"><label className="sp-l">عدد الطلاب الحاضرين<input type="number" className="sp-in" value={r.n} onChange={e => set("n", e.target.value)} /></label><label className="sp-l">أجابوا بطاقة الخروج صحيحاً<input type="number" className="sp-in" value={r.ok} onChange={e => set("ok", e.target.value)} /></label>
          <div className="sp-l">نسبة الإتقان<div style={{ fontSize: 22, fontWeight: 900, color: r.n && r.ok !== "" ? (+r.ok / +r.n >= .8 ? "#15803d" : +r.ok / +r.n >= .6 ? "#ca8a04" : "#dc2626") : "#94a3b8" }}>{r.n && r.ok !== "" ? ar(Math.round(+r.ok / +r.n * 100)) + "٪" : "—"}</div></div></div>
        <label className="sp-l">تأمل المعلم (ما الذي نجح؟ وما الذي سأغيره؟)<textarea className="sp-in" style={{ minHeight: 60 }} value={r.refl} onChange={e => set("refl", e.target.value)} /></label>
        <label className="sp-l">توصيات إضافية (اختياري — تُضاف إلى التوصيات التلقائية)<textarea className="sp-in" style={{ minHeight: 50 }} value={r.recs} onChange={e => set("recs", e.target.value)} /></label>
        <b style={{ color: NAVY }}>📷 صور الشواهد (حتى ٤ صور)</b>
        <div className="sp-ph">{r.ev.map((e, i) => <figure key={e.id}>{img[e.id] ? <img src={img[e.id]} alt="" /> : <div style={{ height: 115, display: "grid", placeItems: "center" }}>⏳</div>}<input value={e.cap} placeholder="وصف الشاهد…" onChange={ev => setRr(o => ({ ...o, ev: o.ev.map((x, j) => j === i ? { ...x, cap: ev.target.value } : x) }))} /><button className="x" onClick={async () => { if (r.id && e.up) await api.put(`${IMG}/${r.id}/${e.id}`, null); setRr(o => ({ ...o, ev: o.ev.filter((_, j) => j !== i) })); }}>✕</button></figure>)}
          {r.ev.length < 4 && <label className="sp-up">{up ? "⏳ جارٍ التجهيز…" : <span>📷<br />إضافة صور الشواهد<br /><small>حتى {ar(4 - r.ev.length)}</small></span>}<input type="file" accept="image/*" multiple hidden onChange={e => { addImgs(e.target.files); e.target.value = ""; }} /></label>}</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="sp-b d" disabled={!!busy} onClick={async () => { if (await save()) alert("✅ حُفظ التقرير"); }}>{busy === "save" ? "⏳" : "💾"} حفظ التقرير</button>
          <button className="sp-b g" disabled={!!busy} onClick={async () => { const x = await save(); if (x) { setBusy("p"); await printReport(api, x); setBusy(""); } }}>🖨 حفظ وطباعة التقرير</button>
          <button className="sp-b" onClick={() => printReport(api, { ...r, ev: [], by: r.by, notes: "", n: "", ok: "" })}>📄 طباعة نموذج فارغ للتعبئة اليدوية</button>
          <button className="sp-b r" onClick={() => { setRr(blank()); setImg({}); }}>➕ تقرير جديد</button></div>
      </div>}
    </>}

    {tab === "lib" && <div className="sp-g" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))" }}>{PRO.map(s => <div key={s.id} className="sp-card" style={{ borderTop: `5px solid ${s.col}` }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 42, height: 42, borderRadius: 12, background: s.col, display: "grid", placeItems: "center", fontSize: 22 }}>{s.ic}</span><div><b style={{ color: s.col, fontSize: 16 }}>{s.n}</b><small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>{s.sub}</small></div></div>
      <div className="sp-svg" dangerouslySetInnerHTML={{ __html: flowSvg(s.scenes, s.col) }} />
      <small style={{ fontWeight: 700, lineHeight: 1.8 }}>{s.idea}</small>
      <small style={{ color: "#475569", fontWeight: 800 }}>🕒 {s.t} • {s.when}</small>
      <small style={{ color: "#64748b", fontWeight: 700 }}>تناسب: {Object.entries(PRIO).filter(([, L]) => L.includes(s.id)).map(([k]) => SUBJN[k]).join("، ")}</small>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="sp-b d" onClick={() => { setRr(o => ({ ...o, strats: o.strats.includes(s.id) ? o.strats : [...o.strats, s.id].slice(-3), goals: [...new Set([...o.strats, s.id])].slice(-3).flatMap(i => P(i).goals.map(g => fill(g, (o.topic || o.lesson || "").trim()))).slice(0, 4) })); setTab("new"); }}>✍️ اخترها لدرسي</button><button className="sp-b" onClick={() => printReport(api, { strats: [s.id], ev: [], goals: [] })}>📄 طباعة دليلها</button></div>
    </div>)}</div>}

    {tab === "cmp" && <div className="sp-card"><div><b style={{ color: NAVY, fontSize: 17 }}>⚖️ موازنة كتاب «استراتيجيات المعلم للتدريس الفعال — ٢٠٠ فكرة» بالدليل العملي للمرحلة المتوسطة</b>
      <div style={{ color: "#475569", fontWeight: 700, lineHeight: 1.9, marginTop: 4 }}>معيار الموازنة: هل للاستراتيجية ناتج تعلم قابل للقياس؟ هل تُنفّذ داخل حصة ٤٥ دقيقة في صف كبير متوسط الأداء دون تجهيز مرهق؟ هل تضمن مساءلة فردية لكل طالب؟ — الاستراتيجيات الفلسفية أو الانطباعية أو الطويلة لا تحقق هذه المعايير، فاستبعدناها أو قيّدنا استخدامها.</div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 10 }}>
        <div className="sp-col" style={{ background: "#eff6ff" }}><h4 style={{ color: "#1d4ed8" }}>✅ معتمدة أساسية ({ar(PRO.length)})</h4>{PRO.map(s => <div key={s.id} className="sp-it"><b style={{ color: s.col }}>{s.ic} {s.n}</b><br /><small style={{ color: "#64748b" }}>من الكتاب يدعمها: {arr(SUPPORT[s.id]).filter(k => LIB[k]).map(k => LIB[k].n).join("، ") || "—"}</small></div>)}</div>
        <div className="sp-col" style={{ background: "#fffbeb" }}><h4 style={{ color: "#a16207" }}>⚠️ تُستخدم بحذر ({ar(CAUTION.length)})</h4>{CAUTION.filter(([k]) => LIB[k]).map(([k, w]) => <div key={k} className="sp-it"><b>{LIB[k].n}</b><br />{w}</div>)}</div>
        <div className="sp-col" style={{ background: "#fef2f2" }}><h4 style={{ color: "#b91c1c" }}>⛔ مستبعدة — غير واقعية لصفنا ({ar(DROP.length)})</h4>{DROP.filter(([k]) => LIB[k]).map(([k, w]) => <div key={k} className="sp-it"><b>{LIB[k].n}</b><br />{w}</div>)}</div>
      </div>
      <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 14, padding: 12, fontWeight: 700, lineHeight: 1.9 }}><b style={{ color: NAVY }}>الخلاصة: </b>ليست كثرة الاستراتيجيات معيار جودة التدريس؛ المعيار أن يختار المعلم الاستراتيجية المناسبة للهدف، وينفّذها بإتقان، ويتحقق من أثرها على تعلم كل طالب ببطاقة خروج. بقية أفكار الكتاب الواقعية متاحة في «📚 المكتبة» كأدوات مساندة داخل الاستراتيجيات المعتمدة.</div></div>}

    {tab === "list" && <div className="sp-card">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><input className="sp-in" style={{ flex: 1, minWidth: 180 }} placeholder="بحث بالمعلم أو الدرس أو المادة…" value={flt.q} onChange={e => setFlt(o => ({ ...o, q: e.target.value }))} /><select className="sp-in" style={{ width: 230 }} value={flt.s} onChange={e => setFlt(o => ({ ...o, s: e.target.value }))}><option value="">كل الاستراتيجيات</option>{PRO.map(s => <option key={s.id} value={s.id}>{s.n}</option>)}</select></div>
      {api.admin && arr(R).length > 0 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{PRO.map(s => { const c = arr(R).filter(x => arr(x.strats).includes(s.id)).length; return c ? <span key={s.id} style={{ background: s.col + "18", color: s.col, borderRadius: 999, padding: "4px 10px", fontWeight: 900, fontSize: 12.5 }}>{s.ic} {s.n}: {ar(c)}</span> : null; })}</div>}
      {R == null ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 900 }}>⏳</div> : !mine.length ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 16 }}>لا توجد تقارير بعد</div> :
        mine.map(x => { const pct = x.n && x.ok !== "" ? Math.round(+x.ok / +x.n * 100) : null; return <div key={x.id} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: "1px solid #e2e8f0", borderRadius: 14, padding: "10px 12px" }}>
          <div style={{ display: "flex", gap: 3 }}>{arr(x.strats).map(i => P(i) && <span key={i} title={P(i).n} style={{ width: 32, height: 32, borderRadius: 10, background: P(i).col, display: "grid", placeItems: "center" }}>{P(i).ic}</span>)}</div>
          <div style={{ flex: 1, minWidth: 200 }}><b>{x.lesson}</b><small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>{api.admin ? x.by + " • " : ""}{SUBJN[x.subj] || ""} {GRADEN[x.grade] ? "• " + GRADEN[x.grade] : ""} {x.clsN ? "• " + x.clsN : ""} • {x.date ? hij(new Date(x.date + "T12:00:00")) : ""} • 📷 {ar(arr(x.ev).length)}</small></div>
          {pct != null && <span style={{ fontWeight: 900, color: pct >= 80 ? "#15803d" : pct >= 60 ? "#ca8a04" : "#dc2626" }}>{ar(pct)}٪</span>}
          <button className="sp-b" onClick={() => openRec(x)}>✏️ فتح</button><button className="sp-b g" onClick={() => printReport(api, x)}>🖨 طباعة</button>{(api.admin || x.by === me.name) && <button className="sp-b r" onClick={() => del(x)}>🗑</button>}</div>; })}
    </div>}
  </div>;
}
