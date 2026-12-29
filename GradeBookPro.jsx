// ══════════════════════════════════════════════════════════════════
// 📝 رصد الدرجات — اختيار المادة والمعلم ونوع الاختبار والفصل والدرجة العظمى، ثم رصد درجة كل طالب
// • الأسماء تُجلب تلقائياً من كشوف الفصول في الموقع (نظام الغياب / نافذ)
// • الحفظ ← تحليل فوري وتقرير مطبوع ← مقارنة بين الفصول وأنواع الاختبارات وتقدم الطالب
// قاعدة البيانات: school-grades/{id} = { subj, teacher, type, title, ck, max, date, marks:{sid: درجة | "غ"}, names, by, at }
// ══════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo, useRef } from "react";
import { rdFixRec, rdTokens } from "./reading/rdEngine.js";
import { GbRecDash, GbOverview, GB_ND_CSS } from "./GbDash.jsx";

const NODE = "school-grades";
const CFG = "school-grades-cfg"; // { req: { type, title, max, date } } — الاختبار المطلوب رصده (يظهر للمعلم عبر الرابط المباشر ‎#teacher:grades‎)
const tkn = s => nrm(String(s || "").replace(/\s*\(.*?\)\s*/g, " ")).split(/\s+/).filter(Boolean);
const IX = "school-grades-stu"; // فهرس لكل طالب: school-grades-stu/{ck}/{sid}/{recId} — تقرأ منه صفحة الطالب وولي الأمر
const RD = { TXT: "school-rd-txt", RES: "school-rd-res" };
const ixKey = sid => String(sid).replace(/[.#$[\]/]/g, "");
const ixPatch = (rec, prev) => { const P = {}; const e = { s: rec.subj, ty: rec.type, ti: rec.title || "", mx: +rec.max, d: rec.date, t: rec.teacher || "", at: rec.up || Date.now() };
  Object.entries(obj(rec.marks)).forEach(([sid, v]) => { P[`${IX}/${rec.ck}/${ixKey(sid)}/${rec.id}`] = { ...e, v }; });
  if (prev) Object.keys(obj(prev.marks)).forEach(sid => { if (prev.ck !== rec.ck || obj(rec.marks)[sid] == null) P[`${IX}/${prev.ck}/${ixKey(sid)}/${rec.id}`] = null; });
  return P; };
const NAVY = "#0b2545", GOLD = "#c9a227";
const TYPES = ["اختبار ورقي", "تشخيصي", "تكويني", "تجريبي", "اختبار فترة", "نافس تجريبي", "نهائي"];
const MAXES = Array.from({ length: 21 }, (_, i) => i + 10); // من ١٠ إلى ٣٠
const SUBJ_STD = ["لغتي", "رياضيات", "علوم", "انجليزي", "الدراسات الإسلامية", "اجتماعيات", "المهارات الرقمية", "التفكير الناقد", "المهارات الحياتية", "التربية الفنية", "التربية البدنية"];
const BANDS = [
  { k: "ex", t: "ممتاز", min: 90, c: "#15803d", bg: "#dcfce7" },
  { k: "vg", t: "جيد جداً", min: 80, c: "#0e7490", bg: "#cffafe" },
  { k: "gd", t: "جيد", min: 65, c: "#2563eb", bg: "#dbeafe" },
  { k: "ac", t: "مقبول", min: 50, c: "#d97706", bg: "#fef3c7" },
  { k: "wk", t: "دون المستوى", min: 0, c: "#dc2626", bg: "#fee2e2" },
];
const bandOf = p => BANDS.find(b => p >= b.min) || BANDS[4];
const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const f1 = n => n == null || !isFinite(n) ? "—" : ar(Math.round(n * 10) / 10);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(Boolean) : (v && typeof v === "object" ? Object.values(v).filter(Boolean) : []);
const nrm = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const dAr = k => { try { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return k; } };
const toNum = v => { const s = String(v ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[٫,]/g, ".").trim(); if (s === "") return null; const n = +s; return isFinite(n) ? n : NaN; };
const typeOrd = t => { const i = TYPES.indexOf(t); return i < 0 ? 99 : i; };
const subjRe = s => { const n = nrm(s); if (/لغتي|عربي/.test(n)) return /لغتي|عربي/; if (/رياض/.test(n)) return /رياض/; if (/علوم/.test(n)) return /علوم/; if (/انجليز|english/i.test(n)) return /انجليز|english/i; if (/اسلام|دين|قران|توحيد|فقه/.test(n)) return /اسلام|دين|قران/; if (/اجتماع/.test(n)) return /اجتماع/; if (/رقمي/.test(n)) return /رقمي/; if (/تفكير|ناقد/.test(n)) return /تفكير|ناقد/; if (/حياتي|اسري/.test(n)) return /حياتي|اسري/; if (/فني/.test(n)) return /فني/; if (/بدني/.test(n)) return /بدني/; return new RegExp(n.split(" ")[0] || "^$"); };

// إحصاء سجل
function stats(rec) {
  const M = obj(rec.marks); const max = +rec.max || 10; const vals = Object.values(M).filter(v => typeof v === "number");
  const P = vals.map(v => v / max * 100).sort((a, b) => a - b); const n = P.length;
  const mean = n ? P.reduce((a, b) => a + b, 0) / n : null; const sd = n ? Math.sqrt(P.reduce((a, b) => a + (b - mean) ** 2, 0) / n) : null;
  const med = n ? (n % 2 ? P[(n - 1) / 2] : (P[n / 2 - 1] + P[n / 2]) / 2) : null;
  return { n, abs: Object.values(M).filter(v => v === "غ").length, mean, sd, med, hi: n ? P[n - 1] : null, lo: n ? P[0] : null, pass: n ? P.filter(p => p >= 50).length / n * 100 : null, ex: n ? P.filter(p => p >= 90).length / n * 100 : null, bands: BANDS.map(b => P.filter(p => bandOf(p).k === b.k).length), meanRaw: mean == null ? null : mean * max / 100 };
}
const CSS = `
.gb{font-family:Cairo,Tahoma,sans-serif;direction:rtl;color:#0f172a}.gb *{box-sizing:border-box}
.gb-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:16px;box-shadow:0 10px 28px -22px rgba(11,37,69,.45)}
.gb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 16px;border-radius:12px;border:1px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:800;font-size:14px;color:#334155;cursor:pointer;white-space:nowrap;transition:all .15s}
.gb-btn:hover{transform:translateY(-1px);box-shadow:0 8px 16px -10px rgba(15,23,42,.45)}.gb-btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.gb-btn.p{background:linear-gradient(135deg,${NAVY},#1e3a8a);color:#fff;border-color:transparent}.gb-btn.g{background:linear-gradient(135deg,${GOLD},#a16207);color:#fff;border-color:transparent}
.gb-btn.ok{background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;border-color:transparent}.gb-btn.red{background:#fff5f5;color:#dc2626;border-color:#fecaca}.gb-btn.sm{padding:6px 11px;font-size:12.5px;border-radius:10px}
.gb-inp{width:100%;min-height:42px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc;padding:8px 12px;font-family:inherit;font-size:14px;font-weight:700;outline:none;color:#0f172a}
.gb-inp:focus{border-color:${GOLD};background:#fff;box-shadow:0 0 0 3px rgba(201,162,39,.18)}
.gb-lbl{display:grid;gap:4px;font-size:12.5px;font-weight:800;color:#475569}
.gb-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:6px;background:#eef2f7;border-radius:16px}
.gb-tab{flex:1;min-width:120px;padding:10px 12px;border-radius:12px;border:none;background:transparent;font-family:inherit;font-weight:900;font-size:13.5px;color:#475569;cursor:pointer}.gb-tab.on{background:#fff;color:${NAVY};box-shadow:0 6px 16px -10px rgba(15,23,42,.5)}
.gb-chip{padding:7px 13px;border-radius:999px;border:1.5px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:800;font-size:13px;cursor:pointer;color:#475569}.gb-chip.on{background:${NAVY};border-color:${NAVY};color:#fff}
.gb-tbl{width:100%;border-collapse:collapse;font-size:13px}.gb-tbl th{background:${NAVY};color:#fff;padding:8px 6px;font-weight:800;white-space:nowrap;position:sticky;top:0;z-index:1}.gb-tbl td{padding:6px;border-bottom:1px solid #eef2f7;text-align:center}.gb-tbl tr:hover td{background:#fffbeb}
.gb-mk{width:84px;height:40px;text-align:center;font-size:17px;font-weight:900;border-radius:10px;border:2px solid #e2e8f0;font-family:inherit;outline:none;background:#fff}
.gb-mk:focus{border-color:${GOLD};box-shadow:0 0 0 3px rgba(201,162,39,.2)}.gb-mk.bad{border-color:#dc2626;background:#fef2f2}
.gb-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}.gb-kpi{border-radius:16px;padding:10px;text-align:center;background:#f8fafc;border:1.5px solid #e2e8f0}.gb-kpi b{display:block;font-size:22px;font-weight:900;color:${NAVY}}.gb-kpi small{font-size:12px;font-weight:800;color:#64748b}
.gb-lv{display:inline-flex;align-items:center;border-radius:999px;padding:2px 10px;font-weight:900;font-size:12px;white-space:nowrap}
.gb-bar{height:10px;border-radius:9px;background:#eef2f7;overflow:hidden}.gb-bar i{display:block;height:100%;border-radius:9px}
.gb-stk{display:flex;height:14px;border-radius:9px;overflow:hidden;background:#eef2f7}.gb-stk i{display:block;height:100%}
.gb-hero{background:linear-gradient(135deg,${NAVY},#13315c 60%,#1e3a8a);color:#fff;border-radius:22px;padding:16px 18px}
.gb-sticky{position:sticky;bottom:8px;z-index:5}
.gb-cols{display:flex;align-items:flex-end;gap:10px;height:190px;padding:8px 4px 0;border-bottom:2px solid #e2e8f0;overflow-x:auto}
.gb-cols>div{flex:1;min-width:46px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:11.5px;font-weight:900}
.gb-cols i{display:block;width:100%;max-width:54px;border-radius:10px 10px 0 0;transition:height .4s}
.gb-note{font-size:12.5px;font-weight:700;color:#64748b;line-height:1.9}
.gb-modal{position:fixed;inset:0;background:rgba(2,6,23,.6);display:flex;align-items:flex-start;justify-content:center;z-index:900;padding:18px 10px;overflow:auto}.gb-modal>div{background:#f8fafc;border-radius:22px;width:100%;max-width:1000px;padding:16px}

.gx-hero{position:relative;overflow:hidden;border-radius:26px;padding:20px 22px;color:#fff;background:radial-gradient(120% 160% at 100% 0%,#1d4ed8 0%,#1e3a8a 38%,${NAVY} 78%);box-shadow:0 24px 48px -28px rgba(11,37,69,.9)}
.gx-hero:before{content:"";position:absolute;width:340px;height:340px;border-radius:50%;left:-110px;top:-170px;background:radial-gradient(circle,rgba(201,162,39,.35),transparent 65%)}
.gx-hero:after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.08) 1px,transparent 1px);background-size:18px 18px;mask-image:linear-gradient(90deg,transparent,#000 70%)}
.gx-hero>*{position:relative;z-index:1}
.gx-ttl{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.gx-ttl .ic{width:54px;height:54px;border-radius:18px;display:grid;place-items:center;font-size:28px;background:linear-gradient(135deg,${GOLD},#f5d77a);box-shadow:0 10px 22px -10px rgba(201,162,39,.9)}
.gx-ttl>div{flex:1 1 220px;min-width:0}.gx-ttl h1{margin:0;font-size:22px;font-weight:900;line-height:1.4}@media(max-width:640px){.gx-ttl h1{font-size:18px}.gx-hero{padding:16px 14px}.gx-kp{grid-template-columns:repeat(2,minmax(0,1fr))}}.gx-ttl p{margin:2px 0 0;font-size:13px;color:#cbd5e1;font-weight:700}
.gx-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:16px}
.gx-kp>div{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:11px 12px;display:flex;align-items:center;gap:10px;backdrop-filter:blur(4px)}
.gx-kp i{font-style:normal;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px;flex:none}
.gx-kp b{display:block;font-size:21px;font-weight:900;line-height:1.1}.gx-kp small{font-size:11.5px;color:#cbd5e1;font-weight:800}
.gx-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:6px;background:#fff;border-radius:20px;border:1px solid #e8edf5;box-shadow:0 10px 26px -22px #0f172a}
.gx-tab{display:flex;align-items:center;justify-content:center;gap:8px;padding:11px 8px;border-radius:15px;border:0;background:transparent;font-family:inherit;font-weight:900;font-size:14px;color:#64748b;cursor:pointer;transition:all .2s}
.gx-tab .e{font-size:18px}.gx-tab em{font-style:normal;background:#eef2f7;color:#475569;border-radius:99px;padding:1px 8px;font-size:11.5px}
.gx-tab.on{background:linear-gradient(135deg,${NAVY},#1e3a8a);color:#fff;box-shadow:0 10px 20px -12px rgba(11,37,69,.9)}.gx-tab.on em{background:${GOLD};color:#fff}
@media(max-width:640px){.gx-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.gx-tab{font-size:12.5px}}
.gx-fb{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#fff;border:1px solid #e8edf5;border-radius:20px;padding:10px;box-shadow:0 10px 26px -24px #0f172a}
.gx-sel{position:relative;display:flex;align-items:center;gap:6px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:0 10px;min-height:42px}
.gx-sel select,.gx-sel input{border:0;background:transparent;font-family:inherit;font-weight:800;font-size:13.5px;color:#0f172a;outline:none;min-height:40px}
.gx-sel:focus-within{border-color:${GOLD};box-shadow:0 0 0 3px rgba(201,162,39,.15);background:#fff}
.gx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.gx-rc{position:relative;text-align:right;font-family:inherit;cursor:pointer;background:#fff;border:1px solid #e8edf5;border-radius:22px;padding:14px;display:grid;gap:10px;box-shadow:0 12px 28px -26px #0f172a;transition:transform .18s,box-shadow .18s;overflow:hidden}
.gx-rc:hover{transform:translateY(-3px);box-shadow:0 22px 36px -24px rgba(11,37,69,.55)}
.gx-rc:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:var(--ac)}
.gx-rh{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;align-items:center}
.gx-si{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;font-size:24px}
.gx-rh b{font-size:16.5px;color:#0f172a;font-weight:900;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-rh span{font-size:12px;color:#64748b;font-weight:800}
.gx-ty{display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:3px 10px;font-size:11.5px;font-weight:900;white-space:nowrap}
.gx-meta{display:flex;gap:6px;flex-wrap:wrap}.gx-meta>span{display:inline-flex;align-items:center;gap:4px;background:#f1f5f9;border-radius:10px;padding:3px 9px;font-size:12px;font-weight:800;color:#334155}
.gx-rs{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center}
.gx-ms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.gx-ms div{background:#f8fafc;border-radius:12px;padding:6px 4px;text-align:center}.gx-ms b{display:block;font-size:15px;font-weight:900}.gx-ms small{font-size:10.5px;color:#64748b;font-weight:800}
.gx-stk{display:flex;height:9px;border-radius:99px;overflow:hidden;background:#eef2f7;gap:2px}.gx-stk i{display:block;height:100%;border-radius:99px}
.gx-av{width:34px;height:34px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:900;font-size:14px;flex:none}
.gx-sec{background:#fff;border:1px solid #e8edf5;border-radius:22px;padding:16px;box-shadow:0 12px 28px -26px #0f172a;display:grid;gap:14px}
.gx-step{display:flex;align-items:center;gap:10px}.gx-step i{font-style:normal;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,${NAVY},#1e3a8a);color:#fde68a;font-weight:900;font-size:14px}.gx-step b{font-size:15px;color:${NAVY};font-weight:900}.gx-step small{color:#94a3b8;font-weight:800;font-size:12px}
.gx-grd{display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px;align-items:start;padding:8px;border-radius:16px;background:#f8fafc}
.gx-grd>b{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:900;padding-top:8px}
.gx-cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px}
.gx-cb{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:14px;padding:8px 6px;text-align:center;transition:all .15s}
.gx-cb b{display:block;font-size:14px;font-weight:900;color:#0f172a}.gx-cb small{font-size:11px;color:#64748b;font-weight:800}
.gx-cb:hover{border-color:var(--gc)}.gx-cb.on{background:var(--gc);border-color:var(--gc)}.gx-cb.on b,.gx-cb.on small{color:#fff}
.gx-ty-b{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:14px;padding:8px 12px;font-weight:900;font-size:13px;color:#334155;display:inline-flex;gap:6px;align-items:center}
.gx-ty-b.on{background:var(--tc);border-color:var(--tc);color:#fff}
.gx-mx{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.gx-mx button{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:12px;min-width:40px;height:38px;font-weight:900;font-size:13px;color:#475569}
.gx-mx button.k{min-width:58px;height:48px;font-size:17px;border-color:#e9d79c;background:#fffbeb;color:#92400e}.gx-mx button.on{background:linear-gradient(135deg,${NAVY},#1e3a8a);border-color:${NAVY};color:#fde68a}
.gx-req{border-radius:24px;padding:16px 18px;background:linear-gradient(135deg,#fffbeb 0%,#fff 55%,#eff6ff 100%);border:1.5px solid #f1dc9b;box-shadow:0 14px 30px -26px rgba(161,98,7,.8);display:grid;gap:12px}
.gx-link{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:#fff;border:1.5px dashed #cbd5e1;border-radius:16px;padding:8px 10px}
.gx-link code{flex:1;min-width:200px;font-size:12.5px;color:#1e3a8a;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gx-st{display:grid;grid-template-columns:30px minmax(0,1fr) 92px 54px minmax(0,110px) 86px;gap:8px;align-items:center;padding:7px 10px;border-radius:14px;border:1px solid #eef2f7;background:#fff}
.gx-st:nth-child(even){background:#fbfcfe}.gx-st .n{font-weight:900;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:720px){.gx-st{grid-template-columns:26px minmax(0,1fr) 84px 44px}.gx-st .hx{display:none}}
.gx-wk{display:grid;grid-template-columns:40px minmax(0,1.3fr) 110px minmax(0,2.4fr);gap:10px;align-items:center;padding:10px 12px;border-radius:18px;background:#fff;border:1px solid #eef2f7}
.gx-wk .sv{width:40px;height:40px;border-radius:14px;display:grid;place-items:center;font-weight:900;color:#fff;font-size:16px}
.gx-sp{display:inline-grid;gap:3px;min-width:96px;margin:2px;padding:6px 9px;border-radius:12px;background:#fff5f5;border:1px solid #fecaca}
.gx-sp b{font-size:12px;font-weight:900;color:#7f1d1d;display:flex;justify-content:space-between;gap:6px}.gx-sp u{display:block;height:5px;border-radius:9px;background:#fee2e2;overflow:hidden}.gx-sp u i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ef4444,#f97316)}
@media(max-width:720px){.gx-wk{grid-template-columns:36px minmax(0,1fr) 80px}.gx-wk .ss{grid-column:1/-1}}
`;
const PCSS = `.pg{border-color:${NAVY}}.pg::before{background:linear-gradient(90deg,${NAVY},${GOLD},${NAVY})}.tt span{background:linear-gradient(135deg,${NAVY},#1e3a8a)}th{background:${NAVY}}h3{color:${NAVY}}.kp b{color:${NAVY}}.hd{border-bottom-color:${GOLD}}.cols{display:flex;align-items:flex-end;gap:6px;height:120px;border-bottom:1.5px solid #cbd5e1;margin:6px 0}.cols div{flex:1;text-align:center;font-size:9px;font-weight:800}.cols i{display:block;margin:0 auto;width:70%;border-radius:5px 5px 0 0}`;
const Lv = ({ p }) => { if (p == null) return <span className="gb-lv" style={{ background: "#f1f5f9", color: "#64748b" }}>غائب</span>; const b = bandOf(p); return <span className="gb-lv" style={{ background: b.bg, color: b.c }}>{b.t}</span>; };
const SJ = n => { const x = nrm(n); return /رياض/.test(x) ? ["🧮", "#eef2ff", "#4f46e5"] : /علوم/.test(x) ? ["🔬", "#ecfdf5", "#059669"] : /انجليز|english/i.test(x) ? ["🔤", "#fff7ed", "#ea580c"] : /لغتي|عربي|قراءه/.test(x) ? ["📖", "#fdf2f8", "#db2777"] : /اسلام|قران|توحيد|فقه|حديث/.test(x) ? ["🕌", "#f0fdf4", "#15803d"] : /اجتماع/.test(x) ? ["🌍", "#f0f9ff", "#0284c7"] : /رقمي|حاسب/.test(x) ? ["💻", "#f5f3ff", "#7c3aed"] : /فني|تربيه/.test(x) ? ["🎨", "#fefce8", "#ca8a04"] : ["📘", "#f1f5f9", "#334155"]; };
const TY = t => ({ "تشخيصي": ["🩺", "#7c3aed", "#f3e8ff"], "تكويني": ["🧩", "#0891b2", "#cffafe"], "تجريبي": ["🧪", "#0d9488", "#ccfbf1"], "محاكي": ["🎯", "#c2410c", "#ffedd5"], "نافس تجريبي": ["🏁", "#be185d", "#fce7f3"], "اختبار فترة": ["📅", "#1d4ed8", "#dbeafe"], "نهائي": ["🏆", "#a16207", "#fef3c7"], "اختبار ورقي": ["📝", "#334155", "#e2e8f0"] }[t] || ["📝", "#475569", "#f1f5f9"]);
const AVC = ["#1e3a8a", "#0e7490", "#7c3aed", "#be185d", "#15803d", "#c2410c", "#0369a1", "#a16207"];
const Av = ({ n, sz = 34 }) => { const t = String(n || "؟").trim(); const h = [...t].reduce((a, c) => a + c.charCodeAt(0), 0); return <span className="gx-av" style={{ width: sz, height: sz, background: `linear-gradient(135deg,${AVC[h % AVC.length]},${AVC[(h + 3) % AVC.length]})` }}>{t[0]}</span>; };
const Ring = ({ p, c, size = 70, sw = 8 }) => { const R = (size - sw) / 2, C = 2 * Math.PI * R, v = Math.max(0, Math.min(100, p || 0)); return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flex: "none" }}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#eef2f7" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * v / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} /><text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fontSize={size * .24} fontWeight="900" fill={c}>{p == null ? "—" : ar(Math.round(p)) + "٪"}</text></svg>; };
const GRC = { "1": ["الأول المتوسط", "#0e7490"], "2": ["الثاني المتوسط", "#7c3aed"], "3": ["الثالث المتوسط", "#1e3a8a"] };
const lvHtml = p => { const b = bandOf(p); return `<span class="lv" style="background:${b.bg};color:${b.c}">${b.t}</span>`; };
const useToast = () => { const [m, setM] = useState(""); const t = useRef(); return [m, s => { setM(s); clearTimeout(t.current); t.current = setTimeout(() => setM(""), 2600); }]; };

function useRoster(api) {
  const [st, setSt] = useState({ counts: [6, 4, 4], ros: null });
  useEffect(() => { (async () => { const [m, r] = await Promise.all([api.maGet(api.MA_META), api.maGet(api.MA_ROSTER)]); setSt({ counts: m && Array.isArray(m.counts) ? m.counts.map(n => +n || 0) : [6, 4, 4], ros: obj(r) }); })(); }, []);
  const studentsOf = ck => arr(st.ros && st.ros[ck] && st.ros[ck].students).filter(s => s && s.name).map(s => ({ ...s, id: s.id || "n" + api.asmK(s.name), ck })).sort((a, b) => a.name.localeCompare(b.name, "ar"));
  const classes = api.maClasses(st.counts).filter(c => !st.ros || studentsOf(c.ck).length);
  return { classes, studentsOf, ready: !!st.ros };
}

// ── طباعة تقرير سجل
function printRecord(api, rec, R, others, prev, by) {
  const S = stats(rec); const max = +rec.max; const M = obj(rec.marks); const names = obj(rec.names);
  const rows = Object.keys(M).map(sid => ({ sid, name: names[sid] || "—", v: M[sid] })).sort((a, b) => (typeof b.v === "number" ? b.v : -1) - (typeof a.v === "number" ? a.v : -1));
  const weak = rows.filter(x => typeof x.v === "number" && x.v / max * 100 < 50); const pv = prev ? obj(prev.marks) : null;
  const cmp = others.length ? `<h3>📊 مقارنة الفصول في ${esc(rec.subj)} — ${esc(rec.type)}</h3><div class="cols">${others.map(o => { const s = stats(o); return `<div><b>${f1(s.mean)}٪</b><i style="height:${Math.max(3, (s.mean || 0) * 0.95)}px;background:${o.id === rec.id ? GOLD : NAVY}"></i>${api.maClassName(o.ck)}</div>`; }).join("")}</div>` : "";
  api.print(`<section class="pg">${api.hdr(`تقرير تحليل نتائج ${esc(rec.type)} — ${esc(rec.subj)}`, `${api.maClassName(rec.ck)}<br>${dAr(rec.date)}<br>الدرجة من ${ar(max)}`)}
    <div style="text-align:center;font-size:11.5px;font-weight:800;margin-bottom:4px">المعلم: ${esc(rec.teacher || "—")}${rec.title ? ` • ${esc(rec.title)}` : ""}</div>
    <div class="kp"><div><b>${ar(S.n)}</b>طالباً رُصدت درجاتهم${S.abs ? ` • غياب ${ar(S.abs)}` : ""}</div><div><b>${f1(S.meanRaw)} / ${ar(max)}</b>المتوسط (${f1(S.mean)}٪)</div><div><b>${f1(S.pass)}٪</b>نسبة النجاح (٥٠٪ فأكثر)</div><div><b>${f1(S.ex)}٪</b>نسبة التميز (٩٠٪ فأكثر)</div></div>
    <div class="kp"><div><b>${f1(S.hi)}٪</b>أعلى نسبة</div><div><b>${f1(S.lo)}٪</b>أدنى نسبة</div><div><b>${f1(S.med)}٪</b>الوسيط</div><div><b>${f1(S.sd)}</b>الانحراف المعياري</div></div>
    <h3>📈 توزيع المستويات</h3><table><thead><tr>${BANDS.map(b => `<th>${b.t} (${b.min ? ar(b.min) + "٪+" : "أقل من ٥٠٪"})</th>`).join("")}</tr></thead><tbody><tr>${S.bands.map((n, i) => `<td style="color:${BANDS[i].c};font-weight:900">${ar(n)} (${ar(S.n ? Math.round(n / S.n * 100) : 0)}٪)</td>`).join("")}</tr></tbody></table>
    ${cmp}
    <h3>📋 درجات الطلاب مرتبة</h3><table><thead><tr><th>م</th><th>الطالب</th><th>الدرجة</th><th>النسبة</th><th>المستوى</th>${pv ? `<th>السابق (${esc(prev.type)})</th><th>التغير</th>` : ""}</tr></thead><tbody>
    ${rows.map((x, i) => { const p = typeof x.v === "number" ? x.v / max * 100 : null; const pp = pv && typeof pv[x.sid] === "number" ? pv[x.sid] / (+prev.max) * 100 : null; return `<tr><td>${ar(i + 1)}</td><td class="r">${esc(x.name)}</td><td><b>${p == null ? "غ" : f1(x.v)}</b></td><td>${p == null ? "—" : f1(p) + "٪"}</td><td>${p == null ? "غائب" : lvHtml(p)}</td>${pv ? `<td>${pp == null ? "—" : f1(pp) + "٪"}</td><td style="color:${p != null && pp != null ? (p >= pp ? "#15803d" : "#dc2626") : "#94a3b8"};font-weight:900">${p != null && pp != null ? (p >= pp ? "▲" : "▼") + f1(Math.abs(p - pp)) : "—"}</td>` : ""}</tr>`; }).join("")}</tbody></table>
    ${weak.length ? `<h3 style="color:#dc2626">⚠️ طلاب يحتاجون خطة علاجية (${ar(weak.length)})</h3><div style="font-size:11px;line-height:2">${weak.map(x => `<b>${esc(x.name)}</b> (${f1(x.v / max * 100)}٪)`).join(" • ")}</div>` : ""}
    <h3>💡 قراءة النتائج والتوصيات</h3><ul style="font-size:11px;line-height:1.9;margin:0">${recs(S, rec, others).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    ${api.sig(rec.teacher || by, "وكيل الشؤون التعليمية")}</section>`, `تحليل ${rec.subj} — ${api.maClassName(rec.ck)}`, PCSS);
}
function recs(S, rec, others) {
  const L = []; if (!S.n) return ["لم تُرصد درجات بعد"];
  if (S.mean >= 85) L.push("مستوى الفصل مرتفع؛ يُوصى بأنشطة إثرائية وتحدّيات أعلى للمتميزين.");
  else if (S.mean >= 65) L.push("مستوى الفصل جيد إجمالاً؛ يُوصى بتعزيز المهارات التي انخفض فيها الأداء ومتابعة فئة «مقبول».");
  else L.push("متوسط الفصل منخفض؛ يُوصى بمراجعة المهارات الأساسية للوحدة وإعادة التدريس بأساليب متنوعة ثم إعادة القياس.");
  if (S.bands[4]) L.push(`${S.bands[4]} طالباً دون المستوى (أقل من ٥٠٪): خطة علاجية فردية، ومجموعات تعلم صغيرة، وتواصل مع أولياء الأمور.`);
  if (S.sd > 20) L.push("تباين كبير بين الطلاب (انحراف معياري مرتفع): يُوصى بالتعليم المتمايز وتقسيم الطلاب إلى مجموعات حسب المستوى.");
  const sm = others.filter(o => o.id !== rec.id).map(o => stats(o).mean).filter(v => v != null);
  if (sm.length) { const a = sm.reduce((x, y) => x + y, 0) / sm.length; L.push(S.mean >= a ? `أداء الفصل أعلى من متوسط بقية الفصول (${Math.round(a)}٪) بفارق ${Math.round(S.mean - a)} نقطة.` : `أداء الفصل أقل من متوسط بقية الفصول (${Math.round(a)}٪) بفارق ${Math.round(a - S.mean)} نقطة — يُوصى بتبادل الخبرات مع معلمي الفصول الأعلى.`); }
  if (S.abs) L.push(`${S.abs} طالباً غائبون عن الاختبار: يُرصد لهم اختبار بديل.`);
  return L;
}

// ══════════ الصفحة الرئيسية ══════════
export function GradeBook({ api, me, admin = false }) {
  const by = (me && me.name) || "الإدارة"; const R = useRoster(api); const [toast, say] = useToast();
  const [tab, setTab] = useState("new"); const [all, setAll] = useState(null); const [T, setTT] = useState(null); const [staff, setStaff] = useState([]);
  const blank = () => ({ subj: "", teacher: admin ? "" : by, type: "", title: "", ck: "", max: 20, date: today(), marks: {} });
  const [f, setF] = useState(blank); const [raw, setRaw] = useState({}); const [view, setView] = useState(null); const [busy, setBusy] = useState(false);
  const [cs, setCs] = useState({ subj: "", type: "", g: "", ck: "" }); const [lq, setLq] = useState({ subj: "", type: "", ck: "", q: "" });
  const inputs = useRef([]); const [rq, setRq] = useState(null); const [rqE, setRqE] = useState(false); const [cp, setCp] = useState("");
  const load = async () => { const L = arr(await api.maGet(NODE)).sort((a, b) => (b.at || 0) - (a.at || 0)); setAll(L);
    // ترحيل الرصود القديمة إلى صفحات الطلاب (مرة واحدة لكل رصد)
    const old = L.filter(r => r && r.id && !r.ix).slice(0, 40); if (old.length) { const P = {}; old.forEach(r => { Object.assign(P, ixPatch(r)); P[`${NODE}/${r.id}/ix`] = 1; }); try { await api.fbPatch(P); } catch {} } };
  useEffect(() => { api.maGet(CFG).then(c => setRq(obj(obj(c).req))).catch(() => setRq({})); load(); api.TT().then(setTT).catch(() => {}); api.staff().then(s => setStaff(arr(s).map(x => x.name).filter(Boolean))).catch(() => {}); }, []);
  const teachers = useMemo(() => [...new Set([...(T && T.T ? T.T.map(n => String(n || "").replace(/\s*\(.*?\)\s*/g, "").trim()) : []), ...staff])].filter(Boolean).sort((a, b) => a.localeCompare(b, "ar")), [T, staff]);
  const subjects = useMemo(() => { const s = T && T.S ? T.S.map((x, i) => (T.SA && T.SA[i]) || x).filter(x => x && !/احتياط|نشاط|ريادة|انتظار/.test(x)) : []; return [...new Set([...s, ...SUBJ_STD, ...(all || []).map(r => r.subj)])].filter(Boolean); }, [T, all]);
  const ttTeacher = (ck, subj) => { if (!T || !T.C || !T.C[ck] || !subj) return ""; const re = subjRe(subj); const c = {}; arr(T.C[ck]).forEach(d => arr(d).forEach(x => { if (x && x[0] >= 0 && x[1] >= 0 && re.test(nrm((T.SA && T.SA[x[0]]) || T.S[x[0]]))) c[x[1]] = (c[x[1]] || 0) + 1; })); const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return top ? String(T.T[top[0]] || "").replace(/\s*\(.*?\)\s*/g, "").trim() : ""; };
  const myRec = r => admin || nrm(r.teacher) === nrm(by) || r.by === by;
  const set = (k, v) => setF(p => { const n = { ...p, [k]: v }; if ((k === "ck" || k === "subj") && admin) { const t = ttTeacher(n.ck, n.subj); if (t) n.teacher = t; } return n; });
  if (!all || !R.ready) return <div className="gb"><style>{CSS}</style><div className="gb-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ التحميل…</div></div>;

  const S = f.ck ? R.studentsOf(f.ck) : []; const max = +f.max || 20;
  const marks = {}; let bad = 0; S.forEach(s => { const r = raw[s.id]; if (r === "غ") { marks[s.id] = "غ"; return; } const v = toNum(r); if (v == null) return; if (isNaN(v) || v < 0 || v > max) { bad++; return; } marks[s.id] = v; });
  const live = stats({ marks, max });
  const startEdit = r => { setF({ ...r }); const o = {}; Object.entries(obj(r.marks)).forEach(([k, v]) => { o[k] = v === "غ" ? "غ" : String(v); }); setRaw(o); setView(null); setTab("new"); };
  const save = async () => {
    if (!f.subj.trim() || !f.type.trim() || !f.ck || !f.teacher.trim()) { alert("أكمل البيانات: المادة • المعلم • نوع الاختبار • الفصل"); return; }
    if (bad) { alert(`توجد ${bad} درجة غير صحيحة (أكبر من ${max} أو غير رقمية) — صحّحها أولاً`); return; }
    if (!Object.keys(marks).length) { alert("لم تُرصد أي درجة"); return; }
    if (!f.id) { const dup = all.find(r => r.ck === f.ck && nrm(r.subj) === nrm(f.subj) && r.type === f.type && (r.title || "") === (f.title || "")); if (dup && !confirm(`يوجد رصد سابق لنفس المادة والنوع والفصل (${dAr(dup.date)}). هل تريد إنشاء رصد جديد؟ (للتعديل افتح السجل من «السجلات»)`)) return; }
    setBusy(true); const id = f.id || "g" + Date.now().toString(36); const names = {}; S.forEach(s => { if (marks[s.id] != null) names[s.id] = s.name; });
    const rec = { ...f, id, subj: f.subj.trim(), teacher: f.teacher.trim(), type: f.type.trim(), title: (f.title || "").trim(), max, marks, names, n: S.length, by: f.by || by, at: f.at || Date.now(), up: Date.now(), ix: 1 };
    const ok = await api.maPut(`${NODE}/${id}`, rec); try { await api.fbPatch(ixPatch(rec, all.find(x => x.id === id))); } catch {} setBusy(false); if (ok === false) { say("⚠️ حُفظ على الجهاز وسيُرفع عند عودة الاتصال"); }
    else say("✅ تم الحفظ والتحليل — ظهرت الدرجات في صفحات الطلاب وأولياء الأمور"); setAll(a => [rec, ...a.filter(x => x.id !== id)]); setView(rec); setF(blank()); setRaw({});
  };
  const del = async r => { if (!confirm(`حذف رصد ${r.subj} — ${r.type} — ${api.maClassName(r.ck)}؟`)) return; await api.maPut(`${NODE}/${r.id}`, null); try { const P = {}; Object.keys(obj(r.marks)).forEach(sid => { P[`${IX}/${r.ck}/${ixKey(sid)}/${r.id}`] = null; }); await api.fbPatch(P); } catch {} setAll(a => a.filter(x => x.id !== r.id)); setView(null); say("🗑️ تم الحذف"); };
  const othersOf = r => all.filter(o => nrm(o.subj) === nrm(r.subj) && o.type === r.type && String(o.ck)[0] === String(r.ck)[0]).reduce((m, o) => { const c = m.find(x => x.ck === o.ck); if (!c || (o.date || "") > (c.date || "")) return [...m.filter(x => x.ck !== o.ck), o]; return m; }, []).sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true }));
  const prevOf = r => all.filter(o => o.id !== r.id && o.ck === r.ck && nrm(o.subj) === nrm(r.subj) && ((o.date || "") < (r.date || "") || ((o.date || "") === (r.date || "") && (o.at || 0) < (r.at || 0)))).sort((a, b) => (b.date || "").localeCompare(a.date || "") || (b.at || 0) - (a.at || 0))[0];

  // ── عرض تحليل سجل
  const Report = ({ r }) => { const s = stats(r); const mx = +r.max; const M = obj(r.marks); const nm = obj(r.names); const oth = othersOf(r); const pv = prevOf(r); const pm = pv ? obj(pv.marks) : null;
    const rows = Object.keys(M).map(sid => ({ sid, name: nm[sid] || "—", v: M[sid], p: typeof M[sid] === "number" ? M[sid] / mx * 100 : null, pp: pm && typeof pm[sid] === "number" ? pm[sid] / (+pv.max) * 100 : null })).sort((a, b) => (b.p ?? -1) - (a.p ?? -1));
    const omax = Math.max(1, ...oth.map(o => stats(o).mean || 0));
    return <div style={{ display: "grid", gap: 12 }}>
      <div className="gb-hero"><div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}><div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 12.5, opacity: .85, fontWeight: 800 }}>{r.type} • {dAr(r.date)} • الدرجة من {ar(mx)}</div><b style={{ fontSize: 20 }}>{r.subj} — {api.maClassName(r.ck)}</b><div style={{ fontSize: 13, opacity: .9, fontWeight: 700 }}>👤 {r.teacher}{r.title ? ` • ${r.title}` : ""}</div></div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="gb-btn g" onClick={() => printRecord(api, r, R, oth, pv, by)}>🖨️ طباعة التقرير</button>{myRec(r) && <button className="gb-btn" onClick={() => startEdit(r)}>✏️ تعديل</button>}{api.dgPost && String(r.ck)[0] === "3" && /رياض|علوم|لغتي|عربي|العربية|انجليز|إنجليز/.test(r.subj || "") && (myRec(r) || admin) && <button className="gb-btn" style={r.dgp ? { background: "#dcfce7", color: "#166534", borderColor: "#86efac" } : { background: "#ecfeff", color: "#0e7490", borderColor: "#67e8f9" }} onClick={async () => {
          if (!confirm(`${r.dgp ? "إعادة " : ""}اعتماد هذا الرصد اختباراً «بعدياً» في الاختبارات التشخيصية لمادة ${r.subj}؟\n\nتُحوَّل كل درجة إلى ٢٠ (مثل القبلي) وتظهر المقارنة قبلي ← بعدي لكل طالب. الغائب لا يُحتسب.`)) return;
          const x = await api.dgPost(r); if (x.err) { alert("⚠️ " + x.err); return; } setAll(a => a.map(y => y.id === r.id ? { ...y, dgp: { n: x.n, at: Date.now() } } : y)); if (view && view.id === r.id) setView({ ...r, dgp: { n: x.n, at: Date.now() } });
          alert(`✅ اعتُمدت ${ar(x.n)} درجة بعدية في «${x.sub}» — افتح «الاختبارات التشخيصية» لترى التحسن قبلي ← بعدي${x.miss && x.miss.length ? `\n\n⚠️ لم يُطابق ${ar(x.miss.length)}: ${x.miss.slice(0, 15).join("، ")}` : ""}`); }}>{r.dgp ? `✔ مُعتمد بعدياً (${ar(r.dgp.n)}) — تحديث` : "🧪 اعتماده اختباراً بعدياً"}</button>}{(admin || r.by === by) && <button className="gb-btn red" onClick={() => del(r)}>🗑️</button>}</div></div></div>
      <GbRecDash r={r} prev={pv} oth={oth} cn={api.maClassName} onPick={x => setView(x)} />
      <div className="gb-card"><b style={{ color: "#15803d" }}>💡 قراءة النتائج والتوصيات</b><ul style={{ margin: "6px 0 0", paddingInlineStart: 20, fontSize: 13.5, fontWeight: 700, lineHeight: 1.9 }}>{recs(s, r, oth).map((t, i) => <li key={i}>{t}</li>)}</ul></div>
      <div className="gb-card" style={{ overflowX: "auto", padding: 8 }}><table className="gb-tbl"><thead><tr><th>م</th><th>الطالب</th><th>الدرجة</th><th>النسبة</th><th>المستوى</th>{pv && <><th>السابق ({pv.type})</th><th>التغير</th></>}</tr></thead>
        <tbody>{rows.map((x, i) => <tr key={x.sid} style={x.p != null && x.p < 50 ? { background: "#fff7f7" } : null}><td>{ar(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 800 }}>{x.name}</td><td><b>{x.p == null ? "غ" : f1(x.v)}</b></td><td>{x.p == null ? "—" : f1(x.p) + "٪"}</td><td><Lv p={x.p} /></td>{pv && <><td>{x.pp == null ? "—" : f1(x.pp) + "٪"}</td><td style={{ fontWeight: 900, color: x.p != null && x.pp != null ? (x.p >= x.pp ? "#15803d" : "#dc2626") : "#94a3b8" }}>{x.p != null && x.pp != null ? `${x.p >= x.pp ? "▲" : "▼"} ${f1(Math.abs(x.p - x.pp))}` : "—"}</td></>}</tr>)}</tbody></table></div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}><button className="gb-btn p" onClick={() => { setView(null); setTab("new"); }}>➕ رصد جديد</button><button className="gb-btn" onClick={() => { setView(null); setTab("list"); }}>📚 السجلات</button></div>
    </div>; };

  if (view) return <div className="gb" style={{ display: "grid", gap: 12 }}><style>{CSS}</style><div><button className="gb-btn sm" onClick={() => setView(null)}>→ رجوع</button></div><Report r={view} />{toast && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: NAVY, color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800, zIndex: 999 }}>{toast}</div>}</div>;

  // ── 🏫 فصولي من الجدول المدرسي (للمعلم) + الاختبار المطلوب رصده
  const sameN = (a, b) => { const x = tkn(a), y = tkn(b); if (!x.length || !y.length) return false; if (x.join("") === y.join("")) return true; return x.length >= 2 && y.length >= 2 && x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
  const pairsOf = who => { if (!T || !T.C || !T.T) return []; const out = {}; const tis = new Set(); T.T.forEach((n, i) => { if (!who || sameN(n, who)) tis.add(i); });
    Object.entries(T.C).forEach(([ck, days]) => arr(days).forEach(d => arr(d).forEach(x => { if (!x || !(x[0] >= 0) || !tis.has(x[1])) return; const sj = (T.SA && T.SA[x[0]]) || T.S[x[0]] || ""; if (!sj || /احتياط|نشاط|ريادة|انتظار/.test(sj)) return; const k = ck + "|" + nrm(sj); if (!out[k]) out[k] = { ck, subj: sj, t: String(T.T[x[1]] || "").replace(/\s*\(.*?\)\s*/g, "").trim() }; })));
    return Object.values(out).filter(p => R.studentsOf(p.ck).length).sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true })); };
  const Q = { type: "اختبار ورقي", title: "", max: 20, date: today(), ...obj(rq) };
  const recOf = p => all.find(r => r.ck === p.ck && nrm(r.subj) === nrm(p.subj) && r.type === Q.type && (r.title || "") === (Q.title || ""));
  const openPair = p => { const ex = recOf(p); if (ex) { startEdit(ex); return; } setF({ ...blank(), subj: p.subj, ck: p.ck, teacher: admin ? p.t : by, type: Q.type, title: Q.title || "", max: +Q.max || 20, date: Q.date || today() }); setRaw({}); setTimeout(() => { try { inputs.current[0] && inputs.current[0].focus(); } catch {} }, 150); };
  const mine = !admin ? pairsOf(by) : [];
  const link = (() => { try { return location.origin + "/#teacher:grades"; } catch { return ""; } })();
  const msgTxt = `السلام عليكم ورحمة الله\nنأمل رصد درجات «${Q.type}${Q.title ? " — " + Q.title : ""}» (من ${Q.max}) لطلاب فصولكم عبر الرابط — الدخول برقم الهوية، وتظهر فصولكم تلقائياً:\n${link}`;
  const copy = (k, t) => { try { navigator.clipboard.writeText(t); } catch { prompt("انسخ:", t); } setCp(k); setTimeout(() => setCp(""), 1800); };
  const ReqCard = () => { const all2 = admin ? pairsOf("") : []; const done = all2.filter(recOf); const miss = all2.filter(p => !recOf(p)); const [d, setD] = [rqE, setRqE]; const pc = all2.length ? done.length / all2.length * 100 : 0; const [ti, tc, tbg] = TY(Q.type);
    const missBy = miss.reduce((o, p) => { (o[p.ck] = o[p.ck] || []).push(p); return o; }, {});
    return <div className="gx-req">
      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <Ring p={pc} c={pc >= 100 ? "#15803d" : pc >= 50 ? "#2563eb" : "#d97706"} size={86} sw={10} />
        <div style={{ flex: "1 1 240px", minWidth: 0 }}><div style={{ fontSize: 12, fontWeight: 900, color: "#a16207", letterSpacing: .3 }}>📌 الاختبار المطلوب رصده الآن</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 4 }}><b style={{ fontSize: 21, color: NAVY }}>{Q.type}{Q.title ? ` — ${Q.title}` : ""}</b><span className="gx-ty" style={{ background: tbg, color: tc }}>{ti} من {ar(Q.max)}</span><span className="gx-ty" style={{ background: "#f1f5f9", color: "#334155" }}>🗓️ {dAr(Q.date)}</span></div>
          {all2.length > 0 && <div style={{ marginTop: 8, fontWeight: 800, fontSize: 13, color: "#475569" }}>رُصد <b style={{ color: "#15803d", fontSize: 15 }}>{ar(done.length)}</b> من <b style={{ color: NAVY }}>{ar(all2.length)}</b> (فصل × مادة) — بقي <b style={{ color: "#b45309" }}>{ar(miss.length)}</b></div>}</div>
        {!d && <button className="gb-btn" onClick={() => setD(true)}>✏️ تحديد / تغيير</button>}</div>
      {d && <form onSubmit={async e => { e.preventDefault(); const fd = new FormData(e.target); const v = { type: fd.get("type") || "اختبار ورقي", title: (fd.get("title") || "").trim(), max: +fd.get("max") || 20, date: fd.get("date") || today() }; const ok = await api.maPut(`${CFG}/req`, v); if (ok === false) { alert("تعذّر الحفظ"); return; } setRq(v); setD(false); say("✅ حُدّد الاختبار المطلوب — يظهر للمعلمين في الرابط"); }} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 8, background: "#fff", borderRadius: 16, padding: 12, border: "1px solid #e2e8f0" }}>
        <label className="gb-lbl">🧪 النوع<select className="gb-inp" name="type" defaultValue={Q.type}>{[...new Set([Q.type, ...TYPES])].map(t => <option key={t}>{t}</option>)}</select></label>
        <label className="gb-lbl">🏷️ العنوان<input className="gb-inp" name="title" defaultValue={Q.title} placeholder="مثال: نهاية الفصل الأول" /></label>
        <label className="gb-lbl">🎯 الدرجة العظمى<input className="gb-inp" name="max" type="number" min="5" max="100" defaultValue={Q.max} /></label>
        <label className="gb-lbl">🗓️ التاريخ<input className="gb-inp" name="date" type="date" defaultValue={Q.date} /></label>
        <div style={{ display: "flex", gap: 6, alignItems: "end" }}><button className="gb-btn ok" type="submit">💾 حفظ</button><button className="gb-btn sm" type="button" onClick={() => setD(false)}>إلغاء</button></div></form>}
      <div className="gx-link"><b style={{ color: NAVY, fontSize: 13 }}>🔗 رابط المعلمين</b><code dir="ltr">{link}</code>
        <button className="gb-btn sm" onClick={() => copy("m", msgTxt)}>{cp === "m" ? "✅ نُسخت" : "📋 نسخ الرسالة"}</button><a className="gb-btn sm" style={{ background: "linear-gradient(135deg,#22c55e,#15803d)", color: "#fff", textDecoration: "none", borderColor: "transparent" }} href={`https://wa.me/?text=${encodeURIComponent(msgTxt)}`} target="_blank" rel="noreferrer">💬 واتساب</a></div>
      {miss.length > 0 && <details><summary style={{ cursor: "pointer", fontWeight: 900, color: "#b45309", fontSize: 14 }}>⏳ لم يُرصد بعد — {ar(miss.length)} (اضغط الفصل والمادة لفتح الرصد)</summary>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 8, marginTop: 10 }}>{Object.entries(missBy).sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true })).map(([ck, L]) => <div key={ck} style={{ background: "#fff", border: "1px solid #fde68a", borderRadius: 16, padding: 10 }}>
          <b style={{ color: (GRC[String(ck)[0]] || [, NAVY])[1], fontSize: 14 }}>🏫 {api.maClassName(ck)}</b>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{L.map(p => { const [si, sbg, sc] = SJ(p.subj); return <button key={p.subj} onClick={() => openPair(p)} title={p.t} style={{ fontFamily: "inherit", cursor: "pointer", border: `1px solid ${sc}33`, background: sbg, color: sc, borderRadius: 10, padding: "4px 9px", fontWeight: 900, fontSize: 12 }}>{si} {p.subj}</button>; })}</div></div>)}</div></details>}
    </div>; };
  const MyCls = () => !mine.length ? <div className="gb-card gb-note">لم تُعثر على فصولك في الجدول المدرسي — اختر الفصل والمادة يدوياً من الأسفل.</div> : <div className="gb-card" style={{ display: "grid", gap: 10, border: `2px solid ${GOLD}`, background: "linear-gradient(135deg,#fffbeb,#fff)" }}>
    <b style={{ fontSize: 16, color: NAVY }}>🏫 فصولي — اضغط الفصل لرصد درجات «{Q.type}{Q.title ? ` — ${Q.title}` : ""}» من {ar(Q.max)}</b>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 8 }}>{mine.map(p => { const ex = recOf(p); const on = f.ck === p.ck && nrm(f.subj) === nrm(p.subj); return <button key={p.ck + p.subj} type="button" onClick={() => openPair(p)} style={{ textAlign: "right", fontFamily: "inherit", cursor: "pointer", borderRadius: 14, padding: "10px 12px", border: `2px solid ${on ? NAVY : ex ? "#86efac" : "#fde68a"}`, background: on ? "#eef2ff" : ex ? "#f0fdf4" : "#fff" }}>
      <b style={{ display: "block", color: NAVY, fontSize: 15 }}>{api.maClassName(p.ck)}</b><span style={{ fontWeight: 800, fontSize: 13, color: "#475569" }}>{p.subj} • {ar(R.studentsOf(p.ck).length)} طالباً</span>
      <span style={{ display: "block", marginTop: 4, fontWeight: 900, fontSize: 12.5, color: ex ? "#166534" : "#b45309" }}>{ex ? `✔ رُصد — المتوسط ${f1(stats(ex).mean)}٪ (تعديل)` : "⏳ لم يُرصد بعد"}</span></button>; })}</div></div>;
  // ── تبويب الرصد
  const newTab = () => <div style={{ display: "grid", gap: 12 }}>
    {rq && (admin ? ReqCard() : MyCls())}
    <div className="gx-sec">
      <div className="gx-step"><i>١</i><b>{f.id ? "✏️ تعديل رصد محفوظ" : "بيانات الاختبار"}</b><small>المادة والمعلم والتاريخ</small><span style={{ flex: 1 }} />{f.id && <button className="gb-btn sm" onClick={() => { setF(blank()); setRaw({}); }}>إلغاء التعديل</button>}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10 }}>
        <label className="gb-lbl">📚 المادة (اختر أو اكتب)<input className="gb-inp" list="gb-subj" value={f.subj} onChange={e => set("subj", e.target.value)} placeholder="مثال: رياضيات" /><datalist id="gb-subj">{subjects.map(s => <option key={s} value={s} />)}</datalist></label>
        <label className="gb-lbl">👤 معلم المادة<input className="gb-inp" list="gb-tch" value={f.teacher} onChange={e => set("teacher", e.target.value)} placeholder="اختر من أسماء المعلمين" /><datalist id="gb-tch">{teachers.map(s => <option key={s} value={s} />)}</datalist></label>
        <label className="gb-lbl">🗓️ تاريخ الاختبار<input className="gb-inp" type="date" value={f.date} onChange={e => set("date", e.target.value)} /></label>
        <label className="gb-lbl">🏷️ عنوان (اختياري)<input className="gb-inp" value={f.title} onChange={e => set("title", e.target.value)} placeholder="مثال: الوحدة الثانية" /></label>
      </div>
      <div className="gx-step"><i>٢</i><b>نوع الاختبار</b></div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{TYPES.map(t => { const [ti, tc] = TY(t); return <button key={t} type="button" className={`gx-ty-b ${f.type === t ? "on" : ""}`} style={{ "--tc": tc }} onClick={() => set("type", t)}>{ti} {t}</button>; })}<input className="gb-inp" style={{ width: 190, minHeight: 40 }} placeholder="نوع آخر… اكتبه" value={TYPES.includes(f.type) ? "" : f.type} onChange={e => set("type", e.target.value)} /></div>
      <div className="gx-step"><i>٣</i><b>الفصل</b><small>العدد = طلاب الفصل</small></div>
      <div style={{ display: "grid", gap: 6 }}>{["1", "2", "3"].map(g => { const C = R.classes.filter(c => String(c.ck)[0] === g); if (!C.length) return null; const [gl, gc] = GRC[g]; return <div key={g} className="gx-grd"><b style={{ color: gc }}><i style={{ width: 10, height: 10, borderRadius: 4, background: gc, display: "inline-block" }} />{gl}</b>
        <div className="gx-cl">{C.map(c => <button key={c.ck} type="button" className={`gx-cb ${f.ck === c.ck ? "on" : ""}`} style={{ "--gc": gc }} onClick={() => set("ck", c.ck)}><b>{api.maClassName(c.ck).replace(/^.*?\/\s*/, "فصل ")}</b><small>👥 {ar(R.studentsOf(c.ck).length)} طالباً</small></button>)}</div></div>; })}
        {R.classes.filter(c => !GRC[String(c.ck)[0]]).length > 0 && <div className="gx-cl">{R.classes.filter(c => !GRC[String(c.ck)[0]]).map(c => <button key={c.ck} type="button" className={`gx-cb ${f.ck === c.ck ? "on" : ""}`} style={{ "--gc": NAVY }} onClick={() => set("ck", c.ck)}><b>{api.maClassName(c.ck)}</b><small>{ar(R.studentsOf(c.ck).length)}</small></button>)}</div>}</div>
      <div className="gx-step"><i>٤</i><b>الدرجة العظمى للاختبار</b><small>الشائعة بارزة</small></div>
      <div className="gx-mx">{[10, 15, 20, 25, 30].map(m => <button key={m} type="button" className={`k ${max === m ? "on" : ""}`} onClick={() => set("max", m)}>{ar(m)}</button>)}<span style={{ width: 1, height: 30, background: "#e2e8f0", margin: "0 4px" }} />{MAXES.filter(m => ![10, 15, 20, 25, 30].includes(m)).map(m => <button key={m} type="button" className={max === m ? "on" : ""} onClick={() => set("max", m)}>{ar(m)}</button>)}</div>
    </div>
    {f.ck && <div className="gx-sec" style={{ padding: 12 }}>
      <div className="gx-step"><i>٥</i><b>رصد درجات {api.maClassName(f.ck)}</b><small>{ar(S.length)} طالباً • من {ar(max)} • Enter للانتقال</small><span style={{ flex: 1 }} />
        <button className="gb-btn sm" onClick={() => { const o = { ...raw }; S.forEach(s => { if (o[s.id] == null || o[s.id] === "") o[s.id] = "غ"; }); setRaw(o); }}>تعبئة الفارغ «غائب»</button><button className="gb-btn sm red" onClick={() => confirm("مسح جميع الدرجات المكتوبة؟") && setRaw({})}>مسح</button></div>
      <div style={{ display: "grid", gap: 5, maxHeight: "64vh", overflowY: "auto", padding: 2 }}>{S.map((s, i) => { const r = raw[s.id]; const v = r === "غ" ? null : toNum(r); const isBad = r !== "غ" && v != null && (isNaN(v) || v < 0 || v > max); const p = v != null && !isBad ? v / max * 100 : null; const b = p == null ? null : bandOf(p);
        return <div key={s.id} className="gx-st" style={b ? { borderColor: b.c + "55", background: b.bg + "66" } : null}><span style={{ color: "#94a3b8", fontWeight: 900, fontSize: 12, textAlign: "center" }}>{ar(i + 1)}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}><Av n={s.name} /><span className="n">{s.name}</span></span>
          <input ref={el => inputs.current[i] = el} className={`gb-mk ${isBad ? "bad" : ""}`} style={{ width: "100%" }} inputMode="decimal" disabled={r === "غ"} value={r === "غ" ? "" : (r ?? "")} onChange={e => setRaw(o => ({ ...o, [s.id]: e.target.value }))} onKeyDown={e => { if (e.key === "Enter" || e.key === "ArrowDown") { e.preventDefault(); const nx = inputs.current[i + 1]; nx && nx.focus(); nx && nx.select(); } if (e.key === "ArrowUp") { e.preventDefault(); const pv = inputs.current[i - 1]; pv && pv.focus(); } }} placeholder="—" />
          <button className={`gb-chip ${r === "غ" ? "on" : ""}`} style={{ padding: "6px 0", width: "100%" }} title="غائب" onClick={() => setRaw(o => ({ ...o, [s.id]: o[s.id] === "غ" ? "" : "غ" }))}>غ</button>
          <span className="hx"><div className="gb-bar" style={{ height: 8 }}><i style={{ width: `${p || 0}%`, background: b ? b.c : "transparent", marginInlineStart: 0 }} /></div><small style={{ fontWeight: 900, fontSize: 11.5, color: b ? b.c : "#94a3b8" }}>{p == null ? "—" : f1(p) + "٪"}</small></span>
          <span className="hx" style={{ textAlign: "center" }}>{r === "غ" ? <Lv p={null} /> : p == null ? (isBad ? <span style={{ color: "#dc2626", fontWeight: 900, fontSize: 11.5 }}>أكبر من {ar(max)}</span> : "") : <Lv p={p} />}</span></div>; })}</div>
    </div>}
    {f.ck && <div className="gb-sticky"><div className="gb-card" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", padding: 10, background: "rgba(255,255,255,.97)", borderRadius: 22, border: `1.5px solid ${GOLD}`, boxShadow: "0 18px 40px -22px rgba(11,37,69,.7)", backdropFilter: "blur(6px)" }}>
      <span style={{ fontWeight: 800, fontSize: 13 }}>رُصد <b>{ar(live.n + live.abs)}</b> من {ar(S.length)}</span><span style={{ fontWeight: 800, fontSize: 13 }}>المتوسط <b>{f1(live.meanRaw)}</b> ({f1(live.mean)}٪)</span><span style={{ fontWeight: 800, fontSize: 13, color: "#dc2626" }}>دون المستوى {ar(live.bands[4])}</span>{bad > 0 && <span style={{ fontWeight: 900, color: "#dc2626" }}>⚠️ {ar(bad)} درجة غير صحيحة</span>}
      <div className="gb-stk" style={{ flex: "1 1 160px" }}>{live.bands.map((n, i) => <i key={i} style={{ width: `${live.n ? n / live.n * 100 : 0}%`, background: BANDS[i].c }} />)}</div>
      <button className="gb-btn ok" style={{ fontSize: 16, padding: "12px 26px" }} disabled={busy} onClick={save}>{busy ? "⏳ جارٍ الحفظ…" : "💾 حفظ وتحليل"}</button></div></div>}
  </div>;

  // ── السجلات
  const listTab = () => { const L = all.filter(r => (admin || myRec(r)) && (!lq.subj || nrm(r.subj) === nrm(lq.subj)) && (!lq.type || r.type === lq.type) && (!lq.ck || r.ck === lq.ck) && (!lq.q || (r.teacher + r.title + r.subj).includes(lq.q))).sort((a, b) => (b.date || "").localeCompare(a.date || "") || (b.at || 0) - (a.at || 0));
    return <div style={{ display: "grid", gap: 12 }}>
      <div className="gx-fb">
        <label className="gx-sel">📚<select value={lq.subj} onChange={e => setLq({ ...lq, subj: e.target.value })}><option value="">جميع المواد</option>{[...new Set(all.map(r => r.subj))].map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="gx-sel">🧪<select value={lq.type} onChange={e => setLq({ ...lq, type: e.target.value })}><option value="">جميع الأنواع</option>{[...new Set(all.map(r => r.type))].sort((a, b) => typeOrd(a) - typeOrd(b)).map(s => <option key={s}>{s}</option>)}</select></label>
        <label className="gx-sel">🏫<select value={lq.ck} onChange={e => setLq({ ...lq, ck: e.target.value })}><option value="">جميع الفصول</option>{R.classes.map(c => <option key={c.ck} value={c.ck}>{api.maClassName(c.ck)}</option>)}</select></label>
        <label className="gx-sel" style={{ flex: "1 1 200px" }}>🔍<input style={{ width: "100%" }} placeholder="بحث بالمعلم أو العنوان…" value={lq.q} onChange={e => setLq({ ...lq, q: e.target.value })} /></label>
        <span style={{ fontWeight: 900, color: NAVY, fontSize: 13, background: "#eef2ff", borderRadius: 12, padding: "8px 12px" }}>{ar(L.length)} سجلاً</span></div>
      {!L.length ? <div className="gx-sec" style={{ textAlign: "center", fontWeight: 800, color: "#64748b", padding: 30 }}><div style={{ fontSize: 40 }}>🗂️</div>لا توجد سجلات مطابقة</div> :
        <div className="gx-grid">{L.map(r => { const s = stats(r); const b = s.mean == null ? null : bandOf(s.mean); const [si, sbg, sc] = SJ(r.subj); const [ti, tc, tbg] = TY(r.type);
          return <button key={r.id} className="gx-rc" style={{ "--ac": `linear-gradient(90deg,${b ? b.c : "#94a3b8"},${sc})` }} onClick={() => setView(r)}>
            <div className="gx-rh"><span className="gx-si" style={{ background: sbg, color: sc }}>{si}</span><div style={{ minWidth: 0 }}><b>{r.subj}{r.title ? <small style={{ color: "#94a3b8", fontWeight: 800, fontSize: 12 }}> • {r.title}</small> : null}</b><span>🗓️ {dAr(r.date)}</span></div><span className="gx-ty" style={{ background: tbg, color: tc }}>{ti} {r.type}</span></div>
            <div className="gx-meta"><span>🏫 {api.maClassName(r.ck)}</span><span>🎯 من {ar(r.max)}</span>{r.teacher && <span style={{ background: "#f8fafc" }}><Av n={r.teacher} sz={20} /> {r.teacher}</span>}</div>
            <div className="gx-rs"><Ring p={s.mean} c={b ? b.c : "#94a3b8"} />
              <div style={{ display: "grid", gap: 7, minWidth: 0 }}><div className="gx-ms"><div><b style={{ color: "#15803d" }}>{f1(s.pass)}٪</b><small>النجاح</small></div><div><b style={{ color: "#0e7490" }}>{f1(s.ex)}٪</b><small>التميز</small></div><div><b style={{ color: NAVY }}>{ar(s.n)}</b><small>طالباً</small></div></div>
                <div className="gx-stk" title={BANDS.map((x, i) => `${x.t}: ${s.bands[i]}`).join(" • ")}>{s.bands.map((n, i) => n ? <i key={i} style={{ width: `${s.n ? n / s.n * 100 : 0}%`, background: BANDS[i].c }} /> : null)}</div></div></div>
            {b && <span className="gb-lv" style={{ position: "absolute", left: 14, bottom: 12, background: b.bg, color: b.c, display: "none" }}>{b.t}</span>}
          </button>; })}</div>}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{BANDS.map(x => <span key={x.k} style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><i style={{ width: 11, height: 11, borderRadius: 4, background: x.c, display: "inline-block" }} />{x.t}</span>)}</div>
    </div>; };
  const cmpTab = () => { const subjL = [...new Set(all.filter(r => admin || myRec(r)).map(r => r.subj))]; const subj = cs.subj || subjL[0] || "";
    const base = all.filter(r => nrm(r.subj) === nrm(subj) && (!cs.g || String(r.ck)[0] === cs.g));
    const types = [...new Set(base.map(r => r.type))].sort((a, b) => typeOrd(a) - typeOrd(b));
    const latest = (ck, t) => base.filter(r => r.ck === ck && r.type === t).sort((a, b) => (b.date || "").localeCompare(a.date || ""))[0];
    const cks = [...new Set(base.map(r => r.ck))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const typ = cs.type || types[types.length - 1] || ""; const bars = cks.map(ck => { const r = latest(ck, typ); return { ck, m: r ? stats(r).mean : null, r }; }).filter(x => x.m != null); const bmax = Math.max(1, ...bars.map(x => x.m));
    const subjAll = [...new Set(all.map(r => r.subj))].map(s => { const L = all.filter(r => r.subj === s); const ms = L.map(r => stats(r).mean).filter(v => v != null); return { s, n: L.length, m: ms.length ? ms.reduce((a, b) => a + b, 0) / ms.length : null }; }).sort((a, b) => (b.m ?? -1) - (a.m ?? -1));
    const prog = cs.ck ? base.filter(r => r.ck === cs.ck).sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.at || 0) - (b.at || 0)) : [];
    const pStu = cs.ck ? R.studentsOf(cs.ck) : [];
    const printCmp = () => api.print(`<section class="pg">${api.hdr(`تقرير مقارنة نتائج ${esc(subj)}`)}
      <h3>📊 متوسط الفصول (٪) حسب نوع الاختبار</h3><table><thead><tr><th>الفصل</th>${types.map(t => `<th>${esc(t)}</th>`).join("")}<th>التغير</th></tr></thead><tbody>${cks.map(ck => { const v = types.map(t => { const r = latest(ck, t); return r ? stats(r).mean : null; }); const a = v.filter(x => x != null); const d = a.length > 1 ? a[a.length - 1] - a[0] : null; return `<tr><td><b>${api.maClassName(ck)}</b></td>${v.map(x => `<td>${x == null ? "—" : f1(x) + "٪"}</td>`).join("")}<td style="color:${d == null ? "#94a3b8" : d >= 0 ? "#15803d" : "#dc2626"};font-weight:900">${d == null ? "—" : (d >= 0 ? "▲" : "▼") + f1(Math.abs(d))}</td></tr>`; }).join("")}</tbody></table>
      ${bars.length ? `<h3>📈 مقارنة الفصول في «${esc(typ)}»</h3><div class="cols">${bars.map(x => `<div><b>${f1(x.m)}٪</b><i style="height:${Math.max(3, x.m * 0.95)}px;background:${NAVY}"></i>${api.maClassName(x.ck)}</div>`).join("")}</div>` : ""}
      ${admin ? `<h3>📚 متوسط المواد على مستوى المدرسة</h3><table><thead><tr><th>المادة</th><th>عدد الرصود</th><th>المتوسط</th><th>المستوى</th></tr></thead><tbody>${subjAll.map(x => `<tr><td class="r"><b>${esc(x.s)}</b></td><td>${ar(x.n)}</td><td>${f1(x.m)}٪</td><td>${x.m == null ? "—" : lvHtml(x.m)}</td></tr>`).join("")}</tbody></table>` : ""}
      ${api.sig(by, "وكيل الشؤون التعليمية")}</section>`, `مقارنة ${subj}`, PCSS);
    if (!subjL.length) return <div className="gb-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>احفظ رصداً واحداً على الأقل لتظهر المقارنات</div>;
    return <div style={{ display: "grid", gap: 12 }}>
      <GbOverview all={all.filter(r => admin || myRec(r))} cn={api.maClassName} admin={admin} onOpen={x => setView(x)} onPrint={(t, html) => api.print(`<section class="pg cv">${api.hdr("سجل تحليل نتائج الاختبارات")}<div class="cvb"><div class="cvk">العام الدراسي ١٤٤٨هـ</div><h1>${esc(t)}</h1><p>تحليل الدرجات وتوزيعها، ومقارنة الفصول، وتتبّع التقدم من الأقدم إلى الأحدث، ومستوى أداء المعلمين في كل فصل</p><div class="cvd">تاريخ الإصدار: ${dAr(today())}</div></div></section><section class="pg">${api.hdr(esc(t))}<div class="nd">${html}</div><div class="sgx"><div>وكيل الشؤون التعليمية<br><br>التوقيع: ......................</div><div>مدير المدرسة<br>${esc(me?.name || "")}<br>التوقيع: ......................</div></div></section>`, t, PCSS + GB_ND_CSS + `*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.nd{display:block}.nd>*{margin-bottom:10px}.nd-c,.nd-hero,.nd-g2,tr{break-inside:avoid}.nd-c{box-shadow:none}.nd-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cv{display:flex;flex-direction:column}.cvb{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;padding:60px 20px}.cvb h1{font-size:30px;color:${NAVY};margin:14px 0;line-height:1.6}.cvb p{font-size:15px;color:#475569;line-height:2}.cvk{display:inline-block;margin:0 auto;background:${GOLD};color:#fff;border-radius:30px;padding:4px 22px;font-weight:800}.cvd{margin-top:24px;color:${NAVY};font-weight:800}.sgx{display:flex;justify-content:space-between;margin-top:22px;font-weight:800;color:${NAVY};line-height:2}`)} />
      <div className="gb-card" style={{ fontWeight: 900, color: NAVY, padding: 10 }}>📋 الجداول التفصيلية</div>
      <div className="gb-card" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <select className="gb-inp" style={{ width: 180 }} value={subj} onChange={e => setCs({ ...cs, subj: e.target.value, type: "" })}>{subjL.map(s => <option key={s}>{s}</option>)}</select>
        <select className="gb-inp" style={{ width: 150 }} value={cs.g} onChange={e => setCs({ ...cs, g: e.target.value })}><option value="">جميع الصفوف</option><option value="1">الأول</option><option value="2">الثاني</option><option value="3">الثالث</option></select>
        <button className="gb-btn sm g" style={{ marginInlineStart: "auto" }} onClick={printCmp}>🖨️ طباعة المقارنة</button></div>
      <div className="gb-card" style={{ overflowX: "auto", padding: 8 }}><b style={{ color: NAVY, display: "block", padding: 6 }}>📊 متوسط الفصول (٪) عبر أنواع الاختبارات — {subj}</b><table className="gb-tbl"><thead><tr><th>الفصل</th>{types.map(t => <th key={t}>{t}</th>)}<th>التغير من الأول للأخير</th></tr></thead>
        <tbody>{cks.map(ck => { const v = types.map(t => { const r = latest(ck, t); return r ? stats(r).mean : null; }); const a = v.filter(x => x != null); const d = a.length > 1 ? a[a.length - 1] - a[0] : null;
          return <tr key={ck}><td style={{ fontWeight: 900 }}>{api.maClassName(ck)}</td>{v.map((x, i) => <td key={i}>{x == null ? "—" : <span className="gb-lv" style={{ background: bandOf(x).bg, color: bandOf(x).c }}>{f1(x)}٪</span>}</td>)}<td style={{ fontWeight: 900, color: d == null ? "#94a3b8" : d >= 0 ? "#15803d" : "#dc2626" }}>{d == null ? "—" : `${d >= 0 ? "▲" : "▼"} ${f1(Math.abs(d))}`}</td></tr>; })}</tbody></table></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 12 }}>
        <div className="gb-card"><div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NAVY, flex: 1 }}>📈 مقارنة الفصول</b>{types.map(t => <button key={t} className={`gb-chip ${typ === t ? "on" : ""}`} style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setCs({ ...cs, type: t })}>{t}</button>)}</div>
          {!bars.length ? <div className="gb-note">لا بيانات</div> : <div className="gb-cols">{bars.map(x => <div key={x.ck} style={{ cursor: "pointer" }} onClick={() => setView(x.r)}><span style={{ color: bandOf(x.m).c }}>{f1(x.m)}٪</span><i style={{ height: `${x.m / bmax * 82}%`, background: `linear-gradient(180deg,${bandOf(x.m).c},${NAVY})` }} /><span style={{ fontSize: 10.5, color: "#475569", marginTop: 3 }}>{api.maClassName(x.ck).replace(" متوسط", "")}</span></div>)}</div>}</div>
        {admin && <div className="gb-card"><b style={{ color: NAVY }}>📚 متوسط المواد على مستوى المدرسة</b><div style={{ display: "grid", gap: 7, marginTop: 10 }}>{subjAll.map(x => <div key={x.s} style={{ display: "grid", gridTemplateColumns: "minmax(0,130px) 1fr 52px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span>{x.s}</span><div className="gb-bar"><i style={{ width: `${x.m || 0}%`, background: x.m == null ? "#cbd5e1" : bandOf(x.m).c }} /></div><b>{f1(x.m)}٪</b></div>)}</div></div>}
      </div>
      <div className="gb-card" style={{ display: "grid", gap: 8 }}><div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY, flex: 1 }}>🧑‍🎓 تقدّم الطلاب عبر الاختبارات — {subj}</b><select className="gb-inp" style={{ width: 180 }} value={cs.ck} onChange={e => setCs({ ...cs, ck: e.target.value })}><option value="">اختر الفصل</option>{cks.map(ck => <option key={ck} value={ck}>{api.maClassName(ck)}</option>)}</select></div>
        {cs.ck && (prog.length < 1 ? <div className="gb-note">لا توجد رصود لهذا الفصل</div> : <div style={{ overflowX: "auto" }}><table className="gb-tbl"><thead><tr><th>الطالب</th>{prog.map(r => <th key={r.id} title={dAr(r.date)}>{r.type}{r.title ? ` – ${r.title}` : ""}</th>)}<th>الاتجاه</th></tr></thead>
          <tbody>{pStu.map(s => { const v = prog.map(r => { const m = obj(r.marks)[s.id]; return typeof m === "number" ? m / (+r.max) * 100 : null; }); const a = v.filter(x => x != null); const d = a.length > 1 ? a[a.length - 1] - a[0] : null;
            return <tr key={s.id}><td style={{ textAlign: "right", fontWeight: 800 }}>{s.name}</td>{v.map((x, i) => <td key={i} style={{ color: x == null ? "#cbd5e1" : bandOf(x).c, fontWeight: 900 }}>{x == null ? "—" : f1(x) + "٪"}</td>)}<td style={{ fontWeight: 900, color: d == null ? "#94a3b8" : d >= 0 ? "#15803d" : "#dc2626" }}>{d == null ? "—" : `${d >= 0 ? "▲ تحسّن" : "▼ تراجع"} ${f1(Math.abs(d))}`}</td></tr>; })}</tbody></table></div>)}
      </div>
    </div>; };

  // ── الطلاب المحتاجون لمعالجة (آخر رصد لكل مادة)
  const weakTab = () => { const lastBy = {}; all.filter(r => admin || myRec(r)).forEach(r => { const k = r.ck + "|" + nrm(r.subj); if (!lastBy[k] || (r.date || "") > (lastBy[k].date || "")) lastBy[k] = r; });
    const W = {}; Object.values(lastBy).forEach(r => Object.entries(obj(r.marks)).forEach(([sid, v]) => { if (typeof v !== "number") return; const p = v / (+r.max) * 100; if (p >= 50) return; const o = W[r.ck + sid] = W[r.ck + sid] || { sid, ck: r.ck, name: obj(r.names)[sid] || "—", L: [] }; o.L.push({ s: r.subj, p, t: r.type, teacher: r.teacher }); }));
    const L = Object.values(W).filter(x => !lq.ck || x.ck === lq.ck).sort((a, b) => b.L.length - a.L.length || a.ck.localeCompare(b.ck, "en", { numeric: true }));
    const pr = () => api.print(`<section class="pg">${api.hdr("الطلاب المحتاجون لخطط علاجية (أقل من ٥٠٪)")}<div class="kp"><div><b>${ar(L.length)}</b>طالباً</div><div><b>${ar(L.filter(x => x.L.length > 1).length)}</b>متدنٍ في أكثر من مادة</div><div><b>${ar(Object.keys(lastBy).length)}</b>رصداً محللاً</div><div><b>${ar(new Set(L.map(x => x.ck)).size)}</b>فصلاً</div></div>
      <table><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>عدد المواد</th><th>المواد والنسب والمعلم</th></tr></thead><tbody>${L.map((x, i) => `<tr><td>${ar(i + 1)}</td><td class="r"><b>${esc(x.name)}</b></td><td>${api.maClassName(x.ck)}</td><td><b style="color:${x.L.length > 1 ? "#dc2626" : "#d97706"}">${ar(x.L.length)}</b></td><td class="r" style="font-size:9.5px">${x.L.map(y => `${esc(y.s)} ${f1(y.p)}٪ (${esc(y.teacher || "")})`).join(" • ")}</td></tr>`).join("")}</tbody></table>${api.sig(by, "وكيل الشؤون التعليمية")}</section>`, "الطلاب المحتاجون لمعالجة", PCSS);
    const by3 = L.filter(x => x.L.length >= 3).length, by2 = L.filter(x => x.L.length === 2).length, by1 = L.filter(x => x.L.length === 1).length; const sevC = n => n >= 3 ? "#b91c1c" : n === 2 ? "#ea580c" : "#d97706";
    const bySub = {}; L.forEach(x => x.L.forEach(y => { bySub[y.s] = (bySub[y.s] || 0) + 1; })); const subMx = Math.max(1, ...Object.values(bySub));
    return <div style={{ display: "grid", gap: 12 }}>
      <div className="gx-hero" style={{ background: "radial-gradient(120% 160% at 100% 0%,#b91c1c 0%,#7f1d1d 45%,#3b0a0a 100%)" }}>
        <div className="gx-ttl"><span className="ic" style={{ background: "linear-gradient(135deg,#fca5a5,#fde68a)" }}>🩹</span><div style={{ flex: 1 }}><h1>الطلاب المحتاجون لخطط علاجية</h1><p>آخر رصد لكل مادة في كل فصل • الحد: أقل من ٥٠٪</p></div>
          <label className="gx-sel" style={{ background: "rgba(255,255,255,.12)", borderColor: "rgba(255,255,255,.25)" }}><span>🏫</span><select style={{ color: "#fff" }} value={lq.ck} onChange={e => setLq({ ...lq, ck: e.target.value })}><option value="" style={{ color: "#000" }}>جميع الفصول</option>{R.classes.map(c => <option key={c.ck} value={c.ck} style={{ color: "#000" }}>{api.maClassName(c.ck)}</option>)}</select></label>
          <button className="gb-btn g" disabled={!L.length} onClick={pr}>🖨️ طباعة القائمة</button></div>
        <div className="gx-kp"><div><i style={{ background: "#fee2e2" }}>👥</i><div><b>{ar(L.length)}</b><small>طالباً يحتاج معالجة</small></div></div><div><i style={{ background: "#fecaca" }}>🔴</i><div><b>{ar(by3)}</b><small>في ٣ مواد فأكثر</small></div></div><div><i style={{ background: "#fed7aa" }}>🟠</i><div><b>{ar(by2)}</b><small>في مادتين</small></div></div><div><i style={{ background: "#fef3c7" }}>🟡</i><div><b>{ar(by1)}</b><small>في مادة واحدة</small></div></div><div><i style={{ background: "#e0e7ff" }}>🏫</i><div><b>{ar(new Set(L.map(x => x.ck)).size)}</b><small>فصلاً</small></div></div></div></div>
      {L.length > 0 && <div className="gx-sec"><div className="gx-step"><i>📚</i><b>توزيع حالات الضعف على المواد</b></div>
        <div style={{ display: "grid", gap: 8 }}>{Object.entries(bySub).sort((a, b) => b[1] - a[1]).map(([sj, n]) => { const [si, sbg, sc] = SJ(sj); return <div key={sj} style={{ display: "grid", gridTemplateColumns: "40px 120px minmax(0,1fr) 44px", gap: 8, alignItems: "center" }}><span className="gx-si" style={{ width: 40, height: 40, fontSize: 20, background: sbg }}>{si}</span><b style={{ fontSize: 14 }}>{sj}</b><div className="gb-bar" style={{ height: 12 }}><i style={{ width: `${n / subMx * 100}%`, background: `linear-gradient(90deg,${sc},#ef4444)`, marginInlineStart: 0 }} /></div><b style={{ color: "#b91c1c", textAlign: "center" }}>{ar(n)}</b></div>; })}</div></div>}
      {!L.length ? <div className="gx-sec" style={{ textAlign: "center", fontWeight: 900, color: "#15803d", padding: 30 }}><div style={{ fontSize: 42 }}>🌟</div>لا يوجد طلاب دون المستوى في آخر الرصود</div> :
        <div style={{ display: "grid", gap: 6 }}>{L.map((x, i) => <div key={x.ck + x.sid} className="gx-wk" style={{ borderInlineStart: `5px solid ${sevC(x.L.length)}` }}>
          <span className="sv" style={{ background: `linear-gradient(135deg,${sevC(x.L.length)},#7f1d1d)` }} title="عدد المواد">{ar(x.L.length)}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}><Av n={x.name} sz={36} /><span style={{ minWidth: 0 }}><b style={{ display: "block", fontSize: 14.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.name}</b><small style={{ color: "#94a3b8", fontWeight: 800 }}>#{ar(i + 1)}</small></span></span>
          <span className="gx-ty" style={{ background: "#eef2ff", color: (GRC[String(x.ck)[0]] || [, NAVY])[1], justifySelf: "start" }}>🏫 {api.maClassName(x.ck)}</span>
          <span className="ss">{x.L.sort((a, b) => a.p - b.p).map((y, j) => { const [si] = SJ(y.s); return <span key={j} className="gx-sp" title={y.teacher ? `المعلم: ${y.teacher}` : ""}><b><span>{si} {y.s}</span><span>{f1(y.p)}٪</span></b><u><i style={{ width: `${Math.max(4, y.p)}%` }} /></u></span>; })}</span></div>)}</div>}
    </div>; };

  return <div className="gb" style={{ display: "grid", gap: 12 }}><style>{CSS}</style>
    {(() => { const V = all.filter(r => admin || myRec(r)); const last = {}; V.forEach(r => { const k = r.ck + "|" + nrm(r.subj); if (!last[k] || (r.date || "") > (last[k].date || "")) last[k] = r; }); const P = Object.values(last).flatMap(r => { const mx = +r.max || 1; return Object.values(obj(r.marks)).filter(v => typeof v === "number").map(v => v / mx * 100); });
      const avg = P.length ? P.reduce((a, b) => a + b, 0) / P.length : null; const pass = P.length ? P.filter(p => p >= 50).length / P.length * 100 : null; const wk = new Set(); Object.values(last).forEach(r => { const mx = +r.max || 1; Object.entries(obj(r.marks)).forEach(([k, v]) => { if (typeof v === "number" && v / mx * 100 < 50) wk.add(r.ck + k); }); });
      return <div className="gx-hero"><div className="gx-ttl"><span className="ic">📝</span><div><h1>رصد الدرجات وتحليلها</h1><p>رصدٌ سريع • تحليلٌ فوري • متابعة تقدّم كل طالب وفصل ومعلم</p></div></div>
        <div className="gx-kp"><div><i style={{ background: "#dbeafe" }}>🗂️</i><div><b>{ar(V.length)}</b><small>رصداً محفوظاً</small></div></div><div><i style={{ background: "#e0e7ff" }}>👥</i><div><b>{ar(P.length)}</b><small>درجة في آخر الرصود</small></div></div><div><i style={{ background: "#fef3c7" }}>📊</i><div><b>{avg == null ? "—" : f1(avg) + "٪"}</b><small>متوسط المدرسة</small></div></div><div><i style={{ background: "#dcfce7" }}>✅</i><div><b>{pass == null ? "—" : f1(pass) + "٪"}</b><small>نسبة النجاح</small></div></div><div><i style={{ background: "#fee2e2" }}>🩹</i><div><b>{ar(wk.size)}</b><small>يحتاجون معالجة</small></div></div></div></div>; })()}
    <div className="gx-tabs">{[["new", f.id ? "✏️" : "📝", f.id ? "تعديل الرصد" : "رصد الدرجات"], ["list", "📚", "السجلات", all.filter(r => admin || myRec(r)).length], ["cmp", "📊", "التحليل والمقارنة"], ["weak", "🩹", "يحتاجون معالجة"]].map(([k, e, l, n]) => <button key={k} className={`gx-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}><span className="e">{e}</span>{l}{n != null && <em>{ar(n)}</em>}</button>)}</div>
    {tab === "new" && newTab()}{tab === "list" && listTab()}{tab === "cmp" && cmpTab()}{tab === "weak" && weakTab()}
    {toast && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: NAVY, color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800, zIndex: 999 }}>{toast}</div>}
  </div>;
}


// إحصاء مواد الطالب: المتوسط • متوسط الفصل • التطور (آخر اختبار − أول اختبار)
const pctOf = x => typeof x.v === "number" && x.mx ? x.v / x.mx * 100 : null;
const avgAll = L => { const v = L.map(pctOf).filter(v => v != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
const subjStats = (L, CS) => [...new Set(L.map(x => x.s))].map(s => { const X = L.filter(x => x.s === s).sort((a, b) => (a.d || "").localeCompare(b.d || "")); const P = X.map(pctOf).filter(v => v != null); const C = X.map(x => CS[x.id] && CS[x.id].avg).filter(v => v != null);
  return { s, n: X.length, avg: P.length ? P.reduce((a, b) => a + b, 0) / P.length : null, cAvg: C.length ? C.reduce((a, b) => a + b, 0) / C.length : null, tr: P.length > 1 ? P[P.length - 1] - P[0] : null }; }).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));
function printStuReport(api, me, L, CS, RL) {
  const S = subjStats(L, CS); const ov = avgAll(L); const ob = ov == null ? null : bandOf(ov);
  const w = window.open("", "_blank"); if (!w) { alert("اسمح بالنوافذ المنبثقة للطباعة"); return; }
  const lv = b => b ? `<span class="pl" style="background:${b.bg};color:${b.c}">${b.t}</span>` : "—";
  w.document.write(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير مستوى الطالب — ${esc(me.name)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Tajawal,Arial;font-size:12px;color:#0f172a;margin:0}
.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:56px}h1{margin:0;color:${NAVY};font-size:18px;text-align:center}h2{background:${NAVY};color:#fff;font-size:13px;padding:5px 10px;border-radius:6px;margin:12px 0 6px;border-bottom:2px solid ${GOLD}}
table{width:100%;border-collapse:collapse}th{background:#e2e8f0;color:${NAVY};padding:5px;border:1px solid #94a3b8}td{border:1px solid #94a3b8;padding:5px;text-align:center}.pl{border-radius:8px;padding:1px 8px;font-weight:800}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}.k div{border:1.5px solid #cbd5e1;border-radius:10px;padding:6px;text-align:center}.k b{display:block;font-size:18px;color:${NAVY}}.nt{margin-top:10px;font-weight:800;line-height:1.9}</style></head><body>
<div class="hd"><div style="font-weight:800;line-height:1.6;font-size:11px">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "")}</div><div><h1>تقرير مستوى الطالب في الاختبارات</h1><div style="text-align:center;font-weight:800;color:${GOLD}">${esc(me.name)} — ${esc(api.maClassName ? api.maClassName(me.ck) : me.ck)}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}</div>
<div class="k"><div><b>${ov == null ? "—" : f1(ov) + "٪"}</b>المتوسط العام</div><div><b>${ob ? ob.t : "—"}</b>التقدير</div><div><b>${ar(L.length)}</b>اختبارات مرصودة</div><div><b>${ar(S.length)}</b>مواد</div></div>
<h2>المستوى حسب المادة</h2><table><tr><th>المادة</th><th>عدد الاختبارات</th><th>متوسط الطالب</th><th>متوسط الفصل</th><th>التقدير</th><th>التطور</th></tr>${S.map(x => `<tr><td style="font-weight:800">${esc(x.s)}</td><td>${ar(x.n)}</td><td>${x.avg == null ? "—" : f1(x.avg) + "٪"}</td><td>${x.cAvg == null ? "—" : f1(x.cAvg) + "٪"}</td><td>${lv(x.avg == null ? null : bandOf(x.avg))}</td><td>${x.tr == null ? "—" : (x.tr >= 0 ? "▲ " : "▼ ") + f1(Math.abs(x.tr))}</td></tr>`).join("")}</table>
<h2>تفاصيل الاختبارات</h2><table><tr><th>التاريخ</th><th>المادة</th><th>النوع</th><th>الدرجة</th><th>النسبة</th><th>التقدير</th><th>متوسط الفصل</th><th>الترتيب</th></tr>${L.map(x => { const p = pctOf(x); const c = CS[x.id]; return `<tr><td>${esc(dAr(x.d))}</td><td>${esc(x.s)}</td><td>${esc(x.ty || "")}</td><td>${x.v === "غ" ? "غائب" : `${f1(x.v)} / ${ar(x.mx)}`}</td><td>${p == null ? "—" : f1(p) + "٪"}</td><td>${lv(p == null ? null : bandOf(p))}</td><td>${c ? f1(c.avg) + "٪" : "—"}</td><td>${c && c.rank ? `${ar(c.rank)} من ${ar(c.n)}` : "—"}</td></tr>`; }).join("")}</table>
${RL && RL.length ? `<h2>اختبار القراءة الجهرية</h2><table><tr><th>النص</th><th>الدرجة</th><th>دقة القراءة</th><th>الأخطاء</th></tr>${RL.map(({ t, last }) => `<tr><td>${esc(t.title)}</td><td>${ar(last.m.score)} / ١٠٠</td><td>${ar(last.m.acc)}٪</td><td>${ar(last.m.errs)}</td></tr>`).join("")}</table>` : ""}
<div class="nt">${S.filter(x => x.avg != null && x.avg < 65).length ? `🎯 مواد تحتاج إلى دعم ومتابعة: ${S.filter(x => x.avg != null && x.avg < 65).map(x => esc(x.s)).join("، ")}.` : "🌟 مستوى الطالب جيد في جميع المواد — نوصي بالاستمرار والمحافظة على التميز."}</div>
<script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); w.document.close();
}

// ══════════ درجات الطالب في صفحته وصفحة ولي أمره ══════════
// لكل اختبار مرصود: الدرجة • النسبة • عدد الأخطاء (الدرجات المفقودة) • المستوى — ومعها نتائج اختبار القراءة الجهرية
export function StudentMarks({ api, me }) {
  const [L, setL] = useState(null); const [RL, setRL] = useState([]); const [fs, setFs] = useState(""); const [CS, setCS] = useState({});
  useEffect(() => { let on = true; (async () => {
    const m = obj(await api.maGet(`${IX}/${me.ck}/${ixKey(me.sid)}`)); const list = Object.entries(m).map(([id, x]) => ({ id, ...x })).filter(x => x && x.s).sort((a, b) => (b.d || "").localeCompare(a.d || "") || (b.at || 0) - (a.at || 0)); on && setL(list);
    // إحصاء الفصل لكل اختبار (متوسط الفصل • أعلى درجة • ترتيب الطالب) — يُحسب ولا تُعرض درجات الآخرين
    try { const C = {}; await Promise.all(list.map(async x => { const r = await api.maGet(`${NODE}/${x.id}`); const V = Object.values(obj(r && r.marks)).filter(v => typeof v === "number"); if (!V.length) return; const mx = +(r.max || x.mx) || 1; const avg = V.reduce((a, b) => a + b, 0) / V.length; C[x.id] = { n: V.length, avg: avg / mx * 100, top: Math.max(...V), rank: typeof x.v === "number" ? 1 + V.filter(v => v > x.v).length : null }; })); on && setCS(C); } catch {}
    try { const T = arr(await api.maGet(RD.TXT)); const out = []; await Promise.all(T.map(async t => { const r = await api.maGet(`${RD.RES}/${t.id}/${me.ck}_${ixKey(me.sid)}`); const fx = rdFixRec(r, rdTokens(t.body)); const tr = arr(fx && fx.tries).filter(x => x.m && !x.rej); if (tr.length) out.push({ t, last: tr[tr.length - 1], n: tr.length, first: tr[0] }); })); on && setRL(out.sort((a, b) => (b.last.at || 0) - (a.last.at || 0))); } catch {}
  })(); return () => { on = false; }; }, [me.sid, me.ck]);
  const box = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14, boxShadow: "0 10px 24px -22px rgba(11,37,69,.6)" };
  const cell = (v, l, c) => <div style={{ flex: "1 1 76px", textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "6px 4px" }}><b style={{ display: "block", fontSize: 19, fontWeight: 900, color: c || NAVY, lineHeight: 1.4 }}>{v}</b><small style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>{l}</small></div>;
  if (!L) return <div style={{ ...box, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div>;
  const subs = [...new Set(L.map(x => x.s))]; const F = L.filter(x => !fs || x.s === fs); const num = F.filter(x => typeof x.v === "number");
  const avg = num.length ? num.reduce((a, x) => a + x.v / x.mx * 100, 0) / num.length : null;
  const RLV = { a: ["متقن", "#15803d", "#dcfce7"], b: ["متمكن", "#0e7490", "#cffafe"], m: ["ضعف متوسط", "#d97706", "#fef3c7"], s: ["ضعف شديد", "#dc2626", "#fee2e2"] };
  return <div className="gb" style={{ display: "grid", gap: 10 }}><style>{CSS}</style>
    <div style={{ ...box, background: `linear-gradient(135deg,${NAVY},#1e3a8a)`, color: "#fff", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 200px" }}><b style={{ fontSize: 17 }}>📝 درجات الاختبارات</b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .85 }}>{ar(L.length)} اختباراً مرصوداً{avg != null ? ` • متوسط النسبة ${f1(avg)}٪` : ""}</div></div>
      {subs.length > 1 && <select className="gb-inp" style={{ width: 170, minHeight: 38 }} value={fs} onChange={e => setFs(e.target.value)}><option value="">جميع المواد</option>{subs.map(x => <option key={x}>{x}</option>)}</select>}</div>
    {!L.length && <div style={{ ...box, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لم تُرصد درجات اختبارات بعد</div>}
    {L.length > 0 && (() => { const S = subjStats(L, CS); const ov = avgAll(L); const ob = ov == null ? null : bandOf(ov); const best = S.filter(x => x.avg != null).sort((a, b) => b.avg - a.avg); const cAvg = (() => { const v = L.map(x => CS[x.id] && CS[x.id].avg).filter(v => v != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; })();
      return <div style={{ ...box, display: "grid", gap: 10, borderTop: `4px solid ${GOLD}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 16, color: NAVY }}>📊 مستواي العام</b><button className="gb-btn" style={{ background: NAVY, color: "#fff", borderColor: NAVY }} onClick={() => printStuReport(api, me, L, CS, RL)}>🖨️ تقريري (طباعة / PDF)</button></div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{cell(ov == null ? "—" : f1(ov) + "٪", "متوسط نسبي", ob && ob.c)}{cell(ob ? ob.t : "—", "التقدير", ob && ob.c)}{cell(cAvg == null ? "—" : f1(cAvg) + "٪", "متوسط فصلي")}{cell(ar(L.length), "اختبار مرصود")}{best.length > 0 && cell(best[0].s, "أقوى مادة", "#15803d")}{best.length > 1 && cell(best[best.length - 1].s, "تحتاج دعماً", "#dc2626")}</div>
        {ov != null && cAvg != null && <div style={{ fontSize: 13, fontWeight: 800, color: ov >= cAvg ? "#15803d" : "#b45309" }}>{ov >= cAvg ? `👏 مستواك أعلى من متوسط فصلك بـ ${f1(ov - cAvg)} نقطة` : `💪 مستواك أقل من متوسط فصلك بـ ${f1(cAvg - ov)} نقطة — ركّز على المواد التي تحتاج دعماً`}</div>}
        <div style={{ overflowX: "auto" }}><table className="gb-tbl" style={{ minWidth: 520 }}><thead><tr><th>المادة</th><th>الاختبارات</th><th>متوسطي</th><th>متوسط الفصل</th><th>التقدير</th><th>التطور</th></tr></thead><tbody>{S.map(x => { const b = x.avg == null ? null : bandOf(x.avg); return <tr key={x.s}><td style={{ fontWeight: 900 }}>{x.s}</td><td>{ar(x.n)}</td><td style={{ fontWeight: 900, color: b ? b.c : "#64748b" }}>{x.avg == null ? "—" : f1(x.avg) + "٪"}</td><td>{x.cAvg == null ? "—" : f1(x.cAvg) + "٪"}</td><td>{b ? <span className="gb-lv" style={{ background: b.bg, color: b.c }}>{b.t}</span> : "—"}</td><td style={{ fontWeight: 800, color: x.tr == null ? "#94a3b8" : x.tr >= 0 ? "#15803d" : "#dc2626" }}>{x.tr == null ? "—" : `${x.tr >= 0 ? "▲" : "▼"} ${f1(Math.abs(x.tr))}`}</td></tr>; })}</tbody></table></div>
      </div>; })()}
    {F.map(x => { const ab = x.v === "غ"; const p = ab ? null : x.v / x.mx * 100; const b = p == null ? null : bandOf(p); const er = ab ? null : Math.max(0, Math.round((x.mx - x.v) * 100) / 100);
      return <div key={x.id} style={{ ...box, borderRight: `6px solid ${b ? b.c : "#94a3b8"}`, display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 15.5, color: NAVY }}>📚 {x.s} <span className="gb-lv" style={{ background: "#fef3c7", color: "#92400e" }}>{x.ty}</span></b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{dAr(x.d)}{x.t ? ` • 👤 ${x.t}` : ""}</span></div>
        {x.ti && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>{x.ti}</div>}
        {ab ? <div style={{ fontWeight: 900, color: "#b45309" }}>غائب عن الاختبار</div> : <>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{cell(<>{f1(x.v)}<small style={{ fontSize: 12, color: "#64748b" }}> / {ar(x.mx)}</small></>, "الدرجة", b.c)}{cell(f1(p) + "٪", "النسبة", b.c)}{cell(f1(er), "عدد الأخطاء", er ? "#dc2626" : "#15803d")}{cell(<span className="gb-lv" style={{ background: b.bg, color: b.c, fontSize: 13 }}>{b.t}</span>, "المستوى")}</div>
          <div className="gb-bar"><i style={{ width: `${p}%`, background: b.c }} /></div>
          {CS[x.id] && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>👥 متوسط الفصل {f1(CS[x.id].avg)}٪ • أعلى درجة {f1(CS[x.id].top)} • ترتيبك {ar(CS[x.id].rank)} من {ar(CS[x.id].n)}</div>}</>}
      </div>; })}
    {RL.length > 0 && <div style={{ ...box, display: "grid", gap: 8 }}><b style={{ fontSize: 15.5, color: NAVY }}>🎙️ اختبار القراءة الجهرية</b>
      {RL.map(({ t, last, n, first }) => { const M = last.m; const lv = RLV[M.lv] || RLV.s; const d = n > 1 ? M.score - first.m.score : null;
        return <div key={t.id} style={{ border: "1px solid #eef2f7", borderRadius: 14, padding: 10, display: "grid", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 6, flexWrap: "wrap" }}><b style={{ fontSize: 14 }}>📄 {t.title}</b><span className="gb-lv" style={{ background: lv[2], color: lv[1] }}>{lv[0]}</span></div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{cell(<>{ar(M.score)}<small style={{ fontSize: 12, color: "#64748b" }}> / ١٠٠</small></>, "الدرجة", lv[1])}{cell(ar(M.acc) + "٪", "دقة القراءة")}{cell(ar(M.errs), "عدد الأخطاء", M.errs ? "#dc2626" : "#15803d")}{cell(ar(M.wcpm), "كلمة/دقيقة")}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>حذف {ar(M.c.d || 0)} • إبدال {ar(M.c.s || 0)} • ضبط {ar(M.c.t || 0)} • إضافة {ar(M.ins || 0)} • المحاولات {ar(n)}{d != null ? ` • ${d >= 0 ? "تحسّن" : "تراجع"} ${ar(Math.abs(d))} درجة` : ""}</div></div>; })}</div>}
  </div>;
}
