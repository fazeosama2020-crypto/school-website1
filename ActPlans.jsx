// ═══════════════════════════════════════════════════════════════════════════
//  🏅 خطط النشاط الطلابي — الفصل الدراسي الأول 1448هـ
//  ١) خطة برامج الفترات اللاصفية (16 أسبوعاً)  ٢) خطة الأيام الوطنية والمناسبات العالمية
//  بنفس تنسيق الملفات الرسمية • تنفيذ تفاعلي (نُفّذ / لم يُنفّذ) • شواهد مصوّرة • ملاحظات
//  طباعة: تقرير أسبوع • تقرير برنامج • تقرير مناسبة • السجل الكامل بغلاف رسمي
// ═══════════════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo, useRef } from "react";
import { LSP_WEEKS, LSP_PER, LSP_RULES, OCC_LIST, ACT_INFO } from "./actSeed.js";
import { ActAssign } from "./ActAssign.jsx";
import { ActAlerts, ActTeachers } from "./ActTeach.jsx";

const N = { CFG: "school-actp/cfg", LSP: "school-actp/lsp", OCC: "school-actp/occ", IMG: "school-actp-img" };
const C = { d: "#0b3a4a", t: "#14596b", t2: "#1f7488", l: "#e6f1f4", g: "#c9a227", o: "#f4a259", oc: "#cfe6ec" };
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const WN = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر"];
const PC = { a: "#0f766e", r: "#7c3aed", p: "#b45309" };
const MAX_IMG = 8;
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slot = (w, d, k) => `${w}-${d}-${k}`;
const hij = (d, o = { day: "numeric", month: "long" }) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", o).format(d); } catch { return ""; } };
const gre = d => `${ar(d.getDate())}/${ar(d.getMonth() + 1)}`;
const dayDate = (start, w, d) => { const x = new Date((start || "2026-08-23") + "T12:00:00"); x.setDate(x.getDate() + (w - 1) * 7 + d); return x; };
const squeeze = (file, max = 1400, q = 0.8) => new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = rej; fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
const progKey = s => s.replace(/[.#$/\[\]]/g, "_").trim();
// كل البرامج المستهدفة (عدا الروتين اليومي) مع مواضع تنفيذها
const PROGS = (() => { const m = new Map(); LSP_WEEKS.forEach(w => w.rows.forEach(r => { if (!r.pg || r.pg === "الروتين اليومي") return; const k = r.pg.trim(); if (!m.has(k)) m.set(k, { t: k, k: r.k, at: [] }); m.get(k).at.push({ w: w.n, d: r.d, k: r.k, o: r.o, m: r.m }); })); return [...m.values()]; })();
const TOT = LSP_WEEKS.reduce((a, w) => a + w.rows.length, 0);

const CSS = `
.ap{direction:rtl;color:#0f172a;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-family:inherit}
.ap *{box-sizing:border-box}
.ap-hero{position:relative;overflow:hidden;border-radius:24px;color:#fff;padding:22px 22px 18px;background:linear-gradient(180deg,rgba(6,40,52,.96),rgba(11,58,74,.9) 55%,rgba(11,58,74,.72)),url(/act/cover.jpg) center 78%/cover;box-shadow:0 18px 40px -22px rgba(11,58,74,.9)}
.ap-hero.oc{background:linear-gradient(180deg,rgba(6,40,52,.97),rgba(20,89,107,.86) 60%,rgba(244,162,89,.55)),url(/act/cover.jpg) center 78%/cover}
.ap-top{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.ap-moe{height:46px;filter:brightness(0) invert(1);opacity:.95}
.ap-hero h2{margin:0;font-size:27px;font-weight:900;letter-spacing:.2px}
.ap-hero small{display:block;opacity:.88;font-weight:700;font-size:13px}
.ap-pills{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}
.ap-pill{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:5px 13px;font-size:12.5px;font-weight:800;backdrop-filter:blur(3px)}
.ap-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:9px;margin-top:14px}
.ap-kpi div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:9px 12px}
.ap-kpi b{display:block;font-size:24px;font-weight:900;color:#fde68a}.ap-kpi span{font-size:12px;font-weight:800;opacity:.9}
.ap-bar{height:7px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:6px}.ap-bar i{display:block;height:100%;background:linear-gradient(90deg,#fde68a,#c9a227)}
.ap-btns{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}
.ap-b{font-family:inherit;cursor:pointer;border-radius:12px;padding:8px 14px;font-weight:900;font-size:13px;border:1.5px solid ${C.t};background:#fff;color:${C.d};display:inline-flex;gap:6px;align-items:center;transition:.15s}
.ap-b:hover{transform:translateY(-1px);box-shadow:0 6px 14px -8px rgba(11,58,74,.6)}
.ap-b.g{background:linear-gradient(135deg,#fde68a,${C.g});border-color:${C.g};color:#3b2a00}
.ap-b.d{background:${C.d};color:#fff;border-color:${C.d}}
.ap-b.w{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.45)}
.ap-b.s{padding:5px 10px;font-size:12px}
.ap-seg{display:flex;gap:6px;flex-wrap:wrap}
.ap-seg button{font-family:inherit;cursor:pointer;border-radius:12px;padding:9px 16px;font-weight:900;font-size:14px;border:1.5px solid #cbd5e1;background:#fff;color:#334155}
.ap-seg button.on{background:${C.d};border-color:${C.d};color:#fff;box-shadow:0 8px 18px -10px ${C.d}}
.ap-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;box-shadow:0 10px 26px -22px rgba(15,23,42,.6)}
.ap-weeks{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.ap-wk{font-family:inherit;cursor:pointer;text-align:right;border-radius:14px;border:1.5px solid #dbe5ea;background:#fff;padding:8px 10px;position:relative}
.ap-wk b{display:block;font-size:13px;font-weight:900;color:${C.d}}.ap-wk small{font-size:11px;color:#64748b;font-weight:700}
.ap-wk .pb{height:5px;border-radius:9px;background:#e2e8f0;overflow:hidden;margin-top:6px}.ap-wk .pb i{display:block;height:100%;background:#16a34a}
.ap-wk.on{border-color:${C.t};background:${C.l};box-shadow:0 0 0 3px rgba(20,89,107,.18)}
.ap-wk.now:after{content:"الأسبوع الحالي";position:absolute;top:-9px;left:8px;background:${C.g};color:#3b2a00;font-size:10px;font-weight:900;border-radius:8px;padding:1px 7px}
.ap-wk.full{border-color:#16a34a}
.ap-tw{overflow-x:auto;border-radius:14px;border:1.5px solid ${C.t}}
table.ap-t{width:100%;border-collapse:collapse;font-size:13.5px;min-width:760px}
.ap-t .cap{background:${C.t};color:#fff;font-weight:900;font-size:15px;text-align:center;padding:9px}
.ap-t .wk td{background:${C.t2};color:#fff;font-weight:900;padding:7px 10px}
.ap-t .wk .n{width:42px;text-align:center;background:${C.d};font-size:16px}
.ap-t th{background:#dbe9ee;color:${C.d};font-weight:900;padding:7px;border:1px solid #b8cfd7}
.ap-t td{border:1px solid #cfdfe5;padding:6px 8px;font-weight:700;vertical-align:middle}
.ap-t td.dy{background:${C.l};text-align:center;font-weight:900;color:${C.d};width:96px}
.ap-t td.dy small{display:block;font-size:10.5px;color:#64748b;font-weight:700}
.ap-t tr.alt td:not(.dy){background:#f8fbfc}
.ap-t td.own{color:#b91c1c;font-weight:900}
.ap-t td.ck{width:58px;text-align:center;padding:3px}
.ap-ck{width:34px;height:30px;border-radius:9px;border:1.5px dashed #cbd5e1;background:#fff;cursor:pointer;font-size:17px;font-weight:900;font-family:inherit;line-height:1}
.ap-ck.y{background:#dcfce7;border:1.5px solid #16a34a;color:#15803d}.ap-ck.n{background:#fee2e2;border:1.5px solid #dc2626;color:#b91c1c}
.ap-ck:disabled{cursor:default}
.ap-pg{display:inline-flex;align-items:center;gap:6px;cursor:pointer;border:none;background:none;font-family:inherit;font-weight:800;font-size:13.5px;color:#0f172a;padding:0;text-align:right}
.ap-pg:hover{color:${C.t};text-decoration:underline}
.ap-ev{display:inline-grid;place-items:center;min-width:22px;height:20px;padding:0 5px;border-radius:7px;background:${C.g};color:#3b2a00;font-size:11px;font-weight:900}
.ap-in{font-family:inherit;width:100%;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;font-size:14px;font-weight:600;background:#fff}
.ap-in:focus{outline:none;border-color:${C.t};box-shadow:0 0 0 3px rgba(20,89,107,.15)}
.ap-lbl{display:grid;gap:4px;font-size:12.5px;font-weight:900;color:#334155}
.ap-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.ap-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.ap-ph figure{margin:0;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#f8fafc;position:relative}
.ap-ph img{width:100%;height:120px;object-fit:cover;display:block;cursor:zoom-in}
.ap-ph input{border:none;border-top:1px solid #e2e8f0;width:100%;font-family:inherit;font-size:12px;padding:6px 8px;font-weight:700;background:#fff}
.ap-ph .x{position:absolute;top:6px;left:6px;border:none;border-radius:8px;background:rgba(220,38,38,.92);color:#fff;font-weight:900;cursor:pointer;padding:2px 7px}
.ap-up{display:grid;place-items:center;border:2px dashed ${C.t};border-radius:14px;min-height:150px;cursor:pointer;color:${C.t};font-weight:900;font-size:13px;background:${C.l};text-align:center;padding:10px}
.ap-pgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.ap-pc{font-family:inherit;text-align:right;cursor:pointer;border-radius:16px;border:1.5px solid #e2e8f0;background:#fff;padding:11px 12px;display:grid;gap:5px;position:relative;overflow:hidden}
.ap-pc:before{content:"";position:absolute;inset:0 auto 0 0;width:5px;background:var(--c)}
.ap-pc b{font-size:15px;font-weight:900;color:#0f172a}.ap-pc small{font-size:11.5px;font-weight:800;color:#64748b}
.ap-pc .tg{font-size:11px;font-weight:900;color:var(--c)}
.ap-pc.on{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 20%,transparent)}
.ap-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:14px}
.ap-dlg{background:#fff;border-radius:22px;width:100%;max-width:880px;margin:auto;overflow:hidden;box-shadow:0 30px 80px -20px #000}
.ap-dh{background:linear-gradient(135deg,${C.d},${C.t2});color:#fff;padding:14px 18px;display:flex;gap:10px;align-items:center}
.ap-dh b{font-size:18px;font-weight:900}.ap-dh small{display:block;font-size:12px;opacity:.85;font-weight:700}
table.ap-o{width:100%;border-collapse:collapse;min-width:760px;font-size:13.5px}
.ap-o .cap{background:${C.o};color:#1f2937;font-size:19px;font-weight:900;text-align:center;padding:12px;border:1.5px solid #c47a32}
.ap-o th{background:#fff;color:#0f172a;font-weight:900;border:1.5px solid #0f172a;padding:8px}
.ap-o td{border:1.5px solid #0f172a;padding:8px;font-weight:800;background:${C.oc};text-align:center}
.ap-o td.t{background:#fff;font-weight:900}
.ap-o td.h{text-align:right;font-weight:800;line-height:1.7;background:#fff}
.ap-st{font-family:inherit;cursor:pointer;border-radius:10px;padding:5px 9px;font-weight:900;font-size:12px;border:1.5px solid #cbd5e1;background:#fff}
.ap-st.done{background:#dcfce7;border-color:#16a34a;color:#15803d}.ap-st.part{background:#fef3c7;border-color:#d97706;color:#92400e}.ap-st.no{background:#fee2e2;border-color:#dc2626;color:#b91c1c}
.ap-soon{display:inline-block;margin-top:4px;font-size:10.5px;font-weight:900;border-radius:7px;padding:1px 7px;background:${C.g};color:#3b2a00}
.ap-rule{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:#f8fbfc;border:1px solid #dbe9ee;line-height:1.95;font-weight:600;font-size:14.5px}
.ap-rule b{flex:none;width:30px;height:30px;border-radius:10px;background:${C.t};color:#fff;display:grid;place-items:center;font-weight:900}
.ap-msg{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border-radius:12px;padding:9px 18px;font-weight:900;z-index:10000;box-shadow:0 10px 30px -10px #000}
@media (max-width:640px){.ap-hero h2{font-size:21px}.ap-hero{padding:16px}}
`;

// ── رفع الصور وعرضها (مشترك)
function Photos({ api, bucket, meta, onMeta, canEdit, cap0 }) {
  const [src, setSrc] = useState({}); const [up, setUp] = useState(false); const [zoom, setZoom] = useState(null); const fi = useRef(null);
  const L = Object.entries(obj(meta)).sort((a, b) => (a[1].ord || 0) - (b[1].ord || 0));
  useEffect(() => { let on = true; if (L.length) api.maGet(`${N.IMG}/${bucket}`).then(v => on && setSrc(obj(v))); return () => { on = false; }; }, [bucket]);
  const add = async files => { const room = MAX_IMG - L.length; if (room <= 0) { alert(`الحد الأقصى ${ar(MAX_IMG)} صور`); return; } setUp(true); const m = { ...obj(meta) }; const s2 = {};
    for (const f of [...files].slice(0, room)) { if (!/^image\//.test(f.type)) continue; try { const d = await squeeze(f); const id = "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); await api.maPut(`${N.IMG}/${bucket}/${id}`, d); s2[id] = d; m[id] = { cap: cap0 || "", ord: Date.now() }; } catch {} }
    setSrc(o => ({ ...o, ...s2 })); await onMeta(m); setUp(false); };
  const del = async id => { if (!window.confirm("حذف الصورة؟")) return; await api.maPut(`${N.IMG}/${bucket}/${id}`, null); const m = { ...obj(meta) }; delete m[id]; await onMeta(m); };
  return <div className="ap-ph">
    {L.map(([id, m]) => <figure key={id}>{src[id] ? <img src={src[id]} alt="" onClick={() => setZoom(src[id])} /> : <div style={{ height: 120, display: "grid", placeItems: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div>}
      <input value={m.cap || ""} placeholder="تعليق على الصورة…" disabled={!canEdit} onChange={e => onMeta({ ...obj(meta), [id]: { ...m, cap: e.target.value } }, true)} onBlur={() => onMeta(obj(meta))} />
      {canEdit && <button className="x" onClick={() => del(id)}>✕</button>}</figure>)}
    {canEdit && L.length < MAX_IMG && <label className="ap-up">{up ? "⏳ جارٍ الرفع…" : <span>📷<br />إضافة شاهد مصوّر<br /><small style={{ fontWeight: 700 }}>حتى {ar(MAX_IMG - L.length)} صور</small></span>}<input ref={fi} type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = ""; }} /></label>}
    {!L.length && !canEdit && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد شواهد بعد</div>}
    {zoom && <div className="ap-modal" onClick={() => setZoom(null)}><img src={zoom} alt="" style={{ maxWidth: "100%", maxHeight: "92vh", borderRadius: 14, margin: "auto" }} /></div>}
  </div>;
}

// ═════════════════════════ الطباعة
const PCSS = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#e5e7eb}
.bar{position:sticky;top:0;z-index:9;background:#0b3a4a;color:#fff;padding:10px 16px;display:flex;gap:10px;align-items:center;justify-content:center;font-weight:800}.bar button{font-family:inherit;font-weight:900;font-size:15px;border:none;border-radius:10px;padding:8px 22px;background:#c9a227;color:#3b2a00;cursor:pointer}
@media print{.bar{display:none}body{background:#fff}}
.pg{width:210mm;min-height:297mm;margin:6mm auto;background:#fff;position:relative;padding:12mm 12mm 16mm;page-break-after:always;overflow:hidden;box-shadow:0 4mm 10mm rgba(0,0,0,.12)}
@media print{.pg{margin:0;box-shadow:none}}
.cv{padding:0;color:#fff;background:#0b3a4a url(/act/cover.jpg) center/cover}
.cv .in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:18mm 16mm 14mm;text-align:center}
.cv .moe{height:22mm;filter:brightness(0) invert(1)}
.cv .adm{margin-top:34mm;font-size:15pt;line-height:1.9;font-weight:500}
.cv .ttl{margin-top:16mm;font-size:30pt;font-weight:900;line-height:1.35;text-shadow:0 2mm 6mm rgba(0,0,0,.35)}
.cv .ln{width:110mm;height:.6mm;background:linear-gradient(90deg,transparent,#fde68a,transparent);margin:5mm auto}
.cv .trm{font-size:17pt;font-weight:700;color:#bfe7f2}
.cv .pl{margin-top:auto;display:grid;gap:3mm;width:150mm}.cv .pl div{background:rgba(6,40,52,.62);border:.3mm solid rgba(253,230,138,.55);border-radius:3mm;padding:2.6mm 5mm;font-size:13.5pt;font-weight:700;text-align:right}
.cv .yr{margin:7mm 0 12mm;font-size:13pt;font-weight:700}.cv .url{margin-top:3mm;font-size:8.5pt;letter-spacing:1.5mm;opacity:.85;direction:ltr}
.cv .emb{position:absolute;top:14mm;left:14mm;width:22mm;height:22mm;border-radius:50%;border:.8mm solid #fde68a;background:#fff}
.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:.5mm solid #14596b;padding-bottom:2mm;margin-bottom:4mm}
.hd .r{font-size:9pt;line-height:1.6;font-weight:700;color:#334155}.hd .r b{color:#0b3a4a;font-size:10.5pt}
.hd img{height:13mm}.hd .t{font-size:10pt;font-weight:900;color:#14596b;border-right:.4mm solid #14596b;padding-right:3mm;align-self:center}
.band{display:grid;grid-template-columns:1fr 1fr;background:#0b3a4a;color:#fff;font-weight:900;font-size:11.5pt;border-radius:1.5mm;overflow:hidden;margin-bottom:4mm}.band div{padding:2.6mm 4mm}.band div+div{border-right:.4mm solid rgba(255,255,255,.4)}
.kh{display:flex;align-items:center;gap:3mm;margin:2mm 0 3mm}.kh span{background:#c9a227;color:#3b2a00;font-weight:900;border-radius:2mm;padding:1.2mm 4mm;font-size:12pt}.kh small{font-size:9.5pt;font-weight:800;color:#475569}
table.wt{width:100%;border-collapse:collapse;font-size:9.4pt}
.wt .cap td{background:#14596b;color:#fff;font-weight:900;text-align:center;padding:2mm;font-size:10.5pt}
.wt .wk td{background:#1f7488;color:#fff;font-weight:900;padding:1.6mm 2.5mm}.wt .wk td.n{background:#0b3a4a;text-align:center;width:9mm}
.wt th{background:#dbe9ee;color:#0b3a4a;font-weight:900;border:.25mm solid #9fbcc6;padding:1.5mm}
.wt td{border:.25mm solid #b8cfd7;padding:1.4mm 2mm;font-weight:700}.wt td.dy{background:#e6f1f4;text-align:center;font-weight:900;color:#0b3a4a}.wt td.dy small{display:block;font-size:7.5pt;color:#64748b}
.wt td.c{text-align:center}.wt td.ow{color:#b91c1c;font-weight:900}.wt td.y{color:#15803d;font-weight:900;font-size:11pt;text-align:center}.wt td.no{color:#b91c1c;font-weight:900;font-size:11pt;text-align:center}
.st{display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm;margin:3.5mm 0}.st div{border:.3mm solid #cfe0e6;border-radius:2mm;padding:2mm;text-align:center;background:#f6fafb}.st b{display:block;font-size:15pt;color:#0b3a4a;font-weight:900}.st small{font-size:8pt;font-weight:800;color:#475569}
.h{font-size:11pt;font-weight:900;color:#0b3a4a;margin:4mm 0 2mm;display:flex;align-items:center;gap:2mm}.h:before{content:"";width:2.2mm;height:5mm;border-radius:1mm;background:#c9a227}
.tx{border:.3mm solid #e2e8f0;border-radius:2mm;padding:2.5mm 3.5mm;font-size:10pt;line-height:1.9;font-weight:600;background:#fcfcfd;white-space:pre-wrap}
.ph{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm}.ph.n1{grid-template-columns:1fr}.ph.n2{grid-template-columns:1fr 1fr}
.ph figure{margin:0;border:.3mm solid #cfe0e6;border-radius:2mm;overflow:hidden;break-inside:avoid}.ph .im{height:46mm;background:#f1f5f9}.ph.n1 .im{height:105mm}.ph.n2 .im{height:68mm}.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph figcaption{font-size:8pt;font-weight:800;padding:1.2mm 2mm;background:#e6f1f4;color:#0b3a4a;text-align:center}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:7mm;text-align:center;font-size:9.5pt;font-weight:800;break-inside:avoid}.sg i{display:block;height:9mm;border-bottom:.3mm dashed #94a3b8;margin-bottom:1.2mm}.sg b{display:block;color:#14596b}
.ft{position:absolute;bottom:6mm;right:12mm;left:12mm;display:flex;justify-content:space-between;border-top:.4mm solid #14596b;padding-top:1.3mm;font-size:7.8pt;font-weight:700;color:#64748b}
table.ot{width:100%;border-collapse:collapse;font-size:9.6pt}.ot .cap td{background:#f4a259;font-size:14pt;font-weight:900;text-align:center;padding:3mm;border:.4mm solid #0f172a}
.ot th{border:.35mm solid #0f172a;padding:2mm;font-weight:900}.ot td{border:.35mm solid #0f172a;padding:2mm;text-align:center;font-weight:800;background:#cfe6ec}.ot td.t{background:#fff}.ot td.hw{background:#fff;text-align:right;line-height:1.7}
.ti{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm}.ti div{border:.3mm solid #cfe0e6;border-radius:2mm;padding:1.8mm 2.5mm;font-size:9.5pt;font-weight:800}.ti small{display:block;font-size:7.6pt;color:#64748b;font-weight:800}
.ls{margin:0;padding:0;list-style:none;display:grid;gap:1.5mm}.ls li{display:flex;gap:2mm;font-size:10pt;font-weight:700}.ls li b{color:#15803d}.ls li.no b{color:#94a3b8}
.rl{display:grid;gap:2.5mm}.rl div{display:flex;gap:3mm;font-size:11pt;line-height:1.95;font-weight:600;text-align:justify}.rl b{flex:none;width:7mm;height:7mm;border-radius:2mm;background:#14596b;color:#fff;display:grid;place-items:center;font-size:10pt}
.toc{display:grid;gap:2mm;margin-top:4mm}.toc div{display:flex;justify-content:space-between;border-bottom:.3mm dotted #94a3b8;padding:2mm 1mm;font-size:12pt;font-weight:800}
.wb{display:grid;grid-template-columns:24mm 1fr 18mm;gap:2mm;align-items:center;font-size:9pt;font-weight:800;margin:1.2mm 0}.wb i{display:block;height:4.5mm;border-radius:1.2mm;background:#e2e8f0;overflow:hidden}.wb i u{display:block;height:100%;background:linear-gradient(90deg,#14596b,#1f7488)}
.end{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff}`;

function printDoc(api, title, body) {
  const html = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(title)}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet"><base href="${location.origin}/"><style>${PCSS}</style></head><body><div class="bar">${esc(title)} <button onclick="print()">🖨 طباعة / حفظ PDF</button></div>${body}<script>(async()=>{try{await document.fonts.ready}catch(e){}await Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));setTimeout(()=>print(),450)})()</script></body></html>`;
  if (api.print) api.print(html); else { const w = window.open("", "_blank"); if (w) { w.document.write(html); w.document.close(); } }
}
const pHead = (api, cfg, sub) => `<div class="hd"><div class="r">المملكة العربية السعودية • وزارة التعليم<br>${esc(ACT_INFO.region)}<br><b>${esc(api.school || "")}</b></div><div class="t">${esc(sub)}</div><img src="${api.moeLogo || ""}"></div>`;
const pFoot = (api, t) => `<div class="ft"><span>${esc(api.school || "")}</span><span>${esc(t)}</span><span>${hij(new Date(), { day: "numeric", month: "long", year: "numeric" })}</span></div>`;
const pSign = cfg => `<div class="sg"><div><i></i><b>رائد النشاط</b>${esc(cfg.lead || ACT_INFO.lead)}</div><div><i></i><b>وكيل شؤون الطلاب</b>${esc(cfg.deputy || "")}</div><div><i></i><b>مدير المدرسة</b>${esc(cfg.principal || ACT_INFO.principal)}</div></div>`;
const pBand = () => `<div class="band"><div>خطة برامج الفترات اللاصفية</div><div>الفصل الدراسي ( ${ACT_INFO.term} ) للعام ${ar(ACT_INFO.year)} هـ</div></div>`;
const pPhotos = async (api, bucket, meta, cap) => { const L = Object.entries(obj(meta)).sort((a, b) => (a[1].ord || 0) - (b[1].ord || 0)); if (!L.length) return ""; const src = obj(await api.maGet(`${N.IMG}/${bucket}`)); const im = L.filter(([id]) => src[id]); if (!im.length) return "";
  return `<div class="h">التوثيق المصوّر (الشواهد)</div><div class="ph${im.length === 1 ? " n1" : im.length === 2 ? " n2" : ""}">${im.map(([id, m]) => `<figure><div class="im"><img src="${src[id]}"></div><figcaption>${esc(m.cap || cap || "")}</figcaption></figure>`).join("")}</div>`; };
const cover = (api, cfg, ttl, sub) => `<section class="pg cv"><div class="in"><div class="adm">${esc(ACT_INFO.region)}<br>${esc(ACT_INFO.aff)}<br>${esc(ACT_INFO.dept)}</div><div class="ttl">${ttl}</div><div class="ln"></div><div class="trm">${esc(sub)}</div>
  <div class="pl"><div>مدرسة / ${esc((api.school || "").replace(/^مدرسة\s*/, ""))}</div><div>رائد النشاط / ${esc(cfg.lead || ACT_INFO.lead)}</div><div>مدير المدرسة / ${esc(cfg.principal || ACT_INFO.principal)}</div></div><div class="yr">للعام الدراسي ${ar(ACT_INFO.year)} هـ</div></div>${api.logo ? `<img class="emb" src="${api.logo}">` : ""}</section>`;

const wkStats = (D, w) => { let y = 0, n = 0, mins = 0; w.rows.forEach(r => { const s = obj(D.s)[slot(w.n, r.d, r.k)]; if (s === "y") { y++; mins += +obj(D.m)[slot(w.n, r.d, r.k)] || r.m; } else if (s === "n") n++; }); return { y, n, mins, t: w.rows.length }; };
const wkTable = (D, cfg, w) => { const rows = DAYS.map((dn, d) => { const R = w.rows.filter(r => r.d === d); const dt = dayDate(cfg.start, w.n, d); return R.map((r, i) => { const s = obj(D.s)[slot(w.n, r.d, r.k)]; return `<tr>${i === 0 ? `<td class="dy" rowspan="${R.length}">${dn}<small>${hij(dt)}</small><small>${gre(dt)}</small></td>` : ""}<td>${esc(LSP_PER[r.k])}</td><td>${esc(r.pg)}</td><td class="ow">${esc(obj(cfg.own)[r.k] || r.o)}</td><td class="y">${s === "y" ? "✔" : ""}</td><td class="no">${s === "n" ? "✘" : ""}</td><td class="c">${ar(+obj(D.m)[slot(w.n, r.d, r.k)] || r.m)} دقيقة</td></tr>`; }).join(""); }).join("");
  return `<table class="wt"><tr class="cap"><td colspan="7">خطة توزيع الفترات على المعلمين خلال الفصل الدراسي ( ${ACT_INFO.term} ) للعام ${ar(ACT_INFO.year)} هـ</td></tr><tr class="wk"><td class="n">${ar(w.n)}</td><td colspan="6">الأسبوع ${WN[w.n - 1]} <span style="font-weight:700;opacity:.85">(${hij(dayDate(cfg.start, w.n, 0))} — ${hij(dayDate(cfg.start, w.n, 4))})</span></td></tr><tr><th>اليوم</th><th>الفترة</th><th>البرنامج</th><th>مسؤول التنفيذ</th><th>نفذ</th><th>لم ينفذ</th><th>مدة التنفيذ</th></tr>${rows}</table>`; };
async function weekPage(api, D, cfg, w) {
  const S = wkStats(D, w); const W = obj(obj(D.w)[w.n]);
  return `<section class="pg">${pHead(api, cfg, "تقرير تنفيذ أسبوعي")}${pBand()}<div class="kh"><span>الأسبوع ${WN[w.n - 1]}</span><small>نسبة التنفيذ ${ar(Math.round(S.y / S.t * 100))}٪ • ${ar(S.y)} من ${ar(S.t)} فترة</small></div>${wkTable(D, cfg, w)}
  <div class="st"><div><b>${ar(S.y)}</b><small>فترة منفذة</small></div><div><b>${ar(S.n)}</b><small>لم تنفذ</small></div><div><b>${ar(S.t - S.y - S.n)}</b><small>لم تُرصد</small></div><div><b>${ar(S.mins)}</b><small>دقيقة منفذة فعلياً</small></div></div>
  ${W.txt ? `<div class="h">ملاحظات وتعليق رائد النشاط</div><div class="tx">${esc(W.txt)}</div>` : ""}${await pPhotos(api, "w" + w.n, W.imgs, "الأسبوع " + WN[w.n - 1])}${pSign(cfg)}${pFoot(api, "الأسبوع " + WN[w.n - 1])}</section>`;
}
async function progPage(api, D, cfg, p) {
  const P = obj(obj(D.p)[progKey(p.t)]); const done = p.at.filter(a => obj(D.s)[slot(a.w, a.d, a.k)] === "y").length;
  const rows = p.at.map((a, i) => { const s = obj(D.s)[slot(a.w, a.d, a.k)]; const dt = dayDate(cfg.start, a.w, a.d); return `<tr><td class="c">${ar(i + 1)}</td><td>الأسبوع ${WN[a.w - 1]}</td><td>${DAYS[a.d]}</td><td class="c">${hij(dt)}</td><td>${esc(LSP_PER[a.k])}</td><td class="ow">${esc(obj(cfg.own)[a.k] || a.o)}</td><td class="${s === "y" ? "y" : s === "n" ? "no" : "c"}">${s === "y" ? "✔ نُفّذ" : s === "n" ? "✘ لم ينفذ" : "—"}</td><td class="c">${ar(+obj(D.m)[slot(a.w, a.d, a.k)] || a.m)} د</td></tr>`; }).join("");
  return `<section class="pg">${pHead(api, cfg, "تقرير تنفيذ برنامج")}${pBand()}<div class="kh"><span>برنامج: ${esc(p.t)}</span><small>${esc(LSP_PER[p.k])} • نُفّذ ${ar(done)} من ${ar(p.at.length)}</small></div>
  <table class="wt"><tr><th>م</th><th>الأسبوع</th><th>اليوم</th><th>التاريخ</th><th>الفترة</th><th>مسؤول التنفيذ</th><th>الحالة</th><th>المدة</th></tr>${rows}</table>
  <div class="ti" style="margin-top:3mm"><div><small>المستفيدون</small>${P.ben ? ar(P.ben) + " طالباً" : "—"}</div><div><small>مكان التنفيذ</small>${esc(P.place || "—")}</div><div><small>أسلوب التنفيذ</small>${esc(P.how || "—")}</div></div>
  ${P.txt ? `<div class="h">وصف التنفيذ والملاحظات</div><div class="tx">${esc(P.txt)}</div>` : ""}${await pPhotos(api, "p_" + progKey(p.t), P.imgs, p.t)}${pSign(cfg)}${pFoot(api, "برنامج: " + p.t)}</section>`;
}
const occTable = O => `<table class="ot"><tr class="cap"><td colspan="8">خطة الأيام الوطنية والمناسبات العالمية</td></tr><tr><th>م</th><th>المناسبة</th><th>التاريخ الهجري</th><th>التاريخ الميلادي</th><th>عدد حصص التفعيل</th><th>مسؤول التنفيذ</th><th>آلية التنفيذ</th><th>حالة التنفيذ</th></tr>
  ${OCC_LIST.map((o, i) => { const r = obj(O[i]); const s = OST[r.st || ""]; return `<tr><td>${ar(i + 1)}</td><td class="t">${esc(o.t)}</td><td>${ar(o.h)}</td><td>${ar(o.g)}</td><td>${ar(o.n)}</td><td>${esc(o.own)}</td><td class="hw">${o.how.map(esc).join(" – ")}</td><td style="background:#fff;color:${s.c}">${s.t}</td></tr>`; }).join("")}</table>`;
async function occPage(api, O, cfg, i) {
  const o = OCC_LIST[i]; const r = obj(O[i]); const s = OST[r.st || ""];
  return `<section class="pg">${pHead(api, cfg, "تقرير تنفيذ مناسبة")}<div class="band" style="background:#f4a259;color:#1f2937"><div>خطة الأيام الوطنية والمناسبات العالمية</div><div>الفصل الدراسي ( ${ACT_INFO.term} ) ${ar(ACT_INFO.year)} هـ</div></div>
  <div class="kh"><span>${esc(o.t)}</span><small>الحالة: <b style="color:${s.c}">${s.t}</b></small></div>
  <div class="ti"><div><small>التاريخ الهجري</small>${ar(o.h)}</div><div><small>التاريخ الميلادي</small>${ar(o.g)}</div><div><small>تاريخ التنفيذ الفعلي</small>${r.d ? hij(new Date(r.d + "T12:00:00"), { day: "numeric", month: "long", year: "numeric" }) : "—"}</div>
  <div><small>حصص التفعيل (المخطط / المنفذ)</small>${ar(o.n)} / ${r.ses ? ar(r.ses) : "—"}</div><div><small>عدد المستفيدين</small>${r.ben ? ar(r.ben) : "—"}</div><div><small>مسؤول التنفيذ</small>${esc(r.ex || o.own)}</div></div>
  <div class="h">آلية التنفيذ</div><ul class="ls">${o.how.map((x, k) => `<li class="${obj(r.how)[k] ? "" : "no"}"><b>${obj(r.how)[k] ? "✔" : "○"}</b><span>${esc(x)}</span></li>`).join("")}${(r.more || "").split("\n").filter(Boolean).map(x => `<li><b>✔</b><span>${esc(x)}</span></li>`).join("")}</ul>
  ${r.txt ? `<div class="h">وصف التنفيذ والملاحظات</div><div class="tx">${esc(r.txt)}</div>` : ""}${await pPhotos(api, "o" + i, r.imgs, o.t)}${pSign(cfg)}${pFoot(api, o.t)}</section>`;
}
const OST = { "": { t: "لم يُرصد", c: "#64748b" }, done: { t: "✔ نُفّذت", c: "#15803d" }, part: { t: "◐ نُفّذت جزئياً", c: "#b45309" }, no: { t: "✘ لم تنفذ", c: "#b91c1c" } };

async function printRegister(api, D, O, cfg, part) {
  const tot = LSP_WEEKS.reduce((a, w) => { const s = wkStats(D, w); a.y += s.y; a.n += s.n; a.mins += s.mins; return a; }, { y: 0, n: 0, mins: 0 });
  const evW = LSP_WEEKS.filter(w => Object.keys(obj(obj(obj(D.w)[w.n]).imgs)).length || obj(obj(D.w)[w.n]).txt);
  const evP = PROGS.filter(p => { const P = obj(obj(D.p)[progKey(p.t)]); return Object.keys(obj(P.imgs)).length || P.txt; });
  let h = "";
  if (part !== "occ") {
    h += cover(api, cfg, part === "all" ? "سجل النشاط الطلابي<br><span style='font-size:20pt'>الفترات اللاصفية • الأيام الوطنية والمناسبات</span>" : "خطة برامج الفترات اللاصفية", `الفصل الدراسي ( ${ACT_INFO.term} )`);
    h += `<section class="pg">${pHead(api, cfg, "المحتويات")}<div class="kh"><span>محتويات السجل</span></div><div class="toc"><div><span>ضوابط تنظيم الفترات اللاصفية في الخطة الدراسية</span><span>١</span></div><div><span>محتوى برامج الفترات اللاصفية في قناة عين الإثرائية</span><span>٢</span></div><div><span>ملخص التنفيذ خلال الفصل الدراسي</span><span>٣</span></div><div><span>خطة توزيع الفترات على المعلمين — ١٦ أسبوعاً مع التنفيذ والشواهد</span><span>٤</span></div><div><span>تقارير البرامج الموثقة (${ar(evP.length)})</span><span>٥</span></div>${part === "all" ? `<div><span>خطة الأيام الوطنية والمناسبات العالمية وتقاريرها</span><span>٦</span></div>` : ""}</div>${pFoot(api, "المحتويات")}</section>`;
    h += `<section class="pg">${pHead(api, cfg, "الضوابط")}${pBand()}<div class="kh"><span>أ. ضوابط تنظيم الفترات اللاصفية في الخطة الدراسية</span></div><div class="rl">${LSP_RULES.map((r, i) => `<div><b>${ar(i + 1)}</b><span>${esc(r)}</span></div>`).join("")}</div><img src="/act/periods-table.jpg" style="width:100%;margin-top:6mm;border:.3mm solid #cbd5e1;border-radius:2mm">${pFoot(api, "ضوابط الفترات اللاصفية")}</section>`;
    h += `<section class="pg">${pHead(api, cfg, "المحتوى الإثرائي")}${pBand()}<div style="text-align:center;margin-top:40mm"><div style="font-size:22pt;font-weight:900;color:#0b3a4a;line-height:1.6">محتوى برامج الفترات اللاصفية في<br>قناة عين الإثرائية</div><div style="font-size:30pt;margin:6mm 0">⬇</div><img src="/act/ein-qr.png" style="width:70mm;border:1.2mm solid #f87171;border-radius:6mm;padding:3mm"></div>${pFoot(api, "قناة عين الإثرائية")}</section>`;
    h += `<section class="pg">${pHead(api, cfg, "ملخص التنفيذ")}${pBand()}<div class="kh"><span>ملخص تنفيذ الفترات اللاصفية</span><small>${ar(LSP_WEEKS.length)} أسبوعاً • ${ar(TOT)} فترة مخططة</small></div>
      <div class="st"><div><b>${ar(Math.round(tot.y / TOT * 100))}٪</b><small>نسبة التنفيذ</small></div><div><b>${ar(tot.y)}</b><small>فترة منفذة</small></div><div><b>${ar(Math.round(tot.mins / 60))}</b><small>ساعة تنفيذ فعلية</small></div><div><b>${ar(PROGS.length)}</b><small>برنامجاً مستهدفاً</small></div></div>
      <div class="h">نسبة التنفيذ لكل أسبوع</div>${LSP_WEEKS.map(w => { const s = wkStats(D, w); const p = Math.round(s.y / s.t * 100); return `<div class="wb"><span>الأسبوع ${WN[w.n - 1]}</span><i><u style="width:${p}%"></u></i><span>${ar(p)}٪</span></div>`; }).join("")}${pSign(cfg)}${pFoot(api, "ملخص التنفيذ")}</section>`;
    for (const w of LSP_WEEKS) h += await weekPage(api, D, cfg, w);
    for (const p of evP) h += await progPage(api, D, cfg, p);
  }
  if (part !== "lsp") {
    if (part === "occ") h += cover(api, cfg, "خطة الأيام الوطنية<br>والمناسبات العالمية", `الفصل الدراسي ( ${ACT_INFO.term} )`);
    h += `<section class="pg">${pHead(api, cfg, "خطة برامج الأيام الوطنية والمناسبات العالمية")}${occTable(O)}${pSign(cfg)}${pFoot(api, "خطة الأيام الوطنية والمناسبات العالمية")}</section>`;
    for (let i = 0; i < OCC_LIST.length; i++) if (obj(O[i]).st || Object.keys(obj(obj(O[i]).imgs)).length || obj(O[i]).txt) h += await occPage(api, O, cfg, i);
  }
  h += `<section class="pg cv"><div class="in end"><div class="ttl" style="margin-top:70mm">${esc(api.school || "")}</div><div class="ln"></div><div class="trm">النشاط الطلابي… بيئة تصنع الشغف والانتماء</div><div class="yr" style="margin-top:auto;margin-bottom:14mm">${esc(ACT_INFO.dept)}</div></div></section>`;
  printDoc(api, part === "occ" ? "خطة الأيام الوطنية والمناسبات" : part === "all" ? "سجل النشاط الطلابي الكامل" : "سجل خطة الفترات اللاصفية", h);
}

// ═════════════════════════ الواجهة
export function ActPlans({ api, me, canEdit = true, plan0 = "lsp" }) {
  const [plan, setPlan] = useState(plan0); useEffect(() => setPlan(plan0), [plan0]);
  const [cfg, setCfg] = useState(null); const [D, setD] = useState(null); const [O, setO] = useState(null);
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(""); const [jump, setJump] = useState({ k: 0 });
  useEffect(() => { (async () => { const [c, d, o] = await Promise.all([api.maGet(N.CFG), api.maGet(N.LSP), api.maGet(N.OCC)]); setCfg({ start: "2026-08-23", lead: ACT_INFO.lead, principal: ACT_INFO.principal, deputy: "", own: {}, ...obj(c) }); setD({ s: {}, m: {}, w: {}, p: {}, ...obj(d) }); setO(obj(o)); })(); }, []);
  const flash = t => { setMsg(t); setTimeout(() => setMsg(""), 1800); };
  const put = async (path, v) => { const ok = await api.maPut(path, v); if (ok === false) flash("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return ok; };
  const run = async (k, fn) => { setBusy(k); try { await fn(); } catch (e) { alert("تعذّر التجهيز: " + (e.message || e)); } setBusy(""); };
  if (!cfg || !D || !O) return <div style={{ padding: 40, textAlign: "center", fontWeight: 900, color: "#64748b" }}><style>{CSS}</style>⏳ جارٍ تحميل خطط النشاط…</div>;
  return <div className="ap"><style>{CSS}</style>
    <div className="ap-seg">
      <button className={plan === "lsp" ? "on" : ""} onClick={() => setPlan("lsp")}>🕒 خطة برامج الفترات اللاصفية</button>
      <button className={plan === "occ" ? "on" : ""} onClick={() => setPlan("occ")}>🇸🇦 الأيام الوطنية والمناسبات العالمية</button>
      <button className={plan === "tk" ? "on" : ""} onClick={() => setPlan("tk")}>📝 قرارات التكليف</button>
      <button className={plan === "tm" ? "on" : ""} onClick={() => setPlan("tm")}>👥 ملفات المعلمين</button>
      <button className={plan === "cfg" ? "on" : ""} onClick={() => setPlan("cfg")}>⚙️ بيانات السجل</button>
      <button className="ap-b g" style={{ marginRight: "auto" }} disabled={!!busy} onClick={() => run("all", () => printRegister(api, D, O, cfg, "all"))}>{busy === "all" ? "⏳ يُجهَّز السجل…" : "📘 طباعة السجل الكامل بالغلاف"}</button>
    </div>
    {plan !== "cfg" && <ActAlerts api={api} tick={plan + jump.k} onGo={g => { setJump({ ...g, k: Date.now() }); setPlan(g.plan); }} />}
    {plan === "lsp" && <Lsp key={"l" + jump.k} jw={jump.plan === "lsp" ? jump.w : 0} jv={jump.plan === "lsp" ? jump.view : ""} {...{ api, cfg, D, setD, O, put, canEdit, run, busy, flash }} />}
    {plan === "occ" && <Occ key={"o" + jump.k} jo={jump.plan === "occ" ? jump.o : null} {...{ api, cfg, D, O, setO, put, canEdit, run, busy }} />}
    {plan === "tm" && <ActTeachers key={"t" + jump.k} api={api} canEdit={canEdit} tid0={jump.plan === "tm" ? jump.tid : ""} />}
    {plan === "tk" && <ActAssign api={api} canEdit={canEdit} lead={cfg.lead} principal={cfg.principal} />}
    {plan === "cfg" && <Cfg {...{ cfg, setCfg, put, canEdit, flash }} />}
    {msg && <div className="ap-msg">{msg}</div>}
  </div>;
}

function Hero({ api, cfg, oc, title, sub, kpis, pct, children }) {
  return <div className={`ap-hero${oc ? " oc" : ""}`}>
    <div className="ap-top">{api.moeLogo && <img className="ap-moe" src={api.moeLogo} alt="" />}<div style={{ flex: 1, minWidth: 220 }}><small>{ACT_INFO.region} • {ACT_INFO.dept}</small><h2>{title}</h2><small>{sub}</small></div>{api.logo && <img src={api.logo} alt="" style={{ width: 62, height: 62, borderRadius: "50%", border: "3px solid #fde68a", background: "#fff" }} />}</div>
    <div className="ap-pills"><span className="ap-pill">🏫 {api.school}</span><span className="ap-pill">👤 رائد النشاط: {cfg.lead}</span><span className="ap-pill">🎓 مدير المدرسة: {cfg.principal}</span><span className="ap-pill">📅 {ar(ACT_INFO.year)} هـ — الفصل الدراسي {ACT_INFO.term}</span></div>
    <div className="ap-kpi">{kpis.map(([v, l], i) => <div key={i}><b>{v}</b><span>{l}</span>{i === 0 && <div className="ap-bar"><i style={{ width: pct + "%" }} /></div>}</div>)}</div>
    {children}
  </div>;
}

// ═════════════ الفترات اللاصفية
function Lsp({ api, cfg, D, setD, put, canEdit, run, busy, flash, jw, jv }) {
  const today = new Date(); const curW = Math.max(1, Math.min(16, Math.floor((today - new Date(cfg.start + "T00:00:00")) / 864e5 / 7) + 1));
  const [wn, setWn] = useState(jw || curW); const [view, setView] = useState(jv || "weeks"); const [pg, setPg] = useState(null); const [q, setQ] = useState(""); const [pf, setPf] = useState("");
  const w = LSP_WEEKS[wn - 1]; const S = wkStats(D, w); const W = obj(obj(D.w)[wn]);
  const all = LSP_WEEKS.reduce((a, x) => { const s = wkStats(D, x); a.y += s.y; a.mins += s.mins; return a; }, { y: 0, mins: 0 });
  const evC = Object.values(obj(D.w)).reduce((a, x) => a + Object.keys(obj(obj(x).imgs)).length, 0) + Object.values(obj(D.p)).reduce((a, x) => a + Object.keys(obj(obj(x).imgs)).length, 0);
  const setS = async (k, v) => { const nv = obj(D.s)[k] === v ? null : v; setD(o => ({ ...o, s: { ...obj(o.s), [k]: nv } })); await put(`${N.LSP}/s/${k}`, nv); };
  const setW = async (patch, local) => { const nw = { ...W, ...patch }; setD(o => ({ ...o, w: { ...obj(o.w), [wn]: nw } })); if (!local) await put(`${N.LSP}/w/${wn}`, nw); };
  const allDone = async () => { if (!window.confirm(`تحديد كل فترات الأسبوع ${WN[wn - 1]} «نُفّذ»؟`)) return; const s = { ...obj(D.s) }; w.rows.forEach(r => { s[slot(wn, r.d, r.k)] = "y"; }); setD(o => ({ ...o, s })); for (const r of w.rows) await put(`${N.LSP}/s/${slot(wn, r.d, r.k)}`, "y"); flash("✅ حُفظ"); };
  const pct = Math.round(all.y / TOT * 100);
  const evCount = t => Object.keys(obj(obj(obj(D.p)[progKey(t)]).imgs)).length;
  return <>
    <Hero api={api} cfg={cfg} title="خطة برامج الفترات اللاصفية" sub={`الفصل الدراسي ( ${ACT_INFO.term} ) للعام ${ar(ACT_INFO.year)} هـ • ١٦ أسبوعاً • ${ar(TOT)} فترة • وفق الخطة الموحدة للمركز الوطني للمناهج`} pct={pct}
      kpis={[[ar(pct) + "٪", "نسبة التنفيذ"], [ar(all.y), "فترة منفذة"], [ar(Math.round(all.mins / 60)), "ساعة تنفيذ فعلية"], [ar(PROGS.length), "برنامجاً مستهدفاً"], [ar(evC), "شاهداً مصوّراً"]]}>
      <div className="ap-btns"><button className="ap-b g" disabled={!!busy} onClick={() => run("lsp", () => printRegister(api, D, {}, cfg, "lsp"))}>{busy === "lsp" ? "⏳" : "🖨"} سجل الفترات اللاصفية كاملاً</button><button className="ap-b w" disabled={!!busy} onClick={() => run("wk", async () => printDoc(api, "تقرير الأسبوع " + WN[wn - 1], await weekPage(api, D, cfg, w)))}>📄 تقرير الأسبوع {WN[wn - 1]}</button></div>
    </Hero>
    <div className="ap-seg"><button className={view === "weeks" ? "on" : ""} onClick={() => setView("weeks")}>📅 الأسابيع والتنفيذ</button><button className={view === "progs" ? "on" : ""} onClick={() => setView("progs")}>🎯 البرامج المستهدفة ({ar(PROGS.length)})</button><button className={view === "rules" ? "on" : ""} onClick={() => setView("rules")}>📜 الضوابط والمحتوى الإثرائي</button></div>
    {view === "weeks" && <>
      <div className="ap-weeks">{LSP_WEEKS.map(x => { const s = wkStats(D, x); const p = Math.round(s.y / s.t * 100); return <button key={x.n} className={`ap-wk ${x.n === wn ? "on" : ""} ${x.n === curW ? "now" : ""} ${p === 100 ? "full" : ""}`} onClick={() => setWn(x.n)}><b>{p === 100 ? "✅ " : ""}الأسبوع {WN[x.n - 1]}</b><small>{hij(dayDate(cfg.start, x.n, 0))} — {hij(dayDate(cfg.start, x.n, 4))}</small><div className="pb"><i style={{ width: p + "%" }} /></div><small>{ar(s.y)}/{ar(s.t)}{Object.keys(obj(obj(obj(D.w)[x.n]).imgs)).length ? " • 📷" + ar(Object.keys(obj(obj(obj(D.w)[x.n]).imgs)).length) : ""}</small></button>; })}</div>
      <div className="ap-card" style={{ padding: 10 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}><b style={{ fontSize: 17, color: C.d }}>الأسبوع {WN[wn - 1]}</b><span className="ap-ev" style={{ background: "#dcfce7", color: "#15803d" }}>نُفّذ {ar(S.y)}</span><span className="ap-ev" style={{ background: "#fee2e2", color: "#b91c1c" }}>لم ينفذ {ar(S.n)}</span><span className="ap-ev" style={{ background: "#e2e8f0", color: "#334155" }}>لم يُرصد {ar(S.t - S.y - S.n)}</span><span className="ap-ev">{ar(S.mins)} دقيقة</span>
          <span style={{ marginRight: "auto", display: "flex", gap: 6 }}>{canEdit && <button className="ap-b s" onClick={allDone}>✔ الكل نُفّذ</button>}<button className="ap-b s d" disabled={!!busy} onClick={() => run("wk", async () => printDoc(api, "تقرير الأسبوع " + WN[wn - 1], await weekPage(api, D, cfg, w)))}>🖨 طباعة الأسبوع</button></span></div>
        <div className="ap-tw"><table className="ap-t"><tbody>
          <tr><td className="cap" colSpan={7}>خطة توزيع الفترات على المعلمين خلال الفصل الدراسي ( {ACT_INFO.term} ) للعام {ar(ACT_INFO.year)} هـ</td></tr>
          <tr className="wk"><td className="n">{ar(wn)}</td><td colSpan={6}>الأسبوع {WN[wn - 1]}</td></tr>
          <tr><th>اليوم</th><th>الفترة</th><th>البرنامج</th><th>مسؤول التنفيذ</th><th>نفذ</th><th>لم ينفذ</th><th>مدة التنفيذ</th></tr>
          {DAYS.map((dn, d) => { const R = w.rows.filter(r => r.d === d); const dt = dayDate(cfg.start, wn, d); return R.map((r, i) => { const k = slot(wn, r.d, r.k); const s = obj(D.s)[k]; const ev = r.pg !== "الروتين اليومي" ? evCount(r.pg) : 0;
            return <tr key={k} className={d % 2 ? "alt" : ""}>{i === 0 && <td className="dy" rowSpan={R.length}>{dn}<small>{hij(dt)}</small><small>{gre(dt)}</small></td>}
              <td><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 9, background: PC[r.k], marginLeft: 6 }} />{LSP_PER[r.k]}</td>
              <td>{r.pg === "الروتين اليومي" ? r.pg : <button className="ap-pg" onClick={() => { setPg(r.pg); setView("progs"); }}>{r.pg} {ev > 0 && <span className="ap-ev">📷{ar(ev)}</span>}</button>}</td>
              <td className="own">{obj(cfg.own)[r.k] || r.o}</td>
              <td className="ck"><button className={`ap-ck ${s === "y" ? "y" : ""}`} disabled={!canEdit} onClick={() => setS(k, "y")}>{s === "y" ? "✔" : ""}</button></td>
              <td className="ck"><button className={`ap-ck ${s === "n" ? "n" : ""}`} disabled={!canEdit} onClick={() => setS(k, "n")}>{s === "n" ? "✘" : ""}</button></td>
              <td style={{ textAlign: "center", whiteSpace: "nowrap" }}>{ar(+obj(D.m)[k] || r.m)} دقيقة</td></tr>; }); })}
        </tbody></table></div>
      </div>
      <div className="ap-card"><b style={{ fontSize: 16, color: C.d }}>📝 ملاحظات وشواهد الأسبوع {WN[wn - 1]}</b>
        <textarea className="ap-in" style={{ minHeight: 86, marginTop: 8, lineHeight: 1.9 }} disabled={!canEdit} value={W.txt || ""} placeholder="تعليق رائد النشاط: ما الذي نُفّذ؟ مستوى تفاعل الطلاب، أبرز المشاركات، ما يحتاج تحسيناً…" onChange={e => setW({ txt: e.target.value }, true)} onBlur={() => setW({})} />
        <div style={{ marginTop: 10 }}><Photos key={"w" + wn} api={api} bucket={"w" + wn} meta={W.imgs} canEdit={canEdit} cap0={"الأسبوع " + WN[wn - 1]} onMeta={(m, local) => setW({ imgs: m }, local)} /></div>
      </div>
    </>}
    {view === "progs" && <Progs {...{ api, cfg, D, setD, put, canEdit, pg, setPg, q, setQ, pf, setPf, run, busy }} />}
    {view === "rules" && <div className="ap-card" style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: C.d, color: "#fff", borderRadius: 12, overflow: "hidden", fontWeight: 900 }}><div style={{ padding: "10px 14px" }}>خطة برامج الفترات اللاصفية</div><div style={{ padding: "10px 14px", borderRight: "1px solid rgba(255,255,255,.3)" }}>الفصل الدراسي ( {ACT_INFO.term} ) للعام {ar(ACT_INFO.year)} هـ</div></div>
      <b style={{ fontSize: 17, color: C.t }}>أ. ضوابط تنظيم الفترات اللاصفية في الخطة الدراسية</b>
      {LSP_RULES.map((r, i) => <div key={i} className="ap-rule"><b>{ar(i + 1)}</b><span>{r}</span></div>)}
      <img src="/act/periods-table.jpg" alt="" style={{ width: "100%", borderRadius: 12, border: "1px solid #e2e8f0" }} />
      <div style={{ textAlign: "center", padding: 14, borderRadius: 16, background: C.l }}><b style={{ fontSize: 20, color: C.d, display: "block" }}>محتوى برامج الفترات اللاصفية في قناة عين الإثرائية</b><div style={{ fontSize: 28 }}>⬇</div><img src="/act/ein-qr.png" alt="" style={{ width: 170, border: "5px solid #f87171", borderRadius: 18, padding: 8, background: "#fff" }} /><small style={{ display: "block", fontWeight: 800, color: "#475569", marginTop: 6 }}>امسح الرمز للوصول إلى المحتوى الإثرائي لكل برنامج</small></div>
    </div>}
  </>;
}

function Progs({ api, cfg, D, setD, put, canEdit, pg, setPg, q, setQ, pf, setPf, run, busy }) {
  const L = PROGS.filter(p => (!pf || p.k === pf) && (!q || p.t.includes(q.trim())));
  const p = pg && PROGS.find(x => x.t === pg);
  const P = p ? obj(obj(D.p)[progKey(p.t)]) : {};
  const setP = async (patch, local) => { const k = progKey(p.t); const np = { ...P, ...patch }; setD(o => ({ ...o, p: { ...obj(o.p), [k]: np } })); if (!local) await put(`${N.LSP}/p/${k}`, np); };
  const setS = async (k, v) => { const nv = obj(D.s)[k] === v ? null : v; setD(o => ({ ...o, s: { ...obj(o.s), [k]: nv } })); await put(`${N.LSP}/s/${k}`, nv); };
  return <>
    <div className="ap-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <input className="ap-in" style={{ maxWidth: 260 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث عن برنامج…" />
      {[["", "الكل"], ["a", LSP_PER.a], ["p", LSP_PER.p], ["r", LSP_PER.r]].map(([k, t]) => <button key={k} className={`ap-b s ${pf === k ? "d" : ""}`} onClick={() => setPf(k)}>{t}</button>)}
      <button className="ap-b s g" style={{ marginRight: "auto" }} disabled={!!busy} onClick={() => run("pall", async () => { let h = ""; for (const x of PROGS.filter(x => { const Q = obj(obj(D.p)[progKey(x.t)]); return Object.keys(obj(Q.imgs)).length || Q.txt || x.at.some(a => obj(D.s)[slot(a.w, a.d, a.k)]); })) h += await progPage(api, D, cfg, x); printDoc(api, "تقارير البرامج المنفذة", h || "<section class='pg'><h2 style='text-align:center;margin-top:60mm'>لا توجد برامج موثقة بعد</h2></section>"); })}>{busy === "pall" ? "⏳" : "🖨"} تقارير كل البرامج الموثقة</button>
    </div>
    <div className="ap-pgs">{L.map(x => { const dn = x.at.filter(a => obj(D.s)[slot(a.w, a.d, a.k)] === "y").length; const ev = Object.keys(obj(obj(obj(D.p)[progKey(x.t)]).imgs)).length;
      return <button key={x.t} className={`ap-pc ${pg === x.t ? "on" : ""}`} style={{ "--c": PC[x.k] }} onClick={() => setPg(x.t)}><span className="tg">{LSP_PER[x.k]}</span><b>{x.t}</b><small>الأسابيع: {[...new Set(x.at.map(a => ar(a.w)))].join("، ")} • {ar(x.at.length)} مرة</small><small style={{ color: dn === x.at.length ? "#15803d" : "#64748b" }}>نُفّذ {ar(dn)} من {ar(x.at.length)}{ev ? ` • 📷 ${ar(ev)}` : ""}</small></button>; })}</div>
    {p && <div className="ap-modal" onClick={e => e.target === e.currentTarget && setPg(null)}><div className="ap-dlg">
      <div className="ap-dh"><span style={{ fontSize: 30 }}>🎯</span><div style={{ flex: 1 }}><b>{p.t}</b><small>{LSP_PER[p.k]} • {ar(p.at.length)} مواضع في الخطة</small></div><button className="ap-b s g" disabled={!!busy} onClick={() => run("p1", async () => printDoc(api, "تقرير برنامج: " + p.t, await progPage(api, D, cfg, p)))}>🖨 طباعة تقرير البرنامج</button><button className="ap-b s w" onClick={() => setPg(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 12 }}>
        <div className="ap-tw"><table className="ap-t" style={{ minWidth: 560 }}><tbody><tr><th>الأسبوع</th><th>اليوم</th><th>التاريخ</th><th>مسؤول التنفيذ</th><th>نفذ</th><th>لم ينفذ</th></tr>
          {p.at.map(a => { const k = slot(a.w, a.d, a.k); const s = obj(D.s)[k]; const dt = dayDate(cfg.start, a.w, a.d); return <tr key={k}><td>الأسبوع {WN[a.w - 1]}</td><td>{DAYS[a.d]}</td><td>{hij(dt)}</td><td className="own">{obj(cfg.own)[a.k] || a.o}</td>
            <td className="ck"><button className={`ap-ck ${s === "y" ? "y" : ""}`} disabled={!canEdit} onClick={() => setS(k, "y")}>{s === "y" ? "✔" : ""}</button></td><td className="ck"><button className={`ap-ck ${s === "n" ? "n" : ""}`} disabled={!canEdit} onClick={() => setS(k, "n")}>{s === "n" ? "✘" : ""}</button></td></tr>; })}</tbody></table></div>
        <div className="ap-g"><label className="ap-lbl">عدد المستفيدين<input className="ap-in" type="number" disabled={!canEdit} value={P.ben || ""} onChange={e => setP({ ben: e.target.value }, true)} onBlur={() => setP({})} /></label><label className="ap-lbl">مكان التنفيذ<input className="ap-in" disabled={!canEdit} value={P.place || ""} placeholder="الساحة • المصلى • الفصول…" onChange={e => setP({ place: e.target.value }, true)} onBlur={() => setP({})} /></label><label className="ap-lbl">أسلوب التنفيذ<input className="ap-in" disabled={!canEdit} value={P.how || ""} placeholder="إذاعة • مسابقة • حوار • عرض…" onChange={e => setP({ how: e.target.value }, true)} onBlur={() => setP({})} /></label></div>
        <label className="ap-lbl">وصف التنفيذ والتعليق<textarea className="ap-in" style={{ minHeight: 90, lineHeight: 1.9 }} disabled={!canEdit} value={P.txt || ""} placeholder="كيف نُفّذ البرنامج؟ ما الأثر على الطلاب؟" onChange={e => setP({ txt: e.target.value }, true)} onBlur={() => setP({})} /></label>
        <b style={{ color: C.d }}>📷 شواهد البرنامج</b><Photos key={p.t} api={api} bucket={"p_" + progKey(p.t)} meta={P.imgs} canEdit={canEdit} cap0={p.t} onMeta={(m, local) => setP({ imgs: m }, local)} />
      </div></div></div>}
  </>;
}

// ═════════════ الأيام الوطنية والمناسبات
function Occ({ api, cfg, O, setO, put, canEdit, run, busy, jo }) {
  const [op, setOp] = useState(jo ?? null); const now = new Date();
  const done = OCC_LIST.filter((_, i) => obj(O[i]).st === "done").length;
  const evC = OCC_LIST.reduce((a, _, i) => a + Object.keys(obj(obj(O[i]).imgs)).length, 0);
  const sesD = OCC_LIST.reduce((a, _, i) => a + (+obj(O[i]).ses || 0), 0); const sesT = OCC_LIST.reduce((a, o) => a + o.n, 0);
  const setR = async (i, patch, local) => { const nr = { ...obj(O[i]), ...patch }; setO(o => ({ ...o, [i]: nr })); if (!local) await put(`${N.OCC}/${i}`, nr); };
  const r = op !== null ? obj(O[op]) : {}; const o = op !== null ? OCC_LIST[op] : null;
  return <>
    <Hero api={api} cfg={cfg} oc title="خطة الأيام الوطنية والمناسبات العالمية" sub={`الفصل الدراسي ( ${ACT_INFO.term} ) للعام ${ar(ACT_INFO.year)} هـ • ${ar(OCC_LIST.length)} مناسبات • ${ar(sesT)} حصة تفعيل`} pct={Math.round(done / OCC_LIST.length * 100)}
      kpis={[[`${ar(done)}/${ar(OCC_LIST.length)}`, "مناسبات منفذة"], [`${ar(sesD)}/${ar(sesT)}`, "حصص التفعيل المنفذة"], [ar(evC), "شاهداً مصوّراً"]]}>
      <div className="ap-btns"><button className="ap-b g" disabled={!!busy} onClick={() => run("occ", () => printRegister(api, {}, O, cfg, "occ"))}>{busy === "occ" ? "⏳" : "🖨"} طباعة الخطة وتقاريرها بالغلاف</button></div>
    </Hero>
    <div className="ap-card" style={{ padding: 10 }}><div className="ap-tw" style={{ borderColor: "#0f172a" }}><table className="ap-o"><tbody>
      <tr><td className="cap" colSpan={8}>خطة الأيام الوطنية والمناسبات العالمية</td></tr>
      <tr><th>م</th><th>المناسبة</th><th>التاريخ الهجري</th><th>التاريخ الميلادي</th><th>عدد حصص التفعيل</th><th>مسؤول التنفيذ</th><th>آلية التنفيذ</th><th>التنفيذ والشواهد</th></tr>
      {OCC_LIST.map((x, i) => { const R = obj(O[i]); const dd = Math.ceil((new Date(x.gd + "T12:00:00") - now) / 864e5); const ev = Object.keys(obj(R.imgs)).length;
        return <tr key={i}><td>{ar(i + 1)}</td><td className="t">{x.t}{dd >= 0 && dd <= 30 && <div><span className="ap-soon">{dd === 0 ? "اليوم" : `بعد ${ar(dd)} يوماً`}</span></div>}</td><td>{ar(x.h)}</td><td>{ar(x.g)}</td><td>{ar(x.n)}</td><td>{x.own}</td><td className="h">{x.how.join(" – ")}</td>
          <td style={{ background: "#fff" }}><button className={`ap-st ${R.st || ""}`} onClick={() => setOp(i)}>{OST[R.st || ""].t}</button>{ev > 0 && <div style={{ marginTop: 4 }}><span className="ap-ev">📷 {ar(ev)}</span></div>}</td></tr>; })}
    </tbody></table></div></div>
    {o && <div className="ap-modal" onClick={e => e.target === e.currentTarget && setOp(null)}><div className="ap-dlg">
      <div className="ap-dh" style={{ background: "linear-gradient(135deg,#0b3a4a,#c47a32)" }}><span style={{ fontSize: 30 }}>🇸🇦</span><div style={{ flex: 1 }}><b>{o.t}</b><small>{ar(o.h)} هـ • {ar(o.g)} م • {ar(o.n)} حصص تفعيل</small></div><button className="ap-b s g" disabled={!!busy} onClick={() => run("o1", async () => printDoc(api, "تقرير: " + o.t, await occPage(api, O, cfg, op)))}>🖨 طباعة تقرير المناسبة</button><button className="ap-b s w" onClick={() => setOp(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[["done", "✔ نُفّذت"], ["part", "◐ جزئياً"], ["no", "✘ لم تنفذ"]].map(([k, t]) => <button key={k} className={`ap-st ${r.st === k ? k : ""}`} disabled={!canEdit} onClick={() => setR(op, { st: r.st === k ? "" : k })}>{t}</button>)}</div>
        <div className="ap-g"><label className="ap-lbl">تاريخ التنفيذ الفعلي<input className="ap-in" type="date" disabled={!canEdit} value={r.d || ""} onChange={e => setR(op, { d: e.target.value })} />{r.d && <small style={{ color: "#64748b" }}>{hij(new Date(r.d + "T12:00:00"), { day: "numeric", month: "long", year: "numeric" })}</small>}</label>
          <label className="ap-lbl">حصص التفعيل المنفذة (من {ar(o.n)})<input className="ap-in" type="number" min="0" disabled={!canEdit} value={r.ses || ""} onChange={e => setR(op, { ses: e.target.value }, true)} onBlur={() => setR(op, {})} /></label>
          <label className="ap-lbl">عدد المستفيدين<input className="ap-in" type="number" disabled={!canEdit} value={r.ben || ""} onChange={e => setR(op, { ben: e.target.value }, true)} onBlur={() => setR(op, {})} /></label>
          <label className="ap-lbl">مسؤول التنفيذ<input className="ap-in" disabled={!canEdit} value={r.ex ?? o.own} onChange={e => setR(op, { ex: e.target.value }, true)} onBlur={() => setR(op, {})} /></label></div>
        <div><b style={{ color: C.d, fontSize: 14 }}>آلية التنفيذ</b>{o.how.map((x, k) => <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, marginTop: 6 }}><input type="checkbox" disabled={!canEdit} checked={!!obj(r.how)[k]} onChange={() => setR(op, { how: { ...obj(r.how), [k]: obj(r.how)[k] ? 0 : 1 } })} /> {x}</label>)}
          <textarea className="ap-in" style={{ minHeight: 56, marginTop: 8 }} disabled={!canEdit} value={r.more || ""} placeholder="إجراءات إضافية (كل سطر إجراء): مسابقة، معرض، ركن تفاعلي…" onChange={e => setR(op, { more: e.target.value }, true)} onBlur={() => setR(op, {})} /></div>
        <label className="ap-lbl">وصف التنفيذ والتعليق<textarea className="ap-in" style={{ minHeight: 90, lineHeight: 1.9 }} disabled={!canEdit} value={r.txt || ""} placeholder="كيف احتفت المدرسة بالمناسبة؟ مشاركات الطلاب، الكلمات، الأثر…" onChange={e => setR(op, { txt: e.target.value }, true)} onBlur={() => setR(op, {})} /></label>
        <b style={{ color: C.d }}>📷 شواهد المناسبة</b><Photos key={"o" + op} api={api} bucket={"o" + op} meta={r.imgs} canEdit={canEdit} cap0={o.t} onMeta={(m, local) => setR(op, { imgs: m }, local)} />
      </div></div></div>}
  </>;
}

function Cfg({ cfg, setCfg, put, canEdit, flash }) {
  const [c, setC] = useState(cfg); const set = (k, v) => setC(o => ({ ...o, [k]: v }));
  const save = async () => { setCfg(c); const ok = await put(N.CFG, c); if (ok !== false) flash("✅ حُفظت البيانات"); };
  return <div className="ap-card" style={{ display: "grid", gap: 12 }}>
    <b style={{ fontSize: 17, color: C.d }}>⚙️ بيانات السجل والتقارير</b>
    <div className="ap-g">
      <label className="ap-lbl">رائد النشاط<input className="ap-in" disabled={!canEdit} value={c.lead || ""} onChange={e => set("lead", e.target.value)} /></label>
      <label className="ap-lbl">وكيل شؤون الطلاب<input className="ap-in" disabled={!canEdit} value={c.deputy || ""} onChange={e => set("deputy", e.target.value)} /></label>
      <label className="ap-lbl">مدير المدرسة<input className="ap-in" disabled={!canEdit} value={c.principal || ""} onChange={e => set("principal", e.target.value)} /></label>
      <label className="ap-lbl">بداية الأسبوع الأول (الأحد)<input className="ap-in" type="date" disabled={!canEdit} value={c.start || ""} onChange={e => set("start", e.target.value)} /><small style={{ color: "#64748b" }}>تُحسب منه تواريخ الأيام في الجداول والتقارير</small></label>
    </div>
    <b style={{ color: C.d }}>مسؤولو التنفيذ لكل فترة (اتركه فارغاً لاعتماد ما في الخطة)</b>
    <div className="ap-g">{Object.entries(LSP_PER).map(([k, t]) => <label key={k} className="ap-lbl">{t}<input className="ap-in" disabled={!canEdit} value={obj(c.own)[k] || ""} placeholder={LSP_WEEKS[0].rows.find(r => r.k === k)?.o || ""} onChange={e => set("own", { ...obj(c.own), [k]: e.target.value })} /></label>)}</div>
    {canEdit && <button className="ap-b d" style={{ justifySelf: "start" }} onClick={save}>💾 حفظ</button>}
  </div>;
}
