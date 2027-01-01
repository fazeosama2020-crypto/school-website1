// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ANN_FX_CSS, AnnFxPanel, CreativeAnnouncementsView, DB, DEFAULT_USERS, FIREBASE_URL, FONTS, GdIco, HD_CFG, HD_CSS, HFX_SCHOOL, LIC_CSS, LIC_IMG_NODE, LIC_NODE, LIC_REASONS, LIC_SPECS, LOGO_URL, MA_ROSTER, MOE_LOGO, PH_NODE, PR_CSS, PR_DN, PR_LV, PR_NODE, PT_IDX, PUSH_LOG, PUSH_NODE, PX4_Q, PX4_SC, PX_CRIT, PX_FB, PX_INK, PX_NODE, PX_SC, PhoneBook, PrFilters, PrSvg, PrTeacherCard, RMT, RMT_CSS, RMT_DEF, RW_LV, RW_NODE, RW_PS, RW_STG, RW_T, SB_NODE, SCHOOL_LOGO, SP, TR_CSS, TT_CFG, TT_LOG, TT_NODE, TT_ORD, TT_PDF, WaBtn, asmHij, atNotify, cvNorm, cx, dbFirebasePut, fbPatch, hdMin, hdRem, hdRemDay, inHdr, inOpen, inSig, licCompressImage, licGet, licHash, licId, licNormId, licParseStaffFile, licStatus, licToAr, loadXLSX, maAr, maArr, maClassName, maDate, maDay, maGet, maHijri, maKey, maPad, maPut, mlFmtT, phOf, prCell, prCompute, prFmt, prK, prPC, prPct, prPrintTeacher, prR, printWindow, ptEsc, ptIdxSync, ptObj, ptVals, pushSend, px4Res, pxEvOf, pxFormHtml, pxGrpL, pxIsS4, pxLvl, pxOpen, pxRes, pxTmV, readFileAsync, rmtCkSort, rmtEff, rmtF, rmtHM, rmtNP, rmtNow, rmtPlan, rmtStu, rmtTimes, sbMin, sbOf, sttFindMe, trPrintCss, trUseRoster, trUseSaver, ttClean, ttDayIdx, ttFixTimes, ttFresh, ttK, ttTimesOn, vsGet, vsLoad, wpPdfToImages } from "../App.jsx";

const PS_NODE = "school-designs", PS_IDX = "school-designs-idx";

const PS_SCHOOL = `${SP.name}`, PS_MGR = `${SP.principalShort}`;

const PS_FONT = "'Cairo','Noto Naskh Arabic',Tahoma,sans-serif";

const PS_TH = {
  emerald: { n: "زمردي", a: "#0b3d36", b: "#0f766e", g: "#d4a017", ink: "#0b3d36", soft: "#ecfdf5", page: "#fbfdfb" },
  night: { n: "كحلي ذهبي", a: "#0f1e3d", b: "#1e3a8a", g: "#e0b13a", ink: "#0f1e3d", soft: "#eef2ff", page: "#fdfcf7" },
  joy: { n: "بهجة", a: "#7c3aed", b: "#db2777", g: "#f59e0b", ink: "#4c1d95", soft: "#fdf4ff", page: "#ffffff" },
  formal: { n: "رسمي", a: "#334155", b: "#0f766e", g: "#0f766e", ink: "#0f172a", soft: "#f1f5f9", page: "#ffffff" },
};

const PS_FR = [["none", "بدون"], ["round", "زوايا ناعمة"], ["circle", "دائري"], ["polaroid", "بولارويد"], ["shadow", "ظل"], ["gold", "إطار ذهبي"]];

const psH = d => d.orient === "l" ? 707 : 1414;

const psId = () => "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const psEsc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const psU = v => `calc(${(+v).toFixed(2)} * var(--u))`;

function psCompress(src, max = 1600) {
  return new Promise(res => { const im = new Image(); im.onload = () => { const sc = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); try { res({ src: c.toDataURL("image/jpeg", 0.85), ar: im.width / im.height }); } catch { res({ src, ar: im.width / im.height }); } }; im.onerror = () => res(null); if (/^https?:/.test(src)) im.crossOrigin = "anonymous"; im.src = src; });
}

const psFileUrl = f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(null); fr.readAsDataURL(f); });

function psArrange(doc, y0) {
  const H = psH(doc); const imgs = doc.els.filter(e => e.t === "img"); if (!imgs.length) return doc;
  const top = Math.max(y0 ?? 0, ...doc.els.filter(e => e.t !== "img").map(e => e.y + e.h)) + 20; const bottom = H - (doc.footer ? 125 : 40); const n = imgs.length;
  const cols = n === 1 ? 1 : n <= 4 ? 2 : 3; const rows = Math.ceil(n / cols); const gap = 18, X0 = 50, W = 900;
  const cw = (W - gap * (cols - 1)) / cols; const ch = Math.max(90, Math.min(cw * 0.75, (bottom - top - gap * (rows - 1)) / rows));
  let k = 0; const map = {};
  for (let r = 0; r < rows; r++) { const inRow = Math.min(cols, n - r * cols); const off = (W - (inRow * cw + (inRow - 1) * gap)) / 2; for (let c = 0; c < inRow; c++) { const im = imgs[k++]; map[im.id] = { x: X0 + off + c * (cw + gap), y: top + r * (ch + gap), w: cw, h: ch, r: 0, img: { ...im.img, fit: "cover" } }; } }
  return { ...doc, els: doc.els.map(e => map[e.id] ? { ...e, ...map[e.id] } : e) };
}

function psNew(kind = "ann", pre = {}) {
  const th = pre.theme || (kind === "rep" ? "emerald" : "night"); const els = [];
  if (kind === "rep") {
    els.push({ id: psId(), t: "text", x: 80, y: 190, w: 840, h: 80, text: { s: "تقرير نشاط", fs: 26, c: "", b: 1, al: "center", bg: "ribbon" } });
    els.push({ id: psId(), t: "text", x: 60, y: 275, w: 880, h: 80, text: { s: pre.title || "اسم النشاط", fs: 40, c: "", b: 1, al: "center", bg: "none" } });
    els.push({ id: psId(), t: "info", x: 60, y: 365, w: 880, h: 150, info: { rows: [["التاريخ", pre.date || ""], ["المكان", pre.place || `${SP.short}`], ["المستهدفون", pre.target || "طلاب المدرسة"], ["المنفّذ", pre.by || ""], ["المجال", pre.type || ""], ["عدد المستفيدين", ""]] } });
    els.push({ id: psId(), t: "text", x: 60, y: 530, w: 880, h: 150, text: { s: pre.body ? pre.body : "الأهداف:\n• \n• \n\nوصف تنفيذ النشاط:", fs: 19, c: "#1f2937", b: 0, al: "right", bg: "soft" } });
  } else {
    els.push({ id: psId(), t: "text", x: 60, y: 200, w: 880, h: 110, text: { s: pre.title || "عنوان الإعلان", fs: 52, c: "", b: 1, al: "center", bg: "none" } });
    const sub = pre.sub || (pre.title ? "" : "سطر مميز: الموعد أو المكان");
    if (sub) els.push({ id: psId(), t: "text", x: 250, y: 315, w: 500, h: 50, text: { s: sub, fs: 20, c: "", b: 1, al: "center", bg: "ribbon" } });
    els.push({ id: psId(), t: "text", x: 70, y: 385, w: 860, h: 230, text: { s: pre.body || "اكتب نص الإعلان هنا…", fs: 24, c: "#1f2937", b: 0, al: "center", bg: "none" } });
  }
  let doc = { id: "d" + Date.now().toString(36), kind, theme: th, orient: "p", header: true, footer: true, prep: pre.prepBy || "", ref: pre.ref || "", date: maKey(new Date()), els: els.map((e, i) => ({ ...e, r: 0, z: i + 1 })) };
  (pre.imgs || []).forEach((src, i) => { doc.els.push({ id: psId(), t: "img", x: 100 + i * 20, y: 700 + i * 20, w: 300, h: 220, r: 0, z: 50 + i, img: { src, fit: "cover", frame: "round" } }); });
  if ((pre.imgs || []).length) doc = psArrange(doc);
  return doc;
}

function psThemeHtml(d) {
  const T = PS_TH[d.theme] || PS_TH.emerald; const H = psH(d); const D = maDate(d.date || maKey(new Date()));
  const hij = (() => { try { return D.toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } })();
  const lbl = d.kind === "rep" ? "تقرير نشاط" : "إعلان";
  const bg = {
    emerald: `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><defs><pattern id="pst" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M40 6 L48 32 L74 40 L48 48 L40 74 L32 48 L6 40 L32 32 Z" fill="none" stroke="${T.b}" stroke-opacity=".07" stroke-width="2"/></pattern></defs><rect width="1000" height="${H}" fill="${T.page}"/><rect width="1000" height="${H}" fill="url(#pst)"/><rect x="18" y="18" width="964" height="${H - 36}" rx="26" fill="none" stroke="${T.g}" stroke-width="3"/><rect x="28" y="28" width="944" height="${H - 56}" rx="20" fill="none" stroke="${T.b}" stroke-opacity=".35" stroke-width="1.5"/></svg>`,
    night: `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><rect width="1000" height="${H}" fill="${T.page}"/><path d="M0 ${H - 160} C 250 ${H - 230}, 600 ${H - 90}, 1000 ${H - 190} L1000 ${H} L0 ${H} Z" fill="${T.a}" fill-opacity=".06"/><circle cx="930" cy="${H * 0.45}" r="190" fill="${T.g}" fill-opacity=".06"/><circle cx="60" cy="${H * 0.6}" r="120" fill="${T.b}" fill-opacity=".05"/><rect x="16" y="16" width="968" height="${H - 32}" rx="10" fill="none" stroke="${T.g}" stroke-width="2.5" stroke-dasharray="2 0"/></svg>`,
    joy: `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><rect width="1000" height="${H}" fill="#fff"/><circle cx="-40" cy="${H * 0.35}" r="200" fill="#f59e0b" fill-opacity=".12"/><circle cx="1040" cy="${H * 0.55}" r="230" fill="#db2777" fill-opacity=".10"/><circle cx="520" cy="${H + 60}" r="260" fill="#7c3aed" fill-opacity=".08"/><circle cx="880" cy="${H * 0.2}" r="60" fill="#14b8a6" fill-opacity=".12"/><circle cx="120" cy="${H * 0.85}" r="45" fill="#f59e0b" fill-opacity=".16"/></svg>`,
    formal: `<svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><rect width="1000" height="${H}" fill="#fff"/><rect x="22" y="22" width="956" height="${H - 44}" fill="none" stroke="${T.b}" stroke-width="2"/></svg>`,
  }[d.theme] || "";
  const hdr = !d.header ? "" : `<div style="position:absolute;left:${psU(30)};right:${psU(30)};top:${psU(30)};height:${psU(140)};border-radius:${psU(22)};background:linear-gradient(135deg,${T.a},${T.b});display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 ${psU(30)};color:#fff;box-shadow:0 ${psU(8)} ${psU(22)} rgba(0,0,0,.18)">
    <div style="font-size:${psU(15.5)};font-weight:800;line-height:1.75;text-align:right">المملكة العربية السعودية<br>وزارة التعليم<br>${SP.region}<br><b style="font-size:${psU(17)};color:${T.g === "#0f766e" ? "#fff" : T.g}">${PS_SCHOOL}</b></div>
    <div style="width:${psU(104)};height:${psU(104)};border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 ${psU(4)} ${T.g}"><img src="${SCHOOL_LOGO}" style="width:${psU(92)};height:${psU(92)}"></div>
    <div style="text-align:left;font-size:${psU(15.5)};font-weight:800;line-height:1.8"><span style="display:inline-block;background:${T.g};color:${T.a};border-radius:999px;padding:${psU(3)} ${psU(16)};font-weight:900;font-size:${psU(18)}">${lbl}</span><br>${psEsc(maDay(D))}<br>${psEsc(hij)}</div></div>
    <div style="position:absolute;left:${psU(120)};right:${psU(120)};top:${psU(176)};height:${psU(4)};border-radius:9px;background:linear-gradient(90deg,transparent,${T.g},transparent)"></div>`;
  const ftr = !d.footer ? "" : `<div style="position:absolute;left:${psU(40)};right:${psU(40)};bottom:${psU(36)};height:${psU(78)};border-top:${psU(2.5)} solid ${T.g};display:grid;grid-template-columns:1fr auto 1fr;align-items:end;color:${T.ink};font-weight:800;font-size:${psU(16)}">
    <div style="text-align:right;line-height:1.6">${d.prep ? `المُعِد<br><b style="font-size:${psU(18)}">${psEsc(d.prep)}</b>` : ""}</div>
    <div style="text-align:center;font-size:${psU(13)};opacity:.75;padding-bottom:${psU(4)}">${PS_SCHOOL}</div>
    <div style="text-align:left;line-height:1.6">مدير المدرسة<br><b style="font-size:${psU(20)};color:${T.a}">${PS_MGR}</b></div></div>`;
  return bg + hdr + ftr;
}

function psElStyle(e) { return { position: "absolute", left: psU(e.x), top: psU(e.y), width: psU(e.w), height: psU(e.h), transform: e.r ? `rotate(${e.r}deg)` : undefined, zIndex: e.z || 1 }; }

function psImgBox(e, T) {
  const f = e.img.frame; const base = { width: "100%", height: "100%", objectFit: e.img.fit || "cover", display: "block" };
  if (f === "polaroid") return { wrap: { width: "100%", height: "100%", background: "#fff", padding: psU(10), paddingBottom: psU(34), boxShadow: `0 ${psU(10)} ${psU(24)} rgba(0,0,0,.25)`, borderRadius: psU(4), boxSizing: "border-box" }, img: { ...base, borderRadius: psU(2) } };
  if (f === "circle") return { wrap: { width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 ${psU(5)} #fff, 0 ${psU(8)} ${psU(20)} rgba(0,0,0,.25)` }, img: base };
  if (f === "gold") return { wrap: { width: "100%", height: "100%", padding: psU(7), background: `linear-gradient(135deg,${T.g},#fff3c4,${T.g})`, borderRadius: psU(14), boxSizing: "border-box", boxShadow: `0 ${psU(8)} ${psU(20)} rgba(0,0,0,.2)` }, img: { ...base, borderRadius: psU(9) } };
  if (f === "shadow") return { wrap: { width: "100%", height: "100%", boxShadow: `0 ${psU(14)} ${psU(30)} rgba(0,0,0,.3)`, borderRadius: psU(6), overflow: "hidden" }, img: base };
  if (f === "round") return { wrap: { width: "100%", height: "100%", borderRadius: psU(22), overflow: "hidden", boxShadow: `0 ${psU(6)} ${psU(16)} rgba(0,0,0,.18)` }, img: base };
  return { wrap: { width: "100%", height: "100%" }, img: base };
}

function psTextBox(e, T) {
  const x = e.text; const c = x.c || T.ink; const bg = x.bg;
  return { width: "100%", height: "100%", boxSizing: "border-box", fontFamily: PS_FONT, fontSize: psU(x.fs || 20), fontWeight: x.b ? 900 : 600, color: bg === "ribbon" || bg === "solid" ? "#fff" : c, textAlign: x.al || "right", lineHeight: x.lh || 1.65, whiteSpace: "pre-wrap", overflowWrap: "break-word", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", padding: bg && bg !== "none" ? `${psU(10)} ${psU(18)}` : 0, borderRadius: bg === "ribbon" ? psU(999) : psU(18), background: bg === "soft" ? T.soft : bg === "solid" ? T.a : bg === "ribbon" ? `linear-gradient(135deg,${T.a},${T.b})` : "transparent", border: bg === "soft" ? `${psU(2)} solid ${T.g}55` : "none", direction: "rtl" };
}

function psInfoHtml(e, T) {
  const rows = (e.info.rows || []).filter(r => r && (r[0] || r[1]));
  return `<div style="width:100%;height:100%;display:grid;grid-template-columns:repeat(${e.info.cols || 2},1fr);gap:${psU(8)};direction:rtl;font-family:${PS_FONT}">${rows.map(([l, v]) => `<div style="display:flex;align-items:center;gap:${psU(10)};background:${T.soft};border:${psU(2)} solid ${T.g}44;border-radius:${psU(14)};padding:0 ${psU(14)};min-height:0;overflow:hidden"><span style="background:${T.a};color:#fff;border-radius:${psU(10)};padding:${psU(3)} ${psU(10)};font-size:${psU(15)};font-weight:900;white-space:nowrap">${psEsc(l)}</span><b style="font-size:${psU(17)};color:${T.ink};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${psEsc(v)}</b></div>`).join("")}</div>`;
}

const psCss = st => Object.entries(st).filter(([, v]) => v !== undefined).map(([k, v]) => `${k.replace(/[A-Z]/g, m => "-" + m.toLowerCase())}:${v}`).join(";");

function psElHtml(e, T) {
  const inner = e.t === "img" ? (() => { const b = psImgBox(e, T); return `<div style="${psCss(b.wrap)}"><img src="${e.img.src}" style="${psCss(b.img)}"></div>`; })() : e.t === "info" ? psInfoHtml(e, T) : `<div style="${psCss(psTextBox(e, T))}">${psEsc(e.text.s)}</div>`;
  return `<div style="${psCss(psElStyle(e))}">${inner}</div>`;
}

function psPrint(d) {
  const T = PS_TH[d.theme] || PS_TH.emerald; const L = d.orient === "l";
  const els = [...d.els].sort((a, b) => (a.z || 0) - (b.z || 0)).map(e => psElHtml(e, T)).join("");
  printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${psEsc((d.els.find(e => e.t === "text" && e.text.fs >= 36) || {}).text?.s || "تصميم")}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 ${L ? "landscape" : "portrait"};margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{margin:0;background:#e5e7eb}.pg{position:relative;width:${L ? "297mm" : "210mm"};height:${L ? "210mm" : "297mm"};margin:0 auto;overflow:hidden;container-type:inline-size;--u:calc(100cqw / 1000);font-family:${PS_FONT};background:#fff}@media print{html,body{background:#fff}}</style></head><body><div class="pg">${psThemeHtml(d)}${els}</div><script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){print()},400)})</script></body></html>`);
}

const PS_CSS = `
.ps{position:fixed;inset:0;z-index:8000;background:#0f172a;display:grid;grid-template-rows:auto minmax(0,1fr);font-family:${PS_FONT};color:#0f172a}
.ps *{box-sizing:border-box}
.ps-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px;background:#111c33;color:#fff;border-bottom:1px solid #1e2b4a}
.ps-b{font-family:inherit;cursor:pointer;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:11px;padding:7px 12px;font-weight:800;font-size:13px;display:inline-flex;gap:6px;align-items:center;white-space:nowrap}
.ps-b:hover{background:#273449}.ps-b.on{background:#d4a017;color:#1a1300;border-color:#d4a017}.ps-b.pri{background:#0f766e;border-color:#0f766e;color:#fff}.ps-b:disabled{opacity:.4;cursor:default}
.ps-b:focus-visible,.ps-side button:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}
.ps-main{display:grid;grid-template-columns:minmax(0,1fr) 330px;min-height:0}
.ps-stage{overflow:auto;padding:26px;display:flex;justify-content:center;align-items:flex-start;background:radial-gradient(900px 500px at 50% 0,#1e293b,#0f172a)}
.ps-page{position:relative;flex:none;container-type:inline-size;--u:calc(100cqw / 1000);box-shadow:0 30px 70px -20px rgba(0,0,0,.7);overflow:hidden;background:#fff;user-select:none;touch-action:none}
.ps-el{cursor:move}
.ps-el.sel{outline:2px solid #38bdf8;outline-offset:2px}
.ps-h{position:absolute;width:14px;height:14px;background:#fff;border:2px solid #0ea5e9;border-radius:4px;z-index:5}
.ps-guide{position:absolute;background:#f43f5e;z-index:9999;pointer-events:none}
.ps-side{background:#fff;overflow:auto;padding:14px;display:grid;gap:12px;align-content:start;border-inline-start:1px solid #e2e8f0}
.ps-sec{display:grid;gap:8px;border:1px solid #e2e8f0;border-radius:16px;padding:12px}
.ps-sec>b{font-size:13.5px}
.ps-in{width:100%;font-family:inherit;font-size:14px;font-weight:700;border:1.5px solid #dbe4e1;border-radius:11px;padding:7px 10px;color:#0f172a;background:#fbfdfc}
.ps-chips{display:flex;gap:6px;flex-wrap:wrap}
.ps-chip{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:5px 11px;font-weight:800;font-size:12.5px;color:#334155}
.ps-chip.on{background:#0b3d36;color:#fff;border-color:#0b3d36}
.ps-drop{position:absolute;inset:0;z-index:99999;background:rgba(14,165,233,.18);border:4px dashed #0ea5e9;display:grid;place-items:center;color:#0369a1;font-weight:900;font-size:28px;pointer-events:none}
.ps-hint{font-size:12px;font-weight:700;color:#64748b;line-height:1.7}
@media (max-width:900px){.ps-main{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}.ps-side{max-height:42vh;border-top:1px solid #e2e8f0}.ps-stage{padding:12px}}
`;

function PosterStudio({ init, onClose, by = "" }) {
  const [doc, setDoc] = useState(() => init && init.els ? init : psNew(init && init.kind, init || {}));
  const [sel, setSel] = useState(null); const [zoom, setZoom] = useState(0); const [guides, setGuides] = useState([]); const [drop, setDrop] = useState(false);
  const [msg, setMsg] = useState(""); const [list, setList] = useState(null); const [busy, setBusy] = useState(false);
  const pageRef = useRef(null); const stageRef = useRef(null); const fileRef = useRef(null); const hist = useRef([]); const docRef = useRef(doc); docRef.current = doc;
  const T = PS_TH[doc.theme] || PS_TH.emerald; const H = psH(doc);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2800); };
  const commit = (fn, keep) => setDoc(d => { if (!keep) { hist.current.push(d); if (hist.current.length > 60) hist.current.shift(); } return typeof fn === "function" ? fn(d) : fn; });
  const undo = () => { const p = hist.current.pop(); if (p) setDoc(p); };
  const upd = (id, patch, keep) => commit(d => ({ ...d, els: d.els.map(e => e.id === id ? (typeof patch === "function" ? patch(e) : { ...e, ...patch }) : e) }), keep);
  const S = doc.els.find(e => e.id === sel);
  const maxZ = () => Math.max(0, ...docRef.current.els.map(e => e.z || 0));
  // عرض الصفحة بحسب المساحة
  const [stW, setStW] = useState(800);
  useEffect(() => { const f = () => { const el = stageRef.current; if (el) setStW(el.clientWidth - 52); }; f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const fitW = Math.max(280, Math.min(stW, (window.innerHeight - 120) * 1000 / H));
  const pw = zoom ? Math.max(280, Math.min(2000, fitW * zoom)) : fitW;
  // إضافة صور
  const addImages = async srcs => {
    if (!srcs.length) return; setBusy(true); const out = [];
    for (const s of srcs) { const r = await psCompress(s); if (r) out.push(r); }
    setBusy(false); if (!out.length) return;
    commit(d => { let z = Math.max(0, ...d.els.map(e => e.z || 0)); const n = d.els.filter(e => e.t === "img").length;
      const add = out.map((r, i) => { const w = 360, h = Math.round(w / Math.max(0.3, Math.min(3, r.ar))); return { id: psId(), t: "img", x: 320 + ((n + i) % 5) * 22 - 80, y: Math.min(H - h - 140, 420 + ((n + i) % 5) * 26), w, h, r: 0, z: ++z, img: { src: r.src, fit: "cover", frame: "round", ar: r.ar } }; });
      setTimeout(() => setSel(add[add.length - 1].id), 0); return { ...d, els: [...d.els, ...add] }; });
    toast(`🖼️ أُضيفت ${maAr(out.length)} صورة — اسحبها وغيّر حجمها من الزوايا`);
  };
  useEffect(() => {
    const onPaste = async e => { const items = Array.from((e.clipboardData && e.clipboardData.items) || []).filter(i => i.type && i.type.startsWith("image/")); if (!items.length) return; e.preventDefault(); const urls = []; for (const it of items) { const f = it.getAsFile(); if (f) { const u = await psFileUrl(f); if (u) urls.push(u); } } addImages(urls); };
    const onKey = e => { const tg = e.target; const typing = tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !typing) { e.preventDefault(); undo(); return; }
      if (typing || !sel) return; const s = docRef.current.els.find(x => x.id === sel); if (!s) return;
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); commit(d => ({ ...d, els: d.els.filter(x => x.id !== sel) })); setSel(null); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") { e.preventDefault(); dup(); }
      else if (e.key.startsWith("Arrow")) { e.preventDefault(); const st = e.shiftKey ? 10 : 2; const dx = e.key === "ArrowLeft" ? -st : e.key === "ArrowRight" ? st : 0, dy = e.key === "ArrowUp" ? -st : e.key === "ArrowDown" ? st : 0; upd(sel, { x: s.x + dx, y: s.y + dy }); }
      else if (e.key === "Escape") setSel(null); };
    document.addEventListener("paste", onPaste); document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("paste", onPaste); document.removeEventListener("keydown", onKey); };
  }, [sel]);
  // السحب وتغيير الحجم
  const startDrag = (ev, el, mode) => {
    ev.preventDefault(); ev.stopPropagation(); setSel(el.id);
    const rect = pageRef.current.getBoundingClientRect(); const k = 1000 / rect.width; const sx = ev.clientX, sy = ev.clientY; const o = { ...el }; let moved = false;
    hist.current.push(docRef.current);
    const mv = e => { const dx = (e.clientX - sx) * k, dy = (e.clientY - sy) * k; if (!moved && Math.abs(dx) + Math.abs(dy) < 1) return; moved = true; let n = { x: o.x, y: o.y, w: o.w, h: o.h }; const G = [];
      if (mode === "move") { n.x = o.x + dx; n.y = o.y + dy;
        const cx = n.x + n.w / 2; if (Math.abs(cx - 500) < 7) { n.x = 500 - n.w / 2; G.push({ v: 1, p: 500 }); }
        if (Math.abs(n.x - 50) < 7) { n.x = 50; G.push({ v: 1, p: 50 }); } if (Math.abs(n.x + n.w - 950) < 7) { n.x = 950 - n.w; G.push({ v: 1, p: 950 }); }
        const cy = n.y + n.h / 2; if (Math.abs(cy - H / 2) < 7) { n.y = H / 2 - n.h / 2; G.push({ v: 0, p: H / 2 }); } }
      else { const lock = o.t === "img" && mode.length === 2 && !e.shiftKey; const ar = o.w / o.h;
        if (mode.includes("e")) n.w = Math.max(30, o.w + dx); if (mode.includes("w")) { n.w = Math.max(30, o.w - dx); n.x = o.x + o.w - n.w; }
        if (mode.includes("s")) n.h = Math.max(24, o.h + dy); if (mode.includes("n")) { n.h = Math.max(24, o.h - dy); n.y = o.y + o.h - n.h; }
        if (lock) { const nh = n.w / ar; if (mode.includes("n")) n.y = o.y + o.h - nh; n.h = nh; } }
      setGuides(G); setDoc(d => ({ ...d, els: d.els.map(x => x.id === o.id ? { ...x, ...n } : x) })); };
    const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); setGuides([]); if (!moved) hist.current.pop(); };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  };
  const dup = () => { const s = docRef.current.els.find(x => x.id === sel); if (!s) return; const n = { ...JSON.parse(JSON.stringify(s)), id: psId(), x: s.x + 24, y: s.y + 24, z: maxZ() + 1 }; commit(d => ({ ...d, els: [...d.els, n] })); setSel(n.id); };
  const addText = (preset) => { const z = maxZ() + 1; const P = { title: { s: "عنوان", fs: 44, b: 1, al: "center", bg: "none", w: 700, h: 90 }, body: { s: "اكتب النص هنا…", fs: 22, b: 0, al: "right", bg: "none", w: 760, h: 140 }, ribbon: { s: "شريط مميز", fs: 22, b: 1, al: "center", bg: "ribbon", w: 420, h: 56 }, card: { s: "بطاقة نص", fs: 20, b: 0, al: "right", bg: "soft", w: 600, h: 140 } }[preset];
    const n = { id: psId(), t: "text", x: (1000 - P.w) / 2, y: H / 2 - P.h / 2, w: P.w, h: P.h, r: 0, z, text: { s: P.s, fs: P.fs, c: "", b: P.b, al: P.al, bg: P.bg } }; commit(d => ({ ...d, els: [...d.els, n] })); setSel(n.id); };
  const layer = dir => { if (!S) return; const zs = doc.els.map(e => e.z || 0); upd(S.id, { z: dir > 0 ? Math.max(...zs) + 1 : Math.min(...zs) - 1 }); };
  // الحفظ والفتح
  const save = async () => { setBusy(true); const d = { ...doc, at: Date.now(), by: by || doc.by || "" }; const title = (d.els.filter(e => e.t === "text").sort((a, b) => (b.text.fs || 0) - (a.text.fs || 0))[0] || {}).text?.s || "تصميم";
    const size = JSON.stringify(d).length; if (size > 9.5e6) { setBusy(false); alert("⚠️ حجم التصميم كبير جداً — قلّل عدد الصور"); return; }
    const ok = await maPut(`${PS_NODE}/${d.id}`, d); if (ok) await maPut(`${PS_IDX}/${d.id}`, { id: d.id, title: String(title).slice(0, 80), kind: d.kind, theme: d.theme, at: d.at, by: d.by, n: d.els.filter(e => e.t === "img").length, ref: d.ref || "" });
    setBusy(false); toast(ok ? "✅ حُفظ التصميم على الخادم" : "⚠️ تعذّر الحفظ — تحقق من الاتصال"); };
  const openList = async () => { setList("loading"); const L = Object.values(ptObj(await maGet(PS_IDX))).filter(x => x && x.id && !x.hid).sort((a, b) => (b.at || 0) - (a.at || 0)); setList(L); };
  const openDoc = async id => { setBusy(true); const d = await maGet(`${PS_NODE}/${id}`); setBusy(false); if (d && d.els) { hist.current = []; setDoc({ ...d, els: maArr(d.els) }); setSel(null); setList(null); } else alert("تعذّر فتح التصميم"); };
  const hideDoc = async x => { if (!window.confirm(`إخفاء «${x.title}» من القائمة؟ (يبقى محفوظاً في الخادم)`)) return; await maPut(`${PS_IDX}/${x.id}/hid`, Date.now()); openList(); };

  const onDrop = async e => { e.preventDefault(); setDrop(false); const fs = Array.from(e.dataTransfer.files || []).filter(f => f.type.startsWith("image/")); const urls = []; for (const f of fs) { const u = await psFileUrl(f); if (u) urls.push(u); } addImages(urls); };
  const handles = el => { const pos = { nw: ["0%", "0%"], n: ["50%", "0%"], ne: ["100%", "0%"], e: ["100%", "50%"], se: ["100%", "100%"], s: ["50%", "100%"], sw: ["0%", "100%"], w: ["0%", "50%"] };
    const cur = { nw: "nwse", se: "nwse", ne: "nesw", sw: "nesw", n: "ns", s: "ns", e: "ew", w: "ew" };
    return Object.entries(pos).map(([k, [l, t]]) => <div key={k} className="ps-h" style={{ left: l, top: t, transform: "translate(-50%,-50%)", cursor: cur[k] + "-resize" }} onPointerDown={ev => startDrag(ev, el, k)} />); };

  const renderEl = e => {
    const on = e.id === sel;
    const body = e.t === "img" ? (() => { const b = psImgBox(e, T); return <div style={b.wrap}><img src={e.img.src} alt="" style={b.img} draggable={false} /></div>; })()
      : e.t === "info" ? <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: psInfoHtml(e, T) }} />
      : <div data-kf="" style={psTextBox(e, T)}>{e.text.s}</div>;
    return <div key={e.id} className={`ps-el ${on ? "sel" : ""}`} style={psElStyle(e)} onPointerDown={ev => startDrag(ev, e, "move")} onDoubleClick={() => { setSel(e.id); setTimeout(() => { const t = document.getElementById("ps-txt"); if (t) t.focus(); }, 30); }}>
      {body}{on && handles(e)}</div>;
  };

  const fixIfOrient = o => commit(d => { const nh = o === "l" ? 707 : 1414; const k = nh / psH(d); return { ...d, orient: o, els: d.els.map(e => ({ ...e, y: e.y * k, h: e.t === "img" ? e.h : e.h })) }; });
  return <div className="ps" dir="rtl"><style>{PS_CSS}</style>
    <div className="ps-top">
      <b style={{ fontSize: 15.5 }}>🎨 استوديو التصميم</b>
      <div className="ps-chips">{[["ann", "📢 إعلان"], ["rep", "📝 تقرير نشاط"]].map(([k, l]) => <button key={k} className={`ps-b ${doc.kind === k ? "on" : ""}`} onClick={() => commit(d => ({ ...d, kind: k }))}>{l}</button>)}</div>
      <span style={{ width: 1, alignSelf: "stretch", background: "#334155" }} />
      <button className="ps-b pri" onClick={() => fileRef.current && fileRef.current.click()}>🖼️ إضافة صور</button>
      <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={async e => { const fs = Array.from(e.target.files || []); e.target.value = ""; const u = []; for (const f of fs) { const x = await psFileUrl(f); if (x) u.push(x); } addImages(u); }} />
      <button className="ps-b" onClick={() => addText("title")}>🔤 عنوان</button><button className="ps-b" onClick={() => addText("body")}>📝 نص</button><button className="ps-b" onClick={() => addText("ribbon")}>🎗️ شريط</button><button className="ps-b" onClick={() => addText("card")}>🗂️ بطاقة</button>
      <button className="ps-b" onClick={() => commit(d => psArrange(d))} title="ترتيب كل الصور تلقائياً كمعرض">🧩 ترتيب الصور</button>
      <button className="ps-b" disabled={!hist.current.length} onClick={undo} title="Ctrl+Z">↶ تراجع</button>
      <span style={{ marginInlineStart: "auto" }} className="ps-chips">
        <button className="ps-b" onClick={() => setZoom(z => z ? Math.max(0.5, +(z - 0.25).toFixed(2)) : 0.75)}>−</button><button className="ps-b" onClick={() => setZoom(0)}>{zoom ? `${Math.round(zoom * 100)}٪` : "ملاءمة"}</button><button className="ps-b" onClick={() => setZoom(z => Math.min(2.5, +((z || 1) + 0.25).toFixed(2)))}>+</button>
        <button className="ps-b" onClick={openList}>📂 تصاميمي</button><button className="ps-b" disabled={busy} onClick={save}>💾 حفظ</button><button className="ps-b on" onClick={() => { setSel(null); psPrint(doc); }}>🖨 طباعة / PDF</button><button className="ps-b" onClick={onClose}>✕ إغلاق</button>
      </span>
    </div>
    <div className="ps-main">
      <div className="ps-stage" ref={stageRef} onPointerDown={() => setSel(null)} onDragOver={e => { e.preventDefault(); setDrop(true); }} onDragLeave={() => setDrop(false)} onDrop={onDrop}>
        <div ref={pageRef} className="ps-page" style={{ width: pw, height: pw * H / 1000 }} onPointerDown={e => { if (e.target === e.currentTarget) setSel(null); }}>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }} dangerouslySetInnerHTML={{ __html: psThemeHtml(doc) }} />
          {[...doc.els].sort((a, b) => (a.z || 0) - (b.z || 0)).map(renderEl)}
          {guides.map((g, i) => <div key={i} className="ps-guide" style={g.v ? { left: psU(g.p), top: 0, bottom: 0, width: 1.5 } : { top: psU(g.p), left: 0, right: 0, height: 1.5 }} />)}
          {drop && <div className="ps-drop">أفلت الصور هنا</div>}
        </div>
      </div>
      <div className="ps-side">
        {!S && <>
          <div className="ps-sec"><b>📋 الصق الصور مباشرة</b><div className="ps-hint">انسخ صورة أو عدة صور ثم اضغط <b>Ctrl+V</b> هنا، أو اسحبها من جهازك وأفلتها على الصفحة، أو استخدم «🖼️ إضافة صور». حرّك أي عنصر بالسحب، وغيّر حجمه من المقابض (الزوايا تحافظ على نسبة الصورة، اضغط Shift للتحرر).</div></div>
          <div className="ps-sec"><b>🎨 الثيم</b><div className="ps-chips">{Object.entries(PS_TH).map(([k, t]) => <button key={k} className={`ps-chip ${doc.theme === k ? "on" : ""}`} onClick={() => commit(d => ({ ...d, theme: k }))}><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: `linear-gradient(135deg,${t.a},${t.g})`, marginInlineEnd: 5 }} />{t.n}</button>)}</div>
            <div className="ps-chips">{[["p", "▯ طولي"], ["l", "▭ عرضي"]].map(([k, l]) => <button key={k} className={`ps-chip ${doc.orient === k ? "on" : ""}`} onClick={() => doc.orient !== k && fixIfOrient(k)}>{l}</button>)}</div></div>
          <div className="ps-sec"><b>🏫 الترويسة والتذييل</b>
            <label className="ps-chips" style={{ alignItems: "center", fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={doc.header} onChange={e => commit(d => ({ ...d, header: e.target.checked }))} /> ترويسة المدرسة والشعار والتاريخ</label>
            <label className="ps-chips" style={{ alignItems: "center", fontSize: 13, fontWeight: 800 }}><input type="checkbox" checked={doc.footer} onChange={e => commit(d => ({ ...d, footer: e.target.checked }))} /> التذييل: مدير المدرسة {PS_MGR}</label>
            <div><div className="ps-hint">التاريخ</div><input className="ps-in" type="date" value={doc.date || ""} onChange={e => commit(d => ({ ...d, date: e.target.value }), true)} /></div>
            <div><div className="ps-hint">المُعِد (اختياري)</div><input className="ps-in" value={doc.prep || ""} onChange={e => commit(d => ({ ...d, prep: e.target.value }), true)} placeholder="مثال: رائد النشاط" /></div></div>
          <div className="ps-hint">العناصر: {maAr(doc.els.length)} • الصور: {maAr(doc.els.filter(e => e.t === "img").length)} — اضغط على عنصر لتعديله.</div>
        </>}
        {S && <>
          <div className="ps-sec"><div className="flex items-center gap-2"><b>{S.t === "img" ? "🖼️ صورة" : S.t === "info" ? "📋 بطاقة البيانات" : "🔤 نص"}</b><button className="ps-chip" style={{ marginInlineStart: "auto" }} onClick={() => setSel(null)}>تم ✓</button></div>
            {S.t === "text" && <>
              <textarea id="ps-txt" className="ps-in" rows={5} value={S.text.s} onChange={e => upd(S.id, x => ({ ...x, text: { ...x.text, s: e.target.value } }), true)} onFocus={() => hist.current.push(doc)} />
              <div className="flex gap-2 items-center"><span className="ps-hint">الحجم</span><input type="range" min="10" max="110" value={S.text.fs} onChange={e => upd(S.id, x => ({ ...x, text: { ...x.text, fs: +e.target.value } }), true)} style={{ flex: 1 }} /><b style={{ fontSize: 13, width: 28 }}>{maAr(S.text.fs)}</b></div>
              <div className="ps-chips">{[["right", "يمين"], ["center", "وسط"], ["left", "يسار"]].map(([k, l]) => <button key={k} className={`ps-chip ${S.text.al === k ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, text: { ...x.text, al: k } }))}>{l}</button>)}<button className={`ps-chip ${S.text.b ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, text: { ...x.text, b: x.text.b ? 0 : 1 } }))}>عريض</button></div>
              <div className="ps-chips">{[["none", "شفاف"], ["soft", "بطاقة"], ["ribbon", "شريط"], ["solid", "خلفية داكنة"]].map(([k, l]) => <button key={k} className={`ps-chip ${(S.text.bg || "none") === k ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, text: { ...x.text, bg: k } }))}>{l}</button>)}</div>
              <div className="ps-chips" style={{ alignItems: "center" }}><span className="ps-hint">اللون</span>{["", "#1f2937", T.a, T.b, T.g, "#b91c1c", "#ffffff"].map(c => <button key={c || "th"} className={`ps-chip ${(S.text.c || "") === c ? "on" : ""}`} style={{ width: 30, height: 30, padding: 0, background: c || T.ink, borderColor: "#cbd5e1" }} title={c ? c : "لون الثيم"} onClick={() => upd(S.id, x => ({ ...x, text: { ...x.text, c } }))} />)}</div>
            </>}
            {S.t === "info" && <div className="grid gap-1">{S.info.rows.map((r, i) => <div key={i} className="flex gap-1"><input className="ps-in" style={{ flex: "0 0 38%" }} value={r[0]} onFocus={() => hist.current.push(doc)} onChange={e => upd(S.id, x => ({ ...x, info: { ...x.info, rows: x.info.rows.map((y, j) => j === i ? [e.target.value, y[1]] : y) } }), true)} /><input className="ps-in" value={r[1]} onFocus={() => hist.current.push(doc)} onChange={e => upd(S.id, x => ({ ...x, info: { ...x.info, rows: x.info.rows.map((y, j) => j === i ? [y[0], e.target.value] : y) } }), true)} /></div>)}
              <div className="ps-chips"><button className="ps-chip" onClick={() => upd(S.id, x => ({ ...x, info: { ...x.info, rows: [...x.info.rows, ["", ""]] } }))}>＋ سطر</button><button className="ps-chip" onClick={() => upd(S.id, x => ({ ...x, info: { ...x.info, rows: x.info.rows.slice(0, -1) } }))}>− سطر</button>{[1, 2, 3].map(n => <button key={n} className={`ps-chip ${(S.info.cols || 2) === n ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, info: { ...x.info, cols: n } }))}>{maAr(n)} أعمدة</button>)}</div></div>}
            {S.t === "img" && <>
              <div className="ps-hint">الإطار</div><div className="ps-chips">{PS_FR.map(([k, l]) => <button key={k} className={`ps-chip ${S.img.frame === k ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, img: { ...x.img, frame: k } }))}>{l}</button>)}</div>
              <div className="ps-chips">{[["cover", "ملء الإطار (قص)"], ["contain", "الصورة كاملة"]].map(([k, l]) => <button key={k} className={`ps-chip ${(S.img.fit || "cover") === k ? "on" : ""}`} onClick={() => upd(S.id, x => ({ ...x, img: { ...x.img, fit: k } }))}>{l}</button>)}{S.img.ar && <button className="ps-chip" onClick={() => upd(S.id, x => ({ ...x, h: x.w / x.img.ar }))}>النسبة الأصلية</button>}</div>
            </>}
            <div className="flex gap-2 items-center"><span className="ps-hint">تدوير</span><input type="range" min="-45" max="45" value={S.r || 0} onPointerDown={() => hist.current.push(doc)} onChange={e => upd(S.id, { r: +e.target.value }, true)} style={{ flex: 1 }} /><b style={{ fontSize: 13, width: 34 }}>{maAr(S.r || 0)}°</b></div>
            <div className="ps-chips"><button className="ps-chip" onClick={() => upd(S.id, { x: 500 - S.w / 2 })}>توسيط أفقي</button><button className="ps-chip" onClick={() => upd(S.id, { x: 50, w: 900, ...(S.t === "img" && S.img.ar ? { h: 900 / S.img.ar } : {}) })}>بعرض الصفحة</button></div>
            <div className="ps-chips"><button className="ps-chip" onClick={() => layer(1)}>⬆ للأمام</button><button className="ps-chip" onClick={() => layer(-1)}>⬇ للخلف</button><button className="ps-chip" onClick={dup}>⧉ نسخ</button><button className="ps-chip" style={{ color: "#b91c1c", borderColor: "#fecaca" }} onClick={() => { commit(d => ({ ...d, els: d.els.filter(x => x.id !== S.id) })); setSel(null); }}>🗑 حذف</button></div>
          </div>
          <div className="ps-hint">⌨️ الأسهم للتحريك الدقيق (Shift أسرع) • Delete للحذف • Ctrl+D نسخ • Ctrl+Z تراجع</div>
        </>}
      </div>
    </div>
    {list && <div style={{ position: "fixed", inset: 0, zIndex: 8500, background: "rgba(2,6,23,.6)", display: "grid", placeItems: "center", padding: 14 }} onClick={() => setList(null)}><div onClick={e => e.stopPropagation()} style={{ width: "min(560px,100%)", maxHeight: "80vh", overflow: "auto", background: "#fff", borderRadius: 22, padding: 16 }} dir="rtl">
      <div className="flex items-center gap-2" style={{ marginBottom: 10 }}><b style={{ fontSize: 16 }}>📂 تصاميمي المحفوظة</b><button className="ps-chip" style={{ marginInlineStart: "auto" }} onClick={() => { hist.current.push(doc); setDoc(psNew(doc.kind)); setSel(null); setList(null); }}>＋ تصميم جديد فارغ</button></div>
      {list === "loading" ? <div className="ps-hint">⏳</div> : !list.length ? <div className="ps-hint">لا توجد تصاميم محفوظة بعد.</div> : <div className="grid gap-2">{list.map(x => <div key={x.id} className="flex items-center gap-2" style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 10px" }}><span style={{ fontSize: 22 }}>{x.kind === "rep" ? "📝" : "📢"}</span><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 14, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.title}</b><span className="ps-hint">{(PS_TH[x.theme] || {}).n} • {maAr(x.n || 0)} صورة • {new Date(x.at).toLocaleDateString("ar-SA")}</span></div><button className="ps-chip on" onClick={() => openDoc(x.id)}>فتح</button><button className="ps-chip" onClick={() => hideDoc(x)}>✕</button></div>)}</div>}
    </div></div>}
    {(msg || busy) && <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 9000, background: "#0b3d36", color: "#fff", padding: "11px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5 }}>{busy ? "⏳ جارٍ المعالجة…" : msg}</div>}
  </div>;
}


const prDate = s => { const m = String(s || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : ""; };

async function prParse(file) {
  const XLSX = await loadXLSX(); const wb = XLSX.read(await file.arrayBuffer()); const weeks = []; let sys = null;
  wb.SheetNames.forEach(sn => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "" }); if (!rows.length) return;
    const head = rows.slice(0, 3).flat().map(x => String(x ?? "")).join(" ");
    const dm = head.match(/(\d{1,2}\/\d{1,2}\/\d{4})\D+(\d{1,2}\/\d{1,2}\/\d{4})/); const from = dm ? prDate(dm[1]) : "", to = dm ? prDate(dm[2]) : "";
    let hi = rows.findIndex(r => r.some(x => /اسم المعلم/.test(String(x)))); if (hi < 0) return; const H = rows[hi].map(x => String(x ?? "").trim());
    const ni = H.findIndex(x => /اسم المعلم/.test(x)); const pi = H.findIndex(x => /النسبة/.test(x));
    const dayI = PR_DN.map(dn => H.findIndex(x => x.replace("الاثنين", "الإثنين") === dn));
    const num = v => { if (v === "" || v == null) return "-"; const s = String(v).trim(); if (/إجاز|اجاز/.test(s)) return "L"; if (/^[—–\-]+$/.test(s)) return "-"; const n = parseFloat(s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace("%", "")); return isNaN(n) ? "-" : n; };
    const isSummary = /ملخص|الأسابيع/.test(sn) || /النسبة الإجمالية/.test(H.join(" "));
    const R = {};
    rows.slice(hi + 1).forEach(r => { const n = String(r[ni] ?? "").replace(/\s+/g, " ").trim(); if (!n || n.length < 4) return; const p = num(r[pi]); if (isSummary) R[prK(n)] = { n, p: typeof p === "number" ? p : 0 }; else R[prK(n)] = { n, p: typeof p === "number" ? p : 0, d: dayI.map(i => i >= 0 ? num(r[i]) : "-") }; });
    if (!Object.keys(R).length) return;
    if (isSummary) sys = { from, to, R };
    else { const wm = (sn + " " + head).match(/الأسبوع\s+(ال[^\s\-–]+(?:\s+عشر)?)/); weeks.push({ lb: wm ? wm[1] : sn, from, to, R }); }
  });
  // تاريخ إصدار الملف من النظام: الأيام بعده لا تُحسب تقصيرًا (تُعامل كأيام قادمة)
  let asOf = ""; try { const P = wb.Props || {}; const dd = P.CreatedDate || P.ModifiedDate; if (dd) { const x = new Date(dd); if (!isNaN(x)) asOf = new Date(x.getTime() + 3 * 3600e3).toISOString().slice(0, 10); } } catch {}
  return { weeks: weeks.filter(w => w.from).sort((a, b) => a.from.localeCompare(b.from)), sys, asOf };
}

const prAction = r => r.zero.length >= 3 || (r.l3 != null && r.l3 < 85) ? "أولوية عالية: لقاء فردي ومتابعة أسبوعية حتى الثبات" : r.l3 != null && r.l3 >= 97 ? "تحسّن واضح: توثيق التحسّن ومتابعة معتادة" : "متابعة دورية وتذكير منتصف الأسبوع";

function prSvgWeeks(C, h = 230) {
  const L = C.wAvg; if (!L.length) return ""; const W = Math.max(520, L.length * 78 + 90), H = h, b = 34, top = 28, ch = H - b - top, bw = Math.min(54, (W - 90) / L.length - 18);
  const y = v => top + ch - ch * Math.max(0, Math.min(100, v)) / 100; const fin = L.filter(x => x.w.st !== "upc" && x.v != null); const mx = fin.length ? Math.max(...fin.map(x => x.v)) : null, mn = fin.length ? Math.min(...fin.map(x => x.v)) : null;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;font-family:Cairo,Tahoma,sans-serif" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="prh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#eef2f7"/><line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" stroke-width="3"/></pattern><linearGradient id="prb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient><linearGradient id="prg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22c55e"/><stop offset="1" stop-color="#15803d"/></linearGradient><linearGradient id="pro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs>`;
  [0, 25, 50, 75, 100].forEach(g => { s += `<line x1="56" x2="${W - 10}" y1="${y(g)}" y2="${y(g)}" stroke="#e2e8f0"/><text x="50" y="${y(g) + 4}" font-size="10" fill="#94a3b8" text-anchor="end">${maAr(g)}٪</text>`; });
  L.forEach((x, i) => { const cx = W - 40 - (i + 0.5) * ((W - 90) / L.length); const v = x.w.st === "upc" ? (x.sys || 0) : (x.v || 0); const fill = x.w.st === "upc" ? "url(#prh)" : x.v === mx ? "url(#prg)" : x.v === mn ? "url(#pro)" : "url(#prb)";
    s += `<rect x="${cx - bw / 2}" y="${y(v)}" width="${bw}" height="${top + ch - y(v)}" rx="7" fill="${fill}" ${x.w.st === "upc" ? 'stroke="#94a3b8" stroke-dasharray="4 3"' : ""}/>`;
    s += `<text x="${cx}" y="${y(v) - 7}" font-size="11.5" font-weight="900" fill="#0f172a" text-anchor="middle">${x.w.st === "upc" ? (x.preN ? "★" + maAr(x.preN) : "—") : maAr(prR(x.v || 0)) + "٪"}</text>`;
    s += `<text x="${cx}" y="${H - 18}" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">${ptEsc(x.w.lb)}</text><text x="${cx}" y="${H - 4}" font-size="9.5" fill="${x.w.st === "upc" ? "#b45309" : "#64748b"}" text-anchor="middle">${x.w.st === "upc" ? "لم يبدأ" : x.w.st === "cur" ? "جارٍ" : prFmt(x.w.from)}</text>`; });
  if (C.sMean != null) s += `<line x1="56" x2="${W - 10}" y1="${y(C.sMean)}" y2="${y(C.sMean)}" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 5"/><text x="${W - 12}" y="${y(C.sMean) - 6}" font-size="11" font-weight="900" fill="#7c3aed" text-anchor="end">المتوسط ${maAr(prR(C.sMean))}٪</text>`;
  return s + "</svg>";
}

function prSvgDonut(C, sz = 210) {
  const K = ["full", "ex", "good", "need", "chk"]; const tot = C.rows.length || 1; const r = sz / 2 - 18, cx = sz / 2, cy = sz / 2, sw = 34; let a0 = -Math.PI / 2; let s = `<svg viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" style="font-family:Cairo,Tahoma,sans-serif" xmlns="http://www.w3.org/2000/svg">`;
  K.forEach(k => { const n = C.cnt(k); if (!n) return; const a1 = a0 + 2 * Math.PI * n / tot; const big = a1 - a0 > Math.PI ? 1 : 0; const p = (a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
    s += n === tot ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PR_LV[k].c}" stroke-width="${sw}"/>` : `<path d="M ${p(a0)} A ${r} ${r} 0 ${big} 1 ${p(a1 - 0.012)}" fill="none" stroke="${PR_LV[k].c}" stroke-width="${sw}"/>`;
    const am = (a0 + a1) / 2; s += `<text x="${cx + r * Math.cos(am)}" y="${cy + r * Math.sin(am) + 5}" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">${maAr(n)}</text>`; a0 = a1; });
  return s + `<text x="${cx}" y="${cy + 6}" font-size="34" font-weight="900" fill="#0f172a" text-anchor="middle">${maAr(C.rows.length)}</text><text x="${cx}" y="${cy + 28}" font-size="12" fill="#64748b" text-anchor="middle">معلمًا</text></svg>`;
}

function prSvgWd(C) {
  const L = C.wd.filter(x => C.DS.includes(x.i)); const W = 420, H = 210, top = 26, b = 44, ch = H - top - b; const mx = Math.max(1, ...L.map(x => x.miss)); const bw = 46; let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;font-family:Cairo,Tahoma,sans-serif" xmlns="http://www.w3.org/2000/svg">`;
  const top2 = [...L].sort((a, b) => b.miss - a.miss).slice(0, 2).map(x => x.i);
  L.forEach((x, k) => { const cx = W - 40 - k * ((W - 60) / L.length); const hh = ch * x.miss / mx; const c = top2.includes(x.i) && x.miss ? "#f59e0b" : "#3b82f6";
    s += `<rect x="${cx - bw / 2}" y="${top + ch - hh}" width="${bw}" height="${hh}" rx="7" fill="${c}"/><text x="${cx}" y="${top + ch - hh - 6}" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">${maAr(x.miss)}</text><text x="${cx}" y="${H - 24}" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">${PR_DN[x.i]}</text><text x="${cx}" y="${H - 8}" font-size="10" fill="#64748b" text-anchor="middle">${x.avg == null ? "—" : maAr(prR(x.avg)) + "٪"}</text>`; });
  return s + `<line x1="10" x2="${W - 10}" y1="${top + ch}" y2="${top + ch}" stroke="#cbd5e1"/></svg>`;
}

function prPrintHTML(C, o = {}) {
  const lv = (k) => `<span class="lv" style="color:${PR_LV[k].c};border-color:${PR_LV[k].c};background:${PR_LV[k].bg}">${PR_LV[k].l}</span>`;
  const rng = `${C.W.length ? asmHij(maDate(C.W[0].from)) : ""} — ${C.W.length ? asmHij(maDate(C.W[C.W.length - 1].to)) : ""}`;
  const finN = C.done.length; const heat = `<table class="hm"><thead><tr><th>#</th><th>المعلم</th>${C.W.map(w => `<th>${ptEsc(w.lb)}${w.st === "upc" ? "<small>قادم</small>" : w.st === "cur" ? "<small>جارٍ</small>" : ""}</th>`).join("")}<th>المتوسط</th></tr></thead><tbody>${C.rows.map(r => `<tr><td>${maAr(r.rank)}</td><td class="n"><i style="background:${PR_LV[r.lv].c}"></i>${ptEsc(r.n)}</td>${r.wk.map(x => x.w.st === "upc" ? `<td class="${x.pre ? "st" : "up"}">${x.pre ? "★" : "·"}</td>` : (() => { const c = prCell(x.v); return `<td style="background:${c.bg};color:${c.c}">${x.v == null ? "—" : c.t}</td>`; })()).join("")}<td style="color:${prPC(r.mean)};font-weight:900">${r.mean == null ? "—" : maAr(prR(r.mean))}</td></tr>`).join("")}</tbody></table>`;
  const rank = `<table class="tb"><thead><tr><th>الترتيب</th><th>المعلم</th><th>المتوسط ٪</th><th>أدنى أسبوع</th><th>الأسبوع الأضعف</th><th>أسابيع مكتملة</th><th>أيام بلا تحضير</th><th>أيام جزئية</th><th>آخر ٣ أسابيع</th><th>القادم</th>${C.sysAll != null ? "<th>نسبة النظام</th>" : ""}<th>التصنيف</th></tr></thead><tbody>${C.rows.map(r => `<tr><td>${maAr(r.rank)}</td><td class="n">${ptEsc(r.n)}</td><td style="font-weight:900;color:${prPC(r.mean)}">${r.mean == null ? "٠" : maAr(prR(r.mean))}</td><td>${r.minX ? maAr(prR(r.minX.v)) : "٠"}</td><td>${r.minX && r.minX.v < 100 ? ptEsc(r.minX.w.lb) : "—"}</td><td>${maAr(r.comp)} من ${maAr(r.N)}</td><td style="color:${r.zero.length ? "#b91c1c" : "inherit"}">${maAr(r.zero.length)}</td><td>${maAr(r.part.length)}</td><td>${r.l3 == null ? "٠" : maAr(prR(r.l3))}</td><td>${r.pre ? '<b style="color:#15803d">حضّر ✓</b>' : '<span style="color:#94a3b8">لم يُحضّر</span>'}</td>${C.sysAll != null ? `<td>${r.sysP == null ? "—" : maAr(prR(r.sysP))}</td>` : ""}<td>${lv(r.lv)}</td></tr>`).join("")}</tbody></table>`;
  const need = C.rows.filter(r => r.lv === "need").sort((a, b) => (a.l3 ?? 0) - (b.l3 ?? 0) || (a.mean ?? 0) - (b.mean ?? 0));
  const fcards = need.map((r, i) => `<div class="fc"><div class="fh"><b>${ptEsc(r.n)}</b><span>أولوية ${maAr(i + 1)}</span></div>${lv(r.lv)}<div class="g"><div>متوسط الفترة<b>${prPct(r.mean)}</b></div><div>الأسبوع الأضعف<b>${r.minX ? ptEsc(r.minX.w.lb) + " · " + prPct(r.minX.v) : "—"}</b></div><div>أيام بلا تحضير<b>${maAr(r.zero.length)}</b></div><div>آخر ثلاثة أسابيع<b>${prPct(r.l3)}</b></div></div><p><b>الإجراء المقترح:</b> ${prAction(r)}</p></div>`).join("");
  const top = C.best.slice(0, 3).map(r => `<div class="sx"><div class="s">★</div><b>${ptEsc(r.n)}</b><small>مكتمل في كل الأسابيع وحضّر الأسبوع القادم مسبقًا</small></div>`).join("");
  const grp = ["full", "ex", "good"].map(k => { const L = C.rows.filter(r => r.lv === k); return L.length ? `<div class="grp" style="border-color:${PR_LV[k].c}"><div>${lv(k)} <small>العدد: ${maAr(L.length)}</small></div>${L.map(r => `<span class="pl" style="border-color:${PR_LV[k].c}">${ptEsc(r.n)} <b>${maAr(prR(r.mean))}٪</b></span>`).join("")}</div>` : ""; }).join("");
  const drops = C.drops.slice(0, 8).map(d => `<div class="dr"><span>${ptEsc(d.r.n)} · الأسبوع ${ptEsc(d.x.w.lb)}</span><b>${maAr(prR(d.x.v))}٪</b></div>`).join("");
  const appx = need.concat(C.rows.filter(r => r.lv === "chk")).map(r => `<div class="ax"><div class="fh"><b>${ptEsc(r.n)}</b>${lv(r.lv)}<small>الترتيب ${maAr(r.rank)} · المتوسط ${prPct(r.mean)}</small></div><table class="dt"><thead><tr><th>الأسبوع</th>${PR_DN.map(d => `<th>${d}</th>`).join("")}<th>الأسبوع ٪</th></tr></thead><tbody>${r.wk.map(x => `<tr><td>${ptEsc(x.w.lb)}${x.w.st === "upc" ? " (قادم)" : ""}</td>${[0, 1, 2, 3, 4].map(i => { const v = x.d[i]; if (x.w.st === "upc") return `<td class="${typeof v === "number" && v >= 100 ? "st" : "up"}">${typeof v === "number" && v >= 100 ? "★" : "·"}</td>`; const c = prCell(v); return `<td style="background:${c.bg};color:${c.c}">${c.t}</td>`; }).join("")}<td><b>${x.w.st === "upc" ? "·" : x.v == null ? "—" : maAr(prR(x.v))}</b></td></tr>`).join("")}</tbody></table></div>`).join("");
  const T = prText(C);
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تحليل أداء المعلمين في التحضير</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800;900&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a;font-size:12px}
.pg{break-after:page}.pg:last-child{break-after:auto}
.hero{border-radius:20px;color:#fff;padding:18px 20px;background:radial-gradient(420px 200px at 92% -20%,rgba(250,204,21,.35),transparent 60%),linear-gradient(135deg,#0b1f3a,#123b6b 52%,#0f766e)}.hero h1{margin:6px 0 2px;font-size:25px}.hero p{margin:0;font-size:11.5px;opacity:.9}.tg{background:#fde047;color:#422006;border-radius:999px;padding:1px 10px;font-weight:900;font-size:11px}
.ld{margin-top:10px;border-radius:12px;padding:8px 12px;background:rgba(255,255,255,.1);border-right:4px solid #fde047;font-size:12.5px;line-height:1.9}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.k{border-radius:14px;padding:8px 12px;border:1px solid #e8edf5;border-top:4px solid var(--c)}.k small{font-weight:800;color:#475569}.k b{display:block;font-size:24px;color:var(--c)}.k i{font-style:normal;font-size:10.5px;color:#64748b}
.cd{border:1px solid #e8edf5;border-radius:16px;padding:12px;margin:8px 0;break-inside:avoid}.h{font-size:16px;font-weight:900;margin:0 0 3px;display:flex;gap:8px;align-items:center}.h::before{content:"";width:5px;height:18px;border-radius:9px;background:#2563eb}.sb{font-size:11px;color:#64748b;margin-bottom:8px}
.lv{display:inline-block;border-radius:999px;padding:0 9px;font-weight:900;font-size:11px;border:1.5px solid}
.hm{border-collapse:separate;border-spacing:2px;width:100%;font-size:10.5px}.hm th{background:#0b1f3a;color:#fff;padding:5px 2px;border-radius:6px}.hm th small{display:block;color:#fde047;font-size:9px}.hm td{text-align:center;font-weight:900;border-radius:5px;padding:3px 2px}.hm td.n{text-align:right;white-space:nowrap;font-weight:800}.hm td.n i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-left:5px}
.up{background:repeating-linear-gradient(135deg,#f1f5f9,#f1f5f9 4px,#fff 4px,#fff 8px);color:#94a3b8}.st{background:#dcfce7!important;color:#15803d!important;outline:1.5px solid #15803d}
.tb{width:100%;border-collapse:collapse;font-size:10.5px}.tb th{background:#0b1f3a;color:#fff;padding:5px 3px}.tb td{border-bottom:1px solid #eef2f7;padding:4px 3px;text-align:center}.tb td.n{text-align:right;font-weight:900;white-space:nowrap}.lv{white-space:nowrap}.tb th{white-space:nowrap;font-size:9.5px}
.fcs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.fc{border:2px solid #fecaca;border-radius:14px;padding:9px;break-inside:avoid}.fh{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:4px}.fh span{color:#b91c1c;font-weight:900;font-size:11px}.g{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;font-size:10.5px;color:#64748b;margin:5px 0}.g b{display:block;color:#0f172a;font-size:12.5px}.fc p{margin:4px 0 0;border-top:1px dashed #fecaca;padding-top:4px;font-size:10.5px}
.sxs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sx{text-align:center;border-radius:14px;padding:10px;background:linear-gradient(180deg,#fef9c3,#fde68a);border:1.5px solid #facc15}.sx .s{font-size:22px;color:#a16207}.sx b{display:block;font-size:14px}.sx small{color:#713f12;font-size:10.5px}
.grp{border-right:4px solid;padding:4px 10px;margin:6px 0}.pl{display:inline-block;border:1.5px solid;border-radius:999px;padding:1px 9px;margin:2px;font-size:11px;font-weight:800}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.dr{display:flex;justify-content:space-between;border-right:4px solid #f59e0b;background:#fff7ed;border-radius:8px;padding:4px 8px;margin:3px 0;font-weight:800}.dr b{color:#b91c1c}
.axs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ax{border:1.5px solid #fecaca;border-top:5px solid #ef4444;border-radius:12px;padding:8px;break-inside:avoid}.dt{width:100%;border-collapse:separate;border-spacing:2px;font-size:10px}.dt th{background:#f1f5f9;padding:3px}.dt td{text-align:center;border-radius:4px;padding:2px;font-weight:800}
.tx h4{display:inline-block;background:#1d4ed8;color:#fff;border-radius:999px;padding:2px 14px;margin:12px 0 6px;font-size:13px}.tx p,.tx li{font-size:12px;line-height:2}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.sg div{border:1px solid #dbeafe;background:#f8fbff;border-radius:14px;padding:10px;text-align:center}.sg b{display:block;font-size:18px;margin:4px 0}
.ft{text-align:center;font-size:10px;color:#94a3b8;margin-top:6px}
</style></head><body>
<section class="pg"><div class="hero"><span class="tg">تقرير تحليلي</span><h1>تحليل أداء المعلمين في التحضير الأسبوعي</h1><p>${ptEsc(HFX_SCHOOL)} · الفصل الدراسي الأول · العام ١٤٤٨هـ · ${rng}${o.title ? " · " + ptEsc(o.title) : ""}</p><div class="ld">${T.lead}</div></div>
<div class="kp"><div class="k" style="--c:#15803d"><small>متوسط الأسابيع المنتهية</small><b>${prPct(C.sMean)}</b><i>${maAr(finN)} أسابيع محسوبة</i></div><div class="k" style="--c:#2563eb"><small>النسبة الإجمالية في النظام</small><b>${prPct(C.sysAll)}</b><i>كما وردت في ملف الملخص</i></div><div class="k" style="--c:#0f766e"><small>مكتملون في كل الأسابيع</small><b>${maAr(C.cnt("full"))}</b><i>منهم ${maAr(C.best.length)} حضّروا القادم مسبقًا</i></div><div class="k" style="--c:#dc2626"><small>يحتاجون متابعة</small><b>${maAr(C.cnt("need"))}</b><i>${C.cnt("chk") ? `و${maAr(C.cnt("chk"))} يحتاج تحققًا من بياناته` : "—"}</i></div><div class="k" style="--c:#d97706"><small>أيام بلا تحضير</small><b>${maAr(C.zeroN)}</b><i>و${maAr(C.partN)} يومًا تحضير جزئي</i></div><div class="k" style="--c:#7c3aed"><small>حضّروا الأسبوع القادم مسبقًا</small><b>${maAr(C.upc.length ? C.act.filter(r => r.pre).length : 0)}</b><i>من ${maAr(C.act.length)} معلمًا</i></div></div>
<div class="cd"><div class="h">مسار نسبة المدرسة أسبوعًا بأسبوع</div><div class="sb">الأخضر أعلى أسبوع، والبرتقالي أضعف أسبوع منتهٍ، والمخطط أسبوع لم يبدأ، والخط البنفسجي متوسط الأسابيع المنتهية.</div>${prSvgWeeks(C)}</div></section>
<section class="pg"><div class="cd"><div class="h">توزيع المعلمين حسب مستوى التحضير</div><div style="display:flex;gap:16px;align-items:center">${prSvgDonut(C, 200)}<div style="flex:1">${Object.entries(PR_LV).map(([k, x]) => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #eef2f7;padding:5px 0"><div><b style="color:${x.c}">● ${x.l}</b><br><small style="color:#64748b">${x.d}</small></div><b style="font-size:20px;color:${x.c}">${maAr(C.cnt(k))}</b></div>`).join("")}</div></div></div>
<div class="cd"><div class="h">الأفضل والأكثر اكتمالًا</div><div class="sb">من أكمل التحضير في جميع الأسابيع المنتهية وحضّر الأسبوع القادم قبل بدايته.</div>${top ? `<div class="sxs">${top}</div>` : ""}${grp}</div></section>
<section class="pg"><div class="cd"><div class="h">الخريطة الحرارية: كل معلم في كل أسبوع</div><div class="sb">مرتبة حسب الترتيب العام، والنقطة الملونة بجانب الاسم تمثل التصنيف.</div>${heat}</div></section>
<section class="pg"><div class="cd"><div class="h">جدول الترتيب والمؤشرات</div><div class="sb">المتوسط = متوسط نسب الأسابيع المنتهية في الفترة المختارة. عند التساوي يُقدَّم الأعلى في أدنى أسبوع ثم من حضّر القادم مسبقًا.</div>${rank}</div></section>
<section class="pg">${need.length ? `<div class="cd"><div class="h">من يحتاج متابعة</div><div class="sb">مرتبون حسب الأولوية: الأقل في آخر ثلاثة أسابيع أولًا.</div><div class="fcs">${fcards}</div>${C.rows.filter(r => r.lv === "good").length ? `<p style="font-weight:900;color:#b45309;margin:10px 0 4px">يكفيهم تذكير ودي:</p>${C.rows.filter(r => r.lv === "good").map(r => `<span class="pl" style="border-color:#f59e0b">${ptEsc(r.n)} — أضعف أسبوع: ${r.minX ? ptEsc(r.minX.w.lb) + " " + prPct(r.minX.v) : "—"}</span>`).join("")}` : ""}</div>` : ""}
<div class="two"><div class="cd"><div class="h">متى يضعف التحضير؟</div><div class="sb">عدد الأيام غير المكتملة لكل يوم، ومتوسط نسبة اليوم تحت اسمه.</div>${prSvgWd(C)}</div><div class="cd"><div class="h">أبرز الانخفاضات الحادة</div><div class="sb">كل أسبوع منتهٍ نزلت فيه نسبة معلم عن ٧٠٪.</div>${drops || '<p style="color:#15803d;font-weight:900">لا توجد انخفاضات حادة 🌟</p>'}</div></div></section>
${appx ? `<section class="pg"><div class="cd"><div class="h">ملحق: التحضير اليومي لمن يحتاج متابعة</div><div class="sb">تفاصيل يومية تساعد في اللقاء الفردي مع المعلم.</div><div class="axs">${appx}</div></div></section>` : ""}
<section class="pg"><div class="cd tx"><div class="h">التحليل الشامل للتقرير</div>${T.html}</div>
<div class="sg"><div>تاريخ إعداد التحليل<b>${asmHij(new Date())}</b><small>${ptEsc(HFX_SCHOOL)}</small></div><div>مدير المدرسة<b>${SP.principalShort}</b><small>التوقيع: ......................</small></div></div></section>
<script>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){print()},600)})</script></body></html>`;
}

function prText(C) {
  const fin = C.wAvg.filter(x => x.w.st !== "upc" && x.v != null); const mx = fin.length ? fin.reduce((a, x) => x.v > a.v ? x : a, fin[0]) : null, mn = fin.length ? fin.reduce((a, x) => x.v < a.v ? x : a, fin[0]) : null;
  const need = C.rows.filter(r => r.lv === "need"); const chk = C.rows.filter(r => r.lv === "chk"); const full = C.rows.filter(r => r.lv === "full");
  const wdS = [...C.wd].filter(x => C.DS.includes(x.i)).sort((a, b) => b.miss - a.miss); const totMiss = wdS.reduce((a, x) => a + x.miss, 0); const top2 = wdS.slice(0, 2);
  const share = totMiss ? Math.round((top2.reduce((a, x) => a + x.miss, 0)) / totMiss * 1000) / 10 : 0;
  const lead = `الأداء الفعلي في الأسابيع المنتهية <b>${prPct(C.sMean)}</b>${C.sysAll != null ? `، بينما تُظهر النسبة الإجمالية في النظام <b>${prPct(C.sysAll)}</b>` : ""}. المكتملون: <b>${maAr(full.length)}</b> من ${maAr(C.act.length)}، ومن يحتاج متابعة: <b>${maAr(need.length)}</b>${top2.length && top2[0].miss ? `، وأكثر الخلل يقع يومي ${PR_DN[top2[0].i]}${top2[1] ? " و" + PR_DN[top2[1].i] : ""}` : ""}.`;
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const html = `<h4>أولًا: ماذا يقول التقرير؟</h4><p>يغطي التحليل <b>${maAr(C.rows.length)}</b> معلمًا، منهم <b>${maAr(C.act.length)}</b> لديهم حصص مسجلة، خلال <b>${maAr(C.W.length)}</b> أسابيع (${maAr(C.done.length)} منتهية${C.upc.length ? ` و${maAr(C.upc.length)} لم يبدأ بعد` : ""}). ${C.sysAll != null && C.sMean != null ? `الفرق بين متوسط الأسابيع المنتهية والنسبة في النظام ${maAr(prR(Math.abs(C.sMean - C.sysAll)))} نقطة؛ لأن النظام يحتسب الأسابيع التي لم تبدأ، والمتوسط المنتهي هو المؤشر الأدق لأداء المدرسة.` : ""}</p>
<h4>ثانيًا: مسار الأداء عبر الأسابيع</h4><p>${mx && mn ? `أعلى أسبوع هو <b>${ptEsc(mx.w.lb)}</b> بنسبة ${prPct(mx.v)}، وأضعفه <b>${ptEsc(mn.w.lb)}</b> بنسبة ${prPct(mn.v)}. ` : ""}${fin.length >= 3 ? (fin[fin.length - 1].v >= fin[0].v ? "الاتجاه العام مستقر إلى متحسن." : "الاتجاه العام يميل إلى التراجع ويحتاج متابعة.") : ""}</p>
<h4>ثالثًا: التمايز بين المعلمين</h4>${li([`<b>مكتملون (${maAr(full.length)}):</b> ${full.slice(0, 8).map(r => ptEsc(r.n)).join("، ") || "—"}.`, `<b>متميزون (${maAr(C.cnt("ex"))}):</b> نقص بسيط في أيام متفرقة.`, `<b>جيد (${maAr(C.cnt("good"))}):</b> المستوى العام جيد مع أسبوع منخفض.`, `<b>يحتاجون متابعة (${maAr(need.length)}):</b> ${need.map(r => ptEsc(r.n)).join("، ") || "لا أحد"}.`])}
<h4>رابعًا: مواطن الخلل</h4>${li([`<b>أيام بلا تحضير:</b> ${maAr(C.zeroN)} يومًا${need[0] && need[0].zero.length ? `، أكثرها عند ${ptEsc([...C.act].sort((a, b) => b.zero.length - a.zero.length)[0].n)}` : ""}.`, `<b>تحضير جزئي:</b> ${maAr(C.partN)} يومًا حُضّر فيها جزء من الحصص.`, top2.length && top2[0].miss ? `<b>أضعف الأيام:</b> ${PR_DN[top2[0].i]}${top2[1] ? " و" + PR_DN[top2[1].i] : ""} (${maAr(share)}٪ من الأيام غير المكتملة).` : "", C.drops.length ? `<b>انخفاضات حادة:</b> ${maAr(C.drops.length)} حالة نزلت فيها النسبة عن ٧٠٪.` : "", chk.length ? `<b>ملاحظة على البيانات:</b> ${chk.map(r => ptEsc(r.n)).join("، ")} بلا حصص مسجلة — يُتحقق من إسناد الجدول قبل أي حكم.` : ""].filter(Boolean))}
<h4>خامسًا: التوصيات مرتبة حسب الأولوية</h4><ol>${[need.length ? `<b>لقاء فردي</b> مع ${need.slice(0, 3).map(r => ptEsc(r.n)).join("، ")} ومتابعة أسبوعية مكتوبة حتى الثبات.` : "", chk.length ? `<b>التحقق من وضع</b> ${chk.map(r => ptEsc(r.n)).join("، ")} في النظام (إسناد الجدول).` : "", top2.length && top2[0].miss ? `<b>تذكير جماعي</b> يوم ${PR_DN[(top2[0].i + 4) % 5]} بتحضير ${PR_DN[top2[0].i]}${top2[1] ? " و" + PR_DN[top2[1].i] : ""}.` : "", `<b>تعزيز المكتملين:</b> شكر مكتوب أو إشادة في اجتماع المعلمين.`, `<b>تحديد موعد ثابت</b> للتحضير المسبق للأسبوع القادم قبل بدايته.`].filter(Boolean).map(x => `<li>${x}</li>`).join("")}</ol>
<h4>سادسًا: منهجية القراءة</h4><p style="font-size:11px;color:#475569">النسب الأسبوعية واليومية من ملف النظام كما هي. المتوسط = متوسط بسيط لنسب الأسابيع المنتهية (وعند اختيار أيام أو تواريخ تقطع الأسبوع يُحسب متوسط الأيام المختارة). «إجازة» و«—» لا تُحسب. الأسبوع الذي لم يبدأ لا يُحسب تقصيرًا، ويُعلَّم ★ لمن حضّره مسبقًا.</p>`;
  return { lead, html };
}

function PrepAdminPage({ by = "الإدارة" }) {
  const [D, setD] = useState(null); const [tab, setTab] = useState("dash"); const [st, setSt] = useState({ k: "all", f: "", t: "", wk: "", days: [0, 1, 2, 3, 4], tk: "" }); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [imp, setImp] = useState(null); const [nt, setNt] = useState(""); const [q, setQ] = useState("");
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const load = async () => { const d = await maGet(PR_NODE); setD(ptObj(d)); };
  useEffect(() => { load(); }, []);
  if (!D) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;
  const W = Object.values(ptObj(D.w)).filter(w => w && w.from).sort((a, b) => a.from.localeCompare(b.from));
  const C = prCompute(W, { f: st.f, t: st.t, days: st.days, sys: st.k === "all" && st.days.length === 5 ? D.sys : null });
  const onFile = async e => { const fl = Array.from(e.target.files || []); e.target.value = ""; if (!fl.length) return; setBusy("⏳ قراءة الملف…"); try { const all = { weeks: [], sys: null, asOf: "" }; for (const f of fl) { const r = await prParse(f); all.weeks.push(...r.weeks); if (r.sys) all.sys = r.sys; if (r.asOf && r.asOf > all.asOf) all.asOf = r.asOf; } if (!all.asOf) all.asOf = maKey(new Date()); if (!all.weeks.length) alert("لم أجد أوراق أسابيع في الملف. يجب أن تحتوي كل ورقة على «اسم المعلم» و«التاريخ من … إلى …» وأيام الأسبوع."); else setImp(all); } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); } setBusy(""); };
  const confirmImp = async () => { setBusy("⏳ حفظ…"); const o = {}; imp.weeks.forEach(w => { o[`${PR_NODE}/w/${w.from}`] = { ...w, asOf: imp.asOf, up: Date.now(), by }; }); if (imp.sys) o[`${PR_NODE}/sys`] = { ...imp.sys, up: Date.now() }; const ok = await fbPatch(o); setBusy(""); if (ok) { setImp(null); await load(); toast(`✅ حُفظ ${maAr(imp.weeks.length)} أسبوعًا — والتحليل محدّث وظاهر للمعلمين في حساباتهم`); setTab("dash"); } else toast("⚠️ تعذّر الحفظ"); };
  const delW = async w => { if (!window.confirm(`حذف بيانات الأسبوع ${w.lb}؟`)) return; await maPut(`${PR_NODE}/w/${w.from}`, null); load(); };
  const notesOf = tk => Object.entries(ptObj(ptObj(D.notes)[tk])).map(([id, v]) => ({ id, ...v })).filter(x => x && x.t).sort((a, b) => b.at - a.at);
  const addNote = async tk => { const t = nt.trim(); if (!t) return; const id = "n" + Date.now().toString(36); await maPut(`${PR_NODE}/notes/${tk}/${id}`, { t, at: Date.now(), by }); setNt(""); await load(); toast("✅ أُضيفت الملاحظة وتظهر للمعلم في حسابه"); };
  const delNote = async (tk, id) => { await maPut(`${PR_NODE}/notes/${tk}/${id}`, null); load(); };
  const cfgOn = ptObj(D.cfg).on !== 0;
  const fin = C.done.length; const sel = st.tk ? C.rows.find(r => r.tk === st.tk) : null;
  const T = prText(C); const lvPill = k => <span className="pr-lv" style={{ color: PR_LV[k].c, borderColor: PR_LV[k].c, background: PR_LV[k].bg }}>{PR_LV[k].l}</span>;
  const need = C.rows.filter(r => r.lv === "need").sort((a, b) => (a.l3 ?? 0) - (b.l3 ?? 0) || (a.mean ?? 0) - (b.mean ?? 0));
  const shown = C.rows.filter(r => !q || cvNorm(r.n).includes(cvNorm(q)));
  return <div className="pr grid gap-3" dir="rtl" style={{ maxWidth: 1150, margin: "0 auto" }}><style>{PR_CSS}</style>
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 9500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    <div className="pr-hero"><span className="pr-tag">تقرير تحليلي</span><h2>تحليل أداء المعلمين في التحضير الأسبوعي</h2><p>{HFX_SCHOOL} · الفصل الدراسي الأول ١٤٤٨هـ{C.W.length ? ` · ${asmHij(maDate(C.W[0].from))} — ${asmHij(maDate(C.W[C.W.length - 1].to))}` : ""}</p>{W.length > 0 && <div className="pr-lead" dangerouslySetInnerHTML={{ __html: T.lead }} />}
      <div className="flex gap-2 flex-wrap mt-3"><label className="pr-b gold" style={{ cursor: "pointer" }}>📥 رفع ملف Excel<input type="file" multiple accept=".xlsx,.xls" hidden onChange={onFile} /></label>{W.length > 0 && <button className="pr-b" onClick={() => printWindow(prPrintHTML(C, { title: st.k === "wk" ? "الأسبوع " + (W.find(w => w.from === st.wk) || {}).lb : st.k !== "all" ? "فترة مختارة" : "" }))}>🖨 طباعة التقرير الكامل</button>}<label className="pr-b" style={{ cursor: "pointer", background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }}><input type="checkbox" checked={cfgOn} onChange={async e => { await maPut(`${PR_NODE}/cfg/on`, e.target.checked ? 1 : 0); load(); }} /> يظهر للمعلمين في حساباتهم</label></div>
      {busy && <div style={{ marginTop: 8, fontWeight: 900 }}>{busy}</div>}
    </div>
    {imp && <div className="pr-card" style={{ borderColor: "#facc15" }}><b style={{ fontSize: 15 }}>معاينة الملف</b>
      <div className="flex gap-1 flex-wrap mt-2">{imp.weeks.map(w => <span key={w.from} className="pr-pill" style={{ borderColor: W.some(x => x.from === w.from) ? "#f59e0b" : "#22c55e" }}>الأسبوع {w.lb} · {prFmt(w.from)}–{prFmt(w.to)} · {maAr(Object.keys(w.R).length)} معلم{W.some(x => x.from === w.from) ? " (تحديث)" : " (جديد)"}</span>)}{imp.sys && <span className="pr-pill" style={{ borderColor: "#2563eb" }}>📋 ملخص النظام ({maAr(Object.keys(imp.sys.R).length)})</span>}</div>
      <label style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontWeight: 900, fontSize: 13, marginTop: 8 }}>📅 تاريخ إصدار الملف من النظام <input type="date" className="pr-in" value={imp.asOf} onChange={e => setImp({ ...imp, asOf: e.target.value })} /> <small style={{ color: "#64748b", fontWeight: 700 }}>قُرئ من الملف تلقائيًا — الأيام بعده لا تُحسب تقصيرًا، ويُعدّ الأسبوع الذي يبدأ بعده «قادمًا» ويُعلَّم ★ لمن حضّره مسبقًا</small></label>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b", marginTop: 6 }}>الأسابيع الموجودة سابقًا تُحدَّث بالبيانات الجديدة، ولا تُحذف بقية الأسابيع؛ فيمكنك رفع ملف كل أسبوع أو ملف الفصل كاملًا.</div>
      <div className="flex gap-2 justify-end mt-2"><button className="pr-b" onClick={() => setImp(null)}>إلغاء</button><button className="pr-b pri" onClick={confirmImp}>✅ اعتماد وتحليل</button></div></div>}
    {!W.length ? <div className="pr-card" style={{ textAlign: "center", padding: 30 }}><div style={{ fontSize: 46 }}>📘</div><b style={{ fontSize: 17 }}>ارفع ملف Excel «تقرير إحصائيات التحضير الأسبوعي» من النظام</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, marginTop: 6 }}>يقرأ الموقع ورقة كل أسبوع (النسبة الأسبوعية والأيام) وورقة «ملخص الأسابيع»، ثم يحلّلها تلقائيًا ويظهر لكل معلم وضعه في حسابه.</div></div> : <>
    <PrFilters W={W} st={st} set={setSt} tList={[...C.rows].sort((a, b) => a.n.localeCompare(b.n, "ar"))} showT />
    <div className="pr-tabs">{[["dash", "📊 لوحة التحليل"], ["heat", "🗺️ الخريطة الحرارية"], ["rank", "🏆 الترتيب والمؤشرات"], ["fol", `🚩 المتابعة (${maAr(C.cnt("need"))})`], ["one", "👤 تقرير معلم"], ["text", "📝 التحليل الشامل"], ["files", "📂 الملفات المرفوعة"]].map(([k, l]) => <button key={k} className={`pr-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

    {tab === "dash" && <>
      <div className="pr-kp">{[["#15803d", "متوسط الأسابيع المنتهية", prPct(C.sMean), `${maAr(fin)} أسابيع محسوبة`], ["#2563eb", "النسبة الإجمالية في النظام", prPct(C.sysAll), C.sysAll == null ? "تظهر عند اختيار «كل الفترة» وكل الأيام" : "تشمل الأسابيع التي لم تبدأ"], ["#0f766e", "مكتملون في كل الأسابيع", maAr(C.cnt("full")), `منهم ${maAr(C.best.length)} أكملوا القادم مسبقًا`], ["#dc2626", "يحتاجون متابعة", maAr(C.cnt("need")), C.cnt("chk") ? `و${maAr(C.cnt("chk"))} يحتاج تحققًا من بياناته` : "—"], ["#d97706", "أيام بلا تحضير", maAr(C.zeroN), `و${maAr(C.partN)} يومًا حُضّرت جزئيًا`], ["#7c3aed", "حضّروا الأسبوع القادم مسبقًا", maAr(C.act.filter(r => r.pre).length), `من ${maAr(C.act.length)} معلمًا لديهم حصص`]].map(([c, l, v, s]) => <div key={l} className="pr-k" style={{ "--c": c }}><small>{l}</small><b>{v}</b><i>{s}</i></div>)}</div>
      <div className="pr-card" style={{ "--hc": "#2563eb" }}><div className="pr-h">مسار نسبة المدرسة أسبوعًا بأسبوع</div><div className="pr-sub">الأخضر أعلى أسبوع، والبرتقالي أضعف أسبوع منتهٍ، والمخطط أسبوع لم يبدأ (★ عدد من حضّره مسبقًا)، والخط البنفسجي المتوسط.</div><PrSvg h={prSvgWeeks(C)} /></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(330px,1fr))" }}>
        <div className="pr-card" style={{ "--hc": "#7c3aed" }}><div className="pr-h">توزيع المعلمين حسب مستوى التحضير</div><div className="flex gap-3 items-center flex-wrap"><PrSvg h={prSvgDonut(C)} /><div style={{ flex: "1 1 180px" }}>{Object.entries(PR_LV).map(([k, x]) => <div key={k} className="flex items-center justify-between" style={{ borderBottom: "1px solid #eef2f7", padding: "5px 0" }}><div><b style={{ color: x.c }}>● {x.l}</b><div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>{x.d}</div></div><b style={{ fontSize: 22, color: x.c }}>{maAr(C.cnt(k))}</b></div>)}</div></div></div>
        <div className="pr-card" style={{ "--hc": "#f59e0b" }}><div className="pr-h">متى يضعف التحضير؟</div><div className="pr-sub">عدد الأيام غير المكتملة لكل يوم، ومتوسط نسبة اليوم تحت اسمه.</div><PrSvg h={prSvgWd(C)} /></div>
      </div>
      <div className="pr-card" style={{ "--hc": "#ca8a04" }}><div className="pr-h">الأفضل والأكثر اكتمالًا</div><div className="pr-sub">من أكمل التحضير في جميع الأسابيع المنتهية وحضّر الأسبوع القادم قبل بدايته.</div>
        {C.best.length > 0 && <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>{C.best.slice(0, 3).map(r => <div key={r.tk} className="pr-star"><div style={{ fontSize: 26, color: "#a16207" }}>★</div><b style={{ fontSize: 16 }}>{r.n}</b><div style={{ fontSize: 12, fontWeight: 700, color: "#713f12" }}>مكتمل في كل الأسابيع المنتهية وحضّر القادم مسبقًا</div></div>)}</div>}
        {["full", "ex", "good"].map(k => { const L = C.rows.filter(r => r.lv === k); return L.length ? <div key={k} style={{ borderInlineStart: `4px solid ${PR_LV[k].c}`, padding: "6px 12px", marginTop: 10 }}><div className="flex items-center gap-2">{lvPill(k)}<small style={{ fontWeight: 800, color: "#64748b" }}>العدد: {maAr(L.length)}</small></div><div className="flex gap-1 flex-wrap mt-1">{L.map(r => <span key={r.tk} className="pr-pill" style={{ borderColor: PR_LV[k].c, cursor: "pointer" }} onClick={() => { setSt({ ...st, tk: r.tk }); setTab("one"); }}>{r.n} <b style={{ color: PR_LV[k].c }}>{maAr(prR(r.mean))}٪</b></span>)}</div></div> : null; })}
      </div>
      <div className="pr-card" style={{ "--hc": "#ef4444" }}><div className="pr-h">أبرز الانخفاضات الحادة</div><div className="pr-sub">كل أسبوع منتهٍ نزلت فيه نسبة معلم عن ٧٠٪.</div>{C.drops.length ? <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>{C.drops.slice(0, 10).map((d, i) => <div key={i} className="flex justify-between" style={{ borderInlineStart: `4px solid ${d.x.v < 50 ? "#ef4444" : "#f59e0b"}`, background: d.x.v < 50 ? "#fef2f2" : "#fff7ed", borderRadius: 10, padding: "6px 10px", fontWeight: 800, fontSize: 13 }}><span>{d.r.n} · {d.x.w.lb}</span><b style={{ color: "#b91c1c" }}>{maAr(prR(d.x.v))}٪</b></div>)}</div> : <b style={{ color: "#15803d" }}>🌟 لا توجد انخفاضات حادة في الفترة</b>}</div>
    </>}

    {tab === "heat" && <div className="pr-card" style={{ "--hc": "#0f766e" }}><div className="pr-h">الخريطة الحرارية: كل معلم في كل أسبوع</div><div className="pr-sub">مرتبة حسب الترتيب العام؛ اضغط على أي معلم لفتح تقريره.</div>
      <div className="pr-wrap"><table className="pr-hm"><thead><tr><th>#</th><th>المعلم</th>{C.W.map(w => <th key={w.from}>{w.lb}{w.st !== "fin" && <small>{w.st === "upc" ? "قادم" : "جارٍ"}</small>}</th>)}<th>المتوسط</th></tr></thead><tbody>{C.rows.map(r => <tr key={r.tk} style={{ cursor: "pointer" }} onClick={() => { setSt({ ...st, tk: r.tk }); setTab("one"); }}><td style={{ color: "#64748b" }}>{maAr(r.rank)}</td><td className="n"><span style={{ color: PR_LV[r.lv].c }}>● </span>{r.n}</td>{r.wk.map(x => x.w.st === "upc" ? <td key={x.w.from} className={x.pre ? "st" : "up"}>{x.pre ? "★" : "·"}</td> : (() => { const c = prCell(x.v); return <td key={x.w.from} style={{ background: c.bg, color: c.c }}>{x.v == null ? "—" : c.t}</td>; })())}<td style={{ background: PR_LV[r.lv].bg, color: prPC(r.mean) }}>{r.mean == null ? "—" : maAr(prR(r.mean))}</td></tr>)}</tbody></table></div>
      <div className="flex gap-2 flex-wrap mt-2" style={{ fontSize: 12, fontWeight: 800 }}>{[["#86efac", "مكتمل"], ["#d9f99d", "مرتفع ٩٠+"], ["#fde68a", "متوسط ٧٥+"], ["#fecaca", "منخفض"], ["#ef4444", "بلا تحضير"], ["#ede9fe", "إجازة"]].map(([c, l]) => <span key={l} className="flex items-center gap-1"><i style={{ width: 14, height: 14, borderRadius: 4, background: c, display: "inline-block" }} />{l}</span>)}<span>★ حضّر مسبقًا · ⁄⁄ لم يبدأ</span></div></div>}

    {tab === "rank" && <div className="pr-card" style={{ "--hc": "#1d4ed8" }}><div className="pr-h">جدول الترتيب والمؤشرات</div><div className="pr-sub">المتوسط = متوسط نسب الأسابيع المنتهية في الفترة المختارة؛ عند التساوي يُقدَّم الأعلى في أدنى أسبوع ثم من حضّر القادم مسبقًا.</div>
      <input className="pr-in" style={{ marginBottom: 8, width: 240 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم" />
      <div className="pr-wrap"><table className="pr-tb"><thead><tr><th>الترتيب</th><th>المعلم</th><th>المتوسط ٪</th><th>أدنى أسبوع</th><th>الأسبوع الأضعف</th><th>أسابيع مكتملة</th><th>أيام بلا تحضير</th><th>أيام جزئية</th><th>آخر ٣ أسابيع</th><th>القادم</th>{C.sysAll != null && <th>نسبة النظام</th>}<th>التصنيف</th></tr></thead>
        <tbody>{shown.map(r => <tr key={r.tk} style={{ cursor: "pointer" }} onClick={() => { setSt({ ...st, tk: r.tk }); setTab("one"); }}><td>{maAr(r.rank)}</td><td className="n">{r.n}</td><td><span style={{ background: PR_LV[r.lv].bg, color: prPC(r.mean), borderRadius: 8, padding: "2px 10px", fontWeight: 900 }}>{r.mean == null ? "٠" : maAr(prR(r.mean))}</span></td><td>{r.minX ? maAr(prR(r.minX.v)) : "٠"}</td><td>{r.minX && r.minX.v < 100 ? r.minX.w.lb : "—"}</td><td>{maAr(r.comp)} من {maAr(r.N)}</td><td style={{ color: r.zero.length ? "#b91c1c" : undefined, fontWeight: 900 }}>{maAr(r.zero.length)}</td><td>{maAr(r.part.length)}</td><td>{r.l3 == null ? "٠" : maAr(prR(r.l3))}</td><td>{r.pre ? <b style={{ color: "#15803d" }}>حضّر ✓</b> : <span style={{ color: "#94a3b8" }}>لم يُحضّر</span>}</td>{C.sysAll != null && <td>{r.sysP == null ? "—" : maAr(prR(r.sysP))}</td>}<td>{lvPill(r.lv)}</td></tr>)}</tbody></table></div></div>}

    {tab === "fol" && <div className="pr-card" style={{ "--hc": "#ef4444" }}><div className="pr-h">من يحتاج متابعة</div><div className="pr-sub">مرتبون حسب الأولوية: الأقل في آخر ثلاثة أسابيع أولًا. الإجراء المقترح مبني على الاتجاه الأخير وليس على أسوأ أسبوع فقط.</div>
      {!need.length && <b style={{ color: "#15803d" }}>🌟 لا يوجد من يحتاج متابعة في الفترة المختارة</b>}
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>{need.map((r, i) => <div key={r.tk} className="pr-fc"><div className="flex justify-between items-center"><b style={{ fontSize: 15 }}>{r.n}</b><b style={{ color: "#b91c1c", fontSize: 12 }}>أولوية {maAr(i + 1)}</b></div>{lvPill(r.lv)}<div className="g" style={{ marginTop: 6 }}><div>متوسط الفترة<b>{prPct(r.mean)}</b></div><div>الأسبوع الأضعف<b>{r.minX ? `${r.minX.w.lb} · ${prPct(r.minX.v)}` : "—"}</b></div><div>أيام بلا تحضير<b>{maAr(r.zero.length)}</b></div><div>آخر ثلاثة أسابيع<b>{prPct(r.l3)}</b></div></div><div style={{ borderTop: "1px dashed #fecaca", marginTop: 6, paddingTop: 6, fontSize: 12.5, fontWeight: 800 }}><b style={{ color: "#b91c1c" }}>الإجراء المقترح:</b> {prAction(r)}</div><button className="pr-b" style={{ marginTop: 6, fontSize: 12 }} onClick={() => { setSt({ ...st, tk: r.tk }); setTab("one"); }}>👤 التفاصيل والملاحظات</button></div>)}
        {C.rows.filter(r => r.lv === "chk").map(r => <div key={r.tk} className="pr-fc" style={{ borderColor: "#cbd5e1" }}><b style={{ fontSize: 15 }}>{r.n}</b> {lvPill("chk")}<div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 6 }}>جميع أيامه بلا حصص مسجلة (—). <b>الإجراء المقترح:</b> التحقق من إسناد جدوله في النظام.</div></div>)}</div>
      {C.rows.filter(r => r.lv === "good").length > 0 && <><b style={{ color: "#b45309", display: "block", marginTop: 12 }}>يكفيهم تذكير ودي:</b><div className="flex gap-1 flex-wrap mt-1">{C.rows.filter(r => r.lv === "good").map(r => <span key={r.tk} className="pr-pill" style={{ borderColor: "#f59e0b" }}>{r.n} <b style={{ color: "#c2410c" }}>أضعف أسبوع: {r.minX ? `${r.minX.w.lb} ${prPct(r.minX.v)}` : "—"}</b></span>)}</div></>}
    </div>}

    {tab === "one" && <div className="grid gap-3">{!sel ? <div className="pr-card" style={{ textAlign: "center" }}>اختر معلمًا من قائمة «👤 المعلم» أعلاه، أو اضغط على اسمه في الجداول.</div> : <PrTeacherCard r={sel} C={C} notes={notesOf(sel.tk)} admin onPrint={() => printWindow(prPrintTeacher(sel, C, notesOf(sel.tk)))} nt={nt} setNt={setNt} addNote={() => addNote(sel.tk)} delNote={id => delNote(sel.tk, id)} />}</div>}

    {tab === "text" && <div className="pr-card" style={{ "--hc": "#0b1f3a" }}><div className="pr-h">التحليل الشامل للتقرير</div><div className="pr-txt" style={{ fontSize: 14, lineHeight: 2.1, fontWeight: 600 }} dangerouslySetInnerHTML={{ __html: T.html.replace(/<h4>/g, '<h4 style="display:inline-block;background:#1d4ed8;color:#fff;border-radius:999px;padding:2px 16px;margin:14px 0 6px;font-size:14px">') }} /></div>}

    {tab === "files" && <div className="pr-card"><div className="pr-h">الأسابيع المرفوعة ({maAr(W.length)})</div><div className="grid gap-1">{W.map(w => <div key={w.from} className="flex items-center gap-2 flex-wrap" style={{ padding: "7px 10px", borderRadius: 12, background: "#f8fafc" }}><b style={{ minWidth: 110 }}>الأسبوع {w.lb}</b><span style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{asmHij(maDate(w.from))} — {asmHij(maDate(w.to))} · {maAr(Object.keys(ptObj(w.R)).length)} معلمًا · رُفع {w.up ? new Date(w.up).toLocaleDateString("ar-SA") : ""}</span><button className="pr-b" style={{ marginInlineStart: "auto", color: "#b91c1c" }} onClick={() => delW(w)}>🗑</button></div>)}</div>{D.sys && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", marginTop: 8 }}>📋 ملخص النظام: من {D.sys.from} إلى {D.sys.to}</div>}</div>}
    </>}
  </div>;
}


const LIC_YEARS = ["1446", "1447", "1448", "1449", "1450", "1451"];

async function licDel(path) { try { const r = await fetch(`${FIREBASE_URL}/school/${path}.json`, { method: "DELETE" }); return r.ok; } catch { return false; } }

function ProfessionalLicensePage() {
  const [recs, setRecs] = useState([]);
  const [imgs, setImgs] = useState({});        // id -> dataURL (تُحمَّل عند الحاجة)
  const [year, setYear] = useState("1448");
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState("");
  const [flt, setFlt] = useState("all");
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const saveT = useRef({});
  const xlsRef = useRef(null);
  const [imp, setImp] = useState(null); // { list, onlyT }
  const [showLink, setShowLink] = useState(false);
  const portalUrl = (typeof window !== "undefined" ? window.location.origin + window.location.pathname : "") + "#license";

  const toast = (t) => { setMsg(t); setTimeout(() => setMsg(""), 3000); };

  useEffect(() => {
    (async () => {
      const [items, meta] = await Promise.all([licGet(LIC_NODE), licGet("school-license2-meta")]);
      let list = items && typeof items === "object" ? Object.values(items).filter(r => r && r.id) : [];
      if (meta && meta.year) setYear(String(meta.year));
      if (!list.length && !(meta && meta.migrated)) {
        // ترحيل الأسماء المضافة سابقاً (مرة واحدة فقط)
        const [old, tch] = await Promise.all([DB.get("school-license-records", []), DB.get("school-teachers", [])]);
        const oldArr = Array.isArray(old) ? old : (old && typeof old === "object" ? Object.values(old) : []);
        const names = new Map();
        oldArr.forEach(r => r && r.name && names.set(r.name, r));
        (Array.isArray(tch) ? tch : []).forEach(n => n && !names.has(n) && names.set(n, { name: n }));
        list = [...names.values()].map(r => ({ id: licId(), name: r.name, spec: r.specialization || "", years: r.yearsService || "", hasLicense: r.hasLicense ?? null, reasons: [], reasonText: r.licenseReason || "", expected: "", hasImg: false }));
        for (const r of list) await dbFirebasePut(`${LIC_NODE}/${r.id}`, r);
        dbFirebasePut("school-license2-meta", { year: meta?.year || "1448", migrated: true });
      }
      list.sort((a, b) => (a.name || "").localeCompare(b.name || "", "ar"));
      setRecs(list); setSel(list[0]?.id || null); setLoading(false);
    })();
  }, []);

  const cur = recs.find(r => r.id === sel) || null;
  useEffect(() => { // جلب صورة الرخصة للمعلم المحدد
    if (cur && cur.hasImg && imgs[cur.id] === undefined) licGet(`${LIC_IMG_NODE}/${cur.id}`).then(d => setImgs(p => ({ ...p, [cur.id]: typeof d === "string" ? d : null })));
  }, [sel, cur?.hasImg]);

  const persist = (r) => {
    clearTimeout(saveT.current[r.id]);
    saveT.current[r.id] = setTimeout(async () => { const ok = await dbFirebasePut(`${LIC_NODE}/${r.id}`, r); if (!ok) toast("⚠️ تعذّر الحفظ — تحقق من الاتصال"); }, 600);
  };
  const upd = (patch) => setRecs(prev => prev.map(r => { if (r.id !== sel) return r; const n = { ...r, ...patch, updated: Date.now() }; persist(n); return n; }));
  const setYearSave = (y) => { setYear(y); dbFirebasePut("school-license2-meta", { year: y, migrated: true }); };

  const addTeacher = () => {
    const n = window.prompt("اسم المعلم:"); if (!n || !n.trim()) return;
    if (recs.some(r => r.name === n.trim())) { alert("هذا الاسم موجود"); return; }
    const r = { id: licId(), name: n.trim(), spec: "", years: "", hasLicense: null, reasons: [], reasonText: "", expected: "", hasImg: false };
    dbFirebasePut(`${LIC_NODE}/${r.id}`, r);
    setRecs(p => [...p, r].sort((a, b) => a.name.localeCompare(b.name, "ar"))); setSel(r.id);
  };
  const delTeacher = async (r) => {
    if (!window.confirm(`حذف «${r.name}» وجميع بياناته من السجل؟`)) return;
    await Promise.all([licDel(`${LIC_NODE}/${r.id}`), licDel(`${LIC_IMG_NODE}/${r.id}`)]);
    setRecs(p => { const n = p.filter(x => x.id !== r.id); if (sel === r.id) setSel(n[0]?.id || null); return n; });
    toast("🗑️ تم حذف المعلم");
  };
  const delAll = async () => {
    if (!recs.length) return;
    const t = window.prompt(`سيتم حذف جميع المعلمين (${recs.length}) وبياناتهم نهائياً.\nللتأكيد اكتب: حذف`);
    if ((t || "").trim() !== "حذف") return;
    setBusy(true);
    await Promise.all([licDel(LIC_NODE), licDel(LIC_IMG_NODE)]);
    await dbFirebasePut("school-license2-meta", { year, migrated: true });
    setRecs([]); setImgs({}); setSel(null); setBusy(false); toast("🗑️ تم حذف جميع المعلمين");
  };
  const onFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f || !cur) return;
    if (f.size > 12 * 1024 * 1024) { alert("الملف كبير جداً (الحد ١٢ ميجا)"); return; }
    setBusy(true);
    const data = await licCompressImage(f);
    if (data.length > 9000000) { setBusy(false); alert("الملف كبير بعد الضغط — صوّر الرخصة بدقة أقل أو ارفع صورة بدلاً من PDF"); return; }
    const ok = await dbFirebasePut(`${LIC_IMG_NODE}/${cur.id}`, data);
    setBusy(false);
    if (!ok) { alert("⚠️ تعذّر رفع الصورة — تحقق من الاتصال وأعد المحاولة"); return; }
    setImgs(p => ({ ...p, [cur.id]: data })); upd({ hasImg: true, imgType: f.type.startsWith("image/") ? "image" : "pdf" });
    toast("✅ تم رفع نسخة الرخصة");
  };
  const removeImg = async () => {
    if (!window.confirm("حذف نسخة الرخصة المرفوعة؟")) return;
    await licDel(`${LIC_IMG_NODE}/${cur.id}`); setImgs(p => ({ ...p, [cur.id]: null })); upd({ hasImg: false });
  };

  // ── استيراد المعلمين من Excel (السجل المدني + الاسم)
  const onXls = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    try {
      const list = await licParseStaffFile(f);
      if (!list.length) { alert("لم أجد عمودَي «السجل المدني» و«الإسم» في الملف"); return; }
      setImp({ list, onlyT: true });
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
  };
  const doImport = async () => {
    const list = imp.list.filter(x => !imp.onlyT || /معلم/.test(x.job));
    setBusy(true);
    const next = [...recs]; let added = 0, linked = 0;
    for (const x of list) {
      const h = await licHash(x.nid);
      let r = next.find(y => y.idHash === h) || next.find(y => !y.idHash && y.name === x.name);
      if (r) { if (r.idHash !== h) { r = { ...r, idHash: h, id4: x.nid.slice(-4) }; next[next.findIndex(y => y.id === r.id)] = r; await dbFirebasePut(`${LIC_NODE}/${r.id}`, r); linked++; } }
      else { r = { id: licId(), name: x.name, spec: "", years: "", hasLicense: null, reasons: [], reasonText: "", expected: "", hasImg: false, idHash: h, id4: x.nid.slice(-4) }; next.push(r); await dbFirebasePut(`${LIC_NODE}/${r.id}`, r); added++; }
    }
    next.sort((a, b) => (a.name || "").localeCompare(b.name || "", "ar"));
    setRecs(next); if (!sel && next[0]) setSel(next[0].id);
    setBusy(false); setImp(null);
    toast(`✅ تمت إضافة ${added} معلم${linked ? ` وربط السجل المدني لـ ${linked}` : ""}`);
  };
  const setNid = async () => {
    const v = window.prompt(`رقم السجل المدني للمعلم «${cur.name}» (١٠ أرقام):`);
    if (v == null) return;
    const n = licNormId(v);
    if (n.length !== 10) { alert("الرقم يجب أن يكون ١٠ أرقام"); return; }
    const h = await licHash(n);
    const other = recs.find(r => r.idHash === h && r.id !== cur.id);
    if (other) { alert(`هذا الرقم مسجّل للمعلم «${other.name}»`); return; }
    upd({ idHash: h, id4: n.slice(-4) }); toast("✅ تم ربط السجل المدني");
  };
  const copyLink = () => { try { navigator.clipboard.writeText(portalUrl); toast("✅ تم نسخ رابط المعلمين"); } catch { } setShowLink(true); };

  // ── الطباعة
  const loadAllImgs = async (list) => {
    const need = list.filter(r => r.hasImg && imgs[r.id] === undefined);
    if (!need.length) return imgs;
    const got = await Promise.all(need.map(r => licGet(`${LIC_IMG_NODE}/${r.id}`)));
    const next = { ...imgs }; need.forEach((r, i) => next[r.id] = typeof got[i] === "string" ? got[i] : null);
    setImgs(next); return next;
  };
  const printDocs = async (list, withSummary, onlyLic) => {
    if (onlyLic) list = list.filter(r => r.hasLicense === true);
    if (!list.length) { toast("لا يوجد معلمون حاصلون على الرخصة للطباعة"); return; }
    setBusy(true);
    const im = await loadAllImgs(list);
    // ملفات PDF المرفقة تُحوَّل إلى صور صفحةً صفحة حتى تُطبع كاملة
    const att = {};
    for (const r of list) { const d = im[r.id]; if (!d) continue; if (String(d).startsWith("data:image")) att[r.id] = [d]; else if (/^data:application\/pdf/.test(String(d))) { try { att[r.id] = await wpPdfToImages(d, null, { w: 1400, wl: 1800, q: .88, max: 8 }); } catch { att[r.id] = []; } } }
    let M = vsGet().mgr; try { M = (await vsLoad()).mgr; } catch {}
    setBusy(false);
    const yr = licToAr(year); const E = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const today = (() => { try { return new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } })();
    let pn = 0;
    const head = `<div class="hd"><div class="hr">المملكة العربية السعودية<br>وزارة التعليم<br>${E(SP.region)}<br><b>${E(SP.name)}</b></div><div class="hc"><img src="${MOE_LOGO}"></div><div class="hl">العام الدراسي<br><b>${yr} هـ</b><br><small>${today}</small></div></div>`;
    const mgrBox = `<div class="sgm"><em>مدير المدرسة</em><b>${E(M.n || "")}</b>${M.sig ? `<img src="${M.sig}">` : `<span class="ln"></span>`}</div>`;
    const stamp = `<div class="stp">ختم<br>المدرسة</div>`;
    const frame = (inner, sub) => { pn++; return `<section class="pg"><div class="wm"><img src="${MOE_LOGO}"></div><i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i><div class="in">${head}${inner}</div><div class="ft"><span>سجل الرخصة المهنية للمعلمين ${yr} هـ</span><b>${E(SP.name)}</b><i>${licToAr(pn)}</i></div></section>`; };
    const yes = list.filter(r => r.hasLicense === true).length, no = list.filter(r => r.hasLicense === false).length;
    const summary = frame(`<div class="rb"><span>سجل متابعة الرخصة المهنية للمعلمين</span></div>
      <div class="kp"><div><b>${licToAr(list.length)}</b>إجمالي المعلمين</div><div class="g"><b>${licToAr(yes)}</b>حاصلون على الرخصة</div><div class="r"><b>${licToAr(no)}</b>غير حاصلين</div><div class="y"><b>${licToAr(list.length ? Math.round(yes / list.length * 100) : 0)}٪</b>نسبة الحصول</div></div>
      <table><thead><tr><th>م</th><th>اسم المعلم</th><th>التخصص</th><th>الخبرة</th><th>الرخصة</th><th>الأسباب / الموعد المتوقع</th></tr></thead><tbody>
      ${list.map((r, i) => { const s = licStatus(r); return `<tr><td>${licToAr(i + 1)}</td><td class="nm">${E(r.name)}</td><td>${E(r.spec || "—")}</td><td>${r.years ? licToAr(r.years) : "—"}</td><td><span class="bd" style="background:${s.bg};color:${s.c}">${s.l}</span></td><td class="rs">${r.hasLicense === false ? E([...(r.reasons || []), r.reasonText].filter(Boolean).join("، ")) + (r.expected ? `<br><small>المتوقع: ${E(r.expected)}</small>` : "") : ""}</td></tr>`; }).join("")}
      </tbody></table><div class="sg">${stamp}${mgrBox}</div>`);
    const pages = list.map(r => { const s = licStatus(r); const A = att[r.id] || [];
      const card = `<div class="rb"><span>${r.hasLicense === true ? "الرخصة المهنية للمعلم" : "بيان الرخصة المهنية للمعلم"}</span></div>
      <div class="tc"><div class="av">${E((r.name || "؟").trim().charAt(0))}</div><div class="tx2"><div class="tn">${E(r.name)}</div><div class="ts"><span>التخصص: <b>${E(r.spec || "—")}</b></span><span>سنوات الخبرة: <b>${r.years ? licToAr(r.years) : "—"}</b></span></div></div><div class="st" style="background:${s.bg};color:${s.c}">${s.ic} ${s.l}</div></div>`;
      const sign = `<div class="sg"><div class="sgt"><em>المعلم</em><b>${E(r.name)}</b><span class="ln"></span></div>${stamp}${mgrBox}</div>`;
      if (r.hasLicense === true) {
        const first = A[0] ? `<div class="ph"><div class="phc">📜 صورة الرخصة المهنية المرفقة${A.length > 1 ? ` — صفحة ١ من ${licToAr(A.length)}` : ""}</div><img src="${A[0]}"></div>` : `<div class="ph emp">${r.hasImg ? "تعذّر تحميل الملف المرفق" : "لم تُرفق نسخة من الرخصة المهنية"}</div>`;
        return frame(card + first + sign) + A.slice(1).map((p, k) => frame(`<div class="rb sm"><span>تابع: الرخصة المهنية — ${E(r.name)}</span></div><div class="ph big"><div class="phc">صفحة ${licToAr(k + 2)} من ${licToAr(A.length)}</div><img src="${p}"></div>` + `<div class="sg">${stamp}${mgrBox}</div>`)).join("");
      }
      const body = r.hasLicense === false ? `<div class="bx r"><h3>أسباب عدم الحصول على الرخصة</h3>${(r.reasons || []).length ? `<ul>${r.reasons.map(x => `<li>${E(x)}</li>`).join("")}</ul>` : ""}${r.reasonText ? `<div class="tx">${E(r.reasonText).replace(/\n/g, "<br>")}</div>` : ""}<div class="ex">الموعد المتوقع للحصول عليها: <b>${E(r.expected || "—")}</b></div></div>` : `<div class="bx"><p class="mu">لم يستكمل المعلم البيانات بعد</p></div>`;
      return frame(card + body + sign); }).join("");
    const NV = "#0b2545", GD = "#c9a227";
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>الرخصة المهنية للمعلمين ${yr} هـ</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&family=Amiri:wght@700&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Tajawal,Tahoma,sans-serif;color:#0f172a;background:#cbd5e1}
.pg{width:210mm;height:297mm;margin:0 auto 6mm;position:relative;overflow:hidden;background:#fff;page-break-after:always;border:5mm solid ${NV}}
@media print{body{background:#fff}.pg{margin:0}}.pg:last-child{page-break-after:auto}
.pg::before{content:"";position:absolute;inset:2.2mm;border:.6mm solid ${GD};outline:.25mm solid ${GD};outline-offset:1.2mm;pointer-events:none;z-index:2}
.cn{position:absolute;width:15mm;height:15mm;z-index:3;border:1mm solid ${GD}}.cn::after{content:"";position:absolute;width:4mm;height:4mm;background:${GD};transform:rotate(45deg)}
.cn.a{top:1mm;right:1mm;border-left:none;border-bottom:none}.cn.a::after{top:2mm;right:2mm}.cn.b{top:1mm;left:1mm;border-right:none;border-bottom:none}.cn.b::after{top:2mm;left:2mm}
.cn.c{bottom:1mm;right:1mm;border-left:none;border-top:none}.cn.c::after{bottom:2mm;right:2mm}.cn.d{bottom:1mm;left:1mm;border-right:none;border-top:none}.cn.d::after{bottom:2mm;left:2mm}
.wm{position:absolute;inset:0;display:grid;place-items:center;opacity:.045;z-index:0}.wm img{width:130mm}
.in{position:absolute;inset:6mm 7mm 14mm;z-index:1;display:flex;flex-direction:column}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:11px;line-height:1.75;font-weight:700;color:${NV};padding-bottom:2.5mm;border-bottom:.5mm solid ${GD}}
.hd .hl{text-align:left}.hd .hl b{font-size:15px}.hd small{color:#64748b;font-size:9.5px}.hd .hc img{height:20mm;display:block}
.rb{text-align:center;margin:4mm 0 3.5mm}.rb span{position:relative;display:inline-block;background:linear-gradient(135deg,${NV},#1e3a8a);color:#fff;font-family:Amiri,Tajawal,serif;font-size:22px;padding:2mm 14mm 2.6mm;border-radius:2mm;box-shadow:0 1.2mm 0 ${GD}}
.rb span::before,.rb span::after{content:"";position:absolute;top:50%;width:9mm;height:.6mm;background:${GD}}.rb span::before{right:-12mm}.rb span::after{left:-12mm}.rb.sm span{font-size:16px;padding:1.4mm 9mm}
.tc{display:flex;align-items:center;gap:4mm;border:.4mm solid #dbe3ef;border-right:2.2mm solid ${GD};border-radius:3mm;padding:3mm 4mm;background:linear-gradient(135deg,#f8fafc,#fff)}
.av{width:15mm;height:15mm;border-radius:50%;background:radial-gradient(circle at 30% 30%,#1e3a8a,${NV});color:${GD};display:grid;place-items:center;font-size:24px;font-weight:900;border:.6mm solid ${GD};flex:none}
.tx2{flex:1}.tn{font-size:19px;font-weight:900;color:${NV}}.ts{display:flex;gap:7mm;font-size:12px;color:#475569;font-weight:700;margin-top:.6mm}.ts b{color:#0f172a}
.st{padding:1.6mm 4mm;border-radius:999px;font-weight:900;font-size:12px;white-space:nowrap}
.ph{flex:1;min-height:0;margin-top:3.5mm;border:.4mm solid #cbd5e1;border-radius:3mm;padding:2.5mm;background:#fff;display:flex;flex-direction:column;align-items:center;box-shadow:inset 0 0 0 1.4mm #f8fafc}
.phc{align-self:stretch;text-align:center;font-weight:800;font-size:11.5px;color:${NV};border-bottom:.3mm dashed #cbd5e1;padding-bottom:1.5mm;margin-bottom:2mm}
.ph img{flex:1;min-height:0;max-width:100%;width:auto;height:auto;max-height:100%;object-fit:contain;display:block}
.ph.emp{align-items:center;justify-content:center;color:#94a3b8;font-weight:800;font-size:15px;border-style:dashed}
.bx{margin-top:4mm;border:.4mm solid #e2e8f0;border-radius:3mm;padding:4mm 5mm}.bx h3{margin:0 0 2mm;font-size:15px;color:${NV}}.bx.r{border-color:#fca5a5;background:#fffafa}
ul{margin:0 0 3mm;padding-right:6mm;font-weight:700;font-size:13px;line-height:2}.tx{background:#fff;border:.3mm solid #fecaca;border-radius:2mm;padding:3mm;font-size:13px;line-height:1.9}.ex{margin-top:3mm;font-size:13px;font-weight:700;color:#7c2d12}.mu{color:#94a3b8;text-align:center;font-weight:700}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-bottom:3mm}.kp div{border:.4mm solid #cbd5e1;border-top:1.4mm solid ${NV};border-radius:2.5mm;padding:2mm;text-align:center;font-size:11px;font-weight:800;color:#475569}.kp b{display:block;font-size:22px;color:${NV}}.kp .g{border-top-color:#15803d}.kp .g b{color:#15803d}.kp .r{border-top-color:#b91c1c}.kp .r b{color:#b91c1c}.kp .y{border-top-color:${GD}}.kp .y b{color:#a16207}
table{width:100%;border-collapse:collapse;font-size:10.5px}th{background:${NV};color:#fff;padding:1.6mm;font-weight:800;border-bottom:.8mm solid ${GD}}td{border-bottom:.25mm solid #cbd5e1;padding:1.3mm;text-align:center}tr:nth-child(even) td{background:#f8fafc}.nm{text-align:right;font-weight:800}.rs{text-align:right;font-size:9.5px}.bd{padding:.4mm 2.5mm;border-radius:999px;font-weight:800;font-size:9.5px;white-space:nowrap}
.sg{margin-top:auto;padding-top:3mm;display:flex;justify-content:space-between;align-items:flex-end;gap:4mm}
.sgm,.sgt{position:relative;min-width:60mm;border:.4mm solid #cbd5e1;border-radius:3mm;padding:4.5mm 4mm 2mm;text-align:center;font-size:12px}.sgm em,.sgt em{position:absolute;top:-3mm;right:50%;transform:translateX(50%);background:${NV};color:#fff;font-style:normal;font-weight:800;font-size:10.5px;padding:.4mm 4mm;border-radius:1.5mm;white-space:nowrap}.sgm b,.sgt b{display:block;color:${NV};font-weight:800}
.sgm img{display:block;height:13mm;max-width:52mm;margin:.5mm auto 0;object-fit:contain}.ln{display:block;height:11mm;border-bottom:.3mm dashed #94a3b8;margin:0 6mm 1mm}
.stp{width:24mm;height:24mm;border-radius:50%;border:.5mm dashed ${GD};display:grid;place-items:center;text-align:center;font-size:10px;font-weight:800;color:#a16207;line-height:1.5}
.ft{position:absolute;inset:auto 0 0 0;height:10mm;background:${NV};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 9mm;font-size:10px;z-index:3;border-top:.8mm solid ${GD}}.ft b{font-size:11.5px}.ft i{font-style:normal;width:6.5mm;height:6.5mm;border-radius:50%;background:${GD};color:${NV};display:grid;place-items:center;font-weight:900}
</style></head><body>${withSummary ? summary : ""}${pages}<script>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>(document.fonts&&document.fonts.ready||Promise.resolve())).then(()=>setTimeout(()=>print(),700))</script></body></html>`);
  };

  if (loading) return <div className="lic p-10 text-center font-bold text-gray-400">جاري تحميل سجل الرخص المهنية…</div>;

  const stats = { all: recs.length, yes: recs.filter(r => r.hasLicense === true).length, no: recs.filter(r => r.hasLicense === false).length };
  stats.none = stats.all - stats.yes - stats.no;
  const shown = recs.filter(r => (!q || r.name.includes(q)) && (flt === "all" || licStatus(r).k === flt));
  const avColor = n => ["#0f766e", "#2563eb", "#7c3aed", "#db2777", "#ea580c", "#0891b2"][(n || "").length % 6];
  const img = cur ? imgs[cur.id] : null;

  return (
    <div className="lic px-3 md:px-6 py-4" dir="rtl">
      <style>{LIC_CSS}</style>

      {/* رأس الصفحة */}
      <div className="lic-card mb-4" style={{ overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,#0b3d3a,#0f766e 60%,#14b8a6)", color: "#fff", padding: "20px 24px", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, opacity: .12, backgroundImage: "radial-gradient(circle at 20% 20%,#fff 0 2px,transparent 3px),radial-gradient(circle at 80% 60%,#fff 0 2px,transparent 3px)", backgroundSize: "38px 38px" }} />
          <div className="flex items-center justify-between gap-4 flex-wrap" style={{ position: "relative" }}>
            <div className="flex items-center gap-3">
              <div style={{ width: 56, height: 56, borderRadius: 18, background: "rgba(255,255,255,.18)", border: "2px solid rgba(255,255,255,.35)", display: "grid", placeItems: "center", fontSize: 28 }}>🪪</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900 }}>سجل متابعة الرخصة المهنية</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .85 }}>{SP.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ fontSize: 12.5, fontWeight: 800 }}>العام الدراسي</span>
              <select value={year} onChange={e => setYearSave(e.target.value)} style={{ height: 40, borderRadius: 12, border: "1px solid rgba(255,255,255,.4)", background: "rgba(255,255,255,.15)", color: "#fff", fontFamily: "inherit", fontWeight: 900, padding: "0 12px" }}>
                {LIC_YEARS.map(y => <option key={y} value={y} style={{ color: "#000" }}>{licToAr(y)} هـ</option>)}
              </select>
              <button className="lic-btn gold" disabled={busy || !recs.length} onClick={() => printDocs(recs, true)}>🖨 طباعة السجل كاملاً</button>
              <button className="lic-btn pri" disabled={busy || !recs.some(r => r.hasLicense === true)} onClick={() => printDocs(recs, false, true)}>📜 طباعة الرخص المهنية مع الصور</button>
            </div>
          </div>
        </div>
        <div className="grid gap-3 p-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
          {[["all", "إجمالي المعلمين", "#0f766e", "👥"], ["yes", "حاصلون على الرخصة", "#15803d", "✅"], ["no", "غير حاصلين", "#b91c1c", "⏳"], ["none", "لم يُستكمل", "#64748b", "•"]].map(([k, l, c, ic]) => (
            <button key={k} onClick={() => setFlt(k)} style={{ border: `2px solid ${flt === k ? c : "#eef2f6"}`, background: flt === k ? c + "10" : "#fff", borderRadius: 16, padding: "10px 14px", textAlign: "right", cursor: "pointer", fontFamily: "inherit" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: c }}>{licToAr(stats[k])}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{ic} {l}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          {/* قائمة المعلمين */}
          <div className="lic-card p-3 self-start">
            <div className="flex gap-2 mb-2">
              <input className="lic-inp" placeholder="🔍 بحث عن معلم…" value={q} onChange={e => setQ(e.target.value)} />
            </div>
            <div className="flex gap-2 mb-2">
              <button className="lic-btn pri" style={{ flex: 1, justifyContent: "center" }} onClick={addTeacher}>＋ إضافة معلم</button>
              <button className="lic-btn red" onClick={delAll} disabled={busy || !recs.length} title="حذف جميع المعلمين">🗑 حذف الجميع</button>
            </div>
            <div className="flex gap-2 mb-2">
              <input ref={xlsRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onXls} />
              <button className="lic-btn" style={{ flex: 1, justifyContent: "center", borderColor: "#86efac", color: "#15803d" }} onClick={() => xlsRef.current?.click()} disabled={busy}>📥 استيراد من Excel</button>
              <button className="lic-btn" style={{ flex: 1, justifyContent: "center", borderColor: "#fcd34d", color: "#a16207" }} onClick={copyLink}>🔗 رابط المعلمين</button>
            </div>
            {showLink && (
              <div style={{ background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 14, padding: 10, marginBottom: 8, fontSize: 12, fontWeight: 700, color: "#78350f", lineHeight: 1.8 }}>
                أرسل هذا الرابط للمعلمين — يدخل كل معلم بسجله المدني ويعبّئ بياناته:
                <div dir="ltr" style={{ background: "#fff", border: "1px solid #fde68a", borderRadius: 10, padding: "6px 8px", marginTop: 6, fontSize: 11.5, wordBreak: "break-all", userSelect: "all" }}>{portalUrl}</div>
                <div className="flex gap-2 mt-2">
                  <a className="lic-btn" style={{ padding: "5px 10px", fontSize: 12 }} href={`https://wa.me/?text=${encodeURIComponent("السلام عليكم ورحمة الله\nنأمل تحديث بيانات الرخصة المهنية عبر الرابط التالي (الدخول برقم السجل المدني):\n" + portalUrl)}`} target="_blank" rel="noreferrer">💬 واتساب</a>
                  <button className="lic-btn" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => setShowLink(false)}>إخفاء</button>
                </div>
                <div style={{ marginTop: 6, color: "#92400e" }}>ℹ️ المعلمون بدون سجل مدني ({licToAr(recs.filter(r => !r.idHash).length)}) لا يستطيعون الدخول — استورد ملف Excel أو أضف الرقم من بطاقة المعلم.</div>
              </div>
            )}
            <div style={{ maxHeight: "62vh", overflowY: "auto" }}>
              {shown.map(r => { const s = licStatus(r); return (
                <button key={r.id} className={`lic-row ${sel === r.id ? "on" : ""}`} onClick={() => setSel(r.id)}>
                  <span className="lic-av" style={{ background: avColor(r.name) }}>{(r.name || "?").trim().charAt(0)}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", fontWeight: 900, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</span>
                    <span style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b" }}>{r.spec || "بدون تخصص"}{r.years ? ` • ${licToAr(r.years)} سنة` : ""}{r.filledBy === "teacher" ? " • 👤 عبّأه المعلم" : ""}{!r.idHash ? " • ⚠ بلا سجل مدني" : ""}</span>
                  </span>
                  <span style={{ fontSize: 10.5, fontWeight: 900, padding: "3px 8px", borderRadius: 999, background: s.bg, color: s.c, whiteSpace: "nowrap" }}>{s.ic} {s.k === "yes" ? "حاصل" : s.k === "no" ? "غير حاصل" : "—"}</span>
                </button>); })}
              {!shown.length && <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>{recs.length ? "لا نتائج" : "لا يوجد معلمون — أضف معلماً"}</div>}
            </div>
          </div>

          {/* بطاقة المعلم */}
          {cur ? (
            <div className="lic-card p-5">
              <div className="flex items-center gap-3 flex-wrap mb-4 pb-4" style={{ borderBottom: "1px solid #eef2f6" }}>
                <span className="lic-av" style={{ width: 54, height: 54, fontSize: 22, borderRadius: 18, background: avColor(cur.name) }}>{cur.name.trim().charAt(0)}</span>
                <input className="lic-inp" style={{ flex: "1 1 220px", fontSize: 18, fontWeight: 900, background: "transparent", border: "1px solid transparent" }} value={cur.name} onChange={e => upd({ name: e.target.value })} title="تعديل الاسم" />
                <button className="lic-btn" onClick={() => printDocs([cur], false)} disabled={busy}>🖨 طباعة صفحة المعلم</button>
                <button className="lic-btn red" onClick={() => delTeacher(cur)}>🗑 حذف المعلم</button>
              </div>

              <div className="flex items-center gap-2 flex-wrap mb-4" style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>
                <span style={{ background: cur.idHash ? "#f0fdfa" : "#fff7ed", border: `1px solid ${cur.idHash ? "#99f6e4" : "#fed7aa"}`, color: cur.idHash ? "#0f766e" : "#c2410c", borderRadius: 999, padding: "5px 12px" }}>
                  🪪 السجل المدني: {cur.idHash ? <span dir="ltr">••••••{cur.id4}</span> : "غير مسجّل — لن يتمكن المعلم من الدخول بالرابط"}
                </span>
                <button className="lic-btn" style={{ padding: "5px 12px", fontSize: 12 }} onClick={setNid}>{cur.idHash ? "تغيير الرقم" : "＋ تعيين الرقم"}</button>
                {cur.filledBy === "teacher" && <span style={{ background: "#eff6ff", color: "#1d4ed8", borderRadius: 999, padding: "5px 12px" }}>👤 عبّأه المعلم {cur.filledAt ? "في " + new Date(cur.filledAt).toLocaleDateString("ar-SA") : ""}</span>}
              </div>

              {/* ١) التخصص وسنوات الخبرة */}
              <div className="grid gap-3 mb-5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
                <div>
                  <div className="lic-lbl"><span className="lic-step">١</span> تخصص المعلم</div>
                  <input className="lic-inp" list="lic-specs" value={cur.spec || ""} placeholder="اختر أو اكتب التخصص" onChange={e => upd({ spec: e.target.value })} />
                  <datalist id="lic-specs">{LIC_SPECS.map(s => <option key={s} value={s} />)}</datalist>
                </div>
                <div>
                  <div className="lic-lbl"><span className="lic-step">٢</span> عدد سنوات الخبرة</div>
                  <input className="lic-inp" type="number" min="0" max="45" value={cur.years || ""} placeholder="مثال: 12" onChange={e => upd({ years: e.target.value })} />
                </div>
              </div>

              {/* ٢) السؤال */}
              <div className="lic-lbl"><span className="lic-step">٣</span> هل لديك رخصة مهنية سارية؟</div>
              <div className="flex gap-3 mb-5 flex-wrap">
                <button className="lic-yn" onClick={() => upd({ hasLicense: true })} style={cur.hasLicense === true ? { borderColor: "#22c55e", background: "#f0fdf4", color: "#15803d", boxShadow: "0 8px 20px -12px #16a34a" } : undefined}>✅ نعم، لديّ رخصة</button>
                <button className="lic-yn" onClick={() => upd({ hasLicense: false })} style={cur.hasLicense === false ? { borderColor: "#f87171", background: "#fef2f2", color: "#b91c1c", boxShadow: "0 8px 20px -12px #dc2626" } : undefined}>⏳ لا، لم أحصل عليها بعد</button>
              </div>

              {/* ٣أ) رفع الرخصة */}
              {cur.hasLicense === true && (
                <div>
                  <div className="lic-lbl"><span className="lic-step">٤</span> ارفع نسخة واضحة من الرخصة المهنية</div>
                  <input ref={fileRef} type="file" accept="image/*,application/pdf" hidden onChange={onFile} />
                  {cur.hasImg && img ? (
                    <div style={{ border: "1.5px solid #86efac", borderRadius: 18, padding: 12, background: "#f7fef9" }}>
                      {String(img).startsWith("data:image") ? <img src={img} alt="الرخصة المهنية" style={{ display: "block", maxWidth: "100%", maxHeight: 420, margin: "0 auto", borderRadius: 12 }} />
                        : <a href={img} download={`رخصة_${cur.name}.pdf`} className="lic-btn" style={{ margin: "10px auto", display: "flex", width: "fit-content" }}>📄 فتح ملف PDF</a>}
                      <div className="flex gap-2 justify-center mt-3">
                        <button className="lic-btn" onClick={() => fileRef.current?.click()} disabled={busy}>🔄 استبدال</button>
                        <button className="lic-btn red" onClick={removeImg}>🗑 حذف النسخة</button>
                      </div>
                    </div>
                  ) : cur.hasImg && img === undefined ? (
                    <div className="lic-drop">⏳ جاري تحميل النسخة…</div>
                  ) : (
                    <div className="lic-drop" onClick={() => !busy && fileRef.current?.click()}>
                      <div style={{ fontSize: 38 }}>{busy ? "⏳" : "📤"}</div>
                      <div style={{ fontWeight: 900, fontSize: 15, color: "#0f766e" }}>{busy ? "جاري الرفع…" : "اضغط لرفع صورة الرخصة أو ملف PDF"}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 4 }}>تأكد أن البيانات مقروءة بوضوح — تُضغط الصورة تلقائياً مع الحفاظ على وضوحها</div>
                    </div>
                  )}
                </div>
              )}

              {/* ٣ب) الأسباب */}
              {cur.hasLicense === false && (
                <div>
                  <div className="lic-lbl"><span className="lic-step">٤</span> أسباب عدم الحصول على الرخصة</div>
                  <div className="flex gap-2 flex-wrap mb-3">
                    {LIC_REASONS.map(x => { const on = (cur.reasons || []).includes(x); return (
                      <button key={x} className={`lic-chip ${on ? "on" : ""}`} onClick={() => upd({ reasons: on ? cur.reasons.filter(y => y !== x) : [...(cur.reasons || []), x] })}>{on ? "✓" : "＋"} {x}</button>); })}
                  </div>
                  <textarea className="lic-inp" rows={4} style={{ lineHeight: 1.9, resize: "vertical" }} value={cur.reasonText || ""} placeholder="اكتب الأسباب بالتفصيل…" onChange={e => upd({ reasonText: e.target.value })} />
                  <div className="lic-lbl mt-4"><span className="lic-step">٥</span> متى تتوقع الحصول عليها؟</div>
                  <input className="lic-inp" style={{ maxWidth: 360 }} value={cur.expected || ""} placeholder="مثال: الفصل الدراسي الثاني ١٤٤٨هـ" onChange={e => upd({ expected: e.target.value })} list="lic-exp" />
                  <datalist id="lic-exp">{["نهاية الفصل الدراسي الأول", "الفصل الدراسي الثاني", "الفصل الدراسي الثالث", "خلال شهر", "خلال ثلاثة أشهر", "العام الدراسي القادم"].map(x => <option key={x} value={x} />)}</datalist>
                </div>
              )}
              {cur.hasLicense == null && <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800, background: "#f8fafc", borderRadius: 16 }}>اختر الإجابة أعلاه لإكمال البيانات</div>}
              <div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700, marginTop: 14 }}>💾 تُحفظ البيانات تلقائياً</div>
            </div>
          ) : (
            <div className="lic-card p-10 text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>اختر معلماً من القائمة أو أضف معلماً جديداً</div>
          )}
        </div>
      </div>
      {imp && (() => { const list = imp.list.filter(x => !imp.onlyT || /معلم/.test(x.job)); return (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setImp(null)}>
          <div className="lic-card" style={{ width: "min(560px,100%)", maxHeight: "86vh", overflow: "auto", padding: 22 }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3"><h3 style={{ fontWeight: 900, fontSize: 18 }}>📥 استيراد المعلمين</h3><span style={{ background: "#dcfce7", color: "#15803d", padding: "4px 12px", borderRadius: 999, fontWeight: 900 }}>{licToAr(list.length)} معلم</span></div>
            <label className="flex items-center gap-2 mb-3" style={{ fontWeight: 800, fontSize: 13, cursor: "pointer" }}><input type="checkbox" checked={imp.onlyT} onChange={e => setImp({ ...imp, onlyT: e.target.checked })} style={{ accentColor: "#0f766e", width: 18, height: 18 }} /> المعلمون فقط (استبعاد الإداريين والمستخدمين) — {licToAr(imp.list.length - imp.list.filter(x => /معلم/.test(x.job)).length)} مستبعد</label>
            <div style={{ maxHeight: 300, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 14 }}>
              {list.map((x, i) => { const exists = recs.some(r => r.name === x.name); return (
                <div key={x.nid} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "7px 12px", borderBottom: "1px solid #f1f5f9", fontSize: 13, fontWeight: 700, background: i % 2 ? "#fafafa" : "#fff" }}>
                  <span>{licToAr(i + 1)}. {x.name} <span style={{ color: "#94a3b8", fontSize: 11 }}>({x.job || "—"})</span></span>
                  <span dir="ltr" style={{ color: "#64748b", fontSize: 11.5 }}>••••••{x.nid.slice(-4)} {exists ? "🔗" : "＋"}</span>
                </div>); })}
            </div>
            <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, margin: "10px 0" }}>🔒 يُحفظ رقم السجل المدني مشفّراً (لا يُخزَّن كاملاً) ويُستخدم فقط لدخول المعلم. 🔗 = اسم موجود سيُربط برقمه، ＋ = معلم جديد.</div>
            <div className="flex gap-2 justify-end">
              <button className="lic-btn" onClick={() => setImp(null)} disabled={busy}>إلغاء</button>
              <button className="lic-btn pri" onClick={doImport} disabled={busy || !list.length}>{busy ? "⏳ جاري الاستيراد…" : `✔ استيراد ${licToAr(list.length)} معلم`}</button>
            </div>
          </div>
        </div>); })()}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5 }}>{msg}</div>}
    </div>
  );
}


function ProgramReportPage() {

  // ── قوائم منسدلة ──
  const HIJRI_MONTHS = ["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
  const HIJRI_YEARS  = ["1446هـ","1447هـ","1448هـ","1449هـ"];
  const SEMESTERS    = ["الأول","الثاني","الثالث"];
  const PERIODS      = ["الأولى","الثانية","الثالثة"];
  const DAYS_LIST    = Array.from({length:31},(_,i)=>i+1);
  const FIELDS_LIST  = ["النشاط الطلابيّ","التوجيه والإرشاد","الرياضة المدرسية","الأمن والسلامة","التربية الإسلامية","المناهج الدراسية","التقنية والحاسب","البيئة والصحة","الفنون والثقافة","الخدمة المجتمعية","أخرى"];
  const TARGETS_LIST = ["الطلاب","الطلاب وأولياء الأمور","المعلمون","الهيئة التعليمية","الجميع","أخرى"];

  const MOTIVATIONAL_QUOTES = [
    "الإبداع لا يُورَث، بل يُصنَع بالعمل والإتقان 🌟",
    "كل برنامج تُنفِّذه هو بذرة تنمو في عقل طالب 🌱",
    "التعليم رسالة والمعلم صانع الأجيال 🏆",
    "من أثَّر في طالب واحد فقد غيَّر العالم 💡",
    "الجودة في التخطيط تعني الجودة في النتائج ✨",
    "برامجنا التعليمية هي جسور نحو المستقبل 🚀",
  ];
  const QUOTE = MOTIVATIONAL_QUOTES[new Date().getDay() % MOTIVATIONAL_QUOTES.length];

  const EMPTY = {
    acadYear:"1448هـ", semester:"الأول", period:"الأولى",
    reportTitle:"تقرير تكريم الطلاب المتفوقين في الفترة الأولى للفصل الدراسي الأول لعام 1448هـ",
    field:"النشاط الطلابيّ",
    executor:"",
    targetGroup:"الطلاب",
    execDayNum:"24", execHijriMonth:"شوال", execHijriYear:"1448هـ",
    intro:"يُعدّ تكريم الطلاب المتفوقين من أهم الوسائل التي تعزز روح المنافسة والاجتهاد بين الطلبة، حيث يعكس تقدير المجتمع التربوي للجهود المبذولة والإنجازات المحققة.",
    objectives:"• تحفيز الطلاب على الاجتهاد والسعي نحو التفوق.\n• تقدير جهود الطلاب المتفوقين وتعزيز ثقتهم بأنفسهم.\n• نشر ثقافة التميز والنجاح بين جميع الطلاب.\n• تشجيع المنافسة الإيجابية بين الطلبة.\n• إبراز النماذج المتميزة ليكونوا قدوة لغيرهم.",
    activities:"تم تنفيذ مجموعة من الأنشطة التي تهدف إلى إبراز جهود الطلاب المتفوقين والاحتفاء بإنجازاتهم، حيث شمل البرنامج حفل تكريم رسمي بحضور الهيئة التعليمية.",
    results:"من المتوقع أن يسهم هذا البرنامج في رفع مستوى الدافعية لدى الطلاب وتحفيزهم على تحقيق المزيد من النجاحات.",
    recommendations:"يوصى بالاستمرار في تنفيذ برامج تكريم الطلاب المتفوقين بشكل دوري لما لها من أثر إيجابي كبير.",
    programCoordinator:"",
    supporter:"",
    activityLeader:"", activityLeaderTitle:"رائد النشاط",
    coordinator:"",   coordinatorTitle:"منسق البرنامج",
    principal:`${SP.principalShort}`,
    witnesses:[null,null,null,null,null,null],
  };

  const [report, setReport] = useState(() => {
    try {
      const s = localStorage.getItem("prog_report_v3");
      if (!s) return EMPTY;
      const p = JSON.parse(s);
      if (!p.witnesses || p.witnesses.length < 6)
        p.witnesses = [...(p.witnesses||[]), null,null,null,null,null,null].slice(0,6);
      return p;
    } catch { return EMPTY; }
  });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [archives, setArchives] = useState(() => {
    try { return JSON.parse(localStorage.getItem("prog_report_archives_v1")||"[]"); } catch { return []; }
  });
  const [showArchives, setShowArchives] = useState(false);
  const witnessRefs = [useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];

  const upd = (k, v) => setReport(p => ({ ...p, [k]: v }));

  const saveToArchive = () => {
    const title = report.reportTitle || "تقرير بدون عنوان";
    const date  = new Date().toLocaleDateString("ar-SA");
    const entry = { id: Date.now(), title, date, report: { ...report, witnesses: report.witnesses.map(w => w ? {dataUrl:w.dataUrl||null,name:w.name||""} : null) } };
    const updated = [entry, ...archives].slice(0, 20);
    setArchives(updated);
    localStorage.setItem("prog_report_archives_v1", JSON.stringify(updated));
    DB.set("school-prog-report-archives", updated);
    alert(`✅ تم حفظ "${title}" في الأرشيف`);
  };

  const loadFromArchive = (entry) => {
    if (!confirm(`تحميل "${entry.title}"؟ ستُفقد البيانات الحالية.`)) return;
    const r = { ...entry.report };
    if (!r.witnesses || r.witnesses.length < 6)
      r.witnesses = [...(r.witnesses||[]), null,null,null,null,null,null].slice(0,6);
    setReport(r);
    setShowArchives(false);
  };

  const deleteFromArchive = (id) => {
    const updated = archives.filter(a => a.id !== id);
    setArchives(updated);
    localStorage.setItem("prog_report_archives_v1", JSON.stringify(updated));
    DB.set("school-prog-report-archives", updated);
  };

  useEffect(() => {
    setSaving(true);
    const t = setTimeout(() => {
      try {
        const toSave = { ...report, witnesses: report.witnesses.map(w => w ? {dataUrl:w.dataUrl||null,name:w.name||""} : null) };
        localStorage.setItem("prog_report_v3", JSON.stringify(toSave));
        DB.set("school-prog-report", toSave);
      } catch {}
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }, 600);
    return () => clearTimeout(t);
  }, [report]);

  const handleWitness = (idx, file) => {
    if (!file) return;
    readFileAsync(file, "dataurl").then(dataUrl => {
      const w = [...report.witnesses];
      w[idx] = { dataUrl, name: file.name };
      setReport(p => ({ ...p, witnesses: w }));
    });
  };
  const removeWitness = (idx) => {
    const w = [...report.witnesses]; w[idx] = null;
    setReport(p => ({ ...p, witnesses: w }));
  };

  const execDate = `${report.execDayNum} ${report.execHijriMonth} ${report.execHijriYear}`;

  /* ── طباعة ── */
  const printReport = () => {
    const wHtml = report.witnesses.map((w,i) =>
      w ? `<div class="sh"><img src="${w.dataUrl}"/><div class="sh-l">الشاهد رقم ${i+1}</div></div>`
        : `<div class="sh empty"><div class="sh-e">الشاهد رقم ${i+1}</div></div>`
    ).join("");
    const ft = (t) => (t||"").replace(/\n/g,"<br/>");

    printWindow(`<!DOCTYPE html>
<html dir="rtl" lang="ar"><head><meta charset="UTF-8">
<title>${report.reportTitle||"تقرير برنامج"}</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Cairo',sans-serif;background:#fff;color:#1a2035;direction:rtl;font-size:13px}
.page{max-width:800px;margin:0 auto;border:3px solid #0d3b6e}
.hdr{background:linear-gradient(135deg,#0d3b6e,#1a5276,#0d9488);color:#fff;display:flex;align-items:stretch;min-height:88px}
.hc{flex:1;padding:12px 18px;display:flex;flex-direction:column;justify-content:center}
.hc.c{flex:0 0 115px;align-items:center;border-right:1px solid rgba(255,255,255,.25);border-left:1px solid rgba(255,255,255,.25)}
.hc.r{text-align:right}.hc.l{text-align:left}
.logo{height:65px;filter:brightness(0) invert(1)}
.yr{display:grid;grid-template-columns:1fr 1fr;background:rgba(0,0,0,.2);border-top:1px solid rgba(255,255,255,.15)}
.yc{padding:5px 16px;font-size:11px;color:rgba(255,255,255,.85);font-weight:700}
.yc:first-child{border-left:1px solid rgba(255,255,255,.2)}
.tb{background:#1a2f5e;color:#fff;text-align:center;padding:12px 16px;font-size:16px;font-weight:900;border-top:4px solid #f59e0b}
.meta{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:2px solid #0d9488}
.mc{padding:7px 10px;border-left:1px solid #c7d2e8;background:#f8fafd}.mc:last-child{border-left:none}
.ml{font-size:9px;color:#0d9488;font-weight:700;margin-bottom:3px}.mv{font-size:12px;font-weight:700;color:#1a2035}
.secs{padding:12px 14px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.full{grid-column:1/-1}
.sec{border:1.5px solid #c7d2e8;border-radius:8px;overflow:hidden}
.sh2{background:linear-gradient(135deg,#1a2f5e,#1d4ed8);color:#fff;padding:6px 12px;font-size:12px;font-weight:900;display:flex;align-items:center;gap:5px}
.sb{padding:10px 12px;font-size:12.5px;line-height:1.8;min-height:70px;color:#1e293b;white-space:pre-wrap}
.sigs{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:2px solid #0d3b6e;margin:0 14px 14px}
.sg{text-align:center;padding:14px 8px 6px;border-left:1px solid #c7d2e8}
.sg:first-child{border-left:none}
.sg-r{font-size:10px;color:#64748b;margin-bottom:6px}.sg-n{font-size:12px;font-weight:900;color:#1a2035;border-top:1.5px dashed #0d9488;padding-top:8px;margin-top:8px}
.sg-box{height:40px;border:1.5px dashed #c7d2e8;border-radius:6px;margin:4px 0;background:#fafbff}
.quote-bar{background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;text-align:center;padding:7px 14px;font-size:12px;font-weight:900;border-bottom:2px solid #0d3b6e}
.wp{page-break-before:always;padding:0}
.wt{background:linear-gradient(135deg,#1a2f5e,#0d9488);color:#fff;text-align:center;padding:11px;font-size:15px;font-weight:900}
.wg{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:14px}
.sh{border:2px solid #0d3b6e;border-radius:10px;overflow:hidden;text-align:center}
.sh img{width:100%;height:200px;object-fit:cover;display:block}
.sh-l{background:#0d3b6e;color:#fff;font-size:11px;font-weight:700;padding:5px}
.sh.empty{min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f8fafd}
.sh-e{color:#94a3b8;font-size:12px}
.ft{background:#0d1b2e;color:rgba(255,255,255,.5);text-align:center;padding:7px;font-size:10px}
@media print{@page{size:A4;margin:10mm}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}.wp{page-break-before:always}}
</style></head><body>
<div class="page">
  <div class="hdr">
    <div class="hc r"><div style="font-size:11px;opacity:.8">المملكة العربية السعودية</div><div style="font-size:14px;font-weight:900">وزارة التعليم</div><div style="font-size:11px;opacity:.8">إدارة تعليم ${SP.city}</div></div>
    <div class="hc c"><img src="${LOGO_URL}" class="logo"/></div>
    <div class="hc l"><div style="font-size:11px;opacity:.8">${SP.name}</div><div style="font-size:13px;font-weight:900">العام الدراسي ${report.acadYear}</div><div style="font-size:11px;opacity:.8">الفصل الدراسي ${report.semester}</div></div>
  </div>
  <div class="quote-bar">✨ ${report.motivationalQuote || QUOTE}</div>
  <div class="yr"><div class="yc">العام الدراسي ${report.acadYear}</div><div class="yc">الفصل الدراسي ${report.semester}</div></div>
  <div class="tb">${report.reportTitle}</div>
  <div class="meta">
    <div class="mc"><div class="ml">المجال</div><div class="mv">${report.field}</div></div>
    <div class="mc"><div class="ml">المنفذ</div><div class="mv">${report.executor}</div></div>
    <div class="mc"><div class="ml">الفئة المستهدفة</div><div class="mv">${report.targetGroup}</div></div>
    <div class="mc"><div class="ml">تاريخ التنفيذ</div><div class="mv">${execDate}</div></div>
  </div>
  <div class="secs">
    <div class="sec full"><div class="sh2">📝 المقدمة</div><div class="sb">${ft(report.intro)}</div></div>
    <div class="sec"><div class="sh2">🎯 الأهداف</div><div class="sb">${ft(report.objectives)}</div></div>
    <div class="sec"><div class="sh2">⚡ الأنشطة المنفذة</div><div class="sb">${ft(report.activities)}</div></div>
    <div class="sec"><div class="sh2">✅ النتائج المتوقعة</div><div class="sb">${ft(report.results)}</div></div>
    <div class="sec"><div class="sh2">💡 التوصيات</div><div class="sb">${ft(report.recommendations)}</div></div>
  </div>
  <div class="sigs">
    <div class="sg"><div class="sg-r">منسق البرنامج / اسم المعلم</div><div class="sg-box"></div><div class="sg-n">${report.programCoordinator||"................................"}</div></div>
    <div class="sg"><div class="sg-r">المساند / اسم المعلم</div><div class="sg-box"></div><div class="sg-n">${report.supporter||"................................"}</div></div>
    <div class="sg"><div class="sg-r">${report.activityLeaderTitle} / اسم المعلم</div><div class="sg-box"></div><div class="sg-n">${report.activityLeader||"................................"}</div></div>
  </div>
  <div class="sigs" style="border-top:none;margin-top:-2px">
    <div class="sg"><div class="sg-r">${report.coordinatorTitle} / اسم المعلم</div><div class="sg-box"></div><div class="sg-n">${report.coordinator||"................................"}</div></div>
    <div class="sg" style="grid-column:2/4">
      <div class="sg-r">مدير المدرسة / التوقيع والختم</div>
      <div style="border:2px dashed #0d9488;border-radius:10px;min-height:60px;margin:8px auto;width:80%;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:11px">التوقيع والختم</div>
      <div class="sg-n">${report.principal||"................................"}</div>
    </div>
  </div>
  <div class="ft">www.edu-forms.com — موقع نماذج تعليمية • صفحة 1 من 2</div>
</div>
<div class="page wp">
  <div class="hdr">
    <div class="hc r"><div style="font-size:11px;opacity:.8">المملكة العربية السعودية</div><div style="font-size:14px;font-weight:900">وزارة التعليم</div><div style="font-size:11px;opacity:.8">إدارة تعليم ${SP.city}</div></div>
    <div class="hc c"><img src="${LOGO_URL}" class="logo"/></div>
    <div class="hc l"><div style="font-size:11px;opacity:.8">${SP.name}</div><div style="font-size:13px;font-weight:900">العام الدراسي ${report.acadYear}</div></div>
  </div>
  <div class="wt">شواهد ${report.reportTitle}</div>
  <div class="wg">${wHtml}</div>
  <div class="ft">www.edu-forms.com — موقع نماذج تعليمية • صفحة 2 من 2</div>
</div>
<script>window.onload=()=>window.print();</script>
</body></html>`);
  };

  /* ── مكوّن حقل نصي ── */
  const TF = ({ label, field, ph, rows, icon }) => (
    <div className="space-y-1">
      <label className="text-xs font-black flex items-center gap-1" style={{color:"#1d4ed8"}}>
        {icon && <span>{icon}</span>}{label}
      </label>
      {rows ? (
        <textarea value={report[field]||""} onChange={e=>upd(field,e.target.value)}
          rows={rows} placeholder={ph}
          className="w-full border-2 rounded-xl px-3 py-2 text-sm focus:outline-none resize-none leading-relaxed"
          style={{borderColor:"#c7d2e8",fontFamily:"Cairo,sans-serif"}} />
      ) : (
        <input value={report[field]||""} onChange={e=>upd(field,e.target.value)}
          placeholder={ph}
          className="w-full border-2 rounded-xl px-3 py-2 text-sm focus:outline-none"
          style={{borderColor:"#c7d2e8"}} />
      )}
    </div>
  );

  /* ── بطاقة شاهد ── */
  const WitnessCard = ({ idx }) => {
    const w = report.witnesses[idx];
    return (
      <div className="rounded-2xl overflow-hidden border-2"
        style={{borderColor:w?"#0d3b6e":"#d1d5db",minHeight:165}}>
        {w ? (
          <>
            <img src={w.dataUrl} alt={`شاهد ${idx+1}`}
              className="w-full object-cover" style={{height:140}} />
            <div className="flex items-center justify-between px-3 py-1.5"
              style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)"}}>
              <span className="text-white text-xs font-black">الشاهد رقم {idx+1}</span>
              <button onClick={()=>removeWitness(idx)}
                className="text-white/70 hover:text-red-300 text-xs font-bold px-2 py-0.5 rounded-lg bg-white/10">
                🗑️
              </button>
            </div>
          </>
        ) : (
          <label className="flex flex-col items-center justify-center h-full cursor-pointer hover:bg-blue-50 transition-all"
            style={{minHeight:165}}>
            <div className="text-3xl mb-1.5">📷</div>
            <div className="text-xs font-black" style={{color:"#1d4ed8"}}>الشاهد رقم {idx+1}</div>
            <div className="text-xs text-gray-400 mt-0.5">اضغط لإضافة صورة</div>
            <input type="file" accept="image/*" className="hidden" ref={witnessRefs[idx]}
              onChange={e=>{const f=e.target.files?.[0];if(f)handleWitness(idx,f);e.target.value="";}} />
          </label>
        )}
      </div>
    );
  };

  return (
    <div dir="rtl" className="max-w-4xl mx-auto space-y-5 pb-10" style={{fontFamily:"'Cairo',sans-serif"}}>
      <style>{`
        .rpt-hdr{background:linear-gradient(135deg,#0d3b6e,#1d4ed8);color:#fff;padding:10px 16px;border-radius:12px 12px 0 0;font-weight:900;font-size:14px;display:flex;align-items:center;gap:8px;}
        .rpt-card{border:2px solid #c7d2e8;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 2px 12px rgba(13,59,110,.07);}
        select.rpt-sel{border:2px solid #c7d2e8;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:700;font-family:'Cairo',sans-serif;outline:none;background:#fff;color:#1a2035;width:100%;}
        select.rpt-sel:focus{border-color:#1d4ed8;}
        textarea:focus,input[type=text]:focus{border-color:#1d4ed8!important;box-shadow:0 0 0 3px rgba(29,78,216,.1);}
      `}</style>

      {/* ── عبارة محفزة ── */}
      <div className="rounded-2xl px-5 py-3 text-center shadow-lg flex items-center justify-center gap-3"
        style={{background:"linear-gradient(135deg,#f59e0b,#d97706,#b45309)"}}>
        <span className="text-xl shrink-0">✨</span>
        <input
          value={report.motivationalQuote !== undefined ? report.motivationalQuote : QUOTE}
          onChange={e => upd("motivationalQuote", e.target.value)}
          className="flex-1 bg-transparent text-white placeholder-white/60 text-center font-black text-sm focus:outline-none border-b border-white/40 pb-0.5"
          placeholder="اكتب عبارة محفزة..."
          style={{fontFamily:"'Cairo',sans-serif"}}
        />
        <button onClick={() => upd("motivationalQuote", MOTIVATIONAL_QUOTES[Math.floor(Math.random()*MOTIVATIONAL_QUOTES.length)])}
          title="عبارة عشوائية"
          className="text-white/80 hover:text-white text-lg shrink-0 transition-all">🔀</button>
      </div>

      {/* ── ترويسة ── */}
      <div className="rounded-2xl overflow-hidden shadow-2xl text-white"
        style={{background:"linear-gradient(135deg,#0d3b6e 0%,#1a5276 50%,#0d9488 100%)"}}>
        <div className="flex items-stretch" style={{minHeight:88}}>
          <div className="flex-1 flex flex-col justify-center text-right px-5 py-3 border-l border-white/20">
            <div className="text-xs opacity-70">المملكة العربية السعودية</div>
            <div className="font-black text-base">وزارة التعليم</div>
            <div className="text-xs opacity-70 mt-1">إدارة تعليم — جدة</div>
          </div>
          <div className="flex items-center justify-center px-5 gap-3">
            <div style={{width:"1.5px",height:60,background:"rgba(255,255,255,.3)",borderRadius:2}}/>
            <img src={LOGO_URL} alt="" className="h-16 w-auto" style={{filter:"brightness(0) invert(1)"}} />
            <div style={{width:"1.5px",height:60,background:"rgba(255,255,255,.3)",borderRadius:2}}/>
          </div>
          <div className="flex-1 flex flex-col justify-center text-left px-5 py-3">
            <div className="font-black text-sm">{SP.name}</div>
            <div className="flex gap-2 mt-2">
              <select value={report.acadYear} onChange={e=>upd("acadYear",e.target.value)}
                className="bg-white/15 rounded-lg px-2 py-0.5 text-white text-xs font-bold focus:outline-none border border-white/30">
                {HIJRI_YEARS.map(y=><option key={y} value={y}>{y}</option>)}
              </select>
              <select value={report.semester} onChange={e=>upd("semester",e.target.value)}
                className="bg-white/15 rounded-lg px-2 py-0.5 text-white text-xs font-bold focus:outline-none border border-white/30">
                {SEMESTERS.map(s=><option key={s} value={s}>الفصل {s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="px-5 py-3" style={{background:"rgba(0,0,0,.32)"}}>
          <input value={report.reportTitle||""} onChange={e=>upd("reportTitle",e.target.value)}
            className="w-full bg-transparent border-b-2 border-white/50 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 font-black text-base py-1 text-center"
            placeholder="اكتب عنوان التقرير هنا..." />
        </div>
      </div>

      {/* ── بيانات التنفيذ ── */}
      <div className="rpt-card">
        <div className="rpt-hdr">📋 بيانات التنفيذ</div>
        <div className="p-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {/* المجال */}
          <div>
            <label className="text-xs font-black text-gray-600 mb-1.5 block">المجال</label>
            <select value={report.field||""} onChange={e=>upd("field",e.target.value)} className="rpt-sel">
              {FIELDS_LIST.map(f=><option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          {/* المنفذ */}
          <div>
            <label className="text-xs font-black text-gray-600 mb-1.5 block">المنفذ</label>
            <input value={report.executor||""} onChange={e=>upd("executor",e.target.value)}
              placeholder="اسم المنفذ..."
              className="w-full border-2 rounded-xl px-3 py-2 text-sm focus:outline-none"
              style={{borderColor:"#c7d2e8"}} />
          </div>
          {/* الفئة المستهدفة */}
          <div>
            <label className="text-xs font-black text-gray-600 mb-1.5 block">الفئة المستهدفة</label>
            <select value={report.targetGroup||""} onChange={e=>upd("targetGroup",e.target.value)} className="rpt-sel">
              {TARGETS_LIST.map(t=><option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          {/* تاريخ التنفيذ */}
          <div>
            <label className="text-xs font-black text-gray-600 mb-1.5 block">تاريخ التنفيذ</label>
            <div className="flex gap-1">
              <select value={report.execDayNum||"1"} onChange={e=>upd("execDayNum",e.target.value)}
                className="rpt-sel" style={{flex:"0 0 52px"}}>
                {DAYS_LIST.map(d=><option key={d} value={d}>{d}</option>)}
              </select>
              <select value={report.execHijriMonth||"محرم"} onChange={e=>upd("execHijriMonth",e.target.value)}
                className="rpt-sel">
                {HIJRI_MONTHS.map(m=><option key={m} value={m}>{m}</option>)}
              </select>
              <select value={report.execHijriYear||"1448هـ"} onChange={e=>upd("execHijriYear",e.target.value)}
                className="rpt-sel" style={{flex:"0 0 68px"}}>
                {HIJRI_YEARS.map(y=><option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── المقدمة ── */}
      <div className="rpt-card">
        <div className="rpt-hdr">📝 المقدمة</div>
        <div className="p-4"><TF field="intro" ph="اكتب المقدمة هنا..." rows={4} /></div>
      </div>

      {/* ── الأهداف والأنشطة ── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rpt-card">
          <div className="rpt-hdr">🎯 الأهداف</div>
          <div className="p-4"><TF field="objectives" ph="اكتب الأهداف..." rows={6} /></div>
        </div>
        <div className="rpt-card">
          <div className="rpt-hdr">⚡ الأنشطة المنفذة</div>
          <div className="p-4"><TF field="activities" ph="اكتب الأنشطة..." rows={6} /></div>
        </div>
        <div className="rpt-card">
          <div className="rpt-hdr">✅ النتائج المتوقعة</div>
          <div className="p-4"><TF field="results" ph="اكتب النتائج..." rows={6} /></div>
        </div>
        <div className="rpt-card">
          <div className="rpt-hdr">💡 التوصيات</div>
          <div className="p-4"><TF field="recommendations" ph="اكتب التوصيات..." rows={6} /></div>
        </div>
      </div>

      {/* ── التوقيعات ── */}
      <div className="rpt-card">
        <div className="rpt-hdr">✍️ التوقيعات</div>
        <div className="p-4 space-y-4">
          {/* الصف الأول: منسق البرنامج، المساند، رائد النشاط */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {label:"منسق البرنامج", nameF:"programCoordinator", roleF:null},
              {label:"المساند",        nameF:"supporter",          roleF:null},
              {label:"رائد النشاط",   nameF:"activityLeader",     roleF:"activityLeaderTitle"},
            ].map((sig,i)=>(
              <div key={i} className="text-center p-3 rounded-xl border-2 space-y-2" style={{borderColor:"#c7d2e8"}}>
                {sig.roleF ? (
                  <input value={report[sig.roleF]||""} onChange={e=>upd(sig.roleF,e.target.value)}
                    className="w-full text-center text-xs font-black border rounded-lg px-2 py-1 focus:outline-none"
                    style={{color:"#64748b",borderColor:"#e2e8f0"}} placeholder={sig.label} />
                ) : (
                  <div className="text-xs font-black py-1" style={{color:"#64748b"}}>{sig.label}</div>
                )}
                {/* صندوق التوقيع */}
                <div className="border-2 border-dashed rounded-xl mx-1" style={{borderColor:"#c7d2e8",minHeight:44,background:"#fafbff"}}></div>
                <input value={report[sig.nameF]||""} onChange={e=>upd(sig.nameF,e.target.value)}
                  className="w-full text-center font-black text-sm border-b-2 focus:outline-none bg-transparent"
                  style={{borderColor:"#0d9488",color:"#0d3b6e"}} placeholder="الاسم" />
              </div>
            ))}
          </div>

          {/* الصف الثاني: منسق (coordinatorTitle)، مدير المدرسة + ختم */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-xl border-2 space-y-2" style={{borderColor:"#c7d2e8"}}>
              <input value={report.coordinatorTitle||""} onChange={e=>upd("coordinatorTitle",e.target.value)}
                className="w-full text-center text-xs font-black border rounded-lg px-2 py-1 focus:outline-none"
                style={{color:"#64748b",borderColor:"#e2e8f0"}} placeholder="منسق البرنامج" />
              <div className="border-2 border-dashed rounded-xl mx-1" style={{borderColor:"#c7d2e8",minHeight:44,background:"#fafbff"}}></div>
              <input value={report.coordinator||""} onChange={e=>upd("coordinator",e.target.value)}
                className="w-full text-center font-black text-sm border-b-2 focus:outline-none bg-transparent"
                style={{borderColor:"#0d9488",color:"#0d3b6e"}} placeholder="الاسم" />
            </div>

            {/* مدير المدرسة + التوقيع والختم — يأخذ خانتين */}
            <div className="col-span-2 text-center p-3 rounded-xl border-2 space-y-2"
              style={{borderColor:"#0d3b6e",background:"#f8fbff"}}>
              <div className="text-xs font-black" style={{color:"#0d3b6e"}}>مدير المدرسة — التوقيع والختم</div>
              <div className="border-2 border-dashed rounded-xl mx-auto" style={{borderColor:"#0d9488",minHeight:60,maxWidth:260,background:"#fff",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span className="text-xs text-gray-300 font-bold">التوقيع والختم</span>
              </div>
              <input value={report.principal||""} onChange={e=>upd("principal",e.target.value)}
                className="w-full text-center font-black text-sm border-b-2 focus:outline-none bg-transparent"
                style={{borderColor:"#0d3b6e",color:"#0d3b6e"}} placeholder="اسم مدير المدرسة" />
            </div>
          </div>
        </div>
      </div>

      {/* ── الشواهد 6 صور ── */}
      <div className="rpt-card">
        <div className="rpt-hdr">📸 شواهد التقرير (6 صور)</div>
        <div className="p-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {[0,1,2,3,4,5].map(i=><WitnessCard key={i} idx={i} />)}
        </div>
      </div>

      {/* ── أرشيف التقارير ── */}
      {showArchives && (
        <div className="rpt-card">
          <div className="rpt-hdr" style={{background:"linear-gradient(135deg,#7c3aed,#4f46e5)"}}>
            🗂️ أرشيف التقارير المحفوظة
            <button onClick={()=>setShowArchives(false)} className="mr-auto text-white/70 hover:text-white text-base">✕</button>
          </div>
          <div className="p-4">
            {archives.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-2">📭</div>
                <div className="font-bold text-sm">لا يوجد تقارير محفوظة بعد</div>
              </div>
            ) : (
              <div className="space-y-2">
                {archives.map(entry => (
                  <div key={entry.id} className="flex items-center gap-3 p-3 rounded-xl border-2 hover:border-purple-300 transition-all"
                    style={{borderColor:"#e2e8f0",background:"#fafbff"}}>
                    <div className="text-2xl">📄</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm truncate" style={{color:"#1a2035"}}>{entry.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">📅 {entry.date}</div>
                    </div>
                    <button onClick={()=>loadFromArchive(entry)}
                      className="px-3 py-1.5 rounded-lg text-xs font-black text-white"
                      style={{background:"linear-gradient(135deg,#1d4ed8,#0d9488)"}}>
                      📂 تحميل
                    </button>
                    <button onClick={()=>{ if(confirm("حذف هذا التقرير؟")) deleteFromArchive(entry.id); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-black text-white bg-red-500 hover:bg-red-600">
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── شريط التحكم ── */}
      <div className="flex gap-3 flex-wrap justify-between items-center rounded-2xl p-4 shadow-lg text-white"
        style={{background:"linear-gradient(135deg,#0d3b6e,#0d9488)"}}>
        <div className="flex items-center gap-2 text-sm font-black">
          {saving ? <><span className="animate-pulse">💾</span><span>يحفظ…</span></>
                  : saved  ? <><span className="text-green-300">✅</span><span>تم الحفظ</span></>
                           : <><span>☁️</span><span className="opacity-60">يحفظ تلقائياً</span></>}
        </div>
        <div className="flex gap-3 flex-wrap">
          <button onClick={()=>setShowArchives(v=>!v)}
            className="px-4 py-2.5 rounded-xl font-black text-sm border border-white/30 hover:bg-white/10 flex items-center gap-1.5"
            style={{background: showArchives ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.1)"}}>
            🗂️ الأرشيف {archives.length > 0 && <span className="bg-amber-400 text-gray-900 text-xs font-black px-1.5 py-0.5 rounded-full">{archives.length}</span>}
          </button>
          <button onClick={saveToArchive}
            className="px-5 py-2.5 rounded-xl font-black text-sm flex items-center gap-1.5 shadow-lg"
            style={{background:"linear-gradient(135deg,#7c3aed,#4f46e5)",color:"#fff"}}>
            📥 حفظ في الأرشيف
          </button>
          <button onClick={()=>{ if(confirm("إعادة تعيين جميع البيانات؟")) setReport(EMPTY); }}
            className="px-5 py-2.5 rounded-xl font-black text-sm text-white/80 border border-white/30 hover:bg-white/10">
            🔄 إعادة تعيين
          </button>
          <button onClick={printReport}
            className="px-6 py-2.5 rounded-xl font-black text-sm shadow-lg"
            style={{background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#fff"}}>
            🖨️ طباعة / PDF
          </button>
        </div>
      </div>
    </div>
  );
}


function PtInboxStrip({ onOpen }) {
  const [L, setL] = useState([]); const prev = useRef(-1);
  useEffect(() => { let a = true;
    const f = async () => { let last = 0; try { last = +sessionStorage.getItem("pt-sync") || 0; } catch {} if (Date.now() - last > 6e5) await ptIdxSync();
      const d = ptVals(await maGet(PT_IDX)).filter(x => x && x.k).sort((x, y) => (y.at || 0) - (x.at || 0)); if (!a) return;
      if (prev.current >= 0 && d.length > prev.current && d[0]) atNotify("📝 أولياء الأمور", `${d[0].k === "exc" ? "عذر جديد" : "ملاحظة جديدة"}: ${d[0].sname} — ${d[0].ck ? maClassName(d[0].ck) : ""}`); prev.current = d.length; setL(d); };
    f(); const t = setInterval(f, 45000); const v = () => { if (document.visibilityState === "visible") f(); }; document.addEventListener("visibilitychange", v);
    return () => { a = false; clearInterval(t); document.removeEventListener("visibilitychange", v); }; }, []);
  if (!L.length) return <button type="button" onClick={onOpen} dir="rtl" style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", display: "flex", alignItems: "center", gap: 10, borderRadius: 16, padding: "8px 14px", background: "#fff", border: "1.5px solid #e0e7ff", color: "#3730a3", fontFamily: "inherit" }}>
    <span style={{ width: 34, height: 34, borderRadius: 11, display: "grid", placeItems: "center", background: "#eef2ff", flex: "none" }}><GdIco n="mail" s={18} /></span>
    <b style={{ fontSize: 13.5, flex: 1 }}>أعذار وملاحظات أولياء الأمور — لا يوجد ما ينتظر الرد</b>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 900, color: "#15803d" }}><i style={{ width: 7, height: 7, borderRadius: 9, background: "#22c55e", display: "inline-block" }} />محدّث</span></button>;
  const ex = L.filter(x => x.k === "exc").length, nt = L.length - ex;
  return <button type="button" onClick={onOpen} dir="rtl" style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", display: "flex", alignItems: "center", gap: 12, borderRadius: 18, padding: "10px 14px", color: "#fff", background: "linear-gradient(135deg,#1e3a8a,#4338ca 55%,#7c3aed)", boxShadow: "0 14px 30px -20px rgba(67,56,202,.9)", fontFamily: "inherit" }}>
    <span style={{ position: "relative", width: 42, height: 42, flex: "none", borderRadius: 13, display: "grid", placeItems: "center", background: "rgba(255,255,255,.16)" }}><GdIco n="mail" s={22} /><b style={{ position: "absolute", top: -6, left: -6, minWidth: 22, height: 22, borderRadius: 99, background: "#ef4444", display: "grid", placeItems: "center", fontSize: 12, padding: "0 5px", boxShadow: "0 0 0 2px #fff" }}>{maAr(L.length)}</b></span>
    <span style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 14.5, display: "block" }}>{ex ? `${maAr(ex)} عذر` : ""}{ex && nt ? " و" : ""}{nt ? `${maAr(nt)} ملاحظة` : ""} من أولياء الأمور بانتظار الرد</b>
      <span style={{ fontSize: 12.5, fontWeight: 800, opacity: .92, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{L.slice(0, 3).map(x => `${String(x.sname || "").split(" ").slice(0, 2).join(" ")} (${x.ck ? maClassName(x.ck) : "—"})`).join(" • ")}{L.length > 3 ? " …" : ""}</span></span>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 900, background: "rgba(255,255,255,.16)", borderRadius: 99, padding: "4px 10px", whiteSpace: "nowrap" }}><i style={{ width: 7, height: 7, borderRadius: 9, background: "#4ade80", display: "inline-block", boxShadow: "0 0 0 3px rgba(74,222,128,.3)" }} />محدّث</span>
  </button>;
}


function BoldVisitorBadge({ pageKey }) {
  const [count, setCount] = React.useState(null);
  React.useEffect(() => {
    const key = `school-visitor-${pageKey}`;
    DB.get(key, 0).then(c => {
      const n = (c || 0) + 1;
      setCount(n);
      DB.set(key, n);
    });
  }, [pageKey]);
  if (count === null) return null;
  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:8,
      background:"linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.10))",
      backdropFilter:"blur(8px)",
      border:"1.5px solid rgba(255,255,255,.35)",
      borderRadius:40, padding:"6px 18px",
      boxShadow:"0 4px 16px rgba(0,0,0,.12)"
    }}>
      <span style={{fontSize:18}}>👁️</span>
      <div style={{textAlign:"right"}}>
        <div style={{fontWeight:900, fontSize:20, color:"#fff", lineHeight:1,
          textShadow:"0 1px 4px rgba(0,0,0,.2)"}}>
          {count.toLocaleString("ar-SA-u-nu-latn")}
        </div>
        <div style={{fontSize:10, color:"rgba(255,255,255,.85)", fontWeight:700, marginTop:1}}>زيارة</div>
      </div>
    </div>
  );
}

function PublicAnnouncementsPage({ announcements, siteFont, onLogin, onTeacherProfile, onTeacherPortal, onParentPortal, onStudentRaffle, onSuggestions }) {
  const cIcons = { "تعاميم": "📜", "إعلانات": "📢", "تدريب": "🎓", "اجتماعات": "🤝" };
  const priorityColor = { "عاجل": "bg-red-100 text-red-700", "مهم": "bg-amber-100 text-amber-700", "عادي": "bg-gray-100 text-gray-600" };
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const pinned = announcements.filter(a => a.pinned);
  const rest = announcements.filter(a => !a.pinned);
  const all = [...pinned, ...rest];
  return (
    <div dir="rtl" className="min-h-screen p-4" style={{ fontFamily: siteFont, background: "linear-gradient(135deg, #0d9488 0%, #065f46 50%, #064e3b 100%)" }}>
      <div className="w-full">
        {/* رأس الصفحة */}
        <div className="flex items-center justify-between mb-6 pt-4">
          <div className="text-center flex-1">
            <div className="text-4xl mb-1">🏫</div>
            <h1 className="text-lg font-black text-white">{SP.name}</h1>
            <p className="text-white opacity-70 text-xs">بوابة الإعلانات المدرسية</p>
            <div className="mt-3 flex justify-center"><BoldVisitorBadge pageKey="announcements" /></div>
          </div>
          <button onClick={() => setShowLogin(!showLogin)}
            className="shrink-0 px-4 py-2 rounded-xl bg-white bg-opacity-20 text-white font-bold text-sm hover:bg-opacity-30 transition-all border border-white border-opacity-30">
            {showLogin ? "✕ إغلاق" : "🔐 دخول الإدارة"}
          </button>
        </div>

        {/* نموذج الدخول — يظهر عند الضغط */}
        {showLogin && (
          <div className="bg-white rounded-2xl p-5 shadow-2xl mb-5">
            <h2 className="font-black text-gray-800 text-center mb-4">تسجيل الدخول</h2>
            <div className="space-y-3">
              <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                placeholder="اسم المستخدم"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm" />
              <div className="relative">
                <input type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="كلمة المرور"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm"
                  onKeyDown={e => { if (e.key === "Enter") { const u = DEFAULT_USERS.find(u => u.username === username && u.password === password); if (u) { onLogin(u); } else setError("بيانات غير صحيحة"); }}} />
                <button onClick={() => setShowPass(!showPass)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{showPass ? "🙈" : "👁️"}</button>
              </div>
              {error && <div className="bg-red-50 text-red-600 text-xs font-bold p-2 rounded-xl text-center">{error}</div>}
              <button onClick={() => { const u = DEFAULT_USERS.find(u => u.username === username && u.password === password); if (u) { onLogin(u); } else setError("بيانات غير صحيحة"); }}
                className="w-full py-3 rounded-xl bg-gradient-to-l from-teal-500 to-emerald-600 text-white font-bold hover:shadow-lg transition-all text-sm">
                دخول — الإدارة
              </button>
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <button onClick={onTeacherProfile} className="w-full py-3 rounded-xl font-black text-white text-sm shadow-lg" style={{background:"linear-gradient(135deg,#1e3a5f,#1d4ed8)"}}>
                  👨‍🏫 بوابة المعلم — ملف + تقييم + تحليل
                </button>
                <button onClick={onTeacherPortal} className="w-full py-2 rounded-xl font-bold text-white/80 text-xs border border-white/20" style={{background:"rgba(255,255,255,0.08)"}}>
                  📊 التقويم الذاتي المباشر
                </button>
                <button onClick={onParentPortal} className="w-full py-2.5 rounded-xl font-bold text-white text-sm bg-gradient-to-l from-blue-500 to-indigo-600">
                  👨‍👦 بوابة أولياء الأمور
                </button>
                <button onClick={onStudentRaffle} className="w-full py-2.5 rounded-xl font-bold text-white text-sm" style={{background:"linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)"}}>
                  🎰 سحب الجوائز
                </button>
                <button onClick={onSuggestions} className="w-full py-2.5 rounded-xl font-bold text-white text-sm" style={{background:"linear-gradient(135deg,#064e3b,#0d9488)"}}>
                  💬 آراء ومقترحات
                </button>
              </div>
            </div>
          </div>
        )}

        {/* زر آراء ومقترحات - مرئي دائماً */}
        <button onClick={onSuggestions}
          className="w-full mb-4 py-4 rounded-2xl font-black text-white text-base shadow-xl flex items-center justify-center gap-3 hover:shadow-2xl transition-all"
          style={{background:"linear-gradient(135deg,#064e3b,#059669,#0d9488)"}}>
          <span className="text-2xl">💬</span>
          <div className="text-right">
            <div>آراء ومقترحات</div>
            <div className="text-xs opacity-75 font-normal">شاركنا رأيك — اقتراح، شكوى، أو ملاحظة</div>
          </div>
        </button>

        {/* الإعلانات — العرض الإبداعي */}
        <div style={{marginBottom:8,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <h2 className="text-white font-black text-base">📢 آخر الإعلانات</h2>
          <div style={{fontSize:11,color:"rgba(255,255,255,.6)",fontWeight:700}}>{all.length} إعلان</div>
        </div>
        <div className="mb-6">
          <CreativeAnnouncementsView announcements={all} />
        </div>
      </div>
    </div>
  );
}


function PushAdmin({ by = "الإدارة" }) {
  const [rc, setRc] = useState(null);
  const [D, setD] = useState(null); const [log, setLog] = useState({}); const [f, setF] = useState({ t: "", b: "", to: "staff", ck: "", who: "" }); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const load = async () => { const [d, l, c] = await Promise.all([maGet(PUSH_NODE), maGet(`${PUSH_LOG}/${maKey(new Date())}`), maGet("school-push-cfg")]); setD(ptObj(d)); setLog(ptObj(l)); setRc({ morning: true, duty: true, sub: true, lead: 15, mornAt: "06:05", ...ptObj(c) }); };
  const saveRc = async o => { const n = { ...rc, ...o }; setRc(n); await maPut("school-push-cfg", n); };
  useEffect(() => { load(); }, []);
  if (!D) return <div className="p-10 text-center font-bold text-gray-400">⏳</div>;
  const devs = Object.entries(D).flatMap(([uid, x]) => Object.values(ptObj(x)).filter(v => v && v.sub).map(v => ({ uid, ...v })));
  const people = {}; devs.forEach(d => { people[d.uid] = people[d.uid] || d; });
  const P = Object.values(people); const cnt = r => P.filter(p => p.r === r).length;
  const cks = [...new Set(P.filter(p => p.r === "s" && p.ck).map(p => p.ck))].sort();
  const send = async () => { if (!f.t.trim()) { setMsg("⚠️ اكتب عنوان الإشعار"); return; }
    const to = f.to === "all" ? { all: 1 } : f.to === "staff" ? { roles: ["t", "a"] } : f.to === "t" ? { roles: ["t"] } : f.to === "a" ? { roles: ["a"] } : f.to === "s" ? { roles: ["s"] } : f.to === "ck" ? { cls: [f.ck] } : { uids: [f.who] };
    if ((f.to === "ck" && !f.ck) || (f.to === "one" && !f.who)) { setMsg("⚠️ اختر الفصل أو الشخص"); return; }
    setBusy(true); const r = await pushSend({ to, title: f.t.trim(), body: f.b.trim(), url: f.to === "s" || f.to === "ck" ? "/#marji" : "/#" + (f.to === "a" ? "staff" : "teacher"), by, urgent: 1 }); setBusy(false);
    setMsg(r && r.ok ? `✅ أُرسل إلى ${maAr(r.sent)} جهازًا${r.matched > r.sent ? ` (تعذّر ${maAr(r.matched - r.sent)})` : ""}` : r && r.code === "nokey" ? "⚠️ أضف المفتاح VAPID_PRIVATE_KEY في Vercel ثم أعد النشر" : "⚠️ " + ((r && r.msg) || "تعذّر الإرسال")); if (r && r.ok) { setF({ ...f, t: "", b: "" }); load(); } };
  const L = Object.values(log).sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return <div className="grid gap-3" dir="rtl">
    <div className="pt-kpis">{[["#1e3a8a", P.length, "مشتركون (أشخاص)"], ["#0f766e", cnt("t"), "معلمون"], ["#7c3aed", cnt("a"), "إداريون"], ["#c2410c", cnt("s"), "طلاب"], ["#475569", devs.length, "أجهزة"]].map(([c, v, l]) => <div key={l} className="pt-kpi" style={{ "--c": c, cursor: "default" }}><b>{maAr(v)}</b><small>{l}</small></div>)}</div>
    <div className="ma-card p-4 grid gap-2">
      <b style={{ fontSize: 16 }}>📣 إرسال إشعار الآن</b>
      <div className="flex gap-1 flex-wrap">{[["staff", "كل المعلمين والإداريين"], ["t", "المعلمون"], ["a", "الإداريون"], ["s", "كل الطلاب"], ["ck", "فصل"], ["one", "شخص"], ["all", "الجميع"]].map(([k, l]) => <button key={k} className={`ma-btn ${f.to === k ? "pri" : ""}`} style={{ height: 34 }} onClick={() => setF({ ...f, to: k })}>{l}</button>)}</div>
      {f.to === "ck" && <select className="ma-inp" value={f.ck} onChange={e => setF({ ...f, ck: e.target.value })}><option value="">اختر الفصل…</option>{cks.map(c => <option key={c} value={c}>{maClassName(c)}</option>)}</select>}
      {f.to === "one" && <select className="ma-inp" value={f.who} onChange={e => setF({ ...f, who: e.target.value })}><option value="">اختر الشخص…</option>{P.sort((a, b) => a.n.localeCompare(b.n, "ar")).map(p => <option key={p.uid} value={p.uid}>{p.n} — {p.r === "s" ? "طالب" : p.r === "a" ? "إداري" : "معلم"}</option>)}</select>}
      <input className="ma-inp" maxLength={80} value={f.t} onChange={e => setF({ ...f, t: e.target.value })} placeholder="عنوان الإشعار (مثال: اجتماع طارئ بعد الحصة السادسة)" />
      <textarea className="ma-inp" rows={2} style={{ height: "auto" }} maxLength={180} value={f.b} onChange={e => setF({ ...f, b: e.target.value })} placeholder="تفاصيل قصيرة (اختياري)" />
      <button className="ma-btn pri" style={{ justifySelf: "start" }} disabled={busy} onClick={send}>{busy ? "⏳" : "📤 إرسال"}</button>
      {msg && <div style={{ fontWeight: 800, fontSize: 13.5 }}>{msg}</div>}
      <small style={{ color: "#64748b", fontWeight: 700 }}>تُرسل الإشعارات تلقائيًا أيضًا عند: نشر تعميم، إسناد مهمة أو تذكير لإداري، إسناد حصة انتظار، نشر واجب أو تصحيحه.</small>
    </div>
    {rc && <div className="ma-card p-4 grid gap-2"><b style={{ fontSize: 16 }}>⏰ التذكيرات التلقائية</b>
      {[["morning", "📋 ملخص الصباح لكل معلم: إشرافه ومناوبته وحصص الانتظار المسندة إليه"], ["duty", "⏰ تذكير قبل بداية الإشراف والمناوبة"], ["sub", "🛡️ تذكير قبل بداية حصة الانتظار"], ["pend", "📌 تذكير يومي (٧:٢٠ ص) لكل معلم: التعاميم التي لم يوقّعها والمساءلات التي لم يرد عليها"]].map(([k, l]) => <label key={k} className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}><input type="checkbox" checked={(k === "pend" ? rc.pend !== false : !!rc[k]) && !rc.off} disabled={!!rc.off} onChange={e => saveRc({ [k]: e.target.checked })} />{l}</label>)}
      <div className="flex items-center gap-2 flex-wrap" style={{ fontWeight: 800, fontSize: 13.5 }}>التذكير قبل البداية بـ{[5, 10, 15, 20].map(m => <button key={m} className={`ma-btn ${+rc.lead === m ? "pri" : ""}`} style={{ height: 32 }} onClick={() => saveRc({ lead: m })}>{maAr(m)} د</button>)}<span style={{ marginRight: 12 }}>وقت ملخص الصباح</span><input type="time" className="ma-inp" style={{ width: 120, height: 34 }} value={rc.mornAt} onChange={e => saveRc({ mornAt: e.target.value })} /></div>
      <label className="flex items-center gap-2" style={{ fontWeight: 800, fontSize: 13, color: "#b91c1c", cursor: "pointer" }}><input type="checkbox" checked={!!rc.off} onChange={e => saveRc({ off: e.target.checked })} />إيقاف كل التذكيرات التلقائية مؤقتًا</label>
      <small style={{ color: "#64748b", fontWeight: 700 }}>تعمل من الأحد إلى الخميس، وتُرسل مرة واحدة لكل مهمة. مصدرها جدول الإشراف والمناوبة، وحصص الانتظار المعتمدة في الجدول المدرسي.</small>
    </div>}
    <div className="ma-card p-4"><b>🗒️ إشعارات اليوم ({maAr(L.length)})</b>{!L.length ? <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>لم يُرسل شيء اليوم</div> : <div className="grid gap-1 mt-2">{L.map((x, i) => <div key={i} style={{ fontSize: 13, fontWeight: 800, display: "flex", gap: 8, flexWrap: "wrap", borderBottom: "1px dashed #e2e8f0", padding: "4px 0" }}><span style={{ color: "#64748b" }}>{x.at}</span><b>{x.t}</b><span style={{ color: "#475569" }}>{x.b}</span><span style={{ marginRight: "auto", color: "#0f766e" }}>وصل {maAr(x.s)} من {maAr(x.n)}</span></div>)}</div>}</div>
    <div className="ma-card p-4"><b>👥 المفعّلون</b><div className="flex gap-1 flex-wrap mt-2">{P.sort((a, b) => a.n.localeCompare(b.n, "ar")).map(p => <span key={p.uid} className="pt-st" style={{ background: p.r === "s" ? "#ffedd5" : p.r === "a" ? "#ede9fe" : "#ccfbf1", color: "#0f172a" }}>{p.n}{p.ck ? ` • ${maClassName(p.ck)}` : ""}</span>)}</div></div>
  </div>;
}


function Px4Fields({ e, setE, ro }) {
  const set = (k, val) => setE(x => ({ ...x, [k]: val })); const R = px4Res(e); const L = pxLvl(R.pct);
  const tog = (k, l) => <label className="ma-card p-2" style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, fontSize: 13.5, cursor: ro ? "default" : "pointer", background: e[k] ? "#dcfce7" : "#fff" }}><input type="checkbox" style={{ width: 18, height: 18 }} disabled={ro} checked={!!e[k]} onChange={x => set(k, x.target.checked ? 1 : 0)} />{l}</label>;
  return <>
    <div className="ma-card p-3 grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}><label className="text-sm font-bold">موضوع الدرس<input className="ma-inp" disabled={ro} value={e.topic || ""} onChange={x => set("topic", x.target.value)} /></label><label className="text-sm font-bold">محور التبادل<input className="ma-inp" disabled={ro} value={e.axis || ""} onChange={x => set("axis", x.target.value)} placeholder="مثال: إدارة الصف • التقويم التكويني • استراتيجية تدريس" /></label>{tog("card", "سُلِّمت بطاقة الملاحظة قبل الزيارة")}{tog("post", "عُقد اللقاء البعدي بين المعلمَين")}</div>
    <div className="ma-card p-2" style={{ fontSize: 12.5, fontWeight: 800, color: "#3b3a7a", background: "#f1f1fa" }}>ثالثاً: جودة تنفيذ الزيارة التبادلية — اختر لكل بند: متحقق • متحقق جزئياً • غير متحقق، واكتب الملاحظة إن وُجدت.</div>
    {PX4_Q.map((t, i) => { const k = i + 1; const s = ptObj(e.q)[k]; return <div key={k} className="ma-card p-3 grid gap-2" style={{ borderRight: `5px solid ${PX4_SC[s] ? PX4_SC[s][1] : "#cbd5e1"}` }}>
      <div className="flex gap-2 items-start"><b style={{ minWidth: 26, height: 26, borderRadius: 99, background: "#3b3a7a", color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>{maAr(k)}</b><b style={{ flex: 1 }}>{t}</b></div>
      <div className="flex gap-1 flex-wrap">{["y", "p", "n"].map(n => <button key={n} type="button" disabled={ro} onClick={() => setE(x => ({ ...x, q: { ...ptObj(x.q), [k]: n } }))} style={{ border: `2px solid ${PX4_SC[n][1]}`, background: s === n ? PX4_SC[n][1] : PX4_SC[n][2], color: s === n ? "#fff" : PX4_SC[n][1], borderRadius: 10, padding: "5px 14px", fontFamily: "inherit", fontWeight: 900, fontSize: 13, cursor: ro ? "default" : "pointer" }}>{PX4_SC[n][0]}</button>)}</div>
      <input className="ma-inp" disabled={ro} value={ptObj(e.qn)[k] || ""} onChange={x => setE(y => ({ ...y, qn: { ...ptObj(y.qn), [k]: x.target.value } }))} placeholder="الملاحظة (اختياري)" /></div>; })}
    <div className="ma-card p-3 flex gap-3 flex-wrap items-center" style={{ background: L[2] }}><b>جودة التنفيذ: {R.pct == null ? "—" : `${maAr(R.pct)}٪`}</b><span style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>البنود المرصودة {maAr(R.n)} من ٨</span></div>
    <div className="ma-card p-3 grid gap-2"><b style={{ color: "#3b3a7a" }}>رابعاً: أثر التبادل</b><label className="text-sm font-bold">الممارسة المنقولة (التي ستطبقها في صفّك)<textarea className="ma-inp" style={{ minHeight: 56, padding: 8 }} disabled={ro} value={e.prac || ""} onChange={x => set("prac", x.target.value)} /></label>
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}><label className="text-sm font-bold">شاهد التطبيق<input className="ma-inp" disabled={ro} value={e.evd || ""} onChange={x => set("evd", x.target.value)} placeholder="مثال: خطة درس • صورة نشاط • نتيجة تقويم" /></label><label className="text-sm font-bold">تاريخ المتابعة<input className="ma-inp" type="date" disabled={ro} value={e.fdate || ""} onChange={x => set("fdate", x.target.value)} /></label></div></div>
    <div className="ma-card p-3 grid gap-2"><b style={{ color: "#3b3a7a" }}>خامساً: التوصيات</b><textarea className="ma-inp" style={{ minHeight: 70, padding: 8 }} disabled={ro} value={e.rec || ""} onChange={x => set("rec", x.target.value)} /></div>
  </>;
}


function PxForm({ D, v, me, ti, onSaved, onClose }) {
  const e0 = pxEvOf(D, v, ti); const [e, setE] = useState({ f: e0.f || (e0.fin || Object.keys(ptObj(e0.sc)).length ? 0 : 4), q: {}, qn: {}, topic: "", goal: "تبادل الخبرات وتحسين الممارسة الصفية", str: "", imp: "", apply: "", follow: "", ...e0, sc: { ...ptObj(e0.sc) }, nt: { ...ptObj(e0.nt) } }); const [busy, setBusy] = useState(false);
  const R = pxRes(e); const L = pxLvl(R.pct); const ro = !!e0.fin; const s4 = pxIsS4(e);
  const save = async fin => { if (fin && s4) { const m4 = PX4_Q.findIndex((_, i) => !PX4_SC[ptObj(e.q)[i + 1]]); if (m4 >= 0) { alert(`حدّد مستوى تحقق البند ${maAr(m4 + 1)}: ${PX4_Q[m4]}`); return; } if (!confirm("اعتماد نموذج متابعة الزيارة التبادلية؟ لن يمكن تعديله بعد الاعتماد وسيظهر للمعلم المُزار وللإدارة.")) return; } else if (fin) { const miss = PX_CRIT.findIndex((_, i) => e.sc[i + 1] == null); if (miss >= 0) { alert(`قيّم البند ${maAr(miss + 1)}: ${PX_CRIT[miss][0]} (أو اختر «غ م»)`); return; } if (!R.n) { alert("لا يمكن الاعتماد دون تقييم بند واحد على الأقل"); return; } if (!confirm(`اعتماد التقييم بنتيجة ${maAr(R.pct)}٪؟ لن يمكن تعديله بعد الاعتماد وسيظهر للمعلم المستضاف.`)) return; }
    setBusy(true); const v2 = { ...e, n: me.name, at: Date.now(), ...(fin ? { fin: Date.now() } : {}) }; const ok = await maPut(`${PX_NODE}/ev/${v.id}/${ti}`, v2); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; } onSaved(v2, fin); };
  const set = (k, val) => setE(x => ({ ...x, [k]: val }));
  return <div className="grid gap-3" dir="rtl">
    <div className="ma-card p-3" style={{ background: "linear-gradient(135deg,#0d4f3c,#12305a)", color: "#fff" }}><b style={{ fontSize: 16 }}>📝 {s4 ? "نموذج متابعة الزيارة التبادلية (EA-PS-S-004)" : "استمارة تبادل الزيارات"} — {pxGrpL(v.g)}</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .92 }}>المعلم المستضاف: {v.host.n} • {maClassName(v.ck)} • {maDay(maDate(v.date))} {maHijri(maDate(v.date))} • الحصة {TT_ORD[v.p]} ({pxTmV(D, v)})</div></div>
    {s4 ? <Px4Fields e={e} setE={setE} ro={ro} /> : <>
    <div className="ma-card p-3 grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}><label className="text-sm font-bold">الوحدة / موضوع الدرس<input className="ma-inp" disabled={ro} value={e.topic} onChange={x => set("topic", x.target.value)} /></label><label className="text-sm font-bold">هدف الزيارة<input className="ma-inp" disabled={ro} value={e.goal} onChange={x => set("goal", x.target.value)} /></label></div>
    <div className="ma-card p-2" style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>دوّن درجة لكل بند: ٤ متحقق بدرجة عالية • ٣ متحقق • ٢ متحقق جزئياً • ١ يحتاج إلى تطوير • «غ م» للبند غير الملاحظ (يُستبعد من الحساب)، وسجّل شاهداً مختصراً.</div>
    {PX_CRIT.map(([t, d], i) => { const k = i + 1; const s = e.sc[k]; return <div key={k} className="ma-card p-3 grid gap-2" style={{ borderRight: `5px solid ${s != null ? PX_SC[s][1] : "#cbd5e1"}` }}>
      <div className="flex gap-2 items-start"><b style={{ minWidth: 26, height: 26, borderRadius: 99, background: PX_INK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>{maAr(k)}</b><div style={{ flex: 1 }}><b>{t}</b><div style={{ fontSize: 12.5, color: "#475569", fontWeight: 700 }}>{d}</div></div></div>
      <div className="flex gap-1 flex-wrap">{[4, 3, 2, 1, "na"].map(n => <button key={n} type="button" disabled={ro} onClick={() => setE(x => ({ ...x, sc: { ...x.sc, [k]: n } }))} style={{ border: `2px solid ${PX_SC[n][1]}`, background: s === n ? PX_SC[n][1] : PX_SC[n][2], color: s === n ? "#fff" : PX_SC[n][1], borderRadius: 10, padding: "4px 10px", fontFamily: "inherit", fontWeight: 900, fontSize: 12.5, cursor: ro ? "default" : "pointer" }}>{n === "na" ? "غ م" : maAr(n)} — {PX_SC[n][0]}</button>)}</div>
      <input className="ma-inp" disabled={ro} value={e.nt[k] || ""} onChange={x => setE(y => ({ ...y, nt: { ...y.nt, [k]: x.target.value } }))} placeholder="الشاهد أو الملاحظة (اختياري)" /></div>; })}
    <div className="ma-card p-3 flex gap-3 flex-wrap items-center" style={{ background: L[2] }}><b>النتيجة: {R.pct == null ? "—" : `${maAr(R.pct)}٪`}</b><span style={{ fontWeight: 800, color: L[1] }}>{L[0]}</span><span style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>البنود المقيمة {maAr(R.n)} من ١٢ • المجموع {maAr(R.sum)} من {maAr(R.max)}</span></div>
    <div className="ma-card p-3 grid gap-2">{PX_FB.map(([k, l]) => <label key={k} className="text-sm font-bold">{l}<textarea className="ma-inp" style={{ minHeight: 56, padding: 8 }} disabled={ro} value={e[k] || ""} onChange={x => set(k, x.target.value)} /></label>)}</div>
    </>}
    <div className="flex gap-2 flex-wrap">{!ro && <><button className="ma-btn" disabled={busy} onClick={() => save(false)}>💾 حفظ مسودة</button><button className="ma-btn pri" disabled={busy} onClick={() => save(true)}>{s4 ? "✅ اعتماد النموذج وإرساله" : "✅ اعتماد التقييم وإرساله"}</button></>}{ro && <span className="ma-btn" style={{ background: "#dcfce7", color: "#15803d" }}>✓ معتمد {maHijri(new Date(e0.fin))}</span>}<button className="ma-btn" onClick={() => pxOpen(pxFormHtml({ ...D, ev: { ...D.ev, [v.id]: { ...ptObj(D.ev[v.id]), [ti]: { ...e, fin: e0.fin } } } }, v, { ti, n: me.name }), "استمارة تبادل الزيارة")}>🖨 طباعة الاستمارة</button><button className="ma-btn" onClick={onClose}>→ رجوع</button></div>
  </div>;
}


function QiyasAlatharPage() {
  const htmlContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>استبانة قياس الأثر — ${SP.name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>
/* ───────────────── متغيرات ───────────────── */
:root {
  --navy:   #0c1e35;
  --teal:   #0e6b7a;
  --gold:   #b8860b;
  --gold2:  #d4a520;
  --cream:  #fdf8ef;
  --border: #c9a84c;
  --ink:    #1a1a2e;
  --muted:  #64748b;
  --green:  #15803d;
  --lime:   #4ade80;
  --amber:  #b45309;
  --orange: #ea580c;
  --red:    #dc2626;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Cairo', sans-serif;
  background: #ddd8c8;
  background-image:
    radial-gradient(ellipse 80% 50% at 20% 0%, rgba(14,107,122,.12) 0%, transparent 60%),
    radial-gradient(ellipse 60% 80% at 80% 100%, rgba(184,134,11,.10) 0%, transparent 60%);
  min-height: 100vh;
  padding: 28px 12px 48px;
}

/* ── الغلاف ── */
.card {
  max-width: 800px;
  margin: 0 auto;
  background: var(--cream);
  position: relative;
  box-shadow:
    0 0 0 1px var(--gold),
    0 0 0 4px var(--cream),
    0 0 0 5px var(--gold),
    10px 10px 0 0 var(--navy),
    0 30px 80px rgba(0,0,0,.25);
}

/* زخارف أركان */
.card::before { content:''; position:absolute; top:10px; right:10px; width:55px; height:55px; border-top:2px solid var(--gold); border-right:2px solid var(--gold); pointer-events:none; z-index:2; }
.card::after  { content:''; position:absolute; bottom:10px; left:10px; width:55px; height:55px; border-bottom:2px solid var(--gold); border-left:2px solid var(--gold); pointer-events:none; z-index:2; }
.corner-bl { position:absolute; bottom:10px; right:10px; width:55px; height:55px; border-bottom:2px solid var(--gold); border-right:2px solid var(--gold); pointer-events:none; z-index:2; }
.corner-tl { position:absolute; top:10px; left:10px; width:55px; height:55px; border-top:2px solid var(--gold); border-left:2px solid var(--gold); pointer-events:none; z-index:2; }

/* ── رأس الاستبانة ── */
.hdr {
  background: linear-gradient(150deg, var(--navy) 0%, #143250 55%, var(--teal) 100%);
  padding: 34px 44px 28px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.hdr::before {
  content: '';
  position: absolute; inset: 0;
  background: repeating-linear-gradient(
    -45deg, transparent, transparent 18px,
    rgba(184,134,11,.04) 18px, rgba(184,134,11,.04) 36px
  );
  pointer-events: none;
}
.hdr-ornament { color: var(--gold2); font-size: 11px; letter-spacing: 6px; margin-bottom: 12px; opacity: .8; }
.school-name  { font-family: 'Amiri', serif; font-size: 26px; font-weight: 700; color: #fff; margin-bottom: 4px; text-shadow: 0 2px 10px rgba(0,0,0,.3); }
.school-sub   { font-size: 11px; color: rgba(255,255,255,.55); margin-bottom: 16px; }

.sep { display: flex; align-items: center; gap: 10px; margin: 14px 0; }
.sep span { flex: 1; height: 1px; background: linear-gradient(to var(--end, left), transparent, var(--gold2)); }
.sep span:last-child { --end: right; }
.sep i { color: var(--gold2); font-size: 14px; font-style: normal; }

.survey-title {
  font-size: 19px; font-weight: 900; color: var(--gold2);
  margin-bottom: 10px; line-height: 1.5;
}
.title-blank {
  display: inline-block;
  background: transparent;
  border: none;
  border-bottom: 1.5px dashed rgba(212,165,32,.65);
  color: var(--gold2);
  font-family: 'Cairo', sans-serif;
  font-size: 17px; font-weight: 900;
  width: 220px; text-align: center;
  outline: none;
}
.title-blank::placeholder { color: rgba(212,165,32,.45); font-weight: 400; }

.quote {
  font-family: 'Amiri', serif;
  font-size: 13.5px; color: rgba(255,255,255,.72);
  line-height: 2.1; font-style: italic;
  max-width: 520px; margin: 0 auto;
}

/* ── شريط الفئة والتاريخ ── */
.meta-bar {
  background: linear-gradient(135deg, #fdf3d8, #fff9ee);
  border-top: 2px solid var(--border);
  border-bottom: 2px solid var(--border);
  padding: 18px 44px;
  display: flex; flex-direction: column; gap: 14px;
}
.meta-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.meta-lbl { font-size: 12.5px; font-weight: 700; color: var(--navy); min-width: 130px; flex-shrink: 0; }

/* checkboxes */
.checks { display: flex; gap: 22px; flex-wrap: wrap; }
.chk-item { display: flex; align-items: center; gap: 7px; cursor: pointer; user-select: none; font-size: 13px; font-weight: 700; color: var(--ink); }
.chk-box {
  width: 18px; height: 18px;
  border: 2px solid var(--border); border-radius: 3px;
  background: #fff; display: flex; align-items: center; justify-content: center;
  transition: all .18s; flex-shrink: 0;
}
.chk-item input { display: none; }
.chk-item input:checked ~ .chk-box { background: var(--teal); border-color: var(--teal); }
.chk-item input:checked ~ .chk-box::after { content: '✓'; color: #fff; font-size: 11px; font-weight: 900; }

/* date */
.date-group { display: flex; align-items: center; gap: 6px; }
.date-input {
  width: 42px; height: 32px; border: 1.5px solid var(--border);
  border-radius: 4px; background: #fff;
  font-family: 'Cairo', sans-serif; font-size: 13px; font-weight: 700;
  text-align: center; color: var(--ink); outline: none;
  transition: border-color .15s;
}
.date-input:focus { border-color: var(--teal); }
.date-slash { color: var(--gold); font-weight: 700; font-size: 14px; }
.hijri-lbl  { font-size: 12px; font-weight: 700; color: var(--muted); margin-right: 3px; }

/* ── المشارك ── */
.participant {
  padding: 16px 44px 14px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
  border-bottom: 1px solid rgba(201,168,76,.22);
}
.pfield label { display: block; font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
.pfield input {
  width: 100%; border: none;
  border-bottom: 1.5px solid var(--border);
  background: transparent; font-family: 'Cairo', sans-serif;
  font-size: 13px; color: var(--ink); padding: 4px 2px; outline: none;
  transition: border-color .15s;
}
.pfield input:focus { border-color: var(--teal); }
.secret-badge {
  grid-column: 1 / -1;
  display: flex; align-items: center; gap: 8px;
  background: rgba(14,107,122,.07);
  border: 1px solid rgba(14,107,122,.2);
  border-radius: 7px; padding: 8px 13px;
  font-size: 11.5px; color: var(--teal); font-weight: 700;
}

/* ── منطقة الأسئلة ── */
.q-area { padding: 22px 44px 10px; }

.sec-title {
  font-size: 12.5px; font-weight: 900; color: var(--navy);
  margin-bottom: 16px;
  display: flex; align-items: center; gap: 8px;
}
.sec-title::before, .sec-title::after {
  content: ''; flex: 1; height: 1px;
  background: linear-gradient(to left, var(--border), transparent);
}
.sec-title::after { background: linear-gradient(to right, var(--border), transparent); }

/* رأس مقياس ليكرت */
.likert-hdr {
  display: grid;
  grid-template-columns: 1fr 78px 78px 78px 78px 78px;
  gap: 3px; margin-bottom: 6px;
}
.lhdr-cell {
  text-align: center; font-size: 10.5px; font-weight: 900;
  color: #fff; border-radius: 7px; padding: 7px 3px; line-height: 1.35;
}

/* سطر السؤال */
.q-row {
  display: grid;
  grid-template-columns: 1fr 78px 78px 78px 78px 78px;
  gap: 3px; align-items: center;
  border-radius: 9px; padding: 10px 5px; margin-bottom: 5px;
  transition: background .15s;
}
.q-row:nth-child(odd) { background: rgba(12,30,53,.03); }
.q-row:hover         { background: rgba(14,107,122,.06); }

.q-label { display: flex; align-items: flex-start; gap: 8px; }
.q-num {
  background: var(--navy); color: #fff;
  border-radius: 50%; width: 22px; height: 22px;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 900; flex-shrink: 0; margin-top: 2px;
}
.q-text {
  font-size: 13px; font-weight: 600; color: var(--ink);
  line-height: 1.65; cursor: text; min-width: 0;
  outline: none;
}
.q-text:empty::before { content: attr(data-ph); color: #bbb; }

.l-cell { display: flex; align-items: center; justify-content: center; }
.l-radio {
  width: 20px; height: 20px; border-radius: 50%;
  border: 2px solid #c0c0c0;
  background: #fff; cursor: pointer;
  appearance: none; -webkit-appearance: none;
  transition: all .15s; flex-shrink: 0;
}
.l-radio:hover { transform: scale(1.15); }
.l-radio:checked { border-width: 6px; }

/* ── أزرار ── */
.controls {
  padding: 14px 44px 26px;
  display: flex; gap: 10px; flex-wrap: wrap;
}
.btn {
  font-family: 'Cairo', sans-serif; font-weight: 700;
  font-size: 13px; border: none; border-radius: 9px;
  padding: 10px 22px; cursor: pointer;
  display: flex; align-items: center; gap: 7px;
  transition: all .15s;
}
.btn-add   { background: var(--navy); color: #fff; }
.btn-add:hover  { background: #1a3555; transform: translateY(-1px); }
.btn-print { background: linear-gradient(135deg, var(--gold), var(--gold2)); color: var(--navy); font-weight: 900; }
.btn-print:hover { box-shadow: 0 5px 14px rgba(184,134,11,.4); transform: translateY(-1px); }
.btn-del   { background: #fee2e2; color: #dc2626; font-size: 12px; padding: 8px 14px; }
.btn-del:hover { background: #fca5a5; }

/* ── ذيل الصفحة ── */
.footer {
  border-top: 2px solid var(--border);
  background: linear-gradient(135deg, #fdf3d8, #fff9ee);
  padding: 13px 44px;
  text-align: center; font-size: 10.5px; color: var(--muted);
}

/* ── نافذة الإضافة ── */
.modal-bg {
  display: none; position: fixed; inset: 0;
  background: rgba(0,0,0,.55); z-index: 200;
  align-items: center; justify-content: center; padding: 16px;
}
.modal-bg.open { display: flex; }
.modal-box {
  background: #fff; border-radius: 16px; padding: 28px;
  width: 100%; max-width: 500px;
  box-shadow: 0 28px 70px rgba(0,0,0,.28);
  direction: rtl;
}
.modal-title { font-size: 16px; font-weight: 900; color: var(--navy); margin-bottom: 14px; }
.modal-ta {
  width: 100%; border: 2px solid #e2e8f0; border-radius: 10px;
  padding: 10px 14px; font-family: 'Cairo', sans-serif;
  font-size: 14px; outline: none; resize: vertical;
  min-height: 72px; color: var(--ink);
  transition: border-color .15s;
}
.modal-ta:focus { border-color: var(--teal); }
.modal-btns { display: flex; gap: 10px; margin-top: 14px; }
.mbtn-ok  { flex: 1; background: var(--teal); color: #fff; font-family: 'Cairo', sans-serif; font-size: 13px; font-weight: 700; border: none; border-radius: 8px; padding: 11px; cursor: pointer; transition: background .15s; }
.mbtn-ok:hover { background: #0c5d6a; }
.mbtn-cancel { padding: 11px 18px; border: 1.5px solid #e2e8f0; border-radius: 8px; background: #fff; color: var(--muted); font-family: 'Cairo', sans-serif; font-size: 13px; font-weight: 700; cursor: pointer; }

/* ── طباعة ── */
@media print {
  body { background: #fff; padding: 0; }
  .card {
    box-shadow: none;
    outline: 3px double var(--gold);
    max-width: 100%; margin: 0;
  }
  .controls, .modal-bg, .btn-del { display: none !important; }
  .q-row { break-inside: avoid; }
  .hdr, .meta-bar, .likert-hdr, .lhdr-cell {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .l-radio { border: 1.5px solid #888; background: #fff !important; }
}

/* ── جوال ── */
@media (max-width: 620px) {
  .hdr, .meta-bar, .q-area, .controls, .participant, .footer { padding-right: 18px; padding-left: 18px; }
  .hdr { padding-top: 24px; }
  .likert-hdr, .q-row { grid-template-columns: 1fr 52px 52px 52px 52px 52px; gap: 2px; }
  .lhdr-cell { font-size: 8.5px; padding: 5px 1px; }
  .l-radio { width: 17px; height: 17px; }
  .participant { grid-template-columns: 1fr; }
  .card::before, .card::after, .corner-bl, .corner-tl { width: 35px; height: 35px; }
  .school-name { font-size: 20px; }
}
</style>
</head>
<body>

<div class="card">
  <!-- زخارف أركان إضافية -->
  <div class="corner-bl"></div>
  <div class="corner-tl"></div>

  <!-- ── رأس ── -->
  <div class="hdr">
    <div class="hdr-ornament">❖ &nbsp; ❖ &nbsp; ❖</div>
    <div class="school-name">${SP.name}</div>
    <div class="school-sub">إدارة تعليم ${SP.city} &nbsp;—&nbsp; وزارة التعليم</div>

    <div class="sep">
      <span></span><i>✦</i><span></span>
    </div>

    <div class="survey-title">
      استبانة قياس الأثر:&nbsp;
      <input class="title-blank" id="survTitle" type="text" placeholder="أضف العنوان هنا..." />
    </div>

    <div class="quote">
      « آراؤكم الصادقة تُشكّل ركيزةً حقيقية لتجويد بيئة التعلم ورفع مستوى الأداء المدرسي —<br>
      فإن أثركم في تحسين التعليم يبدأ بكلمةٍ صادقة وموقفٍ مسؤول »
    </div>
  </div>

  <!-- ── الفئة والتاريخ ── -->
  <div class="meta-bar">
    <!-- الفئة المستهدفة -->
    <div class="meta-row">
      <span class="meta-lbl">الفئة المستهدفة:</span>
      <div class="checks">
        <label class="chk-item">
          <input type="checkbox" id="tMu"><div class="chk-box"></div>معلمون
        </label>
        <label class="chk-item">
          <input type="checkbox" id="tSt"><div class="chk-box"></div>طلاب
        </label>
        <label class="chk-item">
          <input type="checkbox" id="tPa"><div class="chk-box"></div>أولياء أمور
        </label>
      </div>
    </div>
    <!-- التاريخ الهجري -->
    <div class="meta-row">
      <span class="meta-lbl">التاريخ الهجري:</span>
      <div class="date-group">
        <input class="date-input" id="dd" type="text" inputmode="numeric" maxlength="2" placeholder="__">
        <span class="date-slash">/</span>
        <input class="date-input" id="dm" type="text" inputmode="numeric" maxlength="2" placeholder="__">
        <span class="date-slash">/</span>
        <input class="date-input" id="dy" type="text" inputmode="numeric" maxlength="4" placeholder="1448" style="width:56px">
        <span class="hijri-lbl">هـ</span>
      </div>
    </div>
  </div>

  <!-- ── المشارك ── -->
  <div class="participant">
    <div class="pfield">
      <label>الاسم &nbsp;<span style="font-weight:400;color:#bbb">(اختياري)</span></label>
      <input type="text" placeholder="اكتب اسمك...">
    </div>
    <div class="pfield">
      <label>رقم الجوال &nbsp;<span style="font-weight:400;color:#bbb">(اختياري)</span></label>
      <input type="text" placeholder="05xxxxxxxx" dir="ltr" style="text-align:right">
    </div>
    <div class="secret-badge">
      🔒 &nbsp; هذه الاستبانة سرية تامة ولا يطلع على بياناتها إلا المعنيون في إدارة المدرسة
    </div>
  </div>

  <!-- ── الأسئلة ── -->
  <div class="q-area">
    <div class="sec-title">العبارات والأسئلة</div>

    <!-- رأس ليكرت -->
    <div class="likert-hdr">
      <div></div>
      <div class="lhdr-cell" style="background:#15803d">أوافق<br>بشدة</div>
      <div class="lhdr-cell" style="background:#22c55e;color:#14532d">أوافق</div>
      <div class="lhdr-cell" style="background:#b45309">محايد</div>
      <div class="lhdr-cell" style="background:#ea580c">غير<br>موافق</div>
      <div class="lhdr-cell" style="background:#dc2626">غير موافق<br>بشدة</div>
    </div>

    <!-- الأسئلة -->
    <div id="qContainer">
      <!-- سؤال 1 -->
      <div class="q-row" data-q="1">
        <div class="q-label">
          <div class="q-num">1</div>
          <div class="q-text" contenteditable="true" data-ph="اكتب نص العبارة هنا..." spellcheck="false">اكتب نص العبارة هنا...</div>
        </div>
        <div class="l-cell"><input type="radio" name="q1" class="l-radio" style="--c:#15803d" data-c="0"></div>
        <div class="l-cell"><input type="radio" name="q1" class="l-radio" data-c="1"></div>
        <div class="l-cell"><input type="radio" name="q1" class="l-radio" data-c="2"></div>
        <div class="l-cell"><input type="radio" name="q1" class="l-radio" data-c="3"></div>
        <div class="l-cell"><input type="radio" name="q1" class="l-radio" data-c="4"></div>
      </div>
    </div>
  </div>

  <!-- ── أزرار ── -->
  <div class="controls">
    <button class="btn btn-add" onclick="openModal()">➕ إضافة عبارة</button>
    <button class="btn btn-print" onclick="window.print()">🖨️ طباعة الاستبانة</button>
    <button class="btn btn-del" onclick="deleteLast()">🗑️ حذف آخر عبارة</button>
  </div>

  <!-- ذيل -->
  <div class="footer">
    ${SP.name} &nbsp;|&nbsp; إدارة تعليم ${SP.city} &nbsp;|&nbsp; وزارة التعليم
    &nbsp;|&nbsp; 🔒 جميع البيانات سرية ومحمية
  </div>
</div>

<!-- ── نافذة الإضافة ── -->
<div class="modal-bg" id="modal">
  <div class="modal-box">
    <div class="modal-title">📝 إضافة عبارة جديدة</div>
    <textarea class="modal-ta" id="newQTxt" placeholder="اكتب نص العبارة أو السؤال هنا..." rows="3"></textarea>
    <div class="modal-btns">
      <button class="mbtn-ok" onclick="addQ()">✅ إضافة</button>
      <button class="mbtn-cancel" onclick="closeModal()">إلغاء</button>
    </div>
  </div>
</div>

<script>
  const COLORS = ["#15803d","#22c55e","#b45309","#ea580c","#dc2626"];
  let qCount = 1;

  /* ── ألوان الراديو عند التحديد ── */
  document.addEventListener('change', function(e) {
    if (!e.target.classList.contains('l-radio')) return;
    const c = COLORS[+e.target.dataset.c] || '#888';
    e.target.style.borderColor = c;
    // reset siblings
    const name = e.target.name;
    document.querySelectorAll('input[name="'+name+'"]').forEach(function(r) {
      if (r !== e.target) r.style.borderColor = '';
    });
  });

  /* ── فتح / إغلاق النافذة ── */
  function openModal() {
    document.getElementById('modal').classList.add('open');
    setTimeout(function(){ document.getElementById('newQTxt').focus(); }, 50);
  }
  function closeModal() {
    document.getElementById('modal').classList.remove('open');
    document.getElementById('newQTxt').value = '';
  }
  document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  document.getElementById('newQTxt').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addQ(); }
  });

  /* ── إضافة سؤال ── */
  function addQ() {
    const txt = document.getElementById('newQTxt').value.trim();
    if (!txt) { alert('أدخل نص العبارة أولاً'); return; }
    qCount++;
    const n = qCount;
    const container = document.getElementById('qContainer');
    const row = document.createElement('div');
    row.className = 'q-row';
    row.dataset.q = n;

    var cells = '';
    for (var i = 0; i < 5; i++) {
      cells += '<div class="l-cell"><input type="radio" name="q' + n + '" class="l-radio" data-c="' + i + '"></div>';
    }

    row.innerHTML =
      '<div class="q-label">' +
        '<div class="q-num">' + n + '</div>' +
        '<div class="q-text" contenteditable="true" spellcheck="false">' + txt.replace(/</g,'&lt;') + '</div>' +
      '</div>' + cells;

    container.appendChild(row);
    closeModal();
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ── حذف آخر سؤال ── */
  function deleteLast() {
    const c = document.getElementById('qContainer');
    if (c.children.length <= 1) { alert('يجب الإبقاء على عبارة واحدة على الأقل'); return; }
    c.removeChild(c.lastElementChild);
    qCount--;
  }

  /* ── auto-tab للتاريخ ── */
  document.getElementById('dd').addEventListener('input', function() {
    if (this.value.length === 2) document.getElementById('dm').focus();
  });
  document.getElementById('dm').addEventListener('input', function() {
    if (this.value.length === 2) document.getElementById('dy').focus();
  });

  /* ── تلميح للنص القابل للتعديل ── */
  document.querySelectorAll('.q-text').forEach(function(el) {
    el.addEventListener('focus', function() {
      if (this.textContent.trim() === 'اكتب نص العبارة هنا...') {
        document.execCommand('selectAll');
      }
    });
  });
</script>
</body>
</html>
`;
  return (
    <div style={{ padding: "16px" }}>
      <iframe
        srcDoc={htmlContent}
        style={{
          width: "100%",
          height: "calc(100vh - 120px)",
          border: "none",
          borderRadius: "12px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.1)"
        }}
        title="قياس الأثر"
      />
    </div>
  );
}


function QuizPage() {
  const [tab, setTab] = useState("create"); // create | take | results
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", questions: [] });
  const [newQ, setNewQ] = useState({ text: "", type: "mcq", options: ["","","",""], answer: 0, points: 1 });
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [results, setResults] = useState([]);

  useEffect(() => {
    DB.get("school-quizzes", []).then(d => setQuizzes(Array.isArray(d) ? d : []));
    DB.get("school-quiz-results", []).then(d => setResults(Array.isArray(d) ? d : []));
  }, []);

  const saveQuizzes = (q) => { setQuizzes(q); DB.set("school-quizzes", q); };
  const saveResults = (r) => { setResults(r); DB.set("school-quiz-results", r); };

  const addQuestion = () => {
    if (!newQ.text.trim()) return;
    setForm(f => ({...f, questions: [...f.questions, {...newQ, id: Date.now()}]}));
    setNewQ({ text: "", type: "mcq", options: ["","","",""], answer: 0, points: 1 });
  };

  const saveQuiz = () => {
    if (!form.title.trim() || form.questions.length === 0) { alert("أضف عنوان الاختبار وسؤالاً على الأقل"); return; }
    const q = { ...form, id: Date.now(), createdAt: new Date().toLocaleDateString("ar-SA") };
    saveQuizzes([q, ...quizzes]);
    setForm({ title: "", description: "", questions: [] });
    alert("✅ تم حفظ الاختبار!");
  };

  const submitQuiz = () => {
    if (!studentName.trim()) { alert("أدخل اسمك"); return; }
    let total = 0, earned = 0;
    currentQuiz.questions.forEach(q => {
      total += q.points;
      if (q.type === "mcq" && answers[q.id] === q.answer) earned += q.points;
      if (q.type === "truefalse" && answers[q.id] === q.answer) earned += q.points;
    });
    const result = { id: Date.now(), quizId: currentQuiz.id, quizTitle: currentQuiz.title, studentName, studentId, earned, total, percent: Math.round(earned/total*100), date: new Date().toLocaleDateString("ar-SA") };
    saveResults([result, ...results]);
    setScore(result);
    setSubmitted(true);
  };

  const printResult = (r) => {
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"/><title>نتيجة الاختبار</title>
    <style>body{font-family:sans-serif;padding:30px;direction:rtl;} h1{color:#0d9488;} .score{font-size:48px;font-weight:bold;text-align:center;color:${r.percent>=60?"#0d9488":"#dc2626"};}</style>
    </head><body>
    <h1>🏫 ${SP.name}</h1>
    <h2>نتيجة اختبار: ${r.quizTitle}</h2>
    <p>الطالب: <strong>${r.studentName}</strong></p>
    <p>رقم الهوية: ${r.studentId||"—"}</p>
    <div class="score">${r.percent}%</div>
    <p style="text-align:center">الدرجة: ${r.earned} من ${r.total}</p>
    <p style="text-align:center">التاريخ: ${r.date}</p>
    </body></html>`);
  };

  const tabStyle = (t) => "px-4 py-2.5 rounded-xl font-bold text-sm transition-all " + (tab===t?"bg-teal-600 text-white shadow":"bg-white text-gray-600 border border-gray-200 hover:border-teal-300");

  return (
    <div>
      <div className="page-header-bar mb-6" style={{background:"linear-gradient(135deg,#0284c7,#0369a1)"}}>
        <h2 className="text-2xl font-black">📝 اختبارات الطلاب</h2>
        <p className="opacity-80 text-sm mt-1">أنشئ اختبارات وتابع نتائج طلابك</p>
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        <button onClick={() => setTab("create")} className={tabStyle("create")}>➕ إنشاء اختبار</button>
        <button onClick={() => { setTab("take"); setSubmitted(false); setAnswers({}); setScore(null); }} className={tabStyle("take")}>📋 أداء الاختبار</button>
        <button onClick={() => setTab("results")} className={tabStyle("results")}>📊 النتائج ({results.length})</button>
      </div>

      {tab === "create" && (
        <div className="space-y-4">
          <div className={cx.card}>
            <h3 className="font-black text-gray-800 mb-3">معلومات الاختبار</h3>
            <input value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} placeholder="عنوان الاختبار"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm mb-2" />
            <input value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} placeholder="وصف أو تعليمات (اختياري)"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />
          </div>

          {form.questions.length > 0 && (
            <div className={cx.card}>
              <h3 className="font-black text-gray-800 mb-3">الأسئلة المضافة ({form.questions.length})</h3>
              <div className="space-y-2">
                {form.questions.map((q, i) => (
                  <div key={q.id} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl text-sm">
                    <span className="font-black text-blue-600 shrink-0">{i+1}.</span>
                    <span className="flex-1 text-gray-700">{q.text}</span>
                    <span className="text-xs text-gray-400">{q.type==="mcq"?"اختيار":"صح/خطأ"} • {q.points} درجة</span>
                    <button onClick={() => setForm(f=>({...f, questions: f.questions.filter(x=>x.id!==q.id)}))} className="text-red-400 hover:text-red-600 font-bold text-xs">✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={cx.card}>
            <h3 className="font-black text-gray-800 mb-3">إضافة سؤال جديد</h3>
            <div className="space-y-3">
              <textarea value={newQ.text} onChange={e => setNewQ(q=>({...q,text:e.target.value}))} rows={2}
                placeholder="نص السؤال" className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm resize-none" />
              <div className="flex gap-3 flex-wrap items-center">
                <div className="flex gap-2">
                  <button onClick={() => setNewQ(q=>({...q,type:"mcq"}))} className={"px-3 py-2 rounded-xl text-xs font-bold border-2 " + (newQ.type==="mcq"?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-200")}>اختيار متعدد</button>
                  <button onClick={() => setNewQ(q=>({...q,type:"truefalse"}))} className={"px-3 py-2 rounded-xl text-xs font-bold border-2 " + (newQ.type==="truefalse"?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-200")}>صح / خطأ</button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500">الدرجة:</span>
                  <input type="number" min="1" max="10" value={newQ.points} onChange={e => setNewQ(q=>({...q,points:Number(e.target.value)}))}
                    className="w-16 px-2 py-1.5 rounded-lg border border-gray-200 text-xs text-center" />
                </div>
              </div>
              {newQ.type === "mcq" ? (
                <div className="space-y-2">
                  {newQ.options.map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <button onClick={() => setNewQ(q=>({...q,answer:i}))}
                        className={"w-7 h-7 rounded-full shrink-0 border-2 font-black text-xs " + (newQ.answer===i?"bg-green-500 text-white border-green-500":"bg-white border-gray-300")}>
                        {["أ","ب","ج","د"][i]}
                      </button>
                      <input value={opt} onChange={e => { const o=[...newQ.options]; o[i]=e.target.value; setNewQ(q=>({...q,options:o})); }}
                        placeholder={"الخيار " + (i+1)}
                        className="flex-1 px-3 py-2 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />
                    </div>
                  ))}
                  <p className="text-xs text-gray-400">اضغط على حرف الإجابة الصحيحة (الأخضر)</p>
                </div>
              ) : (
                <div className="flex gap-3">
                  <button onClick={() => setNewQ(q=>({...q,answer:true}))} className={"px-6 py-3 rounded-xl font-black text-sm border-2 " + (newQ.answer===true?"bg-green-500 text-white border-green-500":"bg-white text-gray-600 border-gray-200")}>✅ صح</button>
                  <button onClick={() => setNewQ(q=>({...q,answer:false}))} className={"px-6 py-3 rounded-xl font-black text-sm border-2 " + (newQ.answer===false?"bg-red-500 text-white border-red-500":"bg-white text-gray-600 border-gray-200")}>❌ خطأ</button>
                </div>
              )}
              <button onClick={addQuestion} className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700">+ إضافة السؤال</button>
            </div>
          </div>

          <button onClick={saveQuiz} className="w-full py-4 rounded-2xl font-black text-white text-base" style={{background:"linear-gradient(135deg,#0284c7,#0369a1)"}}>
            💾 حفظ الاختبار
          </button>
        </div>
      )}

      {tab === "take" && (
        <div>
          {!currentQuiz ? (
            <div className="space-y-3">
              {quizzes.length === 0 && <div className={cx.empty}><div className="text-4xl mb-2">📭</div><p className="font-bold">لا توجد اختبارات بعد</p></div>}
              {quizzes.map(q => (
                <div key={q.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <h3 className="font-black text-gray-800">{q.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{q.questions.length} سؤال • {q.createdAt}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setCurrentQuiz(q); setAnswers({}); setSubmitted(false); }}
                      className={cx.btn}>ابدأ الاختبار</button>
                    <button onClick={() => { if(window.confirm("حذف الاختبار؟")) saveQuizzes(quizzes.filter(x=>x.id!==q.id)); }}
                      className="px-3 py-2 rounded-xl bg-red-50 text-red-500 font-bold text-sm hover:bg-red-100">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          ) : submitted ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className={"text-6xl mb-4"}>{score.percent >= 60 ? "🎉" : "📚"}</div>
              <h2 className="text-2xl font-black text-gray-800 mb-2">{score.percent >= 60 ? "أحسنت!" : "حاول مرة أخرى"}</h2>
              <div className={"text-5xl font-black mb-2 " + (score.percent>=60?"text-green-600":"text-red-500")}>{score.percent}%</div>
              <p className="text-gray-500 mb-1">الدرجة: <span className="font-black">{score.earned}</span> من <span className="font-black">{score.total}</span></p>
              <p className="text-gray-400 text-sm mb-6">الطالب: {score.studentName}</p>
              <div className="flex gap-2 justify-center flex-wrap">
                <button onClick={() => printResult(score)} className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm">🖨️ طباعة النتيجة</button>
                <button onClick={() => { setCurrentQuiz(null); setSubmitted(false); }} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm">← الاختبارات</button>
              </div>
            </div>
          ) : (
            <div>
              <div className="bg-blue-50 rounded-2xl p-5 mb-5 flex flex-wrap gap-3 items-end justify-between">
                <div>
                  <h3 className="font-black text-blue-800 text-lg">{currentQuiz.title}</h3>
                  {currentQuiz.description && <p className="text-blue-600 text-sm mt-1">{currentQuiz.description}</p>}
                </div>
                <button onClick={() => setCurrentQuiz(null)} className="text-xs text-gray-500 font-bold hover:text-gray-700">← العودة</button>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-black text-gray-500 mb-1 block">👤 اسم الطالب</label>
                    <input value={studentName} onChange={e => setStudentName(e.target.value)} placeholder="أدخل اسمك الكامل"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-xs font-black text-gray-500 mb-1 block">🪪 رقم الهوية (اختياري)</label>
                    <input value={studentId} onChange={e => setStudentId(e.target.value)} placeholder="رقم الهوية"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />
                  </div>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                {currentQuiz.questions.map((q, i) => (
                  <div key={q.id} className={cx.card}>
                    <p className="font-black text-gray-800 mb-3"><span className="text-blue-600 ml-1">{i+1}.</span>{q.text} <span className="text-xs text-gray-400">({q.points} درجة)</span></p>
                    {q.type === "mcq" ? (
                      <div className="space-y-2">
                        {q.options.filter(Boolean).map((opt, j) => (
                          <button key={j} onClick={() => setAnswers(a=>({...a,[q.id]:j}))}
                            className={"w-full text-right px-4 py-3 rounded-xl border-2 font-bold text-sm transition-all " + (answers[q.id]===j?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-700 border-gray-200 hover:border-blue-300")}>
                            <span className="font-black ml-2">{["أ","ب","ج","د"][j]}</span> {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <button onClick={() => setAnswers(a=>({...a,[q.id]:true}))} className={"flex-1 py-3 rounded-xl font-black border-2 " + (answers[q.id]===true?"bg-green-500 text-white border-green-500":"bg-white text-gray-600 border-gray-200 hover:border-green-300")}>✅ صح</button>
                        <button onClick={() => setAnswers(a=>({...a,[q.id]:false}))} className={"flex-1 py-3 rounded-xl font-black border-2 " + (answers[q.id]===false?"bg-red-500 text-white border-red-500":"bg-white text-gray-600 border-gray-200 hover:border-red-300")}>❌ خطأ</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button onClick={submitQuiz} className="w-full py-4 rounded-2xl font-black text-white text-base" style={{background:"linear-gradient(135deg,#0284c7,#0369a1)"}}>
                ✅ تسليم الاختبار
              </button>
            </div>
          )}
        </div>
      )}

      {tab === "results" && (
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-black text-gray-800">نتائج الطلاب ({results.length})</h3>
            {results.length > 0 && <button onClick={() => { if(window.confirm("حذف كل النتائج؟")) saveResults([]); }} className="text-xs text-red-500 font-bold px-3 py-1.5 rounded-lg bg-red-50">🗑️ حذف الكل</button>}
          </div>
          {results.length === 0 && <div className={cx.empty}><div className="text-4xl mb-2">📭</div><p className="font-bold">لا توجد نتائج بعد</p></div>}
          <div className="space-y-2">
            {results.map(r => (
              <div key={r.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 flex-wrap">
                <div className={"w-12 h-12 rounded-full flex items-center justify-center font-black text-sm text-white shrink-0 " + (r.percent>=60?"bg-green-500":"bg-red-500")}>{r.percent}%</div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-gray-800 text-sm truncate">{r.studentName}</p>
                  <p className="text-xs text-gray-400">{r.quizTitle} • {r.earned}/{r.total} • {r.date}</p>
                </div>
                <button onClick={() => printResult(r)} className="text-xs text-blue-600 font-bold px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 shrink-0">🖨️</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


function RafflePage() {
  const PRIZES = [
    { label: "بطاقة شحن 50 ريال",  value: 50, emoji: "🥇", color: "#f59e0b", bg: "#fffbeb", border: "#fde68a" },
    { label: "بطاقة شحن 30 ريال",  value: 30, emoji: "🥈", color: "#6366f1", bg: "#eef2ff", border: "#c7d2fe" },
    { label: "بطاقة شحن 20 ريال",  value: 20, emoji: "🥉", color: "#0d9488", bg: "#f0fdfa", border: "#99f6e4" },
  ];
  const CARRIERS = ["STC","موبايلي","زين"];

  const [tab, setTab] = useState("register"); // register | admin | draw | winners
  const [form, setForm] = useState({ name:"", class:"", carrier:"STC" });
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [winners, setWinners] = useState([]);
  const [drawing, setDrawing] = useState(false);
  const [drawStep, setDrawStep] = useState(-1); // which prize is being drawn
  const [spinName, setSpinName] = useState("");
  const [adminPin, setAdminPin] = useState("");
  const [pinOk, setPinOk] = useState(false);
  const [pinErr, setPinErr] = useState(false);
  const ADMIN_PIN = import.meta.env.VITE_RAFFLE_PIN || "1234";

  useEffect(() => {
    Promise.all([
      DB.get("school-raffle-entries", []),
      DB.get("school-raffle-winners", []),
    ]).then(([e, w]) => {
      setEntries(Array.isArray(e) ? e : []);
      setWinners(Array.isArray(w) ? w : []);
      setLoading(false);
    });
  }, []);

  // تسجيل طالب
  const handleRegister = async () => {
    if (!form.name.trim()) { alert("أدخل اسمك"); return; }
    if (!form.class.trim()) { alert("أدخل فصلك"); return; }
    const dup = entries.find(e => e.name.trim() === form.name.trim() && e.class === form.class);
    if (dup) { alert("تم تسجيلك مسبقاً!"); return; }
    setSaving(true);
    const newEntry = { id: Date.now(), ...form, registeredAt: new Date().toLocaleString("ar-SA") };
    const updated = [...entries, newEntry];
    setEntries(updated);
    await DB.set("school-raffle-entries", updated);
    setRegistered(true); setSaving(false);
  };

  // السحب الآلي
  const runDraw = async () => {
    if (entries.length < PRIZES.length) { alert(`يجب أن يكون هناك على الأقل ${PRIZES.length} مشتركين`); return; }
    setDrawing(true);
    const pool = [...entries];
    const drawn = [];

    for (let i = 0; i < PRIZES.length; i++) {
      setDrawStep(i);
      // تأثير دوران الأسماء
      await new Promise(res => {
        let count = 0;
        const total = 30 + i * 10;
        const interval = setInterval(() => {
          const rand = pool[Math.floor(Math.random() * pool.length)];
          setSpinName(rand.name);
          count++;
          if (count >= total) {
            clearInterval(interval);
            // اختيار الفائز الحقيقي
            const winIdx = Math.floor(Math.random() * pool.length);
            const winner = pool.splice(winIdx, 1)[0];
            setSpinName(winner.name);
            drawn.push({ ...winner, prize: PRIZES[i] });
            setTimeout(res, 1200);
          }
        }, 80 - i * 10);
      });
      await new Promise(res => setTimeout(res, 800));
    }

    setWinners(drawn);
    await DB.set("school-raffle-winners", drawn);
    setDrawing(false);
    setDrawStep(-1);
    setTab("winners");
  };

  const resetAll = async () => {
    if (!confirm("⚠️ هل تريد إعادة ضبط السحب وحذف جميع المشتركين والفائزين؟")) return;
    setEntries([]); setWinners([]); setRegistered(false);
    await DB.set("school-raffle-entries", []);
    await DB.set("school-raffle-winners", []);
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-5xl animate-bounce">🎰</div>
    </div>
  );

  return (
    <div className="space-y-5" dir="rtl">
      <style>{`
        @keyframes spin-name { 0%{transform:scale(.9);opacity:.6} 50%{transform:scale(1.05);opacity:1} 100%{transform:scale(.9);opacity:.6} }
        .spin-name { animation: spin-name .16s ease-in-out infinite; }
        @keyframes winner-pop { 0%{transform:scale(0) rotate(-10deg);opacity:0} 70%{transform:scale(1.1) rotate(2deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
        .winner-pop { animation: winner-pop .6s cubic-bezier(.34,1.56,.64,1) forwards; }
        @keyframes confetti-fall { 0%{transform:translateY(-20px) rotate(0deg);opacity:1} 100%{transform:translateY(60px) rotate(360deg);opacity:0} }
        .conf { animation: confetti-fall 1.5s ease-in forwards; position:absolute; pointer-events:none; }
      `}</style>

      {/* Header */}
      <div className="page-header-bar relative overflow-hidden" style={{background:"linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)"}}>
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-2xl font-black">🎰 سحب الجوائز</h2>
            <p className="opacity-80 text-sm mt-1">بطاقات شحن 20 · 30 · 50 ريال</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="bg-white bg-opacity-20 rounded-xl px-3 py-1.5 font-black">{entries.length} مشترك</span>
          </div>
        </div>
      </div>

      {/* تبويبات */}
      <div className="flex gap-2">
        {[
          { id:"register", label:"🎟 تسجيل" },
          { id:"admin",    label:"⚙️ الإدارة" },
          { id:"winners",  label:"🏆 الفائزون" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 py-2.5 rounded-2xl font-black text-sm transition-all ${tab === t.id ? "bg-purple-600 text-white shadow-md" : "bg-white text-gray-600 hover:bg-purple-50 border border-gray-200"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ===== تسجيل الطالب ===== */}
      {tab === "register" && (
        <div className="space-y-4">
          {/* الجوائز */}
          <div className="grid grid-cols-3 gap-3">
            {PRIZES.map(p => (
              <div key={p.value} className="rounded-2xl p-4 text-center border-2" style={{background:p.bg, borderColor:p.border}}>
                <div className="text-3xl">{p.emoji}</div>
                <div className="font-black mt-1 text-sm" style={{color:p.color}}>{p.value} ريال</div>
                <div className="text-xs text-gray-500 mt-0.5">بطاقة شحن</div>
              </div>
            ))}
          </div>

          {registered ? (
            <div className="bg-green-50 border-2 border-green-300 rounded-3xl p-8 text-center">
              <div className="text-5xl mb-3">✅</div>
              <h3 className="text-xl font-black text-green-700">تم تسجيلك بنجاح!</h3>
              <p className="text-green-600 mt-2">اسمك في القرعة — بالتوفيق 🍀</p>
              <p className="text-sm text-gray-400 mt-3">{form.name} — {form.class} — {form.carrier}</p>
              <button onClick={() => { setRegistered(false); setForm({ name:"", class:"", carrier:"STC" }); }}
                className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 text-sm">
                تسجيل طالب آخر
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-purple-100 space-y-4">
              <h3 className="font-black text-purple-800 text-lg text-center">🎟 سجّل الآن</h3>

              <div>
                <label className={cx.labelX}>اسمك الكامل</label>
                <input value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))}
                  placeholder="أدخل اسمك الثلاثي"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold" />
              </div>

              <div>
                <label className={cx.labelX}>الفصل الدراسي</label>
                <input value={form.class} onChange={e => setForm(f => ({...f,class:e.target.value}))}
                  placeholder="مثال: أول أ — ثاني ب"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm font-bold" />
              </div>

              <div>
                <label className={cx.labelX}>نوع الشريحة</label>
                <div className="grid grid-cols-3 gap-2">
                  {CARRIERS.map(c => (
                    <button key={c} onClick={() => setForm(f => ({...f,carrier:c}))}
                      className={`py-3 rounded-2xl font-black text-sm border-2 transition-all ${form.carrier === c
                        ? c === "STC" ? "bg-purple-600 text-white border-purple-600"
                          : c === "موبايلي" ? "bg-green-600 text-white border-green-600"
                          : "bg-yellow-500 text-white border-yellow-500"
                        : "bg-gray-50 text-gray-600 border-gray-200"}`}>
                      {c === "STC" ? "🟣 STC" : c === "موبايلي" ? "🟢 موبايلي" : "🟡 زين"}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={handleRegister} disabled={saving}
                className="w-full py-4 rounded-2xl font-black text-white text-base hover:shadow-lg transition-all disabled:opacity-50"
                style={{background:"linear-gradient(135deg,#7c3aed,#db2777)"}}>
                {saving ? "جاري التسجيل…" : "🎟 اشترك في السحب"}
              </button>
            </div>
          )}

          {entries.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
              <p className="text-sm text-gray-500">عدد المشتركين: <span className="font-black text-purple-700 text-lg">{entries.length}</span></p>
            </div>
          )}
        </div>
      )}

      {/* ===== لوحة الإدارة ===== */}
      {tab === "admin" && (
        <div className="space-y-4">
          {!pinOk ? (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 max-w-sm mx-auto text-center">
              <div className="text-4xl mb-3">🔐</div>
              <h3 className="font-black text-gray-800 mb-4">كود الإدارة</h3>
              <input type="password" value={adminPin} onChange={e => { setAdminPin(e.target.value); setPinErr(false); }}
                placeholder="أدخل الكود"
                className={`w-full px-4 py-3 rounded-2xl border-2 text-center text-xl font-black tracking-widest focus:outline-none ${pinErr ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-purple-400"}`} />
              {pinErr && <p className="text-red-500 text-xs font-bold mt-2">كود خاطئ</p>}
              <button onClick={() => { if (adminPin === ADMIN_PIN) { setPinOk(true); } else { setPinErr(true); } }}
                className="mt-4 w-full py-3 bg-purple-600 text-white font-black rounded-2xl hover:bg-purple-700">
                دخول
              </button>

            </div>
          ) : (
            <div className="space-y-4">
              {/* زر السحب الكبير */}
              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-amber-500 rounded-b-2xl p-8 text-center text-white shadow-xl">
                <div className="text-5xl mb-3">🎰</div>
                <h3 className="text-2xl font-black mb-2">بدء السحب الآلي</h3>
                <p className="opacity-80 text-sm mb-6">{entries.length} مشترك · 3 فائزين</p>
                <button onClick={runDraw} disabled={drawing || entries.length < 3}
                  className="px-10 py-4 bg-white text-purple-700 font-black text-xl rounded-2xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  {drawing ? "جاري السحب…" : "🎲 ابدأ السحب"}
                </button>
                {entries.length < 3 && <p className="text-xs opacity-70 mt-3">يجب تسجيل 3 مشتركين على الأقل</p>}
              </div>

              {/* تأثير السحب */}
              {drawing && (
                <div className="bg-white rounded-3xl p-8 text-center shadow-xl border-2 border-purple-200">
                  <div className="text-4xl mb-2">{PRIZES[drawStep]?.emoji || "🎰"}</div>
                  <p className="text-sm text-gray-500 font-bold mb-3">{PRIZES[drawStep]?.label || "جاري السحب"}</p>
                  <div className="spin-name text-3xl font-black text-purple-700 min-h-12 flex items-center justify-center">
                    {spinName || "…"}
                  </div>
                  <div className="flex gap-2 justify-center mt-4">
                    {PRIZES.map((p,i) => (
                      <div key={i} className={`w-3 h-3 rounded-full transition-all ${i === drawStep ? "scale-125" : "opacity-30"}`}
                        style={{background:p.color}} />
                    ))}
                  </div>
                </div>
              )}

              {/* قائمة المشتركين */}
              <div className={cx.cardSm}>
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-black text-gray-800">قائمة المشتركين ({entries.length})</span>
                  <button onClick={resetAll} className="text-xs text-red-500 font-bold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100">
                    🗑 إعادة ضبط
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                  {entries.length === 0 ? (
                    <p className="p-6 text-center text-gray-400 text-sm">لا يوجد مشتركون بعد</p>
                  ) : entries.map((e, i) => (
                    <div key={e.id} className="flex items-center gap-3 px-4 py-3">
                      <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-500 text-xs font-black flex items-center justify-center">{i+1}</span>
                      <div className="flex-1">
                        <span className="font-bold text-gray-800 text-sm">{e.name}</span>
                        <span className="text-xs text-gray-400 mr-2">— {e.class}</span>
                      </div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${e.carrier === "STC" ? "bg-purple-100 text-purple-700" : e.carrier === "موبايلي" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {e.carrier}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===== الفائزون ===== */}
      {tab === "winners" && (
        <div className="space-y-4">
          {winners.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
              <div className="text-5xl mb-3">🏆</div>
              <p className="font-black text-gray-600">لم يُجرَ السحب بعد</p>
              <p className="text-sm text-gray-400 mt-1">اذهب للإدارة وابدأ السحب</p>
            </div>
          ) : (
            <>
              <div className="bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 rounded-3xl p-6 text-center shadow-xl">
                <div className="text-4xl mb-2">🎊</div>
                <h3 className="text-2xl font-black text-amber-900">الفائزون بالسحب!</h3>
                <p className="text-amber-800 text-sm mt-1">مبروك للفائزين 🎉</p>
              </div>
              <div className="space-y-4">
                {winners.map((w, i) => (
                  <div key={i} className="winner-pop rounded-3xl p-6 border-2 shadow-lg text-center" style={{background:w.prize.bg, borderColor:w.prize.border, animationDelay:(i*0.2)+"s"}}>
                    <div className="text-5xl mb-2">{w.prize.emoji}</div>
                    <div className="text-3xl font-black mb-1" style={{color:w.prize.color}}>{w.name}</div>
                    <div className="text-sm text-gray-500 mb-3">{w.class}</div>
                    <div className="flex items-center justify-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-black ${w.carrier === "STC" ? "bg-purple-200 text-purple-800" : w.carrier === "موبايلي" ? "bg-green-200 text-green-800" : "bg-yellow-200 text-yellow-800"}`}>
                        {w.carrier === "STC" ? "🟣" : w.carrier === "موبايلي" ? "🟢" : "🟡"} {w.carrier}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-black text-white" style={{background:w.prize.color}}>
                        {w.prize.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => window.print()}
                className="w-full py-3 rounded-2xl bg-gray-800 text-white font-black hover:bg-gray-900">
                🖨 طباعة النتائج
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}


function rwPaperTest(by) {
  const grid = (L, big) => `<div class="tg">${L.map(x => `<span class="${big ? "b" : ""}">${x}</span>`).join("")}</div>`;
  const body = RW_PS.map(p => `<section class="pg">${inHdr("أداة قياس المستوى القرائي — " + ["الصف الأول", "الصف الثاني", "الصف الثالث"][p.g - 1] + " المتوسط", `${maDay(new Date())}<br>${asmHij(new Date())}`)}
    <div class="info"><span>👤 الطالب: ..............................</span><span>🏫 الفصل: ..........</span><span>📅 التاريخ: ....../....../١٤٤٨هـ</span></div>
    <h3>${RW_T.L.t} <small>(ضع ✗ على الخطأ) — الصحيح: ...... / ${maAr(RW_T.L.it.length)}</small></h3>${grid(RW_T.L.it)}
    <h3>${RW_T.S.t} <small>— الصحيح: ...... / ${maAr(RW_T.S.it.length)}</small></h3>${grid(RW_T.S.it)}
    <h3>${RW_T.W.t} <small>— الصحيح: ...... / ${maAr(RW_T.W.it.length)}</small></h3>${grid(RW_T.W.it, 1)}
    <h3>٤) قراءة نص جهراً: «${p.t}» <small>— الكلمات المقروءة: ...... • الأخطاء: ...... • الزمن: ...... ثانية</small></h3><div class="ps">${p.x}</div>
    <h3>٥) الفهم القرائي <small>— الصحيح: ...... / ٥</small></h3><table><tbody>${p.q.map(([q, a], i) => `<tr><td style="width:24px">${maAr(i + 1)}</td><td class="r">${q} <small style="color:#64748b">(${a})</small></td><td style="width:60px">☐</td></tr>`).join("")}</tbody></table>
    <h3>النتيجة</h3><table><thead><tr><th>الحروف</th><th>المقاطع</th><th>الكلمات</th><th>دقة النص</th><th>الطلاقة (كلمة/د)</th><th>الفهم</th><th>المرحلة</th><th>التصنيف</th></tr></thead><tbody><tr><td>٪</td><td>٪</td><td>٪</td><td>٪</td><td></td><td>٪</td><td></td><td></td></tr></tbody></table>
    <div class="stg">${RW_STG.slice(1).map((x, i) => `<span>${maAr(i + 1)}) ${x[0]} ${x[1] ? "— " + RW_LV.find(l => l.k === x[1]).t : ""}</span>`).join("")}</div>
    ${inSig(by || "معلم المادة", "الموجّه الطلابي")}</section>`).join("");
  inOpen(body, "أداة قياس المستوى القرائي", trPrintCss("#b45309") + `.tg{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 6px}.tg span{border:1.5px solid #cbd5e1;border-radius:7px;min-width:34px;text-align:center;padding:2px 6px;font-family:Amiri,'Traditional Arabic',serif;font-size:19px}.tg span.b{font-size:17px}.ps{font-family:Amiri,'Traditional Arabic',serif;font-size:17px;line-height:2.2;text-align:justify;border:1.5px solid #fde68a;border-radius:10px;padding:6px 12px}h3 small{font-weight:700;color:#64748b;font-size:10px}.stg{font-size:9.5px;line-height:1.9;display:grid;grid-template-columns:1fr 1fr;margin-top:4px}`);
}

const RW_SK = ["تمييز الحروف وأصواتها", "التمييز بين الحروف المتشابهة رسماً", "قراءة المقاطع الصوتية", "قراءة الكلمات", "قراءة الجمل القصيرة", "مراعاة الحركات والضبط", "الطلاقة (السرعة والدقة)", "الفهم القرائي", "الكتابة والإملاء"];

const RW_PL = ["القراءة الموجهة داخل الحصة", "برنامج علاجي / حصص تقوية", "القرين المساعد", "البطاقات والألعاب القرائية", "القراءة المنزلية اليومية", "التواصل مع ولي الأمر", "الإحالة للموجّه الطلابي", "الإحالة لبرنامج صعوبات التعلم"];

const RW_ST = [{ k: "c", t: "مستمر", ic: "⏳", c: "#dc2626", bg: "#fee2e2" }, { k: "i", t: "تحسّن ملحوظ", ic: "📈", c: "#ca8a04", bg: "#fef9c3" }, { k: "o", t: "تجاوز الضعف", ic: "✅", c: "#16a34a", bg: "#dcfce7" }];

function ReadingWeakPage({ by = "", admin = false }) {
  const { classes, studentsOf, ready } = trUseRoster(); const { put, st } = trUseSaver();
  const [tab, setTab] = useState("cls"); const [ck, setCk] = useState(""); const [all, setAll] = useState(null); const [open, setOpen] = useState(null); const [q, setQ] = useState(""); const [fl, setFl] = useState("all"); const [fu, setFu] = useState(""); const [ms, setMs] = useState(null); const [cp, setCp] = useState("");
  const rwLink = (() => { try { return location.origin + location.pathname + "#rwt"; } catch { return "#rwt"; } })();
  const saveMs = (s, c, m, R) => { const cur = recOf(c, s.id) || {}; const H = [...maArr(cur.ms), m].slice(-12); const prev = maArr(cur.ms).slice(-1)[0]; const st = R.stage === 6 ? "o" : prev && prev.stage < R.stage ? "i" : (cur.st || "c");
    setR(c, s, { ms: H, stage: R.stage, lv: R.lv || (cur.lv ? cur.lv : ""), ...(R.lv ? { lv: R.lv } : {}), sk: R.sk, ...(maArr(cur.pl).length ? {} : { pl: R.pl }), st, ...(cur.lv || R.lv ? {} : { st: "o" }) }); setMs(null); setOpen(s.id); };
  useEffect(() => { if (!ck && classes.length) setCk(classes[0].ck); }, [classes.length]);
  useEffect(() => { (async () => setAll(ptObj(await maGet(RW_NODE))))(); }, []);
  const recOf = (c, sid) => ptObj(all && all[c])[sid];
  const setR = (c, s, patch) => { setAll(A => { const n = { ...ptObj(A) }; const cl = { ...ptObj(n[c]) }; const cur = { sid: s.id, name: s.name, ck: c, d: maKey(new Date()), ...(cl[s.id] || {}), ...patch, by: by || (cl[s.id] && cl[s.id].by) || "", at: Date.now() }; if (patch.lv === null) delete cl[s.id]; else cl[s.id] = cur; n[c] = cl; return n; }); if (patch.lv === null) { put(`${RW_NODE}/${c}/${s.id}`, null); return; } const base = `${RW_NODE}/${c}/${s.id}`; const cur = recOf(c, s.id) || {}; if (!cur.sid) { put(`${base}/sid`, s.id); put(`${base}/name`, s.name); put(`${base}/ck`, c); put(`${base}/d`, maKey(new Date())); } put(`${base}/by`, by || cur.by || ""); put(`${base}/at`, Date.now()); Object.entries(patch).forEach(([k, v]) => put(`${base}/${k}`, v === "" || (Array.isArray(v) && !v.length) ? null : v)); };
  const flat = Object.values(ptObj(all)).flatMap(c => Object.values(ptObj(c))).filter(x => x && x.lv);
  const S = studentsOf(ck);
  const cntBy = (L, f) => L.filter(f).length;
  const lvOf = k => RW_LV.find(x => x.k === k); const stOf = k => RW_ST.find(x => x.k === (k || "c"));
  const printList = (L, title) => {
    const rows = L.map((x, i) => { const V = lvOf(x.lv), T = stOf(x.st); return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(x.name)}</b></td><td>${maClassName(x.ck)}</td><td><span class="lvb" style="background:${V.bg};color:${V.c}">${V.ic} ${V.t}</span>${x.stage ? `<br><small>المرحلة ${maAr(x.stage)}</small>` : ""}</td><td class="note">${maArr(x.sk).map(ptEsc).join("، ") || "—"}</td><td class="note">${maArr(x.pl).map(ptEsc).join("، ") || "—"}</td><td><span class="lvb" style="background:${T.bg};color:${T.c}">${T.ic} ${T.t}</span></td><td class="note">${ptEsc(x.c || "")}${maArr(x.fu).length ? `<br><i>آخر متابعة: ${ptEsc(maArr(x.fu).slice(-1)[0].n)}</i>` : ""}</td></tr>`; }).join("");
    const n = L.length, sv = cntBy(L, x => x.lv === "s"), md = cntBy(L, x => x.lv === "m"), bs = cntBy(L, x => x.lv === "b");
    inOpen(`<section class="pg">${inHdr("سجل حصر الطلاب ذوي الضعف القرائي", `${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <div class="info"><span>📍 ${ptEsc(title)}</span>${by ? `<span>👤 المعلم: ${ptEsc(by)}</span>` : ""}<span>📖 إجمالي المحصورين: ${maAr(n)}</span></div>
      <div class="kp4" style="--n:6"><div style="background:#fee2e2;border-color:#dc2626;color:#dc2626"><b>${maAr(sv)}</b>🔴 ضعف شديد</div><div style="background:#fef3c7;border-color:#d97706;color:#d97706"><b>${maAr(md)}</b>🟠 ضعف متوسط</div><div style="background:#fef9c3;border-color:#ca8a04;color:#ca8a04"><b>${maAr(bs)}</b>🟡 ضعف بسيط</div>${RW_ST.map(T => `<div style="background:${T.bg};border-color:${T.c};color:${T.c}"><b>${maAr(cntBy(L, x => (x.st || "c") === T.k))}</b>${T.ic} ${T.t}</div>`).join("")}</div>
      <table><thead><tr><th style="width:24px">م</th><th class="r">اسم الطالب</th><th>الفصل</th><th>درجة الضعف</th><th>المهارات المتأثرة</th><th>الإجراءات العلاجية</th><th>الحالة</th><th>ملاحظات المعلم</th></tr></thead><tbody>${rows || `<tr><td colspan="8">لا يوجد طلاب محصورون</td></tr>`}</tbody></table>
      <h3>📌 مؤشرات التشخيص المعتمدة</h3><div style="font-size:10px;line-height:1.8">${RW_LV.map(l => `${l.ic} <b>${l.t}:</b> ${l.d}.`).join(" &nbsp; ")} &nbsp; — معيار الإتقان ٨٠٪ لكل مهارة.</div>
      ${inSig(by || "معلم المادة", "الموجّه الطلابي")}</section>`, "حصر الضعف القرائي", trPrintCss("#b45309"));
  };
  const printCard = x => { const V = lvOf(x.lv), T = stOf(x.st);
    inOpen(`<section class="pg">${inHdr("بطاقة متابعة طالب — الضعف القرائي", `${maDay(new Date())}<br>${asmHij(new Date())}`)}
      <div class="info"><span>👤 الطالب: <b>${ptEsc(x.name)}</b></span><span>🏫 ${maClassName(x.ck)}</span><span>📅 تاريخ الحصر: ${x.d ? asmHij(maDate(x.d)) : "—"}</span><span>✍️ ${ptEsc(x.by || by || "")}</span></div>
      <div class="kp4" style="--n:2"><div style="background:${V.bg};border-color:${V.c};color:${V.c}"><b>${V.ic}</b>${V.t}</div><div style="background:${T.bg};border-color:${T.c};color:${T.c}"><b>${T.ic}</b>${T.t}</div></div>
      <h3>🔍 المهارات القرائية</h3><table><thead><tr><th class="r">المهارة</th><th style="width:22%">الحالة</th></tr></thead><tbody>${RW_SK.map(k => `<tr><td class="r">${k}</td><td>${maArr(x.sk).includes(k) ? '<span class="lvb" style="background:#fee2e2;color:#dc2626">يحتاج علاجاً</span>' : '<span class="lvb" style="background:#dcfce7;color:#16a34a">متمكن</span>'}</td></tr>`).join("")}</tbody></table>
      ${maArr(x.ms).length ? `<h3>📏 نتائج قياس المستوى القرائي (معيار الإتقان ٨٠٪)</h3><table><thead><tr><th>التاريخ</th><th>الحروف</th><th>المقاطع</th><th>الكلمات</th><th>دقة النص</th><th>الطلاقة (كلمة/د)</th><th>الفهم</th><th class="r">المرحلة</th></tr></thead><tbody>${maArr(x.ms).map(a => { const P = a.pc || {}; const f = v => v == null ? "—" : maAr(v) + "٪"; return `<tr><td>${asmHij(maDate(a.d))}</td><td>${f(P.L)}</td><td>${f(P.S)}</td><td>${f(P.W)}</td><td>${f(P.P)}</td><td>${a.wpm == null ? "—" : maAr(a.wpm)}</td><td>${f(P.C)}</td><td class="r"><b>${maAr(a.stage)}</b> — ${RW_STG[a.stage][0]}</td></tr>`; }).join("")}</tbody></table>` : ""}
      <h3>🩺 الإجراءات العلاجية</h3><div style="font-size:11px;line-height:2">${maArr(x.pl).map(p => `☑ ${ptEsc(p)}`).join(" &nbsp; ") || "—"}</div>
      <h3>📝 ملاحظات المعلم</h3><div style="font-size:11px;line-height:1.9;border:1px solid #e2e8f0;border-radius:8px;padding:6px 10px;min-height:40px">${ptEsc(x.c || "")}</div>
      <h3>📈 سجل المتابعة</h3><table><thead><tr><th style="width:26%">التاريخ</th><th class="r">الملاحظة</th><th style="width:20%">المعلم</th></tr></thead><tbody>${maArr(x.fu).map(f => `<tr><td>${asmHij(maDate(f.d))}</td><td class="r">${ptEsc(f.n)}</td><td>${ptEsc(f.by || "")}</td></tr>`).join("") || `<tr><td colspan="3" style="height:60px"></td></tr>`}</tbody></table>
      <div style="margin-top:10px;font-size:11px;font-weight:800">توقيع ولي الأمر بالعلم: ........................</div>
      ${inSig(x.by || by || "", "الموجّه الطلابي")}</section>`, "بطاقة متابعة", trPrintCss("#b45309"));
  };
  const classL = S.map(s => ({ s, r: recOf(ck, s.id) }));
  const flagged = classL.filter(x => x.r && x.r.lv);
  const sumL = flat.filter(x => (fl === "all" || x.lv === fl || (x.st || "c") === fl) && (!q || String(x.name).includes(q))).sort((a, b) => String(a.ck).localeCompare(String(b.ck)) || (a.lv === b.lv ? 0 : a.lv === "s" ? -1 : 1));
  return <div className="tr grid gap-3" dir="rtl"><style>{TR_CSS}</style>
    <div className="tr-hero" style={{ background: "linear-gradient(135deg,#7c2d12,#c2410c 55%,#f59e0b)" }}><h2>📖 حصر الطلاب ذوي الضعف القرائي وقياس مستواهم</h2><p>قياس المستوى القرائي بالمراحل الست ومعيار الإتقان ٨٠٪ • التصنيف (شديد / متوسط / بسيط) • المهارات المتأثرة • الإجراءات العلاجية • متابعة التحسن والطباعة</p></div>
    {admin && <div className="tr-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", background: "#fffbeb", border: "2px solid #fde68a" }}><b style={{ fontSize: 13 }}>🔗 رابط المعلمين:</b><span dir="ltr" style={{ flex: "1 1 200px", minWidth: 0, fontSize: 12.5, background: "#fff", borderRadius: 8, padding: "5px 10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{rwLink}</span><button className="tr-btn" onClick={() => { try { navigator.clipboard.writeText(rwLink); setCp("✅ نُسخ"); setTimeout(() => setCp(""), 2000); } catch { window.prompt("انسخ الرابط:", rwLink); } }}>📋 {cp || "نسخ"}</button><a className="tr-btn" style={{ background: "#25d366", color: "#fff", border: "none", textDecoration: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`📖 زملائي المعلمين الكرام\nرابط حصر الطلاب ذوي الضعف القرائي وقياس مستواهم القرائي — ادخل برقم هويتك واختر الفصل:\n${rwLink}\n\nشاكرين تعاونكم — إدارة المدرسة`)}`}>💬 واتساب</a></div>}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="tr-btn" onClick={() => rwPaperTest(by)}>🖨️ أداة القياس الورقية (للصفوف الثلاثة)</button><details className="tr-card" style={{ flex: "1 1 300px", padding: "8px 12px" }}><summary style={{ cursor: "pointer", fontWeight: 900, color: "#9a3412" }}>📚 مراحل التصنيف القرائي ومعاييره</summary><div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 2, marginTop: 4 }}>{RW_STG.slice(1).map((x, i) => <div key={i}><b>المرحلة {maAr(i + 1)}:</b> {x[0]} {x[1] ? <span style={{ color: RW_LV.find(l => l.k === x[1]).c }}>— {RW_LV.find(l => l.k === x[1]).t}</span> : <span style={{ color: "#16a34a" }}>— لا يوجد ضعف</span>}</div>)}<div style={{ color: "#64748b" }}>تُحدَّد المرحلة بأول مهارة لم يبلغ فيها الطالب معيار الإتقان (٨٠٪): الحروف ← المقاطع ← الكلمات ← دقة قراءة النص ← الفهم والطلاقة.</div></div></details></div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{[["cls", "🏫 الحصر حسب الفصل"], ["sum", `📊 خلاصة المدرسة (${maAr(flat.length)})`]].map(([k, l]) => <button key={k} className={`tr-chip ${tab === k ? "on" : ""}`} style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => setTab(k)}>{l}</button>)}<span className="tr-save" style={{ marginRight: "auto", alignSelf: "center", color: st.startsWith("⚠") ? "#dc2626" : "#16a34a" }}>{st}</span></div>
    {!ready || !all ? <div className="tr-card" style={{ textAlign: "center", color: "#94a3b8" }}>⏳</div> : tab === "cls" ? <>
      <div className="tr-card" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "end" }}>
        <label style={{ fontSize: 12, fontWeight: 900, color: "#475569", display: "grid", gap: 4, flex: "1 1 200px" }}>🏫 الفصل<select className="tr-inp" value={ck} onChange={e => { setCk(e.target.value); setOpen(null); }}>{classes.map(c => { const n = Object.values(ptObj(all[c.ck])).filter(x => x && x.lv).length; return <option key={c.ck} value={c.ck}>{maClassName(c.ck)}{n ? ` — ${maAr(n)} محصور` : ""}</option>; })}</select></label>
        <div style={{ display: "flex", gap: 6 }}><span className="lvb tr-chip" style={{ background: "#fee2e2", color: "#dc2626", borderColor: "#fecaca" }}>🔴 {maAr(flagged.filter(x => x.r.lv === "s").length)} شديد</span><span className="tr-chip" style={{ background: "#fef3c7", color: "#b45309", borderColor: "#fde68a" }}>🟠 {maAr(flagged.filter(x => x.r.lv === "m").length)} متوسط</span></div>
        <button className="tr-btn g" onClick={() => printList(flagged.map(x => x.r), maClassName(ck))}>🖨️ طباعة سجل الفصل</button>
      </div>
      <div className="tr-card" style={{ padding: 8 }}>
        {!S.length && <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 20 }}>لا يوجد طلاب في هذا الفصل</div>}
        {classL.map(({ s, r }, i) => { const V = r && lvOf(r.lv); const isO = open === s.id; return <div key={s.id} style={{ borderBottom: "1px solid #f1f5f9", padding: "8px 6px", background: V ? `linear-gradient(90deg,#fff,${V.bg})` : "#fff", borderRadius: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ minWidth: 26, height: 26, borderRadius: 8, background: "#f1f5f9", color: "#64748b", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 900 }}>{maAr(i + 1)}</span>
            <b style={{ flex: "1 1 160px", fontSize: 14 }}>{s.name}</b>
            <div style={{ display: "flex", gap: 4 }}>{[{ k: null, t: "لا يوجد", c: "#64748b", bg: "#f8fafc", ic: "—" }, ...RW_LV].map(L => { const on = (r && r.lv) === L.k || ((!r || !r.lv) && L.k === null); return <button key={String(L.k)} className="tr-chip" style={on ? { background: L.k ? L.c : "#334155", color: "#fff", borderColor: "transparent" } : { color: L.c }} onClick={() => { if (L.k === null) { if (r && (r.c || maArr(r.sk).length) && !window.confirm(`إزالة ${s.name} من الحصر وحذف بياناته؟`)) return; setR(ck, s, { lv: null }); setOpen(null); } else { setR(ck, s, { lv: L.k }); setOpen(s.id); } }}>{L.k ? L.ic + " " : ""}{L.t}</button>; })}</div>
            <button className="tr-chip" style={{ background: "#fff7ed", color: "#c2410c", borderColor: "#fdba74" }} onClick={() => setMs({ s, ck })}>📏 قياس{r && maArr(r.ms).length ? ` (${maAr(maArr(r.ms).length)})` : ""}</button>
            {r && <button className="tr-chip" onClick={() => setOpen(isO ? null : s.id)}>{isO ? "▲ إغلاق" : "▼ التفاصيل"}</button>}
          </div>
          {r && r.stage && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412", marginTop: 3, paddingRight: 34 }}>📏 آخر قياس: المرحلة {maAr(r.stage)} — {RW_STG[r.stage][0]}{(() => { const L = maArr(r.ms); const a = L[L.length - 1]; return a ? ` • ${asmHij(maDate(a.d))}${a.wpm != null ? ` • ${maAr(a.wpm)} كلمة/د` : ""}${L.length > 1 ? ` • ${L[0].stage < a.stage ? "📈 تحسّن من المرحلة " + maAr(L[0].stage) : L[0].stage > a.stage ? "📉 تراجع" : "ثابت"}` : ""}` : ""; })()}</div>}
          {r && !isO && (maArr(r.sk).length > 0 || r.c) && <div style={{ fontSize: 12, color: "#475569", fontWeight: 700, marginTop: 4, paddingRight: 34 }}>{maArr(r.sk).length ? `🔍 ${maArr(r.sk).join("، ")}` : ""}{r.c ? ` • 📝 ${r.c}` : ""} <span className="tr-chip" style={{ padding: "1px 8px", fontSize: 11, color: stOf(r.st).c }}>{stOf(r.st).ic} {stOf(r.st).t}</span></div>}
          {r && isO && <div style={{ marginTop: 8, padding: "10px 12px", background: "#fff", border: "1.5px solid #fde68a", borderRadius: 14, display: "grid", gap: 8 }}>
            <div><b style={{ fontSize: 12.5, color: "#92400e" }}>🔍 المهارات القرائية المتأثرة</b><div className="tr-tags">{RW_SK.map(k => { const on = maArr(r.sk).includes(k); return <button key={k} className={`tr-tag ${on ? "on" : ""}`} style={on ? { background: "#fee2e2", borderColor: "#fca5a5", color: "#b91c1c" } : undefined} onClick={() => setR(ck, s, { sk: on ? maArr(r.sk).filter(z => z !== k) : [...maArr(r.sk), k] })}>{k}</button>; })}</div></div>
            <div><b style={{ fontSize: 12.5, color: "#92400e" }}>🩺 الإجراءات العلاجية</b><div className="tr-tags">{RW_PL.map(k => { const on = maArr(r.pl).includes(k); return <button key={k} className={`tr-tag ${on ? "on" : ""}`} style={on ? { background: "#dcfce7", borderColor: "#86efac", color: "#166534" } : undefined} onClick={() => setR(ck, s, { pl: on ? maArr(r.pl).filter(z => z !== k) : [...maArr(r.pl), k] })}>{k}</button>; })}</div></div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ fontSize: 12.5, color: "#92400e" }}>📈 الحالة:</b>{RW_ST.map(T => <button key={T.k} className="tr-chip" style={(r.st || "c") === T.k ? { background: T.c, color: "#fff", borderColor: "transparent" } : { color: T.c }} onClick={() => setR(ck, s, { st: T.k })}>{T.ic} {T.t}</button>)}</div>
            <textarea className="tr-ta" value={r.c || ""} onChange={e => setR(ck, s, { c: e.target.value })} placeholder="📝 تعليق المعلم: وصف مستوى القراءة، الأخطاء الشائعة، نقاط القوة…" />
            <div><b style={{ fontSize: 12.5, color: "#92400e" }}>🗓️ سجل المتابعة</b>{maArr(r.fu).map((f, j) => <div key={j} style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", padding: "3px 0" }}>• <span style={{ color: "#94a3b8" }}>{asmHij(maDate(f.d))}</span> — {f.n} {f.by && <small style={{ color: "#94a3b8" }}>({f.by})</small>} <button className="tr-tag" style={{ color: "#dc2626" }} onClick={() => setR(ck, s, { fu: maArr(r.fu).filter((_, z) => z !== j) })}>✕</button></div>)}
              <div style={{ display: "flex", gap: 6, marginTop: 4 }}><input className="tr-inp" style={{ height: 34 }} value={fu} onChange={e => setFu(e.target.value)} placeholder="أضف ملاحظة متابعة (مثال: قرأ الفقرة بطلاقة أفضل)" /><button className="tr-btn" onClick={() => { if (!fu.trim()) return; setR(ck, s, { fu: [...maArr(r.fu), { d: maKey(new Date()), n: fu.trim(), by: by || "" }] }); setFu(""); }}>＋</button></div></div>
            {maArr(r.ms).length > 0 && <div><b style={{ fontSize: 12.5, color: "#92400e" }}>📏 سجل القياس القرائي</b><div style={{ overflowX: "auto" }}><table className="nq-tbl" style={{ marginTop: 4, minWidth: 520 }}><thead><tr><th>التاريخ</th><th>الحروف</th><th>المقاطع</th><th>الكلمات</th><th>دقة النص</th><th>الطلاقة</th><th>الفهم</th><th>المرحلة</th></tr></thead><tbody>{maArr(r.ms).map((a, j) => { const P = a.pc || {}; const f = v => v == null ? "—" : maAr(v) + "٪"; return <tr key={j}><td>{asmHij(maDate(a.d))}</td><td>{f(P.L)}</td><td>{f(P.S)}</td><td>{f(P.W)}</td><td>{f(P.P)}</td><td>{a.wpm == null ? "—" : maAr(a.wpm)}</td><td>{f(P.C)}</td><td><b>{maAr(a.stage)}</b></td></tr>; })}</tbody></table></div></div>}
            <div style={{ display: "flex", gap: 8 }}><button className="tr-btn" onClick={() => printCard(recOf(ck, s.id))}>🖨️ بطاقة متابعة الطالب</button></div>
          </div>}
        </div>; })}
      </div>
    </> : <>
      <div className="tr-stats">{[...RW_LV.map(L => ({ k: L.k, t: L.ic + " " + L.t, n: cntBy(flat, x => x.lv === L.k), c: L.c, bg: L.bg })), ...RW_ST.map(T => ({ k: T.k, t: T.ic + " " + T.t, n: cntBy(flat, x => (x.st || "c") === T.k), c: T.c, bg: T.bg }))].map(x => <div key={x.k} className={`tr-stat ${fl === x.k ? "on" : ""}`} style={{ background: x.bg, color: x.c }} onClick={() => setFl(fl === x.k ? "all" : x.k)}><small>{x.t}</small><b>{maAr(x.n)}</b></div>)}</div>
      <div className="tr-card"><b style={{ color: "#9a3412" }}>🏫 التوزيع على الفصول</b><div style={{ display: "grid", gap: 6, marginTop: 8 }}>{classes.map(c => { const L = Object.values(ptObj(all[c.ck])).filter(x => x && x.lv); if (!L.length) return null; const n = studentsOf(c.ck).length || 1; const sv = cntBy(L, x => x.lv === "s"), md = L.length - sv; return <div key={c.ck} style={{ display: "grid", gridTemplateColumns: "110px minmax(0,1fr) auto", gap: 8, alignItems: "center", fontSize: 12.5, fontWeight: 800 }}><span>{maClassName(c.ck)}</span><div className="tr-stack"><i style={{ display: "block", width: `${sv / n * 100}%`, background: "#dc2626" }} /><i style={{ display: "block", width: `${md / n * 100}%`, background: "#f59e0b" }} /></div><span>🔴 {maAr(sv)} • 🟠 {maAr(md)} <small style={{ color: "#94a3b8" }}>({maAr(Math.round(L.length / n * 100))}٪)</small></span></div>; })}{!flat.length && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب محصورون بعد</div>}</div></div>
      <div className="tr-card"><div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}><input className="tr-inp" style={{ flex: "1 1 180px", height: 36 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث" /><button className="tr-btn g" onClick={() => printList(sumL, "جميع فصول المدرسة")}>🖨️ طباعة سجل المدرسة</button></div>
        <div style={{ overflowX: "auto" }}><table className="nq-tbl" style={{ minWidth: 640 }}><thead><tr><th>م</th><th style={{ textAlign: "right" }}>الطالب</th><th>الفصل</th><th>الدرجة</th><th>المهارات</th><th>الحالة</th><th>المعلم</th><th></th></tr></thead><tbody>{sumL.map((x, i) => { const V = lvOf(x.lv), T = stOf(x.st); return <tr key={x.ck + x.sid}><td>{maAr(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 800 }}>{x.name}</td><td>{maClassName(x.ck)}</td><td><span className="nq-badge" style={{ background: V.bg, color: V.c }}>{V.ic} {V.t}</span></td><td style={{ fontSize: 11.5 }}>{maArr(x.sk).length ? maAr(maArr(x.sk).length) + " مهارات" : "—"}</td><td><span className="nq-badge" style={{ background: T.bg, color: T.c }}>{T.ic} {T.t}</span></td><td style={{ fontSize: 12 }}>{x.by || "—"}</td><td><button className="tr-tag" onClick={() => printCard(x)}>🖨️</button></td></tr>; })}</tbody></table></div></div>
    </>}
    {ms && <RwMeasure s={ms.s} ck={ms.ck} rec={recOf(ms.ck, ms.s.id)} by={by} onClose={() => setMs(null)} onSave={(m, R) => saveMs(ms.s, ms.ck, m, R)} />}
  </div>;
}


const ANN_JUST = "text-align:justify;text-justify:inter-word";

function annJustifyBlock(el, wasCenter) { const t = (el.textContent || "").replace(/\s+/g, " ").trim(); if (!t) return; if (!wasCenter || t.length >= 90) { el.style.textAlign = "justify"; el.style.textJustify = "inter-word"; } else el.style.textAlign = "center"; }

const ANN_END = /[.!؟?:؛»"]\s*$/;

function annMergeLines(root) {
  const leaf = el => /^(P|DIV)$/.test(el.tagName) && !el.querySelector("p,div,li,h1,h2,h3,h4,blockquote,img,table,details,ul,ol") && !el.closest("details,.ann-box,.ann-quote,table") && !el.classList.contains("ann-box");
  const cen = el => /center/.test(el.style.textAlign || el.getAttribute("align") || "");
  // داخل الفقرة: <br> بعد سطر غير منتهٍ ← مسافة
  root.querySelectorAll("br").forEach(br => { const blk = br.closest("p,div,li"); if (!blk || !root.contains(blk) || cen(blk)) return; let t = "", n = br.previousSibling; while (n && n.nodeName !== "BR") { t = (n.textContent || "") + t; n = n.previousSibling; }
    const nx = br.nextSibling; if (t.trim().length >= 60 && !ANN_END.test(t) && nx && (nx.textContent || "").trim()) br.replaceWith(document.createTextNode(" ")); });
  // بين الفقرات المتتالية: فقرة غير منتهية تُدمج مع التي تليها
  [...root.querySelectorAll("p,div")].filter(leaf).forEach(el => { if (!el.parentNode) return; const nx = el.nextElementSibling; const t = (el.textContent || "").trim();
    if (!t || ANN_END.test(t) || cen(el) || t.length < 60 || !nx || !leaf(nx) || cen(nx) || !(nx.textContent || "").trim()) return;
    el.appendChild(document.createTextNode(" ")); while (nx.firstChild) el.appendChild(nx.firstChild); nx.remove(); });
}

function annJustifyRoot(root) { const blocks = [...root.querySelectorAll("p,div,li,h1,h2,h3,h4,blockquote")].filter(b => !b.querySelector("p,div,li,h1,h2,h3,h4,blockquote,img,table,details") && !b.closest("details,.ann-box,table"));
  if (!blocks.length && (root.textContent || "").trim()) { const p = document.createElement("p"); while (root.firstChild) p.appendChild(root.firstChild); root.appendChild(p); blocks.push(p); }
  blocks.forEach(b => { const c = (b.style.textAlign || b.getAttribute("align") || "").toLowerCase() === "center"; const n = (b.textContent || "").trim().length; if (!c || n >= 90) { b.style.textAlign = "justify"; b.style.textJustify = "inter-word"; } }); }

function annPasteClean(html, txt) {
  const esc = t => String(t).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  if (!html) { const P = []; String(txt || "").split(/\r?\n/).map(l => l.trim()).forEach(l => { if (!l) { if (P.length && P[P.length - 1] !== "") P.push(""); return; } const last = P[P.length - 1]; if (last && !ANN_END.test(last) && last.length >= 60) P[P.length - 1] = last + " " + l; else P.push(l); });
    return P.map(l => l ? `<p style="${ANN_JUST}">${esc(l)}</p>` : "").join(""); }
  try { const doc = new DOMParser().parseFromString(html, "text/html"); const b = doc.body; b.querySelectorAll("style,script,meta,link,title,xml,o\\:p").forEach(x => x.remove());
    const tw = doc.createTreeWalker(b, 128); const cm = []; while (tw.nextNode()) cm.push(tw.currentNode); cm.forEach(c => c.remove());
    b.querySelectorAll("*").forEach(el => { const tag = el.tagName; if (/^O:/.test(tag)) { el.replaceWith(...el.childNodes); return; }
      const st = el.style; const cen = (st && st.textAlign === "center") || (el.getAttribute("align") || "").toLowerCase() === "center";
      const keep = {}; if (st) { if (st.color && !/^(rgb\(0, 0, 0\)|#000000|black|windowtext)$/i.test(st.color)) keep.color = st.color; if (/bold|[6-9]00/.test(st.fontWeight)) keep.fontWeight = "bold"; if (st.fontStyle === "italic") keep.fontStyle = "italic"; if (/underline/.test(st.textDecoration || "")) keep.textDecoration = "underline"; if (st.backgroundColor && !/transparent|rgba\(0, 0, 0, 0\)|white|#fff|rgb\(255, 255, 255\)/i.test(st.backgroundColor)) keep.backgroundColor = st.backgroundColor; }
      [...el.attributes].forEach(a => el.removeAttribute(a.name)); Object.entries(keep).forEach(([k, v]) => { el.style[k] = v; });
      if (/^(P|DIV|H[1-6]|LI|BLOCKQUOTE)$/.test(tag)) annJustifyBlock(el, cen);
      if (tag === "SPAN" && !el.getAttribute("style")) el.replaceWith(...el.childNodes);
      if (tag === "FONT") el.replaceWith(...el.childNodes); });
    if (![...b.children].some(c => /^(P|DIV|H[1-6]|UL|OL|TABLE)$/.test(c.tagName))) { const p = doc.createElement("p"); while (b.firstChild) p.appendChild(b.firstChild); b.appendChild(p); annJustifyBlock(p, false); }
    try { annMergeLines(b); b.querySelectorAll("p,div").forEach(el => { if (!/center/.test(el.style.textAlign) && (el.textContent || "").trim()) { el.style.textAlign = "justify"; el.style.textJustify = "inter-word"; } }); } catch {}
    return b.innerHTML; } catch { return esc(txt || ""); }
}

function RichEditorImpl({ value, onChange }) {
  const editorRef  = useRef(null);
  const tRef = useRef(null);
  const flush = () => { if (tRef.current) { clearTimeout(tRef.current); tRef.current = null; } if (editorRef.current) onChange(editorRef.current.innerHTML); };
  useEffect(() => () => { if (tRef.current) { clearTimeout(tRef.current); tRef.current = null; if (editorRef.current) onChange(editorRef.current.innerHTML); } }, []);
  const wrapRef    = useRef(null);
  const fileRef    = useRef(null);
  const rowRef     = useRef(null);
  const selImgRef  = useRef(null);
  const dragRef    = useRef(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const [showColors, setShowColors] = useState(false);
  const [showBgColors, setShowBgColors] = useState(false);
  const [showFonts, setShowFonts] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [hlC, setHlC] = useState("#fde047"); const [hlA, setHlA] = useState(0.35); const [hlM, setHlM] = useState("full");
  const [imgSize, setImgSize] = useState("medium"); const [pdfLay, setPdfLay] = useState("col"); const [pdfBusy, setPdfBusy] = useState(""); const pdfRef = useRef(null);
  const [overlay, setOverlay] = useState(null);
  const [customW, setCustomW] = useState("");

  const emojis = ["⭐","🎉","📢","📌","🔔","✅","❌","❗","⚠️","💡","📅","🏫","👨‍🏫","👨‍🎓","📖","🖋️","🎓","🏆","🥇","⚽","🔬","🎨","🎵","💪","👏","🤝","💐","🌟","✨","🔥","💯","❤️","💚","💙","🇸🇦","🌙","☀️","🌈","🎯","📝","🏅","🌺","🍀","🦁","🦅","🕌","🤲","🫶","😊","😄","👍","🙏"];
  const stickers = ["🏆 تهانينا!","⭐ ممتاز!","✅ تم بنجاح","📢 تنبيه مهم","🎉 مبروك!","💡 تذكير","⚠️ عاجل","📌 ملاحظة","🏫 من إدارة المدرسة","👨‍🏫 للمعلمين الكرام","👨‍🎓 للطلاب الأعزاء","🤝 بالتوفيق للجميع","🌟 إعلان هام","🎯 للاهتمام"];
  const textColors = ["#000000","#DC2626","#059669","#2563EB","#7C3AED","#D97706","#DB2777","#0D9488","#B45309","#1D4ED8","#065F46","#7F1D1D","#1E40AF","#166534"];
  const bgColors = ["transparent","#FEF3C7","#DCFCE7","#DBEAFE","#F3E8FF","#FFE4E6","#E0F2FE","#FEF9C3","#D1FAE5","#FCE7F3","#FFF7ED","#F0FDF4"];

  const selRef = useRef(null);
  const saveSel = () => { try { const sl = window.getSelection(); if (sl && sl.rangeCount && editorRef.current && editorRef.current.contains(sl.anchorNode)) selRef.current = sl.getRangeAt(0).cloneRange(); } catch {} };
  const restoreSel = () => { const ed = editorRef.current; if (!ed) return; ed.focus(); try { const sl = window.getSelection(); if (sl && (!sl.rangeCount || !ed.contains(sl.anchorNode))) { let r = selRef.current; if (!r || !ed.contains(r.startContainer)) { r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); } sl.removeAllRanges(); sl.addRange(r); } } catch {} };
  const exec = (cmd, val = null) => { restoreSel(); document.execCommand(cmd, false, val); saveSel(); if (editorRef.current) onChange(editorRef.current.innerHTML); };
  // ── التحرير المتقدم: تغليف الجزء المحدد بعنصر منسّق
  // إدراج مباشر في المستند (execCommand يحذف الأصناف ويحوّلها إلى أنماط فتضيع المؤثرات)
  const wrapSel = (open, close, empty = "") => { restoreSel(); const ed = editorRef.current; const sl = window.getSelection(); if (!ed || !sl || !sl.rangeCount) return;
    const r = sl.getRangeAt(0); if (!ed.contains(r.commonAncestorContainer)) return; if (r.collapsed && !empty) { alert("حدّد جزءاً من النص أولاً"); return; }
    const tpl = document.createElement("template"); tpl.innerHTML = open + '<i data-slot="1"></i>' + close; const slot = tpl.content.querySelector("[data-slot]");
    if (r.collapsed) slot.replaceWith(document.createTextNode(empty)); else slot.replaceWith(r.extractContents());
    const last = tpl.content.lastChild; r.insertNode(tpl.content); ed.normalize();
    try { const nr = document.createRange(); nr.setStartAfter(last); nr.collapse(true); sl.removeAllRanges(); sl.addRange(nr); } catch {}
    saveSel(); onChange(ed.innerHTML); };
  // تنسيق مضمَّن على مستوى الكلمات: يُغلَّف كل جزء نصي داخل التحديد على حدة (لا تظهر ألوان في أطراف الفقرات أو الأسطر الفارغة)
  const wrapIn = (open, close) => { restoreSel(); const ed = editorRef.current; const sl = window.getSelection(); if (!ed || !sl || !sl.rangeCount) return;
    const r = sl.getRangeAt(0); if (!ed.contains(r.commonAncestorContainer)) return; if (r.collapsed) { alert("حدّد الكلمة أو الجزء المطلوب أولاً"); return; }
    const root = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentNode : r.commonAncestorContainer; const tw = document.createTreeWalker(root, 4); const L = [];
    while (tw.nextNode()) { const t = tw.currentNode; if (r.intersectsNode(t) && t.nodeValue.trim()) L.push(t); }
    let last = null; L.forEach(t => { let a = t === r.startContainer ? r.startOffset : 0, b = t === r.endContainer ? r.endOffset : t.nodeValue.length; if (b <= a) return;
      let mid = t; if (a > 0) mid = mid.splitText(a); if (b - a < mid.nodeValue.length) mid.splitText(b - a); if (!mid.nodeValue.trim()) return;
      const tp = document.createElement("template"); tp.innerHTML = open + close; const w = tp.content.firstElementChild; if (!w) return; mid.parentNode.insertBefore(w, mid); w.appendChild(mid); last = w; });
    if (last) { try { const nr = document.createRange(); nr.setStartAfter(last); nr.collapse(true); sl.removeAllRanges(); sl.addRange(nr); } catch {} }
    saveSel(); onChange(ed.innerHTML); };
  // تنسيق تلقائي: الفقرات الطويلة تُضبط من بداية السطر إلى آخره، والأسطر القصيرة (التحية والعناوين) تبقى كما هي
  const autoJustify = () => { const ed = editorRef.current; if (!ed) return; annMergeLines(ed); annJustifyRoot(ed); onChange(ed.innerHTML); };
  const onPaste = e => { const cd = e.clipboardData; if (!cd) return; const html = cd.getData("text/html"), txt = cd.getData("text/plain"); if (!html && !txt) return;
    if (!html && cd.files && cd.files.length) return; e.preventDefault(); restoreSel(); const ed = editorRef.current; const sl = window.getSelection(); if (!ed || !sl || !sl.rangeCount) return;
    const r = sl.getRangeAt(0); if (!ed.contains(r.commonAncestorContainer)) return; r.deleteContents();
    const tp = document.createElement("template"); tp.innerHTML = annPasteClean(html, txt); const last = tp.content.lastChild; r.insertNode(tp.content);
    try { const nr = document.createRange(); nr.setStartAfter(last); nr.collapse(true); sl.removeAllRanges(); sl.addRange(nr); } catch {} saveSel(); onChange(ed.innerHTML); };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  const hlStyle = (anim) => { const c = rgba(hlC, hlA); const base = "border-radius:4px;padding:0 3px;-webkit-box-decoration-break:clone;box-decoration-break:clone;";
    if (hlM === "half") return base + `background-image:linear-gradient(transparent 55%,${c} 55%);` + (anim ? "" : "background-size:100% 100%;");
    if (hlM === "wave") return `text-decoration:underline wavy ${rgba(hlC, Math.min(1, hlA + .45))};text-decoration-thickness:2px;text-underline-offset:5px;`;
    return base + (anim ? `background-image:linear-gradient(${c},${c});` : `background-color:${c};`); };
  const doHl = (anim) => wrapIn(`<span${anim && hlM !== "wave" ? ' class="ann-hla"' : ""} style="${hlStyle(anim)}">`, "</span>");
  // إزالة التظليل والمؤثرات من كل ما يقع داخل التحديد (أو من العنصر الذي فيه المؤشر إن لم يُحدَّد شيء)
  const unFx = () => { restoreSel(); const sl = window.getSelection(); const ed = editorRef.current; if (!ed || !sl || !sl.rangeCount) return; const r = sl.getRangeAt(0); if (!ed.contains(r.commonAncestorContainer)) return;
    const SEL = ".ann-sp,.ann-hla,.ann-pulse,.ann-fade,.ann-shine,.ann-box,.ann-quote,span[style],font,mark";
    let L = [...ed.querySelectorAll(SEL)].filter(el => r.intersectsNode(el));
    if (r.collapsed) { let n = r.startContainer; n = n.nodeType === 3 ? n.parentElement : n; const el = n && n.closest && n.closest(SEL); L = el && ed.contains(el) && el !== ed ? [el] : []; }
    L.reverse().forEach(el => { if (!el.parentNode) return; const f = document.createDocumentFragment(); while (el.firstChild) f.appendChild(el.firstChild); el.replaceWith(f); });
    ed.querySelectorAll("p,div,li").forEach(el => { if (r.collapsed ? false : r.intersectsNode(el)) { el.style.backgroundColor = ""; el.style.background = ""; if (!el.getAttribute("style")) el.removeAttribute("style"); } });
    if (!L.length && !r.collapsed) document.execCommand("removeFormat"); ed.normalize(); saveSel(); onChange(ed.innerHTML); };
  const imgTag = (src, w) => `<img src="${src}" style="width:${w};max-width:100%;height:auto;border-radius:12px;margin:8px auto;display:block;cursor:pointer;" />`;
  const handleRow = async (e) => {
    const files = [...(e.target.files || [])].filter(f => f.type.startsWith("image/")).slice(0, 3); e.target.value = ""; if (!files.length) return;
    const urls = await Promise.all(files.map(f => readFileAsync(f, "dataurl")));
    const w = files.length === 1 ? "60%" : files.length === 2 ? "49%" : "32.5%";
    exec("insertHTML", `<div style="display:flex;gap:1%;justify-content:center;align-items:flex-start;margin:8px 0;flex-wrap:nowrap">${urls.map(u => `<img src="${u}" style="width:${w};max-width:${w};height:auto;border-radius:12px;object-fit:cover;cursor:pointer;" />`).join("")}</div><p><br></p>`);
  };
  // 📄 إدراج ملف PDF (ملف أو ملفان) كصفحات صور — تعمل عليها كل أدوات الصور: الحجم والمحاذاة والتحريك والسحب
  const handlePdf = async (e) => {
    const all = [...(e.target.files || [])].filter(f => /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)); e.target.value = ""; if (!all.length) return;
    if (all.length > 2) alert("يمكن إدراج ملفين PDF كحد أقصى في المرة الواحدة — سيُدرج أول ملفين");
    const files = all.slice(0, 2); const sz = IMG_SIZES[imgSize] || IMG_SIZES.medium; const MAXP = 12; let html = "";
    try {
      for (let k = 0; k < files.length; k++) { const f = files[k];
        const pages = await wpPdfToImages(f, (i, n) => setPdfBusy(`⏳ تحويل «${f.name.replace(/\.pdf$/i, "")}»: صفحة ${i} من ${n}`), { max: MAXP, w: 1000, wl: 1300, q: 0.74 });
        const nm = f.name.replace(/\.pdf$/i, "").replace(/[<>&"]/g, "");
        html += `<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:10px auto 4px;padding:6px 14px;border-radius:999px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-weight:800;font-size:13px;width:fit-content">📄 ${nm} • ${pages.length} ${pages.length > 2 && pages.length < 11 ? "صفحات" : "صفحة"}</div>`;
        if (pdfLay === "row" && pages.length > 1) { for (let i = 0; i < pages.length; i += 2) html += `<div style="display:flex;gap:1.5%;justify-content:center;align-items:flex-start;margin:6px 0">${pages.slice(i, i + 2).map(u => `<img src="${u}" style="width:48.5%;max-width:48.5%;height:auto;border-radius:10px;border:1px solid #e2e8f0;box-shadow:0 6px 16px -10px rgba(15,40,71,.45);cursor:pointer;" />`).join("")}</div>`; }
        else html += pages.map(u => `<img src="${u}" style="width:${sz.w};max-width:100%;height:auto;border-radius:10px;border:1px solid #e2e8f0;box-shadow:0 6px 16px -10px rgba(15,40,71,.45);margin:8px auto;display:block;cursor:pointer;" />`).join("");
      }
      setPdfBusy(""); exec("insertHTML", html + "<p><br></p>");
    } catch { setPdfBusy(""); alert("⚠️ تعذّر قراءة ملف PDF — تأكد أن الملف سليم وغير محمي بكلمة مرور"); }
  };
  const imgAlign = (mode) => { const img = selImgRef.current; if (!img) return; img.style.float = ""; img.style.margin = ""; img.style.display = "block";
    if (mode === "right") { img.style.float = "right"; img.style.margin = "4px 0 8px 14px"; img.style.display = "inline"; if (!/%|px/.test(img.style.width) || parseFloat(img.style.width) > 60) img.style.width = "45%"; }
    else if (mode === "left") { img.style.float = "left"; img.style.margin = "4px 14px 8px 0"; img.style.display = "inline"; if (!/%|px/.test(img.style.width) || parseFloat(img.style.width) > 60) img.style.width = "45%"; }
    else img.style.margin = "8px auto";
    onChange(editorRef.current.innerHTML); setTimeout(() => setOverlay(calcOverlay(img)), 30); };
  const imgMove = (dir) => { const img = selImgRef.current; if (!img) return; const blk = img.parentElement && img.parentElement !== editorRef.current && img.parentElement.children.length === 1 ? img.parentElement : img; const sib = dir < 0 ? blk.previousElementSibling : blk.nextElementSibling; if (!sib) return; if (dir < 0) sib.before(blk); else sib.after(blk); onChange(editorRef.current.innerHTML); setTimeout(() => setOverlay(calcOverlay(img)), 30); };
  const IMG_SIZES = {
    tiny:   { w: "150px", label: "صغير جداً",    icon: "⬛" },
    small:  { w: "30%",   label: "صغير",          icon: "🔹" },
    medium: { w: "50%",   label: "متوسط",          icon: "🔸" },
    large:  { w: "75%",   label: "كبير",            icon: "🟧" },
    full:   { w: "100%",  label: "كامل العرض",     icon: "🟥" },
  };

  // ─── حساب موضع الـ overlay فوق الصورة ───
  const calcOverlay = (img) => {
    if (!img || !wrapRef.current) return null;
    const wr = wrapRef.current.getBoundingClientRect();
    const ir = img.getBoundingClientRect();
    return { top: ir.top - wr.top + wrapRef.current.scrollTop,
             left: ir.left - wr.left, w: ir.width, h: ir.height };
  };

  // ─── الاستماع لنقرات داخل المحرر ───
  useEffect(() => {
    const ed = editorRef.current; if (!ed) return;
    const onClick = (e) => {
      if (e.target.tagName === "IMG") {
        selImgRef.current = e.target;
        setOverlay(calcOverlay(e.target));
        setCustomW(Math.round(e.target.getBoundingClientRect().width) + "");
      } else {
        selImgRef.current = null; setOverlay(null);
      }
    };
    ed.addEventListener("click", onClick);
    return () => ed.removeEventListener("click", onClick);
  }, []);

  // ─── تطبيق حجم على الصورة المحددة ───
  const applySize = (w) => {
    const img = selImgRef.current; if (!img) return;
    img.style.width = w; img.style.height = "auto";
    onChange(editorRef.current.innerHTML);
    setTimeout(() => setOverlay(calcOverlay(img)), 30);
  };

  // ─── سحب الحافة اليمنى أو اليسرى لتغيير الحجم ───
  const startDrag = (e, side) => {
    e.preventDefault(); e.stopPropagation();
    const img = selImgRef.current; if (!img) return;
    const startX = e.clientX;
    const startW = img.getBoundingClientRect().width;
    const isRtl  = side === "left"; // RTL: سحب اليسار = توسيع
    dragRef.current = true;
    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const newW = Math.max(60, startW + (isRtl ? -dx : dx));
      img.style.width = newW + "px"; img.style.height = "auto";
      setOverlay(calcOverlay(img));
    };
    const onUp = () => {
      onChange(editorRef.current.innerHTML);
      dragRef.current = false;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup",   onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup",   onUp);
  };

  // ─── سحب الزاوية (ركن) ───
  const startCornerDrag = (e, corner) => {
    e.preventDefault(); e.stopPropagation();
    const img = selImgRef.current; if (!img) return;
    const r = img.getBoundingClientRect();
    const startX = e.clientX, startY = e.clientY;
    const startW = r.width, startH = r.height;
    const onMove = (ev) => {
      const dx = ev.clientX - startX, dy = ev.clientY - startY;
      let nw, nh;
      if (corner === "se")      { nw = startW + dx; nh = startH + dy; }
      else if (corner === "sw") { nw = startW - dx; nh = startH + dy; }
      else if (corner === "ne") { nw = startW + dx; nh = startH - dy; }
      else                      { nw = startW - dx; nh = startH - dy; }
      nw = Math.max(60, nw); nh = Math.max(40, nh);
      img.style.width = nw + "px"; img.style.height = nh + "px";
      setOverlay(calcOverlay(img));
    };
    const onUp = () => {
      onChange(editorRef.current.innerHTML);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup",   onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup",   onUp);
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const sz = IMG_SIZES[imgSize] || IMG_SIZES.medium;
    readFileAsync(file, "dataurl").then(dataUrl => { exec("insertHTML", imgTag(dataUrl, sz.w)); });
    e.target.value = "";
  };
  const handleInput = () => { if (tRef.current) clearTimeout(tRef.current); tRef.current = setTimeout(flush, 350); };
  useEffect(() => { if (editorRef.current && !editorRef.current.innerHTML && value) editorRef.current.innerHTML = value; }, []);
  const closeAll = () => { setShowEmoji(false); setShowStickers(false); setShowColors(false); setShowBgColors(false); setShowFonts(false); setShowFx(false); };

  const ToolBtn = ({ onClick, title, children }) => (
    <button type="button" onClick={onClick} title={title}
      className="h-8 px-2 rounded-lg flex items-center justify-center text-xs hover:bg-teal-100 bg-gray-50 text-gray-700 font-medium transition-all whitespace-nowrap">
      {children}
    </button>
  );

  return (
    <div ref={wrapRef} className="border-2 border-gray-200 rounded-xl overflow-visible focus-within:border-teal-400 transition-all" style={{ position:"relative" }}>
      {/* ─── Image Resize Overlay ─── */}
      {overlay && selImgRef.current && (
        <div style={{
          position:"absolute", top:overlay.top, left:overlay.left,
          width:overlay.w, height:overlay.h, zIndex:100,
          pointerEvents:"none",
        }}>
          {/* حد الاختيار */}
          <div style={{ position:"absolute", inset:0, border:"2px dashed #0ea5e9", borderRadius:8, boxShadow:"0 0 0 1px rgba(14,165,233,0.3)" }} />
          {/* شريط أدوات الحجم يظهر فوق الصورة */}
          <div style={{
            position:"absolute", top:-44, left:"50%", transform:"translateX(-50%)",
            background:"#1e293b", borderRadius:10, padding:"4px 8px",
            display:"flex", alignItems:"center", gap:4, whiteSpace:"nowrap",
            boxShadow:"0 4px 20px rgba(0,0,0,0.4)", pointerEvents:"all",
          }}>
            {Object.entries(IMG_SIZES).map(([k,v]) => (
              <button key={k} onMouseDown={(e)=>{e.preventDefault();applySize(v.w);}}
                title={v.label}
                style={{ background:"#334155", border:"1px solid #475569", borderRadius:6,
                         padding:"2px 7px", fontSize:11, color:"#e2e8f0", cursor:"pointer",
                         fontFamily:"inherit" }}>
                {v.icon} {v.label}
              </button>
            ))}
            <div style={{ width:1, background:"#475569", height:18, margin:"0 2px" }} />
            <input
              type="number" min="50" max="2000"
              value={customW}
              onChange={e => setCustomW(e.target.value)}
              onKeyDown={e => { if (e.key==="Enter") { applySize(customW+"px"); e.preventDefault(); } }}
              onMouseDown={e => e.stopPropagation()}
              style={{ width:58, background:"#0f172a", border:"1px solid #475569",
                       borderRadius:6, padding:"2px 5px", fontSize:11, color:"#94a3b8",
                       textAlign:"center", fontFamily:"inherit" }}
              placeholder="px"
            />
            <button onMouseDown={(e)=>{e.preventDefault();applySize(customW+"px");}}
              style={{ background:"#0ea5e9", border:"none", borderRadius:6,
                       padding:"2px 8px", fontSize:11, color:"#fff", cursor:"pointer" }}>✓</button>
            <button onMouseDown={(e)=>{e.preventDefault();if(selImgRef.current){selImgRef.current.remove();onChange(editorRef.current.innerHTML);selImgRef.current=null;setOverlay(null);}}}
              style={{ background:"#ef4444", border:"none", borderRadius:6,
                       padding:"2px 7px", fontSize:11, color:"#fff", cursor:"pointer" }}>🗑️</button>
          </div>
          <div style={{ position:"absolute", bottom:-40, left:"50%", transform:"translateX(-50%)", background:"#1e293b", borderRadius:10, padding:"4px 6px", display:"flex", gap:4, whiteSpace:"nowrap", boxShadow:"0 4px 20px rgba(0,0,0,0.4)", pointerEvents:"all", zIndex:2 }}>
            {[["right","↦ يمين والنص بجانبها"],["center","وسط"],["left","يسار والنص بجانبها ↤"]].map(([m,l]) => <button key={m} onMouseDown={e=>{e.preventDefault();imgAlign(m);}} style={{ background:"#334155", border:"1px solid #475569", borderRadius:6, padding:"2px 7px", fontSize:11, color:"#e2e8f0", cursor:"pointer", fontFamily:"inherit" }}>{l}</button>)}
            <button onMouseDown={e=>{e.preventDefault();imgMove(-1);}} title="تحريك للأعلى" style={{ background:"#0ea5e9", border:"none", borderRadius:6, padding:"2px 8px", fontSize:12, color:"#fff", cursor:"pointer" }}>▲</button>
            <button onMouseDown={e=>{e.preventDefault();imgMove(1);}} title="تحريك للأسفل" style={{ background:"#0ea5e9", border:"none", borderRadius:6, padding:"2px 8px", fontSize:12, color:"#fff", cursor:"pointer" }}>▼</button>
          </div>
          {/* ─── مقابض تغيير الحجم ─── */}
          {/* حافة يمين */}
          <div onMouseDown={e=>startDrag(e,"right")} style={{
            position:"absolute", top:"50%", right:-6, width:12, height:26,
            background:"#0ea5e9", borderRadius:4, cursor:"ew-resize", transform:"translateY(-50%)",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* حافة يسار */}
          <div onMouseDown={e=>startDrag(e,"left")} style={{
            position:"absolute", top:"50%", left:-6, width:12, height:26,
            background:"#0ea5e9", borderRadius:4, cursor:"ew-resize", transform:"translateY(-50%)",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* حافة أسفل */}
          <div onMouseDown={e=>{ e.preventDefault(); const img=selImgRef.current; if(!img) return; const sY=e.clientY; const sH=img.getBoundingClientRect().height; const mv=ev=>{img.style.height=Math.max(40,sH+(ev.clientY-sY))+"px";setOverlay(calcOverlay(img));}; const up=()=>{onChange(editorRef.current.innerHTML);document.removeEventListener("mousemove",mv);document.removeEventListener("mouseup",up);}; document.addEventListener("mousemove",mv);document.addEventListener("mouseup",up); }} style={{
            position:"absolute", bottom:-6, left:"50%", width:26, height:12,
            background:"#0ea5e9", borderRadius:4, cursor:"ns-resize", transform:"translateX(-50%)",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* ركن أسفل يمين */}
          <div onMouseDown={e=>startCornerDrag(e,"se")} style={{
            position:"absolute", bottom:-6, right:-6, width:14, height:14,
            background:"#7c3aed", borderRadius:3, cursor:"se-resize",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* ركن أسفل يسار */}
          <div onMouseDown={e=>startCornerDrag(e,"sw")} style={{
            position:"absolute", bottom:-6, left:-6, width:14, height:14,
            background:"#7c3aed", borderRadius:3, cursor:"sw-resize",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* ركن أعلى يمين */}
          <div onMouseDown={e=>startCornerDrag(e,"ne")} style={{
            position:"absolute", top:-6, right:-6, width:14, height:14,
            background:"#7c3aed", borderRadius:3, cursor:"ne-resize",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
          {/* ركن أعلى يسار */}
          <div onMouseDown={e=>startCornerDrag(e,"nw")} style={{
            position:"absolute", top:-6, left:-6, width:14, height:14,
            background:"#7c3aed", borderRadius:3, cursor:"nw-resize",
            pointerEvents:"all", boxShadow:"0 2px 6px rgba(0,0,0,0.4)",
          }} />
        </div>
      )}

      <div className="bg-gray-50 p-2 flex flex-wrap gap-1 border-b border-gray-200">
        <ToolBtn onClick={() => exec("bold")} title="غامق"><b>غامق</b></ToolBtn>
        <ToolBtn onClick={() => exec("italic")} title="مائل"><i>مائل</i></ToolBtn>
        <ToolBtn onClick={() => exec("underline")} title="تحته خط"><u>خط</u></ToolBtn>
        <div className="w-px bg-gray-300 mx-1"></div>
        <select onChange={e => exec("fontSize", e.target.value)} defaultValue="3"
          className="h-8 px-1 rounded-lg bg-gray-50 border border-gray-200 text-xs cursor-pointer focus:outline-none">
          <option value="1">صغير جداً</option><option value="2">صغير</option><option value="3">متوسط</option>
          <option value="4">كبير</option><option value="5">كبير جداً</option><option value="6">ضخم</option><option value="7">ضخم جداً</option>
        </select>
        <div className="relative">
          <ToolBtn onClick={() => { closeAll(); setShowFonts(!showFonts); }} title="نوع الخط">🔤 الخط</ToolBtn>
          {showFonts && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-2 z-50 w-44">
              {FONTS.map(f => (
                <button key={f.value} data-kf="" onClick={() => { exec("fontName", f.value); setShowFonts(false); }}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-teal-50 text-sm" style={{ fontFamily: f.value }}>{f.label}</button>
              ))}
            </div>
          )}
        </div>
        <div className="w-px bg-gray-300 mx-1"></div>
        <ToolBtn onClick={() => exec("justifyRight")} title="يمين">⬅ يمين</ToolBtn>
        <ToolBtn onClick={() => exec("justifyCenter")} title="وسط">↔ وسط</ToolBtn>
        <ToolBtn onClick={() => exec("justifyLeft")} title="يسار">➡ يسار</ToolBtn>
        <ToolBtn onClick={() => exec("justifyFull")} title="ضبط">☰ ضبط</ToolBtn>
        <button type="button" onMouseDown={e => e.preventDefault()} onClick={unFx} title="حدّد النص ثم اضغط لإزالة التظليل والألوان والمؤثرات منه" className="h-8 px-2 rounded-lg flex items-center justify-center text-xs font-black whitespace-nowrap" style={{ background: "#fef2f2", color: "#b91c1c", border: "1.5px solid #fecaca" }}>🧹 إزالة التظليل</button>
        <button type="button" onMouseDown={e => e.preventDefault()} onClick={autoJustify} title="تنسيق النص كله: الفقرات تمتد من بداية السطر إلى آخره، وتبقى التحية والعناوين القصيرة كما هي" className="h-8 px-2 rounded-lg flex items-center justify-center text-xs font-black whitespace-nowrap" style={{ background: "#ecfdf5", color: "#065f46", border: "1.5px solid #6ee7b7" }}>⇔ تنسيق تلقائي</button>
        <ToolBtn onClick={() => exec("indent")} title="إزاحة النص للداخل">⇤ إزاحة</ToolBtn>
        <ToolBtn onClick={() => exec("outdent")} title="إرجاع الإزاحة">⇥ إرجاع</ToolBtn>
        <div className="w-px bg-gray-300 mx-1"></div>
        <div className="relative">
          <ToolBtn onClick={() => { closeAll(); setShowColors(!showColors); }} title="لون النص">🎨 لون</ToolBtn>
          {showColors && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-2 z-50 flex gap-1 flex-wrap w-44">
              {textColors.map(c => (
                <button key={c} onClick={() => { exec("foreColor", c); setShowColors(false); }}
                  className="w-7 h-7 rounded-full border-2 border-gray-200 hover:scale-110 transition-transform" style={{ backgroundColor: c }}></button>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <ToolBtn onClick={() => { closeAll(); setShowBgColors(!showBgColors); }} title="خلفية">🖌 خلفية</ToolBtn>
          {showBgColors && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-2 z-50 flex gap-1 flex-wrap w-44">
              {bgColors.map(c => (
                <button key={c} onClick={() => { exec("hiliteColor", c); setShowBgColors(false); }}
                  className="w-7 h-7 rounded-full border-2 border-gray-200 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c === "transparent" ? "#fff" : c }}>{c === "transparent" ? "✕" : ""}</button>
              ))}
            </div>
          )}
        </div>
        <div className="w-px bg-gray-300 mx-1"></div>
        {/* حجم الصورة عند الإضافة */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400 font-bold">📷</span>
          <select value={imgSize} onChange={e => setImgSize(e.target.value)}
            className="h-8 px-1 rounded-lg bg-gray-50 border border-gray-200 text-xs cursor-pointer focus:outline-none"
            title="حجم الصورة عند الإضافة">
            {Object.entries(IMG_SIZES).map(([k,v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
          </select>
        </div>
        <ToolBtn onClick={() => { saveSel(); fileRef.current?.click(); }} title="إضافة صورة">📷 صورة</ToolBtn>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
        <ToolBtn onClick={() => { saveSel(); rowRef.current?.click(); }} title="اختر صورتين أو ثلاثاً لتظهر متجاورة">🖼️🖼️ صور متجاورة</ToolBtn>
        <ToolBtn onClick={() => { saveSel(); pdfRef.current?.click(); }} title="ملف أو ملفا PDF — تُدرج صفحاتها كصور يمكن التحكم في حجمها ومكانها">📄 PDF</ToolBtn>
        <select value={pdfLay} onChange={e => setPdfLay(e.target.value)} title="طريقة عرض صفحات PDF" style={{ fontSize: 12, fontWeight: 700, border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 6px", background: "#fff" }}><option value="col">📄 الصفحات تحت بعضها</option><option value="row">📄📄 صفحتان في الصف</option></select>
        <input ref={pdfRef} type="file" accept="application/pdf,.pdf" multiple className="hidden" onChange={handlePdf} />
        {pdfBusy && <span style={{ fontSize: 12, fontWeight: 800, color: "#b45309", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 8, padding: "4px 8px" }}>{pdfBusy}</span>}
        <input ref={rowRef} type="file" accept="image/*" multiple className="hidden" onChange={handleRow} />
        <div className="relative">
          <ToolBtn onClick={() => { closeAll(); setShowEmoji(!showEmoji); }} title="إيموجي">😊 إيموجي</ToolBtn>
          {showEmoji && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-2 z-50 flex gap-1 flex-wrap w-64 max-h-48 overflow-y-auto">
              {emojis.map(e => (
                <button key={e} onClick={() => { exec("insertText", e); setShowEmoji(false); }}
                  className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-xl">{e}</button>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <ToolBtn onClick={() => { closeAll(); setShowStickers(!showStickers); }} title="ملصقات">🏷️ ملصق</ToolBtn>
          {showStickers && (
            <div className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-2 z-50 w-56 max-h-52 overflow-y-auto">
              {stickers.map(s => (
                <button key={s} onClick={() => {
                  exec("insertHTML", `<span style="display:inline-block;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:2px 10px;margin:2px;font-size:13px;">${s}</span>`);
                  setShowStickers(false);
                }} className="w-full text-right px-2 py-2 rounded-lg hover:bg-teal-50 text-sm">{s}</button>
              ))}
            </div>
          )}
        </div>
        <ToolBtn onClick={() => exec("insertUnorderedList")} title="قائمة">• قائمة</ToolBtn>
        <ToolBtn onClick={() => exec("insertOrderedList")} title="قائمة مرقمة">١. ترقيم</ToolBtn>
        <button type="button" onMouseDown={e => { e.preventDefault(); saveSel(); }} onClick={() => { const v = !showFx; closeAll(); setShowFx(v); }} title="تظليل ومؤثرات وإظهار النص"
          className="h-8 px-3 rounded-lg flex items-center justify-center text-xs font-black whitespace-nowrap" style={{ background: showFx ? "linear-gradient(135deg,#0f1e3d,#1e3a8a)" : "linear-gradient(135deg,#fff8e1,#fde68a)", color: showFx ? "#fde68a" : "#0f1e3d", border: "1.5px solid #d4a017" }}>✨ تحرير متقدم</button>
      </div>
      {showFx && <AnnFxPanel {...{ hlC, setHlC, hlA, setHlA, hlM, setHlM, doHl, wrapSel, wrapIn, exec, unFx, saveSel, onClose: () => setShowFx(false) }} />}
      <style>{ANN_FX_CSS}</style>
      <div ref={editorRef} contentEditable dir="rtl" onPaste={onPaste} onInput={handleInput} onKeyUp={saveSel} onMouseUp={saveSel} onBlur={() => { saveSel(); flush(); }}
        className="ann-ed min-h-36 p-4 text-sm leading-relaxed focus:outline-none"
        style={{ direction: "rtl", fontFamily: "'Noto Naskh Arabic', serif" }}
        data-placeholder="اكتب محتوى الإعلان هنا…"></div>
      <style>{`[contenteditable]:empty:before { content: attr(data-placeholder); color: #9CA3AF; pointer-events: none; }`}</style>
    </div>
  );
}


function RmtSheet({ dk, L, time, ros, rec, me, locked, onClose, onSaved }) {
  const st = rmtStu(ros, L.ck, dk);
  const [m, setM] = useState(() => { const o = {}; Object.keys(ptObj(rec && rec.ab)).forEach(id => { o[id] = "a"; }); Object.keys(ptObj(rec && rec.lt)).forEach(id => { o[id] = "l"; }); return o; });
  const [busy, setBusy] = useState(false); const [q, setQ] = useState("");
  // الوضع الأساسي: «p» الجميع حاضر (نضغط على الغائب) • «a» الجميع غائب (نضغط على الحاضر) — مفيد حين يحضر ٣–٥ طلاب فقط
  const [base, setBase] = useState(() => st.length && Object.values(m).filter(v => v === "a").length > st.length / 2 ? "a" : "p");
  const cyc = id => { if (locked) return; setM(x => { const v = x[id]; const n = { ...x };
    if (base === "a") { if (v === "a") delete n[id]; else if (!v) n[id] = "l"; else n[id] = "a"; } // غائب ← حاضر ← متأخر ← غائب
    else { if (!v) n[id] = "a"; else if (v === "a") n[id] = "l"; else delete n[id]; } // حاضر ← غائب ← متأخر ← حاضر
    return n; }); };
  const allP = () => { if (locked) return; setBase("p"); setM({}); };
  const allA = () => { if (locked) return; setBase("a"); const o = {}; st.forEach(s => { o[s.id] = "a"; }); setM(o); };
  const nA = Object.values(m).filter(v => v === "a").length, nL = Object.values(m).filter(v => v === "l").length;
  const save = async () => { setBusy(true); const ab = {}, lt = {}; st.forEach(s => { if (m[s.id] === "a") ab[s.id] = s.name; if (m[s.id] === "l") lt[s.id] = s.name; });
    const d = new Date(); const r = { ti: L.ti != null ? L.ti : -1, tn: L.tn || "", s: L.s || "", by: me.name, at: Date.now(), tm: rmtHM(d.getHours() * 60 + d.getMinutes()), tot: st.length, ab, lt, ...(rec && rec.at ? { ed: (+rec.ed || 0) + 1 } : {}) };
    const ok = await maPut(`${RMT}/att/${dk}/${L.ck}/p${L.p}`, r); setBusy(false); if (ok) onSaved(r); else alert("⚠️ تعذّر الحفظ — تحقق من الاتصال وأعد المحاولة"); };
  const shown = st.filter(s => !q || String(s.name).includes(q.trim()));
  return <div className="rmt-ov" onClick={onClose}><div className="rmt-sh" dir="rtl" onClick={e => e.stopPropagation()}>
    <div className="rmt-hd"><div className="rmt-p" style={{ background: "rgba(255,255,255,.18)" }}>ح{maAr(L.p + 1)}</div><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>{maClassName(L.ck)}{L.s ? ` • ${L.s}` : ""}</b><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>الحصة {TT_ORD[L.p] || maAr(L.p + 1)}{time ? ` • ${rmtF(time[0])} – ${rmtF(time[1])}` : ""}{L.sub ? " • 🛡️ انتظار" : ""}</div></div><button className="rmt-b" onClick={onClose}>✕</button></div>
    {locked && <div className="rmt-card" style={{ borderColor: "#fde68a", background: "#fffbeb", fontWeight: 800, color: "#92400e" }}>🔒 اعتمدت الإدارة غياب هذا اليوم — للتعديل راجع وكيل المدرسة.</div>}
    {!st.length ? <div className="rmt-card" style={{ fontWeight: 900, color: "#64748b", textAlign: "center" }}>لا يوجد كشف طلاب لهذا الفصل — راجع الإدارة</div> : <>
      {!locked && <div className="rmt-mode"><button type="button" className={base === "p" ? "on p" : ""} onClick={allP}>✅ الجميع حاضر<small>ثم اختر الغائبين</small></button><button type="button" className={base === "a" ? "on a" : ""} onClick={allA}>🔴 الجميع غائب<small>ثم اختر الحاضرين</small></button></div>}
      <div style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>{base === "a" ? "الجميع «غائب» — اضغط على الطالب الحاضر مرة (✅ حاضر)، ومرة ثانية إن دخل متأخراً (🟠 متأخر)، والثالثة تعيده غائباً." : "الجميع «حاضر» — اضغط على الطالب الغائب مرة (🔴 غائب)، ومرة ثانية إن دخل متأخراً (🟠 متأخر)، والثالثة تعيده حاضراً."}</div>
      <style>{`.rmt-mode{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rmt-mode button{font:inherit;font-weight:900;font-size:14px;border-radius:14px;padding:9px 6px;border:2px solid #e2e8f0;background:#fff;color:#334155;cursor:pointer;display:grid;gap:1px;line-height:1.35}.rmt-mode small{font-size:11px;font-weight:800;opacity:.75}.rmt-mode .on.p{border-color:#16a34a;background:#f0fdf4;color:#166534;box-shadow:0 0 0 3px #bbf7d0}.rmt-mode .on.a{border-color:#dc2626;background:#fef2f2;color:#991b1b;box-shadow:0 0 0 3px #fecaca}`}</style>
      <div className="flex gap-2 flex-wrap items-center"><span className="rmt-tag" style={{ background: "#dcfce7", color: "#166534" }}>✅ حاضر {maAr(st.length - nA - nL)}</span><span className="rmt-tag" style={{ background: "#fee2e2", color: "#991b1b" }}>🔴 غائب {maAr(nA)}</span><span className="rmt-tag" style={{ background: "#fef3c7", color: "#92400e" }}>🟠 متأخر {maAr(nL)}</span>
        {st.length > 12 && <input className="hd-in" style={{ flex: "1 1 140px", maxWidth: 220, padding: "4px 10px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث" />}
</div>
      <div className="rmt-st">{shown.map((s, i) => <button key={s.id} type="button" className={`rmt-s ${m[s.id] || ""}`} onClick={() => cyc(s.id)}><span><small style={{ opacity: .6 }}>{maAr(st.indexOf(s) + 1)}. </small>{s.name}</span><span>{m[s.id] === "a" ? "🔴" : m[s.id] === "l" ? "🟠" : "✅"}</span></button>)}</div>
      {!locked && <button className="rmt-b pri" style={{ position: "sticky", bottom: 0, padding: 13, fontSize: 15 }} disabled={busy} onClick={save}>{busy ? "⏳ جاري الحفظ…" : `💾 ${rec && rec.at ? "حفظ التعديل" : "حفظ التحضير"} — حاضر ${maAr(st.length - nA)} • غائب ${maAr(nA)}`}</button>}
    </>}
  </div></div>;
}


function RmtTeacherCard({ me, quiet }) {
  const dk = maKey(new Date());
  const [X, setX] = useState(null); const [open, setOpen] = useState(null); const [extra, setExtra] = useState(false); const [ex, setEx] = useState({ ck: "", p: "0" }); const [, setTick] = useState(0);
  const load = async () => { try { const hc = ptObj(await maGet(HD_CFG)); const R = hdRem(hc, dk); if (!R) { setX({ off: 1 }); return; }
    const [tt, lg, c, att, ros, ok] = await Promise.all([maGet(TT_NODE), maGet(`${TT_LOG}/${dk}`), maGet(`${RMT}/cfg`), maGet(`${RMT}/att/${dk}`), maGet(MA_ROSTER), maGet(`${RMT}/ok/${dk}`)]);
    const T = ttFresh(tt); setX({ R, T, ti: sttFindMe(T, me.name), plan: rmtPlan(T, dk), log: ptObj(lg), cfg: { ...RMT_DEF, ...ptObj(c) }, att: ptObj(att), ros: ptObj(ros), ok: ptObj(ok).at ? ptObj(ok) : null }); } catch { setX({ off: 1 }); } };
  useEffect(() => { load(); const t = setInterval(() => setTick(x => x + 1), 30000); return () => clearInterval(t); }, [me && me.name]);
  if (!X || X.off) return null;
  const { T, ti, plan, log, cfg, att, ros, ok } = X; const P = rmtNP(T); const times = rmtTimes(X.R.s, P, cfg); const nowM = rmtNow();
  const recOf = (ck, p) => { const r = ptObj(ptObj(att[ck])[`p${p}`]); return r.at ? r : null; };
  const mine = Object.values(plan).map(L => rmtEff(L, log, T)).filter(L => ti >= 0 && L.ti === ti);
  Object.entries(att).forEach(([ck, o]) => Object.entries(ptObj(o)).forEach(([pk, r]) => { const p = +String(pk).slice(1); if (r && r.by === me.name && !mine.some(x => x.ck === ck && x.p === p)) mine.push({ ck, p, ti, tn: me.name, s: r.s || "", x: 1 }); }));
  mine.sort((a, b) => a.p - b.p || rmtCkSort(a.ck, b.ck));
  if (quiet && !mine.length) return null;
  const nDone = mine.filter(L => recOf(L.ck, L.p)).length;
  const cks = Object.keys(T.C || ros).sort(rmtCkSort);
  return <div className="rmt" dir="rtl"><style>{HD_CSS + RMT_CSS}</style><div className="rmt-card">
    <div className="rmt-hd"><span style={{ fontSize: 26 }}>🏠</span><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>تعليم عن بعد — حضّر طلاب كل حصة</b><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>تبدأ الحصة الأولى {rmtF(times[0][0])} • مدة الحصة {maAr(cfg.len)} دقيقة{ok ? " • 🔒 اعتُمد غياب اليوم" : ""}</div></div><span className="rmt-tag" style={{ background: "rgba(255,255,255,.2)", color: "#fff", fontSize: 13 }}>{maAr(nDone)} / {maAr(mine.length)} حُضّرت</span></div>
    {ti < 0 && !mine.length && <div style={{ fontWeight: 800, color: "#92400e", fontSize: 13 }}>لم أجد اسمك في الجدول المدرسي — استعمل «➕ حصة أخرى» لتحضير حصتك.</div>}
    {mine.length === 0 && ti >= 0 && <div style={{ fontWeight: 800, color: "#64748b", fontSize: 13 }}>لا توجد لك حصص اليوم في الجدول.</div>}
    <div className="grid gap-2">{mine.map(L => { const r = recOf(L.ck, L.p); const t = times[L.p] || ["", ""]; const a = hdMin(t[0]), b = hdMin(t[1]); const now = nowM >= a && nowM < b, past = nowM >= b;
      return <button key={L.ck + L.p} type="button" className={`rmt-l ${r ? "ok" : now ? "now" : past ? "miss" : ""}`} onClick={() => setOpen(L)}>
        <div className="rmt-p">ح{maAr(L.p + 1)}<small style={{ fontSize: 10, opacity: .8 }}>{rmtF(t[0])}</small></div>
        <div style={{ flex: 1 }}><b style={{ fontSize: 14.5 }}>{maClassName(L.ck)}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{L.s || ""}{L.sub ? " • 🛡️ انتظار بدل " + L.orig : ""}{L.x ? " • أضفتها" : ""}</div></div>
        {r ? <span className="rmt-tag" style={{ background: "#dcfce7", color: "#166534" }}>✅ غائب {maAr(Object.keys(ptObj(r.ab)).length)}</span> : now ? <span className="rmt-tag" style={{ background: "#4338ca", color: "#fff" }}>● الآن — حضّر</span> : past ? <span className="rmt-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>لم تُحضّر</span> : <span className="rmt-tag" style={{ background: "#f1f5f9", color: "#64748b" }}>لاحقاً</span>}
      </button>; })}</div>
    {!ok && (!extra ? <button className="rmt-b" style={{ justifySelf: "start", fontSize: 12.5 }} onClick={() => setExtra(true)}>➕ حصة أخرى (غير ظاهرة في جدولي)</button> :
      <div className="flex gap-2 flex-wrap items-center"><select className="hd-in" value={ex.ck} onChange={e => setEx({ ...ex, ck: e.target.value })}><option value="">اختر الفصل</option>{cks.map(ck => <option key={ck} value={ck}>{maClassName(ck)}</option>)}</select>
        <select className="hd-in" value={ex.p} onChange={e => setEx({ ...ex, p: e.target.value })}>{times.map((t, p) => <option key={p} value={p}>الحصة {TT_ORD[p] || maAr(p + 1)} ({rmtF(t[0])})</option>)}</select>
        <button className="rmt-b pri" disabled={!ex.ck} onClick={() => { const p = +ex.p; const pl = plan[`${p}_${ex.ck}`]; setOpen({ ck: ex.ck, p, ti, tn: me.name, s: pl ? pl.s : "", x: 1 }); setExtra(false); }}>فتح التحضير</button><button className="rmt-b" onClick={() => setExtra(false)}>إلغاء</button></div>)}
    {open && <RmtSheet dk={dk} L={open} time={times[open.p]} ros={ros} rec={recOf(open.ck, open.p)} me={me} locked={!!ok} onClose={() => setOpen(null)} onSaved={r => { setX(x => ({ ...x, att: { ...x.att, [open.ck]: { ...ptObj(x.att[open.ck]), [`p${open.p}`]: r } } })); setOpen(null); }} />}
  </div></div>;
}


const RW_WPM = { 1: 80, 2: 90, 3: 100 };

const rwGr = ck => Math.min(3, Math.max(1, +String(ck || "1").split("-")[0] || 1));

const rwPct = (n, e) => n ? Math.round((n - e) / n * 100) : null;

function rwEval(m) {
  const L = m.L ? rwPct(m.L.n, m.L.e) : null, S = m.S ? rwPct(m.S.n, m.S.e) : null, W = m.W ? rwPct(m.W.n, m.W.e) : null;
  const P = m.P && m.P.n ? rwPct(m.P.n, m.P.e) : null, wpm = m.P && m.P.sec ? Math.round((m.P.n - m.P.e) / (m.P.sec / 60)) : null, C = m.C && m.C.n ? Math.round(m.C.c / m.C.n * 100) : null;
  const tg = RW_WPM[m.gr || 1] || 80; const ok = v => v == null || v >= 80;
  const stage = !ok(L) ? 1 : !ok(S) ? 2 : !ok(W) ? 3 : !ok(P) ? 4 : (!ok(C) || (wpm != null && wpm < tg)) ? 5 : 6;
  const sk = []; if (!ok(L)) sk.push("تمييز الحروف وأصواتها", "التمييز بين الحروف المتشابهة رسماً"); if (!ok(S)) sk.push("قراءة المقاطع الصوتية", "مراعاة الحركات والضبط"); if (!ok(W)) sk.push("قراءة الكلمات"); if (!ok(P)) sk.push("قراءة الجمل القصيرة"); if (wpm != null && wpm < tg || !ok(P)) sk.push("الطلاقة (السرعة والدقة)"); if (!ok(C)) sk.push("الفهم القرائي");
  const pl = stage <= 2 ? ["القراءة الموجهة داخل الحصة", "البطاقات والألعاب القرائية", "برنامج علاجي / حصص تقوية", "التواصل مع ولي الأمر"] : stage <= 4 ? ["القراءة الموجهة داخل الحصة", "القرين المساعد", "القراءة المنزلية اليومية", "التواصل مع ولي الأمر"] : stage === 5 ? ["القراءة المنزلية اليومية", "القرين المساعد"] : [];
  return { L, S, W, P, wpm, C, tg, stage, lv: RW_STG[stage][1], sk: [...new Set(sk)], pl };
}

function RwTap({ items, err, setErr, big }) {
  return <div style={{ display: "flex", flexWrap: "wrap", gap: 6, direction: "rtl" }}>{items.map((x, i) => { const e = err.includes(i); return <button key={i} type="button" onClick={() => setErr(e ? err.filter(z => z !== i) : [...err, i])} style={{ minWidth: big ? 64 : 48, padding: big ? "8px 12px" : "6px 10px", borderRadius: 12, border: `2px solid ${e ? "#dc2626" : "#e2e8f0"}`, background: e ? "#fee2e2" : "#fff", color: e ? "#b91c1c" : "#0f172a", fontFamily: "'Amiri','Traditional Arabic',serif", fontSize: big ? 26 : 30, fontWeight: 700, cursor: "pointer", textDecoration: e ? "line-through" : "none" }}>{x}</button>; })}</div>;
}

function RwMeasure({ s, ck, rec, by, onSave, onClose }) {
  const gr = rwGr(ck); const [pi, setPi] = useState(Math.max(0, RW_PS.findIndex(p => p.g === gr)));
  const [on, setOn] = useState({ L: true, S: true, W: true, P: true, C: true }); const [er, setEr] = useState({ L: [], S: [], W: [], P: [] });
  const [last, setLast] = useState(null); const [mode, setMode] = useState("e"); const [sec, setSec] = useState(0); const [run, setRun] = useState(false); const [cc, setCc] = useState([]); const [note, setNote] = useState("");
  useEffect(() => { if (!run) return; const t0 = Date.now() - sec * 1000; const iv = setInterval(() => setSec(Math.round((Date.now() - t0) / 1000)), 250); return () => clearInterval(iv); }, [run]);
  const ps = RW_PS[pi]; const toks = ps.x.split(/\s+/).filter(Boolean); const nRead = last == null ? toks.length : last + 1;
  const m = { gr, ...(on.L ? { L: { n: RW_T.L.it.length, e: er.L.length } } : {}), ...(on.S ? { S: { n: RW_T.S.it.length, e: er.S.length } } : {}), ...(on.W ? { W: { n: RW_T.W.it.length, e: er.W.length } } : {}), ...(on.P ? { P: { n: nRead, e: er.P.filter(i => i < nRead).length, sec, pid: pi } } : {}), ...(on.C ? { C: { n: 5, c: cc.length } } : {}) };
  const R = rwEval(m); const sg = RW_STG[R.stage]; const lvx = RW_LV.find(x => x.k === R.lv);
  const sec0 = (k, body, right) => <div className="tr-card" style={{ padding: 12, opacity: on[k] ? 1 : .55 }}><div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: on[k] ? 8 : 0 }}><b style={{ color: "#9a3412", fontSize: 14, flex: 1 }}>{k === "P" ? "٤) قراءة نص جهراً (الدقة والطلاقة)" : k === "C" ? "٥) الفهم القرائي" : RW_T[k].t}</b>{right}<label style={{ fontSize: 12, fontWeight: 800 }}><input type="checkbox" checked={on[k]} onChange={e => setOn({ ...on, [k]: e.target.checked })} /> ضمن القياس</label></div>{on[k] && body}</div>;
  const pc = v => v == null ? "—" : maAr(v) + "٪"; const pcol = v => v == null ? "#94a3b8" : v >= 80 ? "#16a34a" : v >= 50 ? "#d97706" : "#dc2626";
  return <div style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(15,23,42,.6)", overflow: "auto", padding: "12px 8px" }} onClick={onClose}><div className="tr grid gap-2" dir="rtl" style={{ maxWidth: 860, margin: "0 auto", background: "#fffbeb", borderRadius: 22, padding: 12 }} onClick={e => e.stopPropagation()}>
    <div className="tr-hero" style={{ background: "linear-gradient(135deg,#7c2d12,#c2410c 55%,#f59e0b)", marginBottom: 0 }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ flex: 1 }}><h2 style={{ margin: 0 }}>📏 قياس المستوى القرائي</h2><p style={{ margin: 0 }}>{s.name} • {maClassName(ck)} — معيار الإتقان ٨٠٪ لكل مهارة</p></div><button className="tr-btn" onClick={onClose}>✕</button></div></div>
    {sec0("L", <><small style={{ color: "#64748b", fontWeight: 700 }}>{RW_T.L.h}</small><div style={{ marginTop: 6 }}><RwTap items={RW_T.L.it} err={er.L} setErr={v => setEr({ ...er, L: v })} /></div></>, <b style={{ color: pcol(R.L) }}>{pc(R.L)}</b>)}
    {sec0("S", <><small style={{ color: "#64748b", fontWeight: 700 }}>{RW_T.S.h}</small><div style={{ marginTop: 6 }}><RwTap items={RW_T.S.it} err={er.S} setErr={v => setEr({ ...er, S: v })} /></div></>, <b style={{ color: pcol(R.S) }}>{pc(R.S)}</b>)}
    {sec0("W", <><small style={{ color: "#64748b", fontWeight: 700 }}>{RW_T.W.h}</small><div style={{ marginTop: 6 }}><RwTap items={RW_T.W.it} err={er.W} setErr={v => setEr({ ...er, W: v })} big /></div></>, <b style={{ color: pcol(R.W) }}>{pc(R.W)}</b>)}
    {sec0("P", <>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 6 }}>{RW_PS.map((p, i) => <button key={i} className="tr-chip" style={pi === i ? { background: "#c2410c", color: "#fff", borderColor: "transparent" } : null} onClick={() => { setPi(i); setEr({ ...er, P: [] }); setLast(null); setSec(0); setRun(false); setCc([]); }}>{["الأول", "الثاني", "الثالث"][p.g - 1]} م: {p.t}</button>)}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        <button className="tr-btn" style={{ background: run ? "#dc2626" : "#16a34a", color: "#fff", border: "none", minWidth: 120 }} onClick={() => setRun(!run)}>{run ? "⏹ إيقاف" : sec ? "▶ متابعة" : "▶ ابدأ التوقيت"}</button>
        <b style={{ fontSize: 22, color: "#7c2d12", minWidth: 70, textAlign: "center", direction: "ltr" }}>{maAr(Math.floor(sec / 60))}:{maAr(String(sec % 60).padStart(2, "0"))}</b>
        <button className="tr-chip" onClick={() => { setSec(0); setRun(false); }}>↺</button>
        <label style={{ fontSize: 12, fontWeight: 800 }}>أو أدخل الثواني <input className="tr-inp" type="number" min={0} style={{ width: 80, height: 32 }} value={sec || ""} onChange={e => setSec(+e.target.value || 0)} /></label>
        <span style={{ marginRight: "auto" }}>{[["e", "✗ تحديد الأخطاء"], ["l", "⏹ آخر كلمة قرأها"]].map(([k, l]) => <button key={k} className="tr-chip" style={mode === k ? { background: "#334155", color: "#fff", borderColor: "transparent" } : null} onClick={() => setMode(k)}>{l}</button>)}</span></div>
      <div style={{ background: "#fff", border: "2px solid #fde68a", borderRadius: 16, padding: "12px 14px", lineHeight: 2.6, fontFamily: "'Amiri','Traditional Arabic',serif", fontSize: 25, textAlign: "justify" }}><div style={{ textAlign: "center", fontWeight: 900, color: "#9a3412" }}>{ps.t}</div>{toks.map((w, i) => { const e = er.P.includes(i); const beyond = last != null && i > last; return <span key={i} onClick={() => { if (mode === "l") setLast(last === i ? null : i); else setEr({ ...er, P: e ? er.P.filter(z => z !== i) : [...er.P, i] }); }} style={{ cursor: "pointer", padding: "0 3px", borderRadius: 6, background: e ? "#fee2e2" : last === i ? "#dbeafe" : "transparent", color: e ? "#b91c1c" : beyond ? "#cbd5e1" : "#0f172a", textDecoration: e ? "line-through" : "none", borderBottom: last === i ? "3px solid #2563eb" : "none" }}>{w} </span>; })}</div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8, fontSize: 13, fontWeight: 800 }}><span>📄 قرأ {maAr(nRead)} من {maAr(toks.length)} كلمة</span><span style={{ color: "#dc2626" }}>✗ أخطاء {maAr(m.P ? m.P.e : 0)}</span><span style={{ color: pcol(R.P) }}>🎯 الدقة {pc(R.P)}</span><span style={{ color: R.wpm == null ? "#94a3b8" : R.wpm >= R.tg ? "#16a34a" : "#d97706" }}>⚡ الطلاقة {R.wpm == null ? "— (شغّل التوقيت)" : `${maAr(R.wpm)} كلمة صحيحة/دقيقة`} <small style={{ color: "#94a3b8" }}>(المستهدف الاسترشادي {maAr(R.tg)})</small></span></div></>, <b style={{ color: pcol(R.P) }}>{pc(R.P)}</b>)}
    {sec0("C", <><small style={{ color: "#64748b", fontWeight: 700 }}>اسأل الطالب شفهياً بعد قراءة النص «{ps.t}» — اضغط ✓ عند الإجابة الصحيحة</small><div style={{ display: "grid", gap: 6, marginTop: 6 }}>{ps.q.map(([q, a], i) => { const ok = cc.includes(i); return <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", background: ok ? "#dcfce7" : "#fff", border: `1.5px solid ${ok ? "#86efac" : "#e2e8f0"}`, borderRadius: 12, padding: "6px 10px" }}><button className="tr-chip" style={ok ? { background: "#16a34a", color: "#fff", borderColor: "transparent" } : null} onClick={() => setCc(ok ? cc.filter(z => z !== i) : [...cc, i])}>{ok ? "✓" : maAr(i + 1)}</button><div style={{ flex: 1 }}><b style={{ fontSize: 14 }}>{q}</b><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>الإجابة: {a}</div></div></div>; })}</div></>, <b style={{ color: pcol(R.C) }}>{pc(R.C)}</b>)}
    <div className="tr-card" style={{ border: `2.5px solid ${lvx ? lvx.c : "#16a34a"}`, background: lvx ? lvx.bg : "#dcfce7" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ width: 64, height: 64, borderRadius: 18, display: "grid", placeItems: "center", background: lvx ? lvx.c : "#16a34a", color: "#fff", fontSize: 13, fontWeight: 900, textAlign: "center", lineHeight: 1.3 }}>المرحلة<br /><span style={{ fontSize: 24 }}>{maAr(R.stage)}</span></div><div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 17, color: lvx ? lvx.c : "#166534" }}>{sg[0]}</b><div style={{ fontWeight: 800, color: "#334155" }}>التصنيف: {lvx ? `${lvx.ic} ${lvx.t}` : "✅ لا يوجد ضعف قرائي"}</div></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 6, marginTop: 8 }}>{[["الحروف", R.L], ["المقاطع", R.S], ["الكلمات", R.W], ["دقة النص", R.P], ["الفهم", R.C]].map(([l, v]) => <div key={l} style={{ background: "#fff", borderRadius: 12, padding: 6, textAlign: "center" }}><small style={{ fontWeight: 800, color: "#64748b" }}>{l}</small><div style={{ fontSize: 18, fontWeight: 900, color: pcol(v) }}>{pc(v)}</div></div>)}</div>
      {R.sk.length > 0 && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 8, color: "#7c2d12" }}>🔍 المهارات التي تحتاج علاجاً: {R.sk.join("، ")}</div>}
      <input className="tr-inp" style={{ marginTop: 8 }} value={note} onChange={e => setNote(e.target.value)} placeholder="📝 ملاحظة على القياس (اختياري): أخطاء شائعة، سلوك القراءة…" />
      <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}><button className="tr-btn g" style={{ flex: 1 }} onClick={() => onSave({ ...m, d: maKey(new Date()), by: by || "", stage: R.stage, lv: R.lv, wpm: R.wpm, pc: { L: R.L, S: R.S, W: R.W, P: R.P, C: R.C }, ...(note.trim() ? { n: note.trim() } : {}) }, R)}>💾 اعتماد القياس وتحديث تصنيف الطالب</button><button className="tr-btn" onClick={onClose}>إلغاء</button></div>
      <small style={{ display: "block", marginTop: 6, color: "#64748b", fontWeight: 700 }}>يُعتمد معيار الإتقان ٨٠٪ لكل مهارة، والطلاقة قيمة استرشادية. تُحدَّد المرحلة بأول مهارة لم تبلغ ٨٠٪ بالترتيب: الحروف ← المقاطع ← الكلمات ← النص ← الفهم والطلاقة.</small>
    </div>
  </div></div>;
}


function SMSPage({ teachers, attendance, week: weekIn, classList }) {
  // الأسبوع يُحفظ ككائن { days: [...] } وأيامه باسم name
  const week = useMemo(() => { const d = Array.isArray(weekIn) ? weekIn : Object.values(weekIn?.days || {}); return d.filter(Boolean).map(x => ({ ...x, day: x.day || x.name || "" })); }, [weekIn]);
  const [tab, setTab] = useState("contacts");
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("sms_apikey") || "");
  const [sender, setSender] = useState(() => localStorage.getItem("sms_sender") || "School1");
  const [showConfig, setShowConfig] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  // ===== CONTACTS STATE =====
  // Each contact: { id, name, phone, type: "student"|"teacher", class: "" }
  const [contacts, setContacts] = useState([]);
  const [contactsTab, setContactsTab] = useState("students"); // students | teachers
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newClass, setNewClass] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editClass, setEditClass] = useState("");
  const [searchContact, setSearchContact] = useState("");
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [importMsg, setImportMsg] = useState("");

  // Save contacts to localStorage
  useEffect(() => {
    try { localStorage.setItem("sms_contacts", JSON.stringify(contacts)); } catch {}
  }, [contacts]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sms_contacts");
      if (saved) setContacts(JSON.parse(saved));
    } catch {}
  }, []);

  const addContact = (type) => {
    if (!newName.trim() || !newPhone.trim()) return;
    const phone = newPhone.trim().replace(/\s/g, "");
    setContacts(prev => [...prev, { id: Date.now(), name: newName.trim(), phone, type, class: newClass.trim() }]);
    setNewName(""); setNewPhone(""); setNewClass("");
  };

  const deleteContact = (id) => setContacts(prev => prev.filter(c => c.id !== id));

  const startEdit = (c) => { setEditId(c.id); setEditName(c.name); setEditPhone(c.phone); setEditClass(c.class || ""); };
  const saveEdit = () => {
    setContacts(prev => prev.map(c => c.id === editId ? { ...c, name: editName, phone: editPhone.replace(/\s/g,""), class: editClass } : c));
    setEditId(null);
  };

  const importExcel = async (file, type) => {
    try {
      const XLSX = await loadXLSX();
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf);
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
      let added = 0;
      const newContacts = [];
      rows.forEach(row => {
        // Try to find name and phone in the row
        const cells = row.map(c => String(c || "").trim()).filter(Boolean);
        if (cells.length < 1) return;
        // Phone: cell containing 10+ digits starting with 05 or 9665
        const phoneCell = cells.find(c => /^(05|9665|966)\d{7,}/.test(c.replace(/\s/g,"")));
        // Name: longest non-numeric cell
        const nameCell = cells.filter(c => !/^\d+$/.test(c) && c !== phoneCell).sort((a,b) => b.length - a.length)[0];
        const classCell = cells.find(c => /فصل|صف|شعب|class/i.test(c) && c !== nameCell);
        if (nameCell && phoneCell) {
          newContacts.push({ id: Date.now() + Math.random(), name: nameCell, phone: phoneCell.replace(/\s/g,""), type, class: classCell || "" });
          added++;
        }
      });
      if (added > 0) {
        setContacts(prev => {
          const existingPhones = new Set(prev.map(c => c.phone));
          const unique = newContacts.filter(c => !existingPhones.has(c.phone));
          return [...prev, ...unique];
        });
        setImportMsg(`✅ تم استيراد ${added} جهة اتصال`);
      } else {
        setImportMsg("⚠️ لم يُعثر على أرقام بالصيغة المطلوبة. تأكد أن الملف يحتوي اسم ورقم في كل صف.");
      }
      setTimeout(() => setImportMsg(""), 4000);
    } catch (e) { setImportMsg("❌ خطأ في قراءة الملف: " + e.message); }
  };

  const toggleSelect = (id) => setSelectedContacts(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const selectAll = (type) => {
    const ids = filteredContacts(type).map(c => c.id);
    const allSelected = ids.every(id => selectedContacts.includes(id));
    if (allSelected) setSelectedContacts(prev => prev.filter(id => !ids.includes(id)));
    else setSelectedContacts(prev => [...new Set([...prev, ...ids])]);
  };
  const filteredContacts = (type) => contacts.filter(c => c.type === type && (
    c.name.includes(searchContact) || c.phone.includes(searchContact) || (c.class||"").includes(searchContact)
  ));
  const selectedPhones = () => contacts.filter(c => selectedContacts.includes(c.id)).map(c => c.phone).join(",");

  // Send tabs state
  const [manualNums, setManualNums] = useState("");
  const [manualMsg, setManualMsg] = useState("");
  const [selectedDay, setSelectedDay] = useState(0);
  const [supervisorNum, setSupervisorNum] = useState("");
  const [absentMsg, setAbsentMsg] = useState("");
  const [bulkNums, setBulkNums] = useState("");
  const [bulkMsg, setBulkMsg] = useState("");

  // Auto-build attendance message
  useEffect(() => {
    const di = selectedDay;
    const dayLabel = week?.[di]?.day || `اليوم ${di + 1}`;
    const dateLabel = week?.[di]?.dateH || "";
    const absents = teachers.filter((_, ti) => (attendance?.[ti]?.[di]?.status || "حاضر") === "غائب").map((t, i) => `${i + 1}. ${t}`);
    const lates = teachers.filter((_, ti) => (attendance?.[ti]?.[di]?.status || "حاضر") === "متأخر").map((t, i) => {
      const r = attendance?.[teachers.indexOf(t)]?.[di] || {};
      return `${i + 1}. ${t} (${r.lateType || "صباحي"} - ${r.lateMinutes || 0} دقيقة)`;
    });
    let msg = `📋 تقرير حضور ${dayLabel} ${dateLabel}\n${SP.name}\n\n`;
    if (absents.length) msg += `❌ الغائبون (${absents.length}):\n${absents.join("\n")}\n\n`;
    if (lates.length) msg += `🕐 المتأخرون (${lates.length}):\n${lates.join("\n")}\n`;
    const has = teachers.some((_, ti) => attendance?.[ti]?.[di]?.status);
    if (!absents.length && !lates.length) msg += has ? `✅ جميع المعلمين حاضرون` : `⚠️ لم يُرصد حضور المعلمين لهذا اليوم`;
    setAbsentMsg(msg);
  }, [selectedDay, teachers, attendance, week]);

  const TABS = [
    { id: "contacts",   label: "جهات الاتصال",   icon: "👥" },
    { id: "manual",     label: "رسالة يدوية",    icon: "✍️" },
    { id: "attendance", label: "إشعار الغياب",   icon: "📋" },
    { id: "bulk",       label: "رسالة للأهالي",  icon: "👨‍👦" },
    { id: "absence",    label: "غياب الطلاب",    icon: "🏫" },
  ];

  // ===== SEND FUNCTION — مباشر بدون خادم وسيط =====
  const sendSMS = async (numbers, message) => {
    if (!numbers?.trim()) { setResult({ ok:false, topMsg:"📞 أدخل رقماً واحداً على الأقل" }); return; }
    if (!message.trim()) { setResult({ ok:false, topMsg:"✏️ اكتب نص الرسالة" }); return; }
    setSending(true); setResult(null);

    try {
      const res = await fetch("/api/send-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numbers, message, sender: sender || "School1" }),
      });
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch(e) { data = { success: false, message: "رد غير متوقع من السيرفر: " + text.substring(0,100) }; }
      if (data.success) {
        setResult({ ok:true, msg:"✅ تم الإرسال بنجاح!\n📋 رد الخادم: " + (data.response || "") });
      } else {
        setResult({ ok:false, topMsg:"❌ فشل الإرسال — " + (data.message || ""), attempts: data.attempts || [], msg: "تحقق من صحة API Key والرصيد والـ Sender ID" });
      }
    } catch(e) {
      setResult({ ok:false, topMsg:"❌ خطأ في الاتصال", msg: e.message });
    }
    setSending(false);
  };

  // Send to selected contacts
  const [sendMsg, setSendMsg] = useState("");
  const sendToSelected = () => {
    const phones = selectedPhones();
    sendSMS(phones, sendMsg);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-gradient-to-l from-green-600 to-teal-700 rounded-2xl p-5 text-white flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-black">📱 مركز الرسائل النصية SMS</h2>
          <p className="text-sm opacity-75 mt-1">إرسال مباشر عبر المدار التقني — mobile.net.sa</p>
        </div>
        <button onClick={() => setShowConfig(!showConfig)}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-xl text-sm font-bold border border-white border-opacity-30">
          ⚙️ إعدادات الحساب
        </button>
      </div>

      {/* Config */}
      {showConfig && (
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <h3 className="font-black text-gray-800 mb-1">⚙️ إعدادات CORBIT المدار</h3>
          <p className="text-xs text-gray-400 mb-4">أدخل API Key من صفحة رموز API في حسابك</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
            <div>
              <label className="text-xs font-black text-gray-600 mb-1 block">🔑 API Key</label>
              <input value={apiKey} onChange={e => { setApiKey(e.target.value); localStorage.setItem("sms_apikey", e.target.value); }}
                className="w-full border-2 border-gray-200 focus:border-teal-400 focus:outline-none rounded-xl px-3 py-2.5 text-sm font-mono"
                placeholder="أدخل API Key من لوحة التحكم" dir="ltr" />
              <p className="text-xs text-gray-400 mt-1">📍 من حسابك: الإعدادات ← رموز API</p>
            </div>
            <div>
              <label className="text-xs font-black text-gray-600 mb-1 block">📛 اسم المرسل (Sender ID)</label>
              <input value={sender} onChange={e => { setSender(e.target.value); localStorage.setItem("sms_sender", e.target.value); }}
                className="w-full border-2 border-gray-200 focus:border-teal-400 focus:outline-none rounded-xl px-3 py-2.5 text-sm"
                placeholder="School1" />
            </div>
          </div>
          <div className="bg-teal-50 rounded-xl px-4 py-3 text-xs text-teal-700 space-y-1">
            <p className="font-black">💡 كيف يعمل الإرسال؟</p>
            <p>✅ الإرسال يتم عبر خادم Vercel مباشرةً بدون مشكلة CORS</p>
            <p>✅ API Key يُحفظ تلقائياً في المتصفح</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-2xl overflow-x-auto">
        {TABS.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setResult(null); }}
            style={{ flex: "1 0 auto" }} className={`flex-1 whitespace-nowrap py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${tab === t.id ? "bg-white shadow text-teal-700" : "text-gray-500 hover:text-gray-700"}`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {result && (
        <div className={`rounded-2xl px-5 py-4 text-sm font-bold ${result.ok ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {result.ok ? (
            <span>{result.msg}</span>
          ) : (
            <div className="space-y-2">
              <div className="font-black text-base">{result.topMsg || "❌ لم يُرسَل"}</div>
              {result.attempts && result.attempts.length > 0 ? (
                <div className="bg-white rounded-xl p-3 space-y-1 max-h-60 overflow-y-auto text-xs font-mono border border-red-100">
                  {result.attempts.map((a,i) => (
                    <div key={i} className={a.error ? "text-gray-400" : a.http===200?"text-blue-700":"text-red-600"}>
                      <strong>#{a.n}</strong> HTTP:{a.http||"—"} | {(a.raw||a.error||"").substring(0,120)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs">{result.msg}</div>
              )}
              <div className="text-xs text-red-500 bg-red-50 rounded-lg p-2 mt-2">
                📋 انسخ هذا التقرير وأرسله للمطور على واتساب: 0548454776
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===== TAB: CONTACTS ===== */}
      {tab === "contacts" && (
        <div className="space-y-4">
          {/* Sub-tabs: students / teachers */}
          <div className="flex gap-2">
            {[{ id:"students", label:"👨‍🎓 أولياء أمور الطلاب" }, { id:"teachers", label:"👨‍🏫 المعلمون" }].map(t => (
              <button key={t.id} onClick={() => setContactsTab(t.id)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all ${contactsTab === t.id ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-500 border-gray-200 hover:border-teal-300"}`}>
                {t.label} <span className="mr-1 text-xs opacity-70">({contacts.filter(c=>c.type===t.id).length})</span>
              </button>
            ))}
          </div>

          {/* Import + Add */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div className={cx.row}>
              <h3 className="font-black text-gray-800">
                {contactsTab === "students" ? "📥 استيراد / إضافة أولياء الأمور" : "📥 استيراد / إضافة المعلمين"}
              </h3>
              {/* Excel import */}
              <label className="cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-2">
                📊 استيراد من Excel
                <input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={e => { if(e.target.files[0]) importExcel(e.target.files[0], contactsTab); e.target.value=""; }} />
              </label>
            </div>
            {importMsg && <div className="text-sm font-bold text-center py-2 rounded-xl bg-gray-50 border">{importMsg}</div>}

            {/* Excel format hint */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-xs text-blue-700">
              💡 <strong>صيغة ملف Excel:</strong> عمود للاسم وعمود للرقم (05XXXXXXXXX) — يمكن إضافة عمود للفصل/الصف اختيارياً. الملف يُضيف الجديد فقط دون حذف الموجود.
            </div>

            {/* Manual add form */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-gray-100">
              <div className="sm:col-span-2">
                <label className={cx.label}>الاسم</label>
                <input value={newName} onChange={e => setNewName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="اسم الشخص" />
              </div>
              <div>
                <label className={cx.label}>رقم الجوال</label>
                <input value={newPhone} onChange={e => setNewPhone(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="05XXXXXXXX" dir="ltr" />
              </div>
              <div>
                <label className={cx.label}>{contactsTab === "students" ? "الفصل (اختياري)" : "التخصص (اختياري)"}</label>
                <input value={newClass} onChange={e => setNewClass(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder={contactsTab === "students" ? "1أ، 2ب..." : "رياضيات..."} />
              </div>
              <div className="sm:col-span-4">
                <button onClick={() => addContact(contactsTab)}
                  disabled={!newName.trim() || !newPhone.trim()}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold px-5 py-2 rounded-xl text-sm">
                  ➕ إضافة {contactsTab === "students" ? "ولي أمر" : "معلم"}
                </button>
              </div>
            </div>
          </div>

          {/* Contacts list */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {/* Search + select all + send to selected */}
            <div className="p-4 border-b border-gray-100 flex flex-wrap gap-3 items-center">
              <input value={searchContact} onChange={e => setSearchContact(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="🔍 بحث بالاسم أو الرقم أو الفصل..." />
              <button onClick={() => selectAll(contactsTab)}
                className="text-xs font-bold px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50">
                {filteredContacts(contactsTab).every(c => selectedContacts.includes(c.id)) ? "✗ إلغاء الكل" : "✓ تحديد الكل"}
              </button>
              {selectedContacts.length > 0 && (
                <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-2 rounded-xl border border-teal-200">
                  {selectedContacts.length} محدد
                </span>
              )}
            </div>

            {filteredContacts(contactsTab).length === 0 ? (
              <div className="p-10 text-center text-gray-400">
                <div className="text-4xl mb-3">{contactsTab === "students" ? "👨‍🎓" : "👨‍🏫"}</div>
                <p className="font-bold">لا توجد جهات اتصال بعد</p>
                <p className="text-xs mt-1">أضف يدوياً أو استورد من ملف Excel</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50 max-h-96 overflow-y-auto">
                {filteredContacts(contactsTab).map(c => (
                  <div key={c.id} className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all ${selectedContacts.includes(c.id) ? "bg-teal-50" : ""}`}>
                    {/* Checkbox */}
                    <input type="checkbox" checked={selectedContacts.includes(c.id)} onChange={() => toggleSelect(c.id)}
                      className="w-4 h-4 accent-teal-600 cursor-pointer flex-shrink-0" />
                    {editId === c.id ? (
                      // Edit mode
                      <div className="flex-1 grid grid-cols-3 gap-2">
                        <input value={editName} onChange={e => setEditName(e.target.value)}
                          className="border border-teal-300 rounded-lg px-2 py-1 text-xs" placeholder="الاسم" />
                        <input value={editPhone} onChange={e => setEditPhone(e.target.value)}
                          className="border border-teal-300 rounded-lg px-2 py-1 text-xs" placeholder="الرقم" dir="ltr" />
                        <input value={editClass} onChange={e => setEditClass(e.target.value)}
                          className="border border-teal-300 rounded-lg px-2 py-1 text-xs" placeholder="الفصل" />
                      </div>
                    ) : (
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-gray-800 truncate">{c.name}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-2">
                          <span dir="ltr">{c.phone}</span>
                          {c.class && <span className="bg-gray-100 px-2 py-0.5 rounded-full">{c.class}</span>}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-1 flex-shrink-0">
                      {editId === c.id ? (
                        <>
                          <button onClick={saveEdit} className="text-xs bg-teal-600 text-white px-3 py-1.5 rounded-lg font-bold">حفظ</button>
                          <button onClick={() => setEditId(null)} className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg font-bold">إلغاء</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(c)} className="text-xs text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-lg">✏️</button>
                          <button onClick={() => deleteContact(c.id)} className="text-xs text-red-500 hover:bg-red-50 px-2 py-1.5 rounded-lg">🗑️</button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Send to selected footer */}
            {selectedContacts.length > 0 && (
              <div className="border-t border-gray-200 p-4 bg-teal-50 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-teal-700">📤 إرسال لـ {selectedContacts.length} شخص محدد</span>
                </div>
                <textarea value={sendMsg} onChange={e => setSendMsg(e.target.value)}
                  rows={3} className="w-full border border-teal-200 rounded-xl px-3 py-2 text-sm resize-none bg-white"
                  placeholder="اكتب نص الرسالة..." />
                <div className="flex gap-2">
                  <button onClick={sendToSelected} disabled={sending || !sendMsg.trim()}
                    className="bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold px-5 py-2 rounded-xl text-sm">
                    {sending ? "⏳ جاري الإرسال..." : `📤 إرسال الآن`}
                  </button>
                  <button onClick={() => setSelectedContacts([])}
                    className="border border-gray-200 bg-white text-gray-500 font-bold px-4 py-2 rounded-xl text-sm">
                    إلغاء التحديد
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== TAB: MANUAL ===== */}
      {tab === "manual" && (
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-black text-gray-800">✍️ رسالة يدوية بأرقام مباشرة</h3>
          <div>
            <label className={cx.label}>أرقام الهاتف (مفصولة بفاصلة)</label>
            <textarea value={manualNums} onChange={e => setManualNums(e.target.value)}
              rows={2} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none"
              placeholder="0512345678,0598765432" dir="ltr" />
            {selectedContacts.length > 0 && (
              <button onClick={() => setManualNums(selectedPhones())}
                className="mt-2 text-xs text-teal-600 font-bold hover:underline">
                ← تعبئة من {selectedContacts.length} جهة محددة في قسم جهات الاتصال
              </button>
            )}
          </div>
          <div>
            <label className={cx.label}>نص الرسالة <span className="text-gray-400 font-normal mr-1">({manualMsg.length} حرف)</span></label>
            <textarea value={manualMsg} onChange={e => setManualMsg(e.target.value)}
              rows={4} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none" placeholder="اكتب نص رسالتك هنا..." />
          </div>
          <div className="flex gap-3">
            <button onClick={() => sendSMS(manualNums, manualMsg)} disabled={sending}
              className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl text-sm">
              {sending ? "⏳ جاري الإرسال..." : "📤 إرسال الآن"}
            </button>
            <button onClick={() => { setManualNums(""); setManualMsg(""); }}
              className="border border-gray-200 text-gray-500 font-bold px-4 py-2.5 rounded-xl text-sm">مسح</button>
          </div>
        </div>
      )}

      {/* ===== TAB: ATTENDANCE ===== */}
      {tab === "attendance" && (
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-black text-gray-800">📋 إشعار غياب وتأخر المعلمين</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={cx.label}>اليوم</label>
              <select value={selectedDay} onChange={e => setSelectedDay(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">
                {(week || []).map((d, i) => <option key={i} value={i}>{d.day} — {d.dateH}</option>)}
              </select>
            </div>
            <div>
              <label className={cx.label}>رقم المشرف</label>
              <input value={supervisorNum} onChange={e => setSupervisorNum(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="05XXXXXXXX" dir="ltr" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label:"حاضر", color:"green", count: teachers.filter((_,ti)=>(attendance?.[ti]?.[selectedDay]?.status||"حاضر")==="حاضر").length },
              { label:"متأخر", color:"amber", count: teachers.filter((_,ti)=>(attendance?.[ti]?.[selectedDay]?.status||"حاضر")==="متأخر").length },
              { label:"غائب", color:"red", count: teachers.filter((_,ti)=>(attendance?.[ti]?.[selectedDay]?.status||"حاضر")==="غائب").length },
            ].map(s => (
              <div key={s.label} className={`bg-${s.color}-50 border border-${s.color}-200 rounded-xl p-3 text-center`}>
                <div className={`text-2xl font-black text-${s.color}-600`}>{s.count}</div>
                <div className={`text-xs font-bold text-${s.color}-500`}>{s.label}</div>
              </div>
            ))}
          </div>
          <div>
            <label className={cx.label}>نص الرسالة (مُولَّد تلقائياً — قابل للتعديل)</label>
            <textarea value={absentMsg} onChange={e => setAbsentMsg(e.target.value)}
              rows={8} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono resize-none" />
          </div>
          <button onClick={() => sendSMS(supervisorNum, absentMsg)} disabled={sending}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl text-sm">
            {sending ? "⏳ جاري الإرسال..." : "📤 أرسل للمشرف"}
          </button>
        </div>
      )}

      {/* ===== TAB: BULK ===== */}
      {tab === "bulk" && (
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-black text-gray-800">👨‍👦 رسالة جماعية لأولياء الأمور</h3>
          <div className="bg-teal-50 border border-teal-200 rounded-xl px-4 py-3 text-sm text-teal-700 flex items-center justify-between gap-3 flex-wrap">
            <span>💡 يمكنك تحديد الأرقام من قسم <strong>جهات الاتصال</strong> ثم العودة هنا</span>
            {selectedContacts.length > 0 && (
              <button onClick={() => setBulkNums(selectedPhones())}
                className="bg-teal-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg">
                ← تعبئة {selectedContacts.length} رقم محدد
              </button>
            )}
          </div>
          <div>
            <label className={cx.label}>أرقام أولياء الأمور <span className="text-gray-400 font-normal mr-1">({bulkNums.split(",").filter(n=>n.trim().length>5).length} رقم)</span></label>
            <textarea value={bulkNums} onChange={e => setBulkNums(e.target.value)}
              rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none"
              placeholder="0512345678,0598765432,0566778899" dir="ltr" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-2 block">قوالب جاهزة</label>
            <div className="flex gap-2 flex-wrap">
              {[
                { label:"دعوة اجتماع", msg:`أولياء الأمور الكرام\nيُعقد اجتماعاً بالمدرسة يوم ............\nالرجاء الحضور في الموعد المحدد\n${SP.name}` },
                { label:"موعد الاختبارات", msg:`أولياء الأمور الكرام\nتبدأ الاختبارات يوم ............\nنتمنى لأبنائكم التوفيق\n${SP.name}` },
                { label:"إجازة عارضة", msg:`أولياء الأمور الكرام\nتُعلم المدرسة بعدم الدراسة يوم ............\nمع التقدير\n${SP.name}` },
                { label:"نشاط مدرسي", msg:`أولياء الأمور الكرام\nتقيم المدرسة نشاطاً بتاريخ ............\nنتشرف بحضوركم\n${SP.name}` },
              ].map(t => (
                <button key={t.label} onClick={() => setBulkMsg(t.msg)}
                  className="bg-gray-100 hover:bg-teal-50 hover:text-teal-700 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-lg border border-gray-200 transition-all">
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={cx.label}>نص الرسالة <span className="text-gray-400 font-normal mr-1">({bulkMsg.length} حرف)</span></label>
            <textarea value={bulkMsg} onChange={e => setBulkMsg(e.target.value)}
              rows={5} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none"
              placeholder="اكتب رسالتك لأولياء الأمور..." />
          </div>
          <div className="flex gap-3">
            <button onClick={() => sendSMS(bulkNums, bulkMsg)} disabled={sending}
              className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl text-sm">
              {sending ? "⏳ جاري الإرسال..." : `📤 إرسال لـ ${bulkNums.split(",").filter(n=>n.trim().length>5).length} رقم`}
            </button>
            <button onClick={() => { setBulkNums(""); setBulkMsg(""); }}
              className="border border-gray-200 text-gray-500 font-bold px-4 py-2.5 rounded-xl text-sm">مسح</button>
          </div>
        </div>
      )}

      {/* Notes */}
      <div className="bg-gray-50 rounded-2xl px-5 py-4 border border-gray-200">
        <p className="text-xs text-gray-500 font-bold mb-1">📌 ملاحظات:</p>
        <ul className="text-xs text-gray-400 space-y-1 list-disc list-inside">
          <li>الأرقام السعودية: 05XXXXXXXX أو 9665XXXXXXXX</li>
          <li>جهات الاتصال تُحفظ في المتصفح تلقائياً</li>
          <li>الرسائل العربية: 70 حرف = رسالة واحدة</li>
          <li>يمكن الإرسال لأكثر من 500 رقم في طلب واحد</li>
        </ul>
      </div>
    </div>
  );
}


const SB_PL = { display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 999, padding: "3px 10px", fontSize: 12, fontWeight: 900, whiteSpace: "nowrap" };

function SbTeacherCard({ me, quiet, full }) {
  const dk = maKey(new Date()); const [X, setX] = useState(null); const [, setTk] = useState(0);
  const load = async () => { try { if (hdRemDay(dk)) { setX({ off: 1 }); return; } const [tt, c, lg, sb] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG), maGet(`${TT_LOG}/${dk}`), maGet(`${SB_NODE}/${dk}`)]); const T = ttFresh(tt); const ti = sttFindMe(T, me.name); const di = ttDayIdx(T, new Date());
      const times = ttTimesOn(dk, ttFixTimes(c && Array.isArray(c.times) ? c.times : TT_PDF.times)); const L = ti < 0 ? [] : Object.entries(ptObj(lg)).filter(([k, v]) => v && v.st === "sub" && !v.pm && +v.sub === ti && +k.split("_")[0] === di).map(([k, v]) => { const [, p, ck] = k.split("_"); return { k, p: +p, ck, v }; }).sort((a, b) => a.p - b.p);
      setX({ T, ti, di, times, L });
      const unseen = L.filter(x => !sbOf(sb, x.k, ti).seen); if (unseen.length) { const P = {}; unseen.forEach(x => { P[`${SB_NODE}/${dk}/${x.k}/sub`] = ti; P[`${SB_NODE}/${dk}/${x.k}/seen`] = Date.now(); }); fbPatch(P); } } catch { setX({ off: 1 }); } };
  useEffect(() => { load(); const t = setInterval(() => { load(); setTk(x => x + 1); }, 60000); return () => clearInterval(t); }, [me && me.name]);
  if (!X || X.off) return null;
  const { T, times, L } = X; if (!L.length) return quiet ? null : full ? <div className="ma-card p-6 text-center font-bold" style={{ color: "#15803d" }}>✅ لا توجد حصص احتياط مسندة إليك اليوم</div> : null;
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const subName = si => ttClean((T.SA && T.SA[si]) || T.S[si] || "");
  return <div style={{ borderRadius: 20, overflow: "hidden", border: "2px solid #a5b4fc", background: "#fff" }} dir="rtl">
    <div style={{ padding: "11px 14px", color: "#fff", background: "linear-gradient(135deg,#1e1b4b,#4338ca)", display: "flex", gap: 8, alignItems: "center" }}><span style={{ fontSize: 24 }}>🛡️</span><b style={{ fontSize: 16, flex: 1 }}>لديك {maAr(L.length)} حصة احتياط اليوم</b><small style={{ fontWeight: 800, opacity: .85 }}>يصلك تذكير قبل الحصة</small></div>
    <div className="grid gap-2" style={{ padding: 10 }}>{L.map(x => { const t = times[x.p] || ["", ""]; const st = sbMin(t[0]), en = sbMin(t[1]); const now = nowM >= st - 10 && nowM < en; const past = nowM >= en; const [si] = T.C[x.ck] ? T.C[x.ck][X.di][x.p] : [-1];
      return <div key={x.k} style={{ border: `2px solid ${now ? "#f59e0b" : "#e2e8f0"}`, background: now ? "#fffbeb" : "#fff", borderRadius: 14, padding: 10, opacity: past ? .6 : 1 }} className="grid gap-1">
        <div className="flex items-center gap-2 flex-wrap"><span style={{ ...SB_PL, background: "#1e1b4b", color: "#fff", fontSize: 13 }}>الحصة {TT_ORD[x.p]} • {mlFmtT(t[0])} – {mlFmtT(t[1])}</span><b style={{ fontSize: 15 }}>{maClassName(x.ck)}</b>{now && <span style={{ ...SB_PL, background: "#f59e0b", color: "#fff" }}>● الآن — توجّه للفصل</span>}{past && <span style={{ ...SB_PL, background: "#f1f5f9", color: "#64748b" }}>انتهت</span>}</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>{subName(si)} • بدل أ. {ttClean(T.T[x.v.ti])}</div>
      </div>; })}</div>
  </div>;
}


const sbHM = ms => { const d = new Date(ms); return maPad(d.getHours()) + ":" + maPad(d.getMinutes()); };

const sbStage = (r, endPassed) => r.miss ? ["miss", "🚫 لم يحضر", "#b91c1c", "#fee2e2"] : r.inn ? ["in", `🚪 حضر${r.inn.late ? ` (تأخر ${maAr(r.inn.late)} د)` : ""}`, "#15803d", "#dcfce7"] : r.seen ? ["seen", "👁 اطّلع", "#0f766e", "#ccfbf1"] : r.sent ? ["sent", "📨 أُرسل", "#1d4ed8", "#dbeafe"] : ["new", "✍️ أُسند — لم يُرسل", "#64748b", "#f1f5f9"];

async function sbSend(T, di, times, D, subName, rows, by, S) {
  const byT = {}; rows.forEach(x => (byT[x.sub] = byT[x.sub] || []).push(x)); const P = {}; let n = 0; const dk = maKey(D);
  for (const [ti, L] of Object.entries(byT)) { const body = L.sort((a, b) => a.p - b.p).map(x => { const [si] = T.C[x.ck][di][x.p]; return `الحصة ${TT_ORD[x.p]} (${mlFmtT(times[x.p] ? times[x.p][0] : "")}) ${maClassName(x.ck)} — ${subName(si)}`; }).join(" • ");
    const r = await pushSend({ to: { ti: [+ti], names: [ttClean(T.T[+ti])] }, title: `🛡️ حصة احتياط${L.length > 1 ? ` (${maAr(L.length)})` : ""}`, body, url: "/#teacher:sb", urlA: "/#staff:sched", tag: "sb-asg-" + dk, urgent: 1, by }); n += (r && r.sent) || 0;
    L.forEach(x => { const k = ttK(di, x.p, x.ck); const old = sbOf(S, k, x.sub); P[`${SB_NODE}/${dk}/${k}/sub`] = +x.sub; P[`${SB_NODE}/${dk}/${k}/sent`] = { at: Date.now(), by, ch: "push", n: ((old.sent && old.sent.n) || 0) + 1 }; }); }
  await fbPatch(P); return n; }

function SbTrackPanel({ T, rows, di, times, D, subName, by, isToday, onEdit }) {
  const dk = maKey(D); const [S, setS] = useState({}); const [P, setP] = useState({}); const [pb, setPb] = useState(false); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [, setTk] = useState(0);
  const load = async () => setS(ptObj(await maGet(`${SB_NODE}/${dk}`)));
  useEffect(() => { load(); maGet(PH_NODE).then(v => setP(ptObj(v))).catch(() => {}); if (!isToday) return; const t = setInterval(() => { load(); setTk(x => x + 1); }, 20000); return () => clearInterval(t); }, [dk]);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const R = rows.filter(x => x.sub != null && x.done).sort((a, b) => a.p - b.p || a.ck.localeCompare(b.ck, undefined, { numeric: true }));
  if (!R.length) return null;
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const info = x => { const k = ttK(di, x.p, x.ck); const r = sbOf(S, k, x.sub); const t = times[x.p] || ["", ""]; const end = isToday ? nowM >= sbMin(t[1]) : true; return { k, r, t, st: sbStage(r, end), end, live: isToday && nowM >= sbMin(t[0]) - 10 && nowM < sbMin(t[1]) }; };
  const I = R.map(x => ({ x, ...info(x) }));
  const cnt = k => I.filter(i => i.st[0] === k).length; const unsent = I.filter(i => !i.r.sent);
  const send = async L => { setBusy(true); try { const n = await sbSend(T, di, times, D, subName, L.map(i => i.x), by, S); await load(); toast(`📨 أُرسل لـ ${maAr(new Set(L.map(i => i.x.sub)).size)} معلماً${n ? ` (وصل ${maAr(n)} جهاز)` : " — من لم يفعّل الإشعارات أرسل له بالواتساب"}`); } finally { setBusy(false); } };
  const mark = async (i, kind) => { const base = `${SB_NODE}/${dk}/${i.k}`; const o = { [`${base}/sub`]: +i.x.sub };
    if (kind === "in") { const late = Math.max(0, Math.min(nowM - (sbMin(i.t[0]) || nowM), (sbMin(i.t[1]) || nowM) - (sbMin(i.t[0]) || nowM))); o[`${base}/inn`] = { at: Date.now(), by, self: 0, late: isToday ? late : 0 }; o[`${base}/miss`] = null; }
    if (kind === "miss") { if (!window.confirm(`تسجيل أن ${ttClean(T.T[i.x.sub])} لم يحضر حصة الاحتياط؟`)) return; o[`${base}/miss`] = { at: Date.now(), by }; o[`${base}/inn`] = null; }
    if (kind === "undo") { o[`${base}/miss`] = null; o[`${base}/inn`] = null; }
    await fbPatch(o); await load(); };
  const waTxt = (ti, L) => `🛡️ حصة احتياط — ${maDay(D)} ${asmHij(D)}\nالأستاذ الفاضل / ${ttClean(T.T[ti])}\n` + L.map(i => { const [si] = T.C[i.x.ck][di][i.x.p]; return `• الحصة ${TT_ORD[i.x.p]} (${mlFmtT(i.t[0])}) — ${maClassName(i.x.ck)} — ${subName(si)} بدل أ. ${ttClean(T.T[i.x.a])}`; }).join("\n") + `\n\nنأمل الحضور للفصل في وقت الحصة — التفاصيل: ${location.origin}/#teacher:sb\nشاكرين تعاونكم`;
  const print = () => { const rowsH = I.map((i, n) => { const [si] = T.C[i.x.ck][di][i.x.p]; const r = i.r; return `<tr><td>${maAr(n + 1)}</td><td>${TT_ORD[i.x.p]}<br><small>${mlFmtT(i.t[0])}</small></td><td>${maClassName(i.x.ck)}</td><td>${ptEsc(subName(si))}</td><td>${ptEsc(ttClean(T.T[i.x.a]))}</td><td class="r"><b>${ptEsc(ttClean(T.T[i.x.sub]))}</b></td><td>${r.sent ? mlFmtT(sbHM(r.sent.at)) : "—"}</td><td>${r.seen ? `👁 ${mlFmtT(sbHM(r.seen))}` : "—"}</td><td>${r.inn ? `${mlFmtT(sbHM(r.inn.at))}${r.inn.late ? `<br><small>تأخر ${maAr(r.inn.late)} د</small>` : ""}` : r.miss ? "لم يحضر" : "—"}</td><td style="color:${i.st[2]};font-weight:900">${i.st[1]}</td><td style="width:60px"></td></tr>`; }).join("");
    inOpen(`<section class="pg">${inHdr("سجل حصص الاحتياط (الانتظار)", `${maDay(D)}<br>${asmHij(D)}`)}
      <div class="kp4" style="--n:5">${[["أُسندت", I.length, "#1e1b4b"], ["أُرسلت", I.filter(i => i.r.sent).length, "#1d4ed8"], ["اطّلع", I.filter(i => i.r.seen).length, "#0f766e"], ["حضر", cnt("in"), "#15803d"], ["لم يحضر", cnt("miss"), "#b91c1c"]].map(([l, v, c]) => `<div style="border-color:${c};color:${c}"><b>${maAr(v)}</b>${l}</div>`).join("")}</div>
      <table><thead><tr><th>م</th><th>الحصة</th><th>الفصل</th><th>المادة</th><th>بدل</th><th class="r">معلم الاحتياط</th><th>أُرسلت</th><th>اطّلاع المعلم</th><th>الحضور</th><th>الحالة</th><th>التوقيع</th></tr></thead><tbody>${rowsH}</tbody></table>
      ${inSig("وكيل الشؤون التعليمية", "وكيل المدرسة")}</section>`, "سجل حصص الاحتياط", trPrintCss("#1e1b4b")); };
  const byT = {}; I.forEach(i => (byT[i.x.sub] = byT[i.x.sub] || []).push(i));
  return <div style={{ border: "2px solid #c7d2fe", background: "linear-gradient(160deg,#eef2ff,#fff)", borderRadius: 18, padding: 12 }} className="grid gap-2">
    <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15, color: "#1e1b4b" }}>🛡️ متابعة حصص الاحتياط</b>
      {[["أُسندت", I.length, "#1e1b4b"], ["أُرسلت", I.length - unsent.length, "#1d4ed8"], ["اطّلع", I.filter(i => i.r.seen).length, "#0f766e"], ["حضر", cnt("in"), "#15803d"], ["لم يحضر", cnt("miss"), "#b91c1c"]].map(([l, v, c]) => <span key={l} className="stt-lv" style={{ background: "#fff", color: c, border: `1.5px solid ${c}33` }}>{l} {maAr(v)}</span>)}
      <span style={{ marginRight: "auto" }} className="flex gap-1 flex-wrap">{unsent.length > 0 && <button className="ma-btn" disabled={busy} style={{ background: "#1d4ed8", color: "#fff", borderColor: "#1d4ed8", padding: "4px 12px", fontSize: 12.5 }} onClick={() => send(unsent)}>{busy ? "⏳" : `📨 إرسال للجميع (${maAr(unsent.length)})`}</button>}<button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setPb(true)}>📱 الجوالات</button><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={print}>🖨 سجل الاحتياط</button></span></div>
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>الدورة: ✍️ إسناد ← 📨 إشعار على جوال المعلم ← 👁 اطّلاعه ← ⏰ تذكير قبل الحصة ← 🚪 رصد الإدارة لحضوره</div>
    {Object.entries(byT).map(([ti, L]) => <div key={ti} style={{ background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 14, padding: "8px 10px" }} className="grid gap-1">
      <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>👤 {ttClean(T.T[+ti])}</b><span style={{ fontSize: 12, color: "#64748b", fontWeight: 800 }}>{maAr(L.length)} حصة</span><span style={{ marginRight: "auto" }} className="flex gap-1"><button className="ma-btn" disabled={busy} style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => send(L)}>{L.every(i => i.r.sent) ? "🔔 تذكير" : "📨 إرسال"}</button><WaBtn small ph={phOf(P, ttClean(T.T[+ti]))} txt={waTxt(+ti, L)} label="واتساب" /></span></div>
      {L.map(i => { const [si] = T.C[i.x.ck][di][i.x.p]; const r = i.r; return <div key={i.k} className="flex items-center gap-2 flex-wrap" style={{ borderTop: "1px dashed #e2e8f0", paddingTop: 5, background: i.live ? "#fffbeb" : undefined, borderRadius: 8 }}>
        <span className="stt-lv" style={{ background: "#1e1b4b", color: "#fff" }}>ح{maAr(i.x.p + 1)} {mlFmtT(i.t[0])}</span><b style={{ fontSize: 13 }}>{maClassName(i.x.ck)}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{subName(si)} • بدل {ttClean(T.T[i.x.a])}</span>
        <span className="stt-lv" style={{ background: i.st[3], color: i.st[2] }}>{i.st[1]}</span>
        <span style={{ marginRight: "auto" }} className="flex gap-1 flex-wrap">
          {!r.inn && !r.miss && <button className="ma-btn" style={{ padding: "2px 9px", fontSize: 11.5, color: "#15803d" }} title="رصد الإدارة لحضوره في الفصل" onClick={() => mark(i, "in")}>🚪 حضر</button>}{!r.inn && !r.miss && i.end && <button className="ma-btn" style={{ padding: "2px 9px", fontSize: 11.5, color: "#b91c1c" }} onClick={() => mark(i, "miss")}>🚫 لم يحضر</button>}{(r.inn || r.miss) && <button className="ma-btn" style={{ padding: "2px 9px", fontSize: 11.5 }} onClick={() => mark(i, "undo")}>↺</button>}</span>
        <div style={{ width: "100%", fontSize: 11, fontWeight: 700, color: "#94a3b8" }}>{[r.sent && `📨 ${mlFmtT(sbHM(r.sent.at))}${r.sent.n > 1 ? ` (×${maAr(r.sent.n)})` : ""}`, r.seen && `👁 ${mlFmtT(sbHM(r.seen))}`, r.inn && `🚪 ${mlFmtT(sbHM(r.inn.at))} (رصد ${r.inn.by || "الإدارة"})`].filter(Boolean).join("  ←  ")}</div>
      </div>; })}
    </div>)}
    {msg && <div style={{ fontWeight: 900, fontSize: 13, color: "#1e1b4b" }}>{msg}</div>}
    {pb && <PhoneBook names={T.T.map(ttClean).sort((a, b) => a.localeCompare(b, "ar"))} P={P} setP={setP} onClose={() => setPb(false)} />}
  </div>;
}


export { PosterStudio, PrepAdminPage, ProfessionalLicensePage, ProgramReportPage, PtInboxStrip, PublicAnnouncementsPage, PushAdmin, Px4Fields, PxForm, QiyasAlatharPage, QuizPage, RafflePage, ReadingWeakPage, RichEditorImpl, RmtSheet, RmtTeacherCard, RwMeasure, SMSPage, SbTeacherCard, SbTrackPanel };
