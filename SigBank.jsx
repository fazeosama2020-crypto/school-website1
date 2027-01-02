// ══════════════════════════════════════════════════════════════════
// ✍️ بنك التواقيع الموحّد — يُجمع من كل أقسام الموقع ويُدرج تلقائياً في كل ما يُطبع
//   • الجمع: يفحص عُقد التواقيع في الموقع (الزيارات، المناوبة، الإشراف، اللجان، السجلات، مجتمعات التعلّم، التحصيل،
//     الخطط، التعاميم، المقابلات، طلبات التوقيع…) ويأخذ أحدث توقيع لكل شخص، ويصغّر الصورة
//   • الإدراج: عند فتح أي نافذة طباعة في الموقع يبحث عن اسم الشخص وخانة «التوقيع» الفارغة في الصف أو الكتلة نفسها ويضع توقيعه
//     (ومدير المدرسة/الوكيل/المشرف المقيم بصفاتهم إن لم يُكتب الاسم)
//   school-sigbank = { cfg: { auto }, p: { [key]: { n, img, role, src, at, manual } } }
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useRef, useState } from "react";

export const SB_NODE = "school-sigbank";
const NODES = ["school-vsig", "school-hfx-cfg", "school-duty-sig", "school-duties-sig", "school-ach-sig", "school-com-sig", "school-sbsign", "school-tint-sig", "school-xplan-sig", "school-dplan-sig", "school-circ-sig", "school-actdocs-sig", "school-cv-sig", "school-bnsig", "school-sigreq", "school-plcr", "school-pg", "school-px"];
const SRC_L = { "school-vsig": "اعتماد الزيارات", "school-hfx-cfg": "إعدادات المدرسة", "school-duty-sig": "المناوبة", "school-duties-sig": "المهام والمناوبة", "school-ach-sig": "سجل التحصيل", "school-com-sig": "اللجان", "school-sbsign": "التواقيع", "school-tint-sig": "المقابلات", "school-xplan-sig": "خطة الاختبارات", "school-dplan-sig": "الخطط", "school-circ-sig": "التعاميم", "school-actdocs-sig": "النشاط", "school-cv-sig": "السير الذاتية", "school-bnsig": "السلوك", "school-sigreq": "طلبات التوقيع", "school-plcr": "مجتمعات التعلّم", "school-pg": "النمو المهني", "school-px": "تبادل الزيارات", manual: "أُضيف يدوياً" };
const ROLES = { mgr: ["مدير المدرسة", "قائد المدرسة", "رئيس اللجنة"], dep: ["وكيل الشؤون التعليمية", "الوكيل التعليمي"], sup: ["المشرف المقيم"], stu: ["وكيل شؤون الطلاب"], cn: ["الموجه الطلابي", "المرشد الطلابي"] };
const obj = v => (v && typeof v === "object" ? v : {});

// ── تطبيع الأسماء
const STOP = new Set(["بن", "ابن", "بنت", "الاستاذ", "استاذ", "المعلم", "المعلمه", "الدكتور", "الشيخ", "المكرم"]);
export function sbTok(s) {
  return String(s || "").replace(/\(.*?\)/g, " ").replace(/(^|[\s،,:])[أاإدم]\s*[\/.](?=\s*\S)/g, " ").replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/يحيي/g, "يحي").replace(/[^\u0621-\u064A\s]/g, " ").replace(/عبد\s+/g, "عبد").replace(/ابو\s+/g, "ابو")
    .split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)); }
const keyOf = n => sbTok(n).join("_").slice(0, 80) || "x";
const isName = s => typeof s === "string" && /[\u0621-\u064A]/.test(s) && sbTok(s).length >= 2 && s.length < 60;
const isImg = s => typeof s === "string" && s.startsWith("data:image") && s.length > 400;

// ── الحالة المحمّلة
export const SB = { ready: false, auto: true, P: [], at: 0, maGet: null };
const CACHE = "sb-cache-v1";
function index(raw) { const p = obj(obj(raw).p); SB.auto = obj(obj(raw).cfg).auto !== false;
  SB.P = Object.values(p).filter(x => x && x.img && x.n && x.img.length > 1200).map(x => ({ ...x, t: sbTok(x.n) })); SB.ready = true; SB.at = Date.now(); }
export async function sbLoad(maGet, force) {
  if (maGet) SB.maGet = maGet; if (!SB.maGet) return SB;
  if (!force && SB.ready && Date.now() - SB.at < 15 * 60e3) return SB;
  if (!force) { try { const c = JSON.parse(sessionStorage.getItem(CACHE) || "null"); if (c && Date.now() - c.at < 15 * 60e3) { index(c.d); return SB; } } catch {} }
  try { const d = await SB.maGet(SB_NODE); index(d); try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), d })); } catch {} } catch {}
  return SB; }
const dropCache = () => { try { sessionStorage.removeItem(CACHE); } catch {} };

// ── المطابقة
function findPerson(text) { const T = new Set(sbTok(text)); if (!T.size) return null; let best = null, bs = 0;
  SB.P.forEach(p => { const t = p.t; if (t.length < 2 || !T.has(t[0]) || !T.has(t[t.length - 1])) return; let s = 2 + t.filter(w => T.has(w)).length; if (s > bs) { bs = s; best = p; } });
  return best; }
// التوقيع المحفوظ لشخص باسمه — للعرض مع وسم «محفوظ» أو ليستعمله صاحبه بنفسه عند الاعتماد
export const sbFind = n => (n && sbTok(n).length > 1 ? findPerson(n) : null);
// خلية توقيع: توقيع السجل نفسه إن وُجد، وإلا التوقيع المحفوظ موسوماً بأنه بانتظار اعتماد صاحبه
export const sbCell = (own, n, h = 26, self) => own && own.img ? `<img data-sv="1" src="${own.img}" style="height:${h}px;max-width:110px;object-fit:contain;display:block;margin:auto">` : (p => p ? `<img data-sv="1" src="${p.img}" style="height:${h}px;max-width:110px;object-fit:contain;display:block;margin:auto${self ? `">` : `;opacity:.75"><small style="display:block;font-size:8.5px;line-height:1.3;color:#92400e">توقيع محفوظ — بانتظار الاعتماد</small>`}` : "")(sbFind(n));
function findRole(text) { const hits = Object.entries(ROLES).filter(([, L]) => L.some(r => text.includes(r))); if (hits.length !== 1) return null; const k = hits[0][0];
  return SB.P.find(p => p.role === k) || null; }
const DOTS = /^[\s.…_\-ـ•·:：]*$/;
function mkImg(doc, p, h = 34) { const i = doc.createElement("img"); i.src = p.img; i.alt = "توقيع"; i.setAttribute("data-sb", "1"); i.style.cssText = `height:${h}px;max-width:130px;object-fit:contain;vertical-align:middle;display:inline-block`; return i; }

// ── الإدراج في مستند طباعة
export function sbApply(doc) { if (!doc || !doc.body || !SB.auto || !SB.P.length) return 0; let n = 0;
  // ١) الجداول: عمود عنوانه «التوقيع» + اسم الشخص في الصف نفسه
  doc.querySelectorAll("table").forEach(tb => { if (tb.closest("[data-nosb]")) return; let cols = null; [...tb.rows].forEach(tr => { const cells = [...tr.cells]; if (!cells.length) return;
    const isHead = cells.every(c => c.tagName === "TH") || (tr.parentElement && tr.parentElement.tagName === "THEAD");
    if (isHead) { const idx = []; let col = 0; cells.forEach(c => { if (/توقيع/.test(c.textContent)) idx.push(col); col += c.colSpan || 1; }); cols = idx.length ? idx : cols; return; }
    if (!cols) return; let col = 0; const targets = []; let rowTxt = "";
    cells.forEach(c => { if (cols.includes(col)) targets.push(c); else rowTxt += " " + c.textContent; col += c.colSpan || 1; });
    const empt = targets.filter(c => !c.querySelector("img") && DOTS.test(c.textContent)); if (!empt.length) return;
    const p = findPerson(rowTxt); if (!p) return; empt.forEach(c => { c.textContent = ""; c.appendChild(mkImg(doc, p, 30)); n++; }); }); });
  // ٢) كتل التوقيع: «التوقيع: ......» بجوار اسم أو صفة
  const W = doc.createTreeWalker(doc.body, 4); const L = []; let t; while ((t = W.nextNode())) if (/توقيع[ه]?\s*[:：]?\s*[.…_ـ]{3,}/.test(t.data) || (/^[\s.…_ـ]{6,}$/.test(t.data) && /توقيع/.test((t.previousSibling && t.previousSibling.textContent) || ""))) L.push(t);
  L.forEach(tn => { const box = tn.parentElement && tn.parentElement.closest("td,th,li,p,div,section"); if (!box || box.closest("[data-nosb]") || box.querySelector("img[data-sb],img.vs-i,img[data-sv]") || box.textContent.length > 400) return;
    // إذا تعددت خانات التوقيع في الكتلة نفسها: نأخذ النص الواقع بين الخانة السابقة وهذه فقط
    let txt = box.textContent; const many = (txt.match(/توقيع/g) || []).length > 1;
    if (many) { try { const r = doc.createRange(); r.setStart(box, 0); r.setEnd(tn, 0); const pre = r.toString(); const i = pre.lastIndexOf("توقيع"); txt = (i >= 0 ? pre.slice(i + 5) : pre) + " " + tn.data.split(/توقيع/)[0]; } catch {} }
    const p = findPerson(txt.replace(/توقيع/g, "")) || findRole(txt); if (!p) return;
    const m = tn.data.match(/[.…_ـ]{3,}/); if (!m) return; const after = tn.splitText(m.index); after.data = after.data.slice(m[0].length); tn.parentNode.insertBefore(mkImg(doc, p), after); n++; });
  return n; }

// ── تركيب الإدراج التلقائي على كل نوافذ الطباعة في الموقع
export function sbInstall(maGet) { if (typeof window === "undefined" || window.__sbInst) return; window.__sbInst = 1; if (maGet) SB.maGet = maGet;
  const open0 = window.open;
  window.open = function (...a) { const w = open0.apply(window, a);
    try { if (w && (!a[0] || a[0] === "about:blank")) { const d = w.document; const wr = d.write.bind(d), cl = d.close.bind(d); let tm = 0;
      const run = () => { clearTimeout(tm); tm = setTimeout(async () => { try { if (!SB.ready) await sbLoad(); if (!w.closed) sbApply(w.document); } catch {} }, 40); };
      d.write = (...x) => { wr(...x); run(); }; d.close = () => { cl(); run(); };
      // الطباعة تنتظر تحميل البنك وإدراج التواقيع أولاً
      const pr0 = w.print.bind(w); w.print = () => { const go = () => { try { sbApply(w.document); } catch {} pr0(); }; if (SB.ready) go(); else sbLoad().then(go, go); }; } } catch {}
    return w; }; }

// ── الجمع من الموقع
function shrink(src) { return new Promise(res => { try { const im = new Image(); im.onload = () => { const r = Math.min(1, 360 / im.width, 120 / im.height); const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.width * r)); c.height = Math.max(1, Math.round(im.height * r)); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); try { res(c.toDataURL("image/png")); } catch { res(src); } }; im.onerror = () => res(null); im.src = src; } catch { res(src); } }); }
function scan(v, node, out, ctx = {}, depth = 0) { if (!v || typeof v !== "object" || depth > 9) return;
  if (Array.isArray(v)) { v.forEach(x => scan(x, node, out, ctx, depth + 1)); return; }
  const img = ["img", "sig", "signature", "simg", "sigImg"].map(k => v[k]).find(isImg);
  if (img) { const nm = [v.n, v.name, v.tn, v.nm, v.teacher, v.mgr, v.by, v.who, ctx.n].find(isName);
    const roleTxt = [v.t, v.r, v.role, v.title, ctx.role].filter(x => typeof x === "string").join(" ");
    const role = ctx.rk || Object.keys(ROLES).find(k => ROLES[k].some(r => roleTxt.includes(r))) || (node === "school-hfx-cfg" ? "mgr" : "");
    if (nm) out.push({ n: String(nm).trim(), img, role, src: node, at: +v.at || +v.ts || +v.t0 || 0 }); }
  Object.entries(v).forEach(([k, x]) => { if (x && typeof x === "object") scan(x, node, out, { n: isName(v.n) ? v.n : isName(v.name) ? v.name : undefined, rk: ["dep", "sup", "mgr"].includes(k) && node === "school-vsig" ? k : ctx.rk }, depth + 1); }); }
export async function sbCollect(maGet, maPut, onStep) {
  const cur = obj(await maGet(SB_NODE)); const P = { ...obj(cur.p) }; let found = 0, added = 0;
  for (const node of NODES) { onStep && onStep(SRC_L[node] || node); let d = null; try { d = await maGet(node); } catch {} if (!d) continue; const out = []; scan(d, node, out); found += out.length;
    for (const c of out) { const k = keyOf(c.n); const old = P[k]; if (old && (old.manual || (old.at || 0) >= (c.at || 0))) { if (old && !old.role && c.role) P[k] = { ...old, role: c.role }; continue; }
      const img = await shrink(c.img); if (!img) continue; P[k] = { n: old && old.n && old.n.length > c.n.length ? old.n : c.n, img, role: c.role || (old && old.role) || "", src: c.src, at: c.at || Date.now() }; added++; } }
  const nx = { cfg: { auto: true, ...obj(cur.cfg) }, p: P, at: Date.now() }; await maPut(SB_NODE, nx); dropCache(); index(nx); return { found, added, total: Object.keys(P).length }; }

// ══ الواجهة ══
function Pad({ onSave, onCancel }) { const cv = useRef(null); const dr = useRef(false);
  useEffect(() => { const c = cv.current; const x = c.getContext("2d"); x.lineWidth = 2.6; x.lineCap = "round"; x.strokeStyle = "#0b2545";
    const pos = e => { const r = c.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * c.width / r.width, (p.clientY - r.top) * c.height / r.height]; };
    const dn = e => { e.preventDefault(); dr.current = true; const [a, b] = pos(e); x.beginPath(); x.moveTo(a, b); }; const mv = e => { if (!dr.current) return; e.preventDefault(); const [a, b] = pos(e); x.lineTo(a, b); x.stroke(); }; const up = () => { dr.current = false; };
    c.addEventListener("pointerdown", dn); c.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); return () => { c.removeEventListener("pointerdown", dn); c.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); }; }, []);
  return <div style={{ display: "grid", gap: 6 }}><canvas ref={cv} width={600} height={200} style={{ width: "100%", maxWidth: 420, aspectRatio: "3/1", border: "2px dashed #c9a227", borderRadius: 12, background: "#fff", touchAction: "none" }} />
    <div style={{ display: "flex", gap: 6 }}><button className="sb-b g" onClick={async () => onSave(await shrink(cv.current.toDataURL("image/png")))}>💾 حفظ التوقيع</button><button className="sb-b" onClick={() => { const c = cv.current; c.getContext("2d").clearRect(0, 0, c.width, c.height); }}>مسح</button><button className="sb-b" onClick={onCancel}>إلغاء</button></div></div>; }

const CSS = `.sb{display:grid;gap:12px;font-family:Cairo,Tajawal,Tahoma,sans-serif}.sb-hero{position:relative;overflow:hidden;border-radius:24px;padding:18px 20px;color:#fff;background:radial-gradient(420px 220px at 95% 0,rgba(201,162,39,.35),transparent 60%),linear-gradient(150deg,#13466f,#0b2545 60%,#06162b);border:1.5px solid #c9a227}
.sb-hero h2{margin:0;font-size:22px;font-weight:900}.sb-hero p{margin:6px 0 0;opacity:.88;font-weight:700;font-size:13.5px;line-height:1.9}.sb-k{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.sb-k span{background:rgba(255,255,255,.1);border:1px solid rgba(201,162,39,.6);border-radius:14px;padding:6px 12px;font-weight:800;font-size:13px}.sb-k b{color:#fde68a;font-size:17px;margin-inline-end:4px}
.sb-b{font-family:inherit;font-weight:900;font-size:13.5px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;padding:8px 14px;cursor:pointer}.sb-b.g{background:#0b2545;color:#fde68a;border-color:#0b2545}.sb-b.o{background:linear-gradient(90deg,#e9c44e,#c9a227);border-color:#c9a227;color:#0b2545}.sb-b:disabled{opacity:.6;cursor:wait}
.sb-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#fff;border-radius:18px;padding:10px 12px;border:1px solid #e8edf5}.sb-in{min-height:38px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc;padding:4px 10px;font-family:inherit;font-weight:800;font-size:13px}
.sb-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:10px}.sb-c{background:#fff;border-radius:18px;border:1px solid #e8edf5;box-shadow:0 8px 24px -20px #0f172a;padding:10px 12px;display:grid;gap:6px}.sb-c .im{height:76px;display:grid;place-items:center;background:repeating-linear-gradient(0deg,#fff,#fff 22px,#f1f5f9 23px);border-radius:12px;border:1px dashed #e2e8f0}.sb-c .im img{max-height:68px;max-width:92%;object-fit:contain}
.sb-c b{font-size:14px;color:#0b2545}.sb-c small{color:#64748b;font-weight:800;font-size:11.5px}.sb-tg{display:inline-flex;align-items:center;gap:6px;font-weight:900;font-size:13px;cursor:pointer}.sb-tg i{width:42px;height:24px;border-radius:99px;background:#cbd5e1;position:relative;transition:.2s}.sb-tg i::after{content:"";position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.2s}.sb-tg.on i{background:#15803d}.sb-tg.on i::after{right:21px}
.sb-help{background:#fffbeb;border:1.5px solid #fde68a;border-radius:18px;padding:12px 14px;font-weight:700;font-size:13px;line-height:2;color:#78350f}`;
const RL = { "": "—", mgr: "مدير المدرسة", dep: "وكيل الشؤون التعليمية", sup: "المشرف المقيم", stu: "وكيل شؤون الطلاب", cn: "الموجه الطلابي" };

export function SigBank({ maGet, maPut }) {
  const [D, setD] = useState(null); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [q, setQ] = useState(""); const [pad, setPad] = useState(null); const [nw, setNw] = useState({ n: "", role: "" });
  const say = t => { setMsg(t); setTimeout(() => setMsg(""), 4000); };
  const load = async () => { const d = obj(await maGet(SB_NODE)); setD({ cfg: { auto: true, ...obj(d.cfg) }, p: obj(d.p) }); };
  useEffect(() => { (async () => { const d = obj(await maGet(SB_NODE)); setD({ cfg: { auto: true, ...obj(d.cfg) }, p: obj(d.p) }); if (!Object.keys(obj(d.p)).length) collect(); })(); }, []);
  const save = async nx => { setD(nx); const ok = await maPut(SB_NODE, { ...nx, at: Date.now() }); dropCache(); index(nx); say(ok ? "✅ حُفظ — يُستعمل فوراً في الطباعة" : "⚠️ تعذّر الحفظ"); };
  const collect = async () => { setBusy("…"); try { const r = await sbCollect(maGet, maPut, s => setBusy(s)); await load(); say(`✅ فُحصت أقسام الموقع: ${r.found} توقيعاً، أُضيف أو حُدّث ${r.added} — الإجمالي ${r.total} شخصاً`); } catch (e) { say("⚠️ تعذّر الجمع: " + (e && e.message || e)); } setBusy(""); };
  const test = () => { const L = Object.values(D.p).slice(0, 4); const w = window.open("", "_blank"); if (!w) return; w.document.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>معاينة الإدراج التلقائي</title><style>body{font-family:Tahoma;padding:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #94a3b8;padding:8px;text-align:center}th{background:#0b2545;color:#fff}.s{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px;text-align:center;font-weight:700}</style></head><body><h3>معاينة: هكذا تُدرج التواقيع تلقائياً في أي نافذة طباعة</h3><table><tr><th>م</th><th>الاسم</th><th>الصفة</th><th>التوقيع</th></tr>${L.map((p, i) => `<tr><td>${i + 1}</td><td>${p.n}</td><td>${RL[p.role || ""] || "عضو"}</td><td>.........</td></tr>`).join("")}</table><div class="s"><div>وكيل الشؤون التعليمية<br>التوقيع: ...............</div><div>مدير المدرسة<br>التوقيع: ...............</div></div></body></html>`); w.document.close(); };
  if (!D) return <div style={{ textAlign: "center", padding: 30, fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ تحميل بنك التواقيع…</div>;
  const P = Object.entries(D.p).filter(([, x]) => x && x.n && (!q || x.n.includes(q))).sort((a, b) => (a[1].role ? 0 : 1) - (b[1].role ? 0 : 1) || a[1].n.localeCompare(b[1].n, "ar"));
  const setP = (k, v) => save({ ...D, p: { ...D.p, [k]: v } });
  return <div className="sb" dir="rtl"><style>{CSS}</style>
    <div className="sb-hero"><h2>✍️ بنك التواقيع الموحّد</h2><p>يجمع تواقيع المنسوبين الموجودة في أقسام الموقع ويحفظها بشكل دائم، ثم يضعها تلقائياً في كل ما يُطبع من الموقع: المناوبة والإشراف والسجلات والاجتماعات واللجان والزيارات ومحاضر مجتمعات التعلّم والتحصيل الدراسي — بجوار اسم صاحبها في خانة «التوقيع».</p>
      <div className="sb-k"><span><b>{Object.keys(D.p).length}</b>توقيعاً محفوظاً</span><span><b>{Object.values(D.p).filter(x => x.role).length}</b>بصفة رسمية</span><span><b>{NODES.length}</b>قسماً يُفحص</span></div></div>
    <div className="sb-bar"><button className="sb-b o" disabled={!!busy} onClick={collect}>{busy ? `⏳ أفحص: ${busy}` : "🔄 اجلب التواقيع من الموقع"}</button>
      <span className={`sb-tg ${D.cfg.auto ? "on" : ""}`} onClick={() => save({ ...D, cfg: { ...D.cfg, auto: !D.cfg.auto } })}><i />الإدراج التلقائي في الطباعة {D.cfg.auto ? "مفعّل" : "متوقف"}</span>
      <button className="sb-b" onClick={test}>🧪 معاينة الإدراج</button><input className="sb-in" placeholder="🔍 بحث بالاسم" value={q} onChange={e => setQ(e.target.value)} style={{ marginInlineStart: "auto" }} /></div>
    {msg && <div className="sb-help" style={{ background: "#ecfdf5", borderColor: "#86efac", color: "#14532d" }}>{msg}</div>}
    <div className="sb-g">{P.map(([k, x]) => <div key={k} className="sb-c"><div className="im">{x.img ? <img src={x.img} alt="" /> : <small>بلا توقيع</small>}</div>
      <input className="sb-in" defaultValue={x.n} onBlur={e => e.target.value.trim() && e.target.value !== x.n && setP(k, { ...x, n: e.target.value.trim() })} />
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}><select className="sb-in" style={{ flex: 1 }} value={x.role || ""} onChange={e => setP(k, { ...x, role: e.target.value })}>{Object.entries(RL).map(([a, b]) => <option key={a} value={a}>{a ? b : "الصفة (اختياري)"}</option>)}</select></div>
      <small>📥 {SRC_L[x.src] || x.src || "—"}{x.at ? ` • ${new Date(x.at).toLocaleDateString("ar-SA-u-ca-islamic-umalqura")}` : ""}{x.manual ? " • 🔒 ثابت" : ""}</small>
      {pad === k ? <Pad onSave={img => { setPad(null); setP(k, { ...x, img, manual: 1, src: "manual", at: Date.now() }); }} onCancel={() => setPad(null)} /> :
        <div style={{ display: "flex", gap: 6 }}><button className="sb-b" onClick={() => setPad(k)}>✍️ توقيع جديد</button><label className="sb-b" style={{ cursor: "pointer" }}>🖼 صورة<input type="file" accept="image/*" hidden onChange={e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = async () => setP(k, { ...x, img: await shrink(r.result), manual: 1, src: "manual", at: Date.now() }); r.readAsDataURL(f); }} /></label>
          <button className="sb-b" style={{ color: "#b91c1c", marginInlineStart: "auto" }} onClick={() => { if (!window.confirm(`حذف توقيع ${x.n} من البنك؟`)) return; const p = { ...D.p }; delete p[k]; save({ ...D, p }); }}>🗑</button></div>}</div>)}
      <div className="sb-c" style={{ borderStyle: "dashed", borderColor: "#c9a227" }}><b>➕ إضافة توقيع يدوياً</b><input className="sb-in" placeholder="الاسم الكامل" value={nw.n} onChange={e => setNw({ ...nw, n: e.target.value })} /><select className="sb-in" value={nw.role} onChange={e => setNw({ ...nw, role: e.target.value })}>{Object.entries(RL).map(([a, b]) => <option key={a} value={a}>{a ? b : "الصفة (اختياري)"}</option>)}</select>
        {pad === "__new" ? <Pad onSave={img => { setPad(null); const k = keyOf(nw.n); setP(k, { n: nw.n.trim(), role: nw.role, img, manual: 1, src: "manual", at: Date.now() }); setNw({ n: "", role: "" }); }} onCancel={() => setPad(null)} /> : <button className="sb-b g" disabled={sbTok(nw.n).length < 2} onClick={() => setPad("__new")}>✍️ ارسم التوقيع</button>}</div></div>
    <div className="sb-help"><b>كيف يعمل الإدراج؟</b><br />• في الجداول: إذا كان في الجدول عمود عنوانه «التوقيع» وفي الصف اسم موجود في البنك، يوضع توقيعه في الخانة الفارغة.<br />• في كتل التوقيع: عبارة «التوقيع: ……» بجوار الاسم، أو بجوار صفة مدير المدرسة أو الوكيل أو المشرف المقيم، تُستبدل نقاطها بالتوقيع.<br />• التوقيع الذي ترسمه أو ترفعه هنا يصبح «ثابتاً» ولا يُستبدل عند الجلب التالي. ويمكن إيقاف الإدراج في أي وقت من الزر أعلاه.</div>
  </div>;
}
export default SigBank;
