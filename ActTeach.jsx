// ═══════════════════════════════════════════════════════════════════════════
//  🏅 متابعة المعلمين المكلفين بالنشاط الطلابي
//  • ActAlerts   : لوحة تنبيهات (أسابيع غير مرصودة • مناسبات لم توثق • برامج بلا شواهد • تقارير متأخرة • مناسبات قادمة)
//  • ActTeachers : ملف لكل معلم مكلّف (قراره • مهامه • تقاريره وشواهده • تذكير • طباعة الملف)
//  • ActMy       : بوابة المعلم — مهامي في النشاط الطلابي ورفع التقرير والشواهد بنفسه
// ═══════════════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo } from "react";
import { LSP_WEEKS, LSP_PER, OCC_LIST, ACT_INFO } from "./actSeed.js";
import { paperHtml, printTk, tidOf } from "./ActAssign.jsx";
export { tidOf };

const N = { TK: "school-actp/tk", TKC: "school-actp/tkcfg", SUB: "school-actp/sub", LSP: "school-actp/lsp", OCC: "school-actp/occ", CFG: "school-actp/cfg", IMG: "school-actp-img", SENT: "school-actp/alertsent", SIG: "school-actp/tksig" };
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hij = (d, o = { day: "numeric", month: "long" }) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", o).format(d); } catch { return ""; } };
const WN = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر"];
const toks = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").split(/\s+/).filter(Boolean);
// تطابق اسم المسؤول في الخطة (اسمان غالباً) مع اسم المعلم الكامل: الاسم الأول + اسم العائلة
const sameP = (a, b) => { if (!a || !b) return false; if (tidOf(a) === tidOf(b)) return true; const A = toks(a), B = toks(b); return A.length >= 2 && B.length >= 2 && A[0] === B[0] && A[A.length - 1] === B[B.length - 1]; };
const PROGS = (() => { const m = new Map(); LSP_WEEKS.forEach(w => w.rows.forEach(r => { if (!r.pg || r.pg === "الروتين اليومي") return; const k = r.pg.trim(); if (!m.has(k)) m.set(k, { t: k, k: r.k, at: [] }); m.get(k).at.push({ w: w.n, d: r.d, k: r.k, o: r.o, m: r.m }); })); return [...m.values()]; })();
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
// برامج المعلم في خطة الفترات اللاصفية: هو مسؤول التنفيذ فيها، أو كُلّف بالفترة نفسها في قراره
export function progsOf(name, cfg, lspKs = []) { return PROGS.map(p => ({ ...p, at: p.at.filter(a => sameP(obj(cfg.own)[a.k] || a.o, name) || lspKs.includes(a.k)) })).filter(p => p.at.length); }
const progKey = s => s.replace(/[.#$/\[\]]/g, "_").trim();
const slot = (w, d, k) => `${w}-${d}-${k}`;
const dayDate = (start, w, d) => { const x = new Date((start || "2026-08-23") + "T12:00:00"); x.setDate(x.getDate() + (w - 1) * 7 + d); return x; };
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const squeeze = (file, max = 1400, q = 0.8) => new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = rej; fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
const GRACE = 3; // أيام سماح بعد نهاية البرنامج لرفع التقرير

// ── مهام معلم من قراراته: مناسبات (بعد تاريخها) + تقرير أسبوعي لحصص النشاط/الفترات
export function tasksOf(decs, start) {
  const occ = new Set(); let weekly = false; const cls = new Set(); const lsp = new Set(); const slots = [];
  decs.forEach(d => { arr(d.occ).forEach(i => occ.add(+i)); arr(d.cls).forEach(c => cls.add(c)); arr(d.lsp).forEach(k => lsp.add(k)); arr(d.slots).forEach(s => slots.push(s)); if (arr(d.slots).length || arr(d.lsp).length) weekly = true; });
  const T = [...occ].sort((a, b) => a - b).filter(i => OCC_LIST[i]).map(i => { const o = OCC_LIST[i]; const due = new Date(o.gd + "T23:59:00"); due.setDate(due.getDate() + GRACE); return { key: "o" + i, kind: "occ", i, t: o.t, sub: `${o.h} هـ • ${o.n} حصص تفعيل`, start: new Date(o.gd + "T00:00:00"), due }; });
  if (weekly) LSP_WEEKS.forEach(w => { const s = dayDate(start, w.n, 0); const due = dayDate(start, w.n, 4); due.setDate(due.getDate() + GRACE); due.setHours(23, 59); T.push({ key: "w" + w.n, kind: "wk", w: w.n, t: `تقرير الأسبوع ${WN[w.n - 1]}`, sub: `${hij(s)} — ${hij(dayDate(start, w.n, 4))} • ${slots.length ? "حصص النشاط" : ""}${slots.length && lsp.size ? " و" : ""}${lsp.size ? "الفترات اللاصفية" : ""}`, start: s, due }); });
  const from = Math.min(...decs.map(d => d.from ? +new Date(d.from + "T00:00:00") : (d.at || Date.now())));
  return { T: T.filter(t => +t.due >= from).sort((a, b) => a.start - b.start), cls: [...cls], lsp: [...lsp], slots, from };
}
const stOf = (t, sub, now) => sub ? (sub.ok === 0 ? "ret" : "done") : now < t.start ? "soon" : now > t.due ? "late" : "open";
const ST = { done: ["✔ رُفع التقرير", "#15803d", "#dcfce7"], ret: ["↩ أُعيد للاستكمال", "#b45309", "#fef3c7"], late: ["⏰ متأخر", "#b91c1c", "#fee2e2"], open: ["🟡 مطلوب الآن", "#a16207", "#fef9c3"], soon: ["⏳ لم يحن بعد", "#64748b", "#f1f5f9"] };

const CSS = `
.at{display:grid;gap:12px}
.at-al{border-radius:20px;border:1.5px solid #fecaca;background:linear-gradient(180deg,#fff7f7,#fff);padding:12px 14px;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;box-shadow:0 10px 26px -22px rgba(127,29,29,.6)}
.at-al.ok{border-color:#bbf7d0;background:linear-gradient(180deg,#f0fdf4,#fff)}
.at-al h4{margin:0;font-size:16px;font-weight:900;color:#7f1d1d;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.at-al.ok h4{color:#166534}
.at-cnt{display:inline-flex;gap:6px}.at-cnt span{border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900}
.at-row{display:flex;gap:10px;align-items:center;border-radius:14px;padding:8px 12px;background:#fff;border:1px solid #f1f5f9;flex-wrap:wrap}
.at-row .dot{width:10px;height:10px;border-radius:50%;flex:none}
.at-row b{font-size:14px;color:#0f172a}.at-row small{display:block;color:#64748b;font-weight:700;font-size:12px}
.at-b{font-family:inherit;cursor:pointer;border-radius:11px;padding:6px 12px;font-weight:900;font-size:12.5px;border:1.5px solid #14596b;background:#fff;color:#0b3a4a;white-space:nowrap}
.at-b.d{background:#0b3a4a;color:#fff;border-color:#0b3a4a}.at-b.g{background:linear-gradient(135deg,#fde68a,#c9a227);border-color:#c9a227;color:#3b2a00}.at-b.r{border-color:#fca5a5;color:#b91c1c}
.at-b:disabled{opacity:.5;cursor:default}
.at-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;box-shadow:0 10px 26px -22px rgba(15,23,42,.6);display:grid;gap:10px}
.at-tg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.at-t{font-family:inherit;text-align:right;cursor:pointer;border-radius:18px;border:1.5px solid #e2e8f0;background:#fff;padding:12px;display:grid;gap:6px;position:relative;overflow:hidden}
.at-t.on{border-color:#14596b;box-shadow:0 0 0 3px rgba(20,89,107,.18)}
.at-t b{display:block;font-size:15.5px;color:#0f172a}.at-t small{display:block;font-size:12px;color:#64748b;font-weight:700}
.at-pb{height:7px;border-radius:9px;background:#e2e8f0;overflow:hidden}.at-pb i{display:block;height:100%;background:linear-gradient(90deg,#14596b,#16a34a)}
.at-av{width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,#0b3a4a,#1f7488);color:#fde68a;display:grid;place-items:center;font-weight:900;font-size:18px;flex:none}
.at-tk{display:flex;gap:10px;align-items:center;border:1px solid #e2e8f0;border-radius:14px;padding:9px 12px;background:#fbfdfe;flex-wrap:wrap}
.at-tk b{font-size:14px}.at-tk small{display:block;color:#64748b;font-weight:700;font-size:12px}
.at-st{border-radius:9px;padding:3px 9px;font-size:12px;font-weight:900;white-space:nowrap}
.at-in{font-family:inherit;width:100%;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;font-size:14px;font-weight:600;background:#fff;box-sizing:border-box}
.at-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.at-ph figure{margin:0;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#f8fafc;position:relative}
.at-ph img{width:100%;height:115px;object-fit:cover;display:block;cursor:zoom-in}
.at-ph input{border:none;border-top:1px solid #e2e8f0;width:100%;font-family:inherit;font-size:12px;padding:6px 8px;font-weight:700;background:#fff;box-sizing:border-box}
.at-ph .x{position:absolute;top:6px;left:6px;border:none;border-radius:8px;background:rgba(220,38,38,.92);color:#fff;font-weight:900;cursor:pointer;padding:2px 7px}
.at-up{display:grid;place-items:center;border:2px dashed #14596b;border-radius:14px;min-height:140px;cursor:pointer;color:#14596b;font-weight:900;font-size:13px;background:#e6f1f4;text-align:center;padding:10px}
.at-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:14px}
.at-dlg{background:#fff;border-radius:22px;width:100%;max-width:820px;margin:auto;overflow:hidden;box-shadow:0 30px 80px -20px #000}
.at-dh{background:linear-gradient(135deg,#0b3a4a,#1f7488);color:#fff;padding:14px 18px;display:flex;gap:10px;align-items:center}
.at-dh b{font-size:17px}.at-dh small{display:block;font-size:12px;opacity:.85;font-weight:700}
.at-hero{border-radius:22px;padding:18px;color:#fff;background:radial-gradient(circle at 10% 0%,rgba(201,162,39,.35),transparent 45%),linear-gradient(135deg,#0b3a4a,#14596b 60%,#1f7488)}
.at-hero h3{margin:0;font-size:22px;font-weight:900}.at-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-top:12px}.at-k div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:8px 10px}.at-k b{display:block;font-size:22px;color:#fde68a}.at-k span{font-size:12px;font-weight:800}
`;

// ── صور الشواهد (رفع/عرض/تعليق)
function Pics({ api, bucket, meta, onMeta, canEdit, cap0, max = 6, by }) {
  const [src, setSrc] = useState({}); const [up, setUp] = useState(false); const [zoom, setZoom] = useState(null);
  const L = Object.entries(obj(meta)).sort((a, b) => (a[1].ord || 0) - (b[1].ord || 0));
  useEffect(() => { let on = true; if (L.length) api.maGet(`${N.IMG}/${bucket}`).then(v => on && setSrc(obj(v))); return () => { on = false; }; }, [bucket]);
  const add = async files => { const room = max - L.length; if (room <= 0) return; setUp(true); const m = { ...obj(meta) }; const s2 = {};
    for (const f of [...files].slice(0, room)) { if (!/^image\//.test(f.type)) continue; try { const d = await squeeze(f); const id = "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); await api.maPut(`${N.IMG}/${bucket}/${id}`, d); s2[id] = d; m[id] = { cap: cap0 || "", ord: Date.now(), ...(by ? { by } : {}) }; } catch {} }
    setSrc(o => ({ ...o, ...s2 })); onMeta(m); setUp(false); };
  const del = async id => { if (!window.confirm("حذف الصورة؟")) return; await api.maPut(`${N.IMG}/${bucket}/${id}`, null); const m = { ...obj(meta) }; delete m[id]; onMeta(m); };
  return <div className="at-ph">
    {L.map(([id, m]) => <figure key={id}>{src[id] ? <img src={src[id]} alt="" onClick={() => setZoom(src[id])} /> : <div style={{ height: 115, display: "grid", placeItems: "center" }}>⏳</div>}
      <input value={m.cap || ""} placeholder="تعليق…" disabled={!canEdit || (by && m.by && m.by !== by)} onChange={e => onMeta({ ...obj(meta), [id]: { ...m, cap: e.target.value } })} />{canEdit && (!by || !m.by || m.by === by) && <button className="x" onClick={() => del(id)}>✕</button>}{by && m.by && m.by !== by && <small style={{ display: "block", fontSize: 10.5, color: "#64748b", fontWeight: 800, textAlign: "center" }}>من: {m.by}</small>}</figure>)}
    {canEdit && L.length < max && <label className="at-up">{up ? "⏳ جارٍ الرفع…" : <span>📷<br />إضافة صور الشواهد<br /><small>حتى {ar(max - L.length)}</small></span>}<input type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = ""; }} /></label>}
    {!L.length && !canEdit && <small style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد صور</small>}
    {zoom && <div className="at-modal" onClick={() => setZoom(null)}><img src={zoom} alt="" style={{ maxWidth: "100%", maxHeight: "92vh", borderRadius: 14, margin: "auto" }} /></div>}
  </div>;
}

// ── تحميل مشترك
async function loadAll(api) {
  const [tk, sub, lsp, occ, cfg, tkc, sig] = await Promise.all([api.maGet(N.TK), api.maGet(N.SUB), api.maGet(N.LSP), api.maGet(N.OCC), api.maGet(N.CFG), api.maGet(N.TKC), api.maGet(N.SIG)]);
  const decs = Object.values(obj(tk)).map(d => ({ ...d, sg: obj(obj(sig)[d.id]) })); const by = {};
  decs.forEach(d => arr(d.names).forEach(n => { const k = tidOf(n); (by[k] = by[k] || { n, decs: [] }).decs.push(d); }));
  return { decs, by, sub: obj(sub), D: { s: {}, w: {}, p: {}, ...obj(lsp) }, O: obj(occ), cfg: { start: "2026-08-23", lead: ACT_INFO.lead, principal: ACT_INFO.principal, ...obj(cfg) }, tkc: obj(tkc) };
}

// ═════════════ لوحة التنبيهات
export function computeAlerts(X, now = new Date()) {
  const A = []; const { D, O, cfg, by, sub } = X;
  const WM = []; LSP_WEEKS.forEach(w => { const end = dayDate(cfg.start, w.n, 4); end.setHours(23, 59); if (now <= end) return; const miss = w.rows.filter(r => !obj(D.s)[slot(w.n, r.d, r.k)]).length; if (miss) WM.push({ w: w.n, miss, end }); });
  if (WM.length === 1) A.push({ lv: 3, ic: "📅", t: `الأسبوع ${WN[WM[0].w - 1]}: ${ar(WM[0].miss)} فترة لم يُرصد تنفيذها`, d: `انتهى الأسبوع في ${hij(WM[0].end)} — حدّد «نُفّذ / لم ينفذ» لكل فترة`, go: { plan: "lsp", w: WM[0].w } });
  else if (WM.length > 1) A.push({ lv: 3, ic: "📅", t: `${ar(WM.length)} ${WM.length <= 10 ? "أسابيع منتهية" : "أسبوعاً منتهياً"} فيها ${ar(WM.reduce((a, x) => a + x.miss, 0))} فترة لم يُرصد تنفيذها`, d: "الأسابيع: " + WM.map(x => WN[x.w - 1]).join("، ") + " — ابدأ بالأقدم", go: { plan: "lsp", w: WM[0].w } });
  OCC_LIST.forEach((o, i) => { const d = new Date(o.gd + "T23:59:00"); const dd = Math.ceil((new Date(o.gd + "T12:00:00") - now) / 864e5); const R = obj(O[i]);
    if (now > d && !R.st) A.push({ lv: 3, ic: "🇸🇦", t: `${o.t}: مرّ تاريخها ولم تُوثّق`, d: `${o.h} هـ — سجّل حالة التنفيذ وأضف الشواهد`, go: { plan: "occ", o: i } });
    else if (R.st === "done" && !Object.keys(obj(R.imgs)).length) A.push({ lv: 2, ic: "📷", t: `${o.t}: نُفّذت بلا صور شواهد`, d: "أضف صور الاحتفاء بالمناسبة لتكتمل في السجل", go: { plan: "occ", o: i } });
    else if (dd >= 0 && dd <= 7 && !R.st) A.push({ lv: 1, ic: "🔔", t: `${o.t} ${dd === 0 ? "اليوم" : `بعد ${ar(dd)} يوماً`}`, d: `${o.h} هـ — جهّز الإذاعة والمحتوى في قناة عين وذكّر المعلمين المكلفين`, go: { plan: "occ", o: i } }); });
  const noEv = new Map(); LSP_WEEKS.forEach(w => w.rows.forEach(r => { if (r.pg === "الروتين اليومي" || obj(D.s)[slot(w.n, r.d, r.k)] !== "y") return; const P = obj(obj(D.p)[progKey(r.pg)]); if (!Object.keys(obj(P.imgs)).length && !P.txt) noEv.set(r.pg, (noEv.get(r.pg) || 0) + 1); }));
  if (noEv.size) A.push({ lv: 2, ic: "🎯", t: `${ar(noEv.size)} برنامجاً نُفّذ بلا شواهد ولا وصف`, d: [...noEv.keys()].slice(0, 6).join("، ") + (noEv.size > 6 ? "…" : ""), go: { plan: "lsp", view: "progs" } });
  Object.entries(by).forEach(([k, x]) => { const { T } = tasksOf(x.decs, cfg.start); const late = T.filter(t => stOf(t, obj(sub[k])[t.key], now) === "late"); if (late.length) A.push({ lv: 2, ic: "👤", t: `${x.n}: ${ar(late.length)} تقرير متأخر`, d: late.slice(0, 3).map(t => t.t).join("، ") + (late.length > 3 ? "…" : ""), go: { plan: "tm", tid: k }, tid: k, n: x.n }); });
  const uns = Object.entries(by).filter(([k, x]) => x.decs.some(d => !obj(obj(d.sg)[k]).img && now - (d.at || 0) > 2 * 864e5));
  if (uns.length) A.push({ lv: 1, ic: "✍️", t: `${ar(uns.length)} ${uns.length > 2 && uns.length < 11 ? "معلمين" : "معلم"} لم يوقّع بالعلم على قرار التكليف`, d: uns.slice(0, 4).map(([, x]) => x.n).join("، ") + (uns.length > 4 ? "…" : "") + " — يوقّع المعلم من «مهامي في النشاط الطلابي»", go: { plan: "tm", tid: uns[0][0] }, tids: uns.map(([, x]) => x.n) });
  return A.sort((a, b) => b.lv - a.lv);
}
const LV = { 3: ["#dc2626", "عاجل"], 2: ["#ea580c", "يحتاج استكمال"], 1: ["#ca8a04", "تذكير"] };

export function ActAlerts({ api, onGo, tick }) {
  const [X, setX] = useState(null); const [open, setOpen] = useState(true);
  useEffect(() => { loadAll(api).then(setX); }, [tick]);
  const A = useMemo(() => X ? computeAlerts(X) : [], [X]);
  useEffect(() => { if (!X || !api.push) return; const red = A.filter(a => a.lv === 3); if (!red.length) return; const dk = dayKey(new Date());
    (async () => { if (await api.maGet(`${N.SENT}/${dk}`)) return; await api.maPut(`${N.SENT}/${dk}`, Date.now()); api.push({ to: { roles: ["a"], names: [X.cfg.lead] }, title: `🏅 النشاط الطلابي: ${ar(red.length)} تنبيه عاجل`, body: red.slice(0, 3).map(a => a.t).join(" • "), url: "/", tag: "act-al-" + dk }); })(); }, [A]);
  if (!X) return null;
  const c = l => A.filter(a => a.lv === l).length;
  if (!A.length) return <div className="at-al ok"><style>{CSS}</style><h4>✅ لا توجد تنبيهات — كل ما حان وقته مرصود وموثّق</h4></div>;
  return <div className="at-al"><style>{CSS}</style>
    <h4>🚨 تنبيهات النشاط الطلابي <span className="at-cnt">{[3, 2, 1].map(l => c(l) ? <span key={l} style={{ background: LV[l][0] + "1a", color: LV[l][0] }}>{LV[l][1]} {ar(c(l))}</span> : null)}</span><button className="at-b" style={{ marginRight: "auto" }} onClick={() => setOpen(!open)}>{open ? "إخفاء ▲" : "عرض ▼"}</button></h4>
    {open && A.slice(0, 12).map((a, i) => <div key={i} className="at-row"><span className="dot" style={{ background: LV[a.lv][0] }} /><span style={{ fontSize: 20 }}>{a.ic}</span><div style={{ flex: 1, minWidth: 200 }}><b>{a.t}</b><small>{a.d}</small></div>
      {a.tid && api.push && <button className="at-b r" onClick={async () => { await api.push({ to: { names: [a.n] }, title: "🏅 تذكير من النشاط الطلابي", body: "لديك تقارير متأخرة في «مهامي في النشاط الطلابي». نأمل رفعها مع الشواهد.", url: "/#teacher:actmy", tag: "act-rem-" + a.tid }); alert("✅ أُرسل التذكير إلى " + a.n); }}>🔔 تذكير</button>}
      {a.tids && api.push && <button className="at-b r" onClick={async () => { await api.push({ to: { names: a.tids }, title: "✍️ قرار تكليفك في النشاط الطلابي", body: "نأمل الاطلاع على قرار التكليف والتوقيع بالعلم من «مهامي في النشاط الطلابي».", url: "/#teacher:actmy", tag: "act-sig-rem" }); alert(`✅ أُرسل التذكير (${ar(a.tids.length)})`); }}>🔔 تذكير بالتوقيع</button>}
      <button className="at-b d" onClick={() => onGo && onGo(a.go)}>انتقال ←</button></div>)}
    {open && A.length > 12 && <small style={{ color: "#64748b", fontWeight: 800 }}>و{ar(A.length - 12)} تنبيهات أخرى…</small>}
  </div>;
}

// ═════════════ ملفات المعلمين (للإدارة ورائد النشاط)
export function ActTeachers({ api, canEdit = true, tid0 }) {
  const [X, setX] = useState(null); const [sel, setSel] = useState(tid0 || ""); const [view, setView] = useState(null); const [busy, setBusy] = useState(false); const [rn, setRn] = useState("");
  const reload = () => loadAll(api).then(setX); useEffect(() => { reload(); }, []); useEffect(() => { if (tid0) setSel(tid0); }, [tid0]);
  if (!X) return <div style={{ padding: 30, textAlign: "center", fontWeight: 900, color: "#64748b" }}>⏳</div>;
  const now = new Date(); const L = Object.entries(X.by).map(([k, x]) => { const tk = tasksOf(x.decs, X.cfg.start); const S = tk.T.map(t => stOf(t, obj(X.sub[k])[t.key], now)); const due = S.filter(s => s !== "soon").length; const done = S.filter(s => s === "done").length; return { k, ...x, tk, S, due, done, late: S.filter(s => s === "late").length }; }).sort((a, b) => b.late - a.late || a.n.localeCompare(b.n, "ar"));
  const T = L.find(x => x.k === sel);
  const remind = async (names, body) => { if (!api.push) return alert("الإشعارات غير متاحة"); await api.push({ to: { names }, title: "🏅 تذكير من النشاط الطلابي", body, url: "/#teacher:actmy", tag: "act-rem-" + Date.now() }); alert(`✅ أُرسل التذكير (${ar(names.length)})`); };
  const review = async (k, key, ok) => { const s = { ...obj(obj(X.sub[k])[key]), ok, rv: Date.now(), rn: ok === 0 ? rn : "" }; await api.maPut(`${N.SUB}/${k}/${key}`, s); setX(o => ({ ...o, sub: { ...o.sub, [k]: { ...obj(o.sub[k]), [key]: s } } })); setView(v => v ? { ...v, s } : v);
    if (ok === 0 && api.push) api.push({ to: { names: [X.by[k].n] }, title: "↩ تقرير يحتاج استكمالاً", body: `${view?.t?.t || "تقريرك"}: ${s.rn || "نأمل استكمال التقرير والشواهد"}`, url: "/#teacher:actmy", tag: "act-ret-" + key }); };
  const printFile = async T => { setBusy(true); try { const html = await teacherFileHtml(api, X, T); const doc = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>ملف ${esc(T.n)} في النشاط الطلابي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet"><base href="${location.origin}/"><style>${FCSS}</style></head><body><div class="bar">ملف المعلم في النشاط الطلابي <button onclick="print()">🖨 طباعة / حفظ PDF</button></div>${html}<script>(async()=>{try{await document.fonts.ready}catch(e){}await Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));setTimeout(()=>print(),450)})()</script></body></html>`; if (api.print) api.print(doc); else { const w = window.open("", "_blank"); w && (w.document.write(doc), w.document.close()); } } catch (e) { alert("تعذّر: " + e.message); } setBusy(false); };
  return <div className="at"><style>{CSS}</style>
    <div className="at-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 36 }}>👥</span><div style={{ flex: 1 }}><h3>ملفات المعلمين المكلفين بالنشاط الطلابي</h3><small style={{ fontWeight: 700, opacity: .88 }}>القرار • المهام • التقارير والشواهد التي يرفعها المعلم من بوابته • التذكير • طباعة الملف</small></div>
      {canEdit && L.some(x => x.late) && <button className="at-b g" onClick={() => remind(L.filter(x => x.late).map(x => x.n), "لديك تقارير متأخرة في «مهامي في النشاط الطلابي». نأمل رفعها مع الشواهد.")}>🔔 تذكير كل المتأخرين ({ar(L.filter(x => x.late).length)})</button>}</div>
      <div className="at-k"><div><b>{ar(L.length)}</b><span>معلماً مكلّفاً</span></div><div><b>{ar(L.reduce((a, x) => a + x.done, 0))}</b><span>تقريراً مرفوعاً</span></div><div><b>{ar(L.reduce((a, x) => a + x.late, 0))}</b><span>تقريراً متأخراً</span></div><div><b>{ar(L.reduce((a, x) => a + x.due, 0) ? Math.round(L.reduce((a, x) => a + x.done, 0) / L.reduce((a, x) => a + x.due, 0) * 100) : 0)}٪</b><span>نسبة الإنجاز</span></div></div></div>
    {!L.length && <div className="at-card" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا يوجد معلمون مكلفون بعد — أنشئ قرارات التكليف من تبويب «📝 قرارات التكليف»</div>}
    <div className="at-tg">{L.map(x => { const p = x.due ? Math.round(x.done / x.due * 100) : 0; return <button key={x.k} className={`at-t ${sel === x.k ? "on" : ""}`} onClick={() => setSel(x.k)}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}><div className="at-av">{x.n.trim()[0]}</div><div style={{ flex: 1 }}><b>{x.n}</b><small>{x.tk.cls.length ? x.tk.cls.map(api.className || (c => c)).join("، ") : "—"}</small></div></div>
      <div className="at-pb"><i style={{ width: p + "%" }} /></div><small>{ar(x.done)} من {ar(x.due)} تقريراً مستحقاً{x.late ? <b style={{ color: "#b91c1c" }}> • ⏰ {ar(x.late)} متأخر</b> : ""}</small></button>; })}</div>
    {T && <div className="at-card">
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div className="at-av">{T.n.trim()[0]}</div><div style={{ flex: 1 }}><b style={{ fontSize: 18 }}>{T.n}</b><small style={{ display: "block", color: "#64748b", fontWeight: 700 }}>{ar(T.decs.length)} قرار تكليف • {T.tk.slots.length ? `${ar(T.tk.slots.length)} حصة نشاط أسبوعياً • ` : ""}{T.tk.lsp.map(k => LSP_PER[k]).join("، ")}</small></div>
        <button className="at-b" onClick={() => printTk(api, { lead: X.cfg.lead, principal: X.cfg.principal, ...X.tkc }, T.decs.map(d => ({ ...d, names: [T.n] })))}>📄 طباعة قراره</button>
        {canEdit && api.push && <button className="at-b r" onClick={() => remind([T.n], "تذكير: نأمل رفع تقارير النشاط الطلابي وشواهدها من «مهامي في النشاط الطلابي».")}>🔔 تذكير</button>}
        <button className="at-b g" disabled={busy} onClick={() => printFile(T)}>{busy ? "⏳" : "🖨"} طباعة ملف المعلم</button></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{T.decs.map(d => { const g = obj(obj(d.sg)[T.k]); return <span key={d.id} className="at-st" style={g.img ? { color: "#15803d", background: "#dcfce7", display: "inline-flex", alignItems: "center", gap: 6 } : { color: "#b45309", background: "#fef3c7" }}>{g.img ? <>✍️ وقّع بالعلم على القرار {d.no ? `رقم ${ar(d.no)}` : ""} في {hij(new Date(g.at))}<img src={g.img} alt="" style={{ height: 24, background: "#fff", borderRadius: 6 }} /></> : `⏳ لم يوقّع بالعلم على القرار ${d.no ? `رقم ${ar(d.no)}` : ""} بعد`}</span>; })}</div>
      {(() => { const P = progsOf(T.n, X.cfg, T.tk.lsp); if (!P.length) return null; return <div style={{ display: "grid", gap: 6 }}><b style={{ color: "#0b3a4a" }}>🎯 برامجه في خطة الفترات اللاصفية ({ar(P.length)})</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{P.map(p => { const Q = obj(obj(X.D.p)[progKey(p.t)]); const n = Object.keys(obj(Q.imgs)).length; const dn = p.at.filter(a => obj(X.D.s)[slot(a.w, a.d, a.k)] === "y").length; const mine = Object.values(obj(Q.imgs)).filter(m => sameP(m.by, T.n)).length; return <span key={p.t} className="at-st" style={{ background: n ? "#ecfdf5" : "#f8fafc", color: n ? "#166534" : "#475569", border: "1px solid " + (n ? "#bbf7d0" : "#e2e8f0") }}>{p.t} • {ar(dn)}/{ar(p.at.length)} • 📷{ar(n)}{mine ? ` (رفع ${ar(mine)})` : ""}</span>; })}</div></div>; })()}
      {T.tk.T.map((t, i) => { const s = obj(obj(X.sub[T.k])[t.key]); const st = T.S[i]; const [lb, c, bg] = ST[st];
        return <div key={t.key} className="at-tk"><span style={{ fontSize: 20 }}>{t.kind === "occ" ? "🇸🇦" : "📅"}</span><div style={{ flex: 1, minWidth: 200 }}><b>{t.t}</b><small>{t.sub} • آخر موعد للتقرير: {hij(t.due)}</small></div><span className="at-st" style={{ color: c, background: bg }}>{lb}</span>
          {s.at && <button className="at-b" onClick={() => { setView({ k: T.k, t, s }); setRn(s.rn || ""); }}>👁️ التقرير{Object.keys(obj(s.imgs)).length ? ` • 📷${ar(Object.keys(obj(s.imgs)).length)}` : ""}</button>}</div>; })}
    </div>}
    {view && <div className="at-modal" onClick={e => e.target === e.currentTarget && setView(null)}><div className="at-dlg">
      <div className="at-dh"><span style={{ fontSize: 28 }}>📄</span><div style={{ flex: 1 }}><b>{view.t.t}</b><small>{X.by[view.k]?.n} • رُفع في {hij(new Date(view.s.at), { day: "numeric", month: "long", year: "numeric" })}</small></div><button className="at-b" onClick={() => setView(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 8 }}><div className="at-tk"><div><small>المستفيدون</small><b>{view.s.ben ? ar(view.s.ben) : "—"}</b></div></div><div className="at-tk"><div><small>الفصول المنفذ فيها</small><b>{arr(view.s.cls).map(api.className || (c => c)).join("، ") || "—"}</b></div></div><div className="at-tk"><div><small>أدوات التقويم</small><b>{view.s.ev || "—"}</b></div></div></div>
        <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.9, fontWeight: 600, background: "#f8fafc", borderRadius: 14, padding: 12, border: "1px solid #e2e8f0" }}>{view.s.txt || "—"}</div>
        <Pics api={api} bucket={`t_${view.k}_${view.t.key}`} meta={view.s.imgs} canEdit={false} onMeta={() => {}} />
        {canEdit && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><button className="at-b d" onClick={() => review(view.k, view.t.key, 1)}>✔ اعتماد التقرير</button><input className="at-in" style={{ flex: 1, minWidth: 200 }} placeholder="ملاحظة عند الإعادة للاستكمال…" value={rn} onChange={e => setRn(e.target.value)} /><button className="at-b r" onClick={() => review(view.k, view.t.key, 0)}>↩ إعادة للاستكمال</button></div>}
        {view.s.ok === 1 && <small style={{ color: "#15803d", fontWeight: 900 }}>✔ معتمد من رائد النشاط</small>}
      </div></div></div>}
  </div>;
}

const FCSS = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Tajawal,Cairo,sans-serif;color:#0f172a;background:#e5e7eb;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bar{position:sticky;top:0;z-index:9;background:#0b3a4a;color:#fff;padding:10px;text-align:center;font-weight:800}.bar button{font-family:inherit;font-weight:900;border:none;border-radius:10px;padding:8px 22px;background:#c9a227;color:#3b2a00;cursor:pointer;margin-right:10px}
@media print{.bar{display:none}body{background:#fff}.pg{margin:0!important;box-shadow:none!important}}
.pg{width:210mm;min-height:297mm;margin:6mm auto;background:#fff;position:relative;padding:12mm 12mm 18mm;page-break-after:always;box-shadow:0 4mm 10mm rgba(0,0,0,.12)}
.pp{width:210mm;height:297mm;margin:6mm auto;background:#fff;page-break-after:always;overflow:hidden;box-shadow:0 4mm 10mm rgba(0,0,0,.12)}
.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:.5mm solid #14596b;padding-bottom:2mm;margin-bottom:4mm}.hd .r{font-size:9pt;line-height:1.6;font-weight:700}.hd img{height:13mm}.hd .t{font-size:11pt;font-weight:900;color:#14596b}
.pf{display:flex;gap:4mm;align-items:center;background:linear-gradient(135deg,#0b3a4a,#1f7488);color:#fff;border-radius:3mm;padding:4mm 5mm}.pf .av{width:16mm;height:16mm;border-radius:4mm;background:#fde68a;color:#0b3a4a;display:grid;place-items:center;font-size:20pt;font-weight:900}.pf b{font-size:16pt}.pf small{display:block;font-size:9.5pt;opacity:.9;font-weight:700}
.st{display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm;margin:4mm 0}.st div{border:.3mm solid #cfe0e6;border-radius:2mm;padding:2mm;text-align:center;background:#f6fafb}.st b{display:block;font-size:15pt;color:#0b3a4a}.st small{font-size:8pt;font-weight:800;color:#475569}
table{width:100%;border-collapse:collapse;font-size:9.5pt}th{background:#14596b;color:#fff;padding:1.8mm;font-weight:900}td{border:.25mm solid #b8cfd7;padding:1.6mm 2mm;font-weight:700}
.h{font-size:11.5pt;font-weight:900;color:#0b3a4a;margin:5mm 0 2mm;display:flex;gap:2mm;align-items:center}.h:before{content:"";width:2.2mm;height:5mm;border-radius:1mm;background:#c9a227}
.rp{border:.3mm solid #cfe0e6;border-radius:2.5mm;padding:3mm;margin-bottom:4mm;break-inside:avoid}.rp b{color:#0b3a4a}.rp .tx{font-size:10pt;line-height:1.85;font-weight:600;white-space:pre-wrap;margin-top:1.5mm}
.ph{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin-top:2mm}.ph figure{margin:0;border:.3mm solid #cfe0e6;border-radius:1.5mm;overflow:hidden}.ph img{width:100%;height:38mm;object-fit:cover;display:block}.ph figcaption{font-size:7.5pt;font-weight:800;padding:1mm;text-align:center;background:#e6f1f4}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:8mm;text-align:center;font-size:9.5pt;font-weight:800;break-inside:avoid}.sg i{display:block;height:9mm;border-bottom:.3mm dashed #94a3b8;margin-bottom:1mm}.sg b{display:block;color:#14596b}
.ft{position:absolute;bottom:6mm;right:12mm;left:12mm;display:flex;justify-content:space-between;border-top:.4mm solid #14596b;padding-top:1.3mm;font-size:7.8pt;font-weight:700;color:#64748b}`;
async function teacherFileHtml(api, X, T) {
  const now = new Date(); const S = obj(X.sub[T.k]); const cfgS = { lead: X.cfg.lead, principal: X.cfg.principal, ...X.tkc };
  const dec = T.decs.map(d => `<section class="pp">${paperHtml(api, cfgS, d, T.n, "mm")}</section>`).join("");
  const rows = T.tk.T.map((t, i) => { const st = T.S[i]; const [lb, c] = ST[st]; const s = obj(S[t.key]); return `<tr><td>${ar(i + 1)}</td><td>${esc(t.t)}</td><td>${hij(t.due)}</td><td style="color:${c};font-weight:900">${lb}${s.ok === 1 ? " • معتمد" : ""}</td><td>${s.at ? hij(new Date(s.at)) : "—"}</td><td>${Object.keys(obj(s.imgs)).length ? ar(Object.keys(obj(s.imgs)).length) : "—"}</td></tr>`; }).join("");
  let reps = ""; for (const t of T.tk.T) { const s = obj(S[t.key]); if (!s.at) continue; const L = Object.entries(obj(s.imgs)).sort((a, b) => (a[1].ord || 0) - (b[1].ord || 0)); const src = L.length ? obj(await api.maGet(`${N.IMG}/t_${T.k}_${t.key}`)) : {};
    reps += `<div class="rp"><b>${esc(t.t)}</b> <small style="color:#64748b;font-weight:700"> — رُفع ${hij(new Date(s.at))}${s.ben ? ` • المستفيدون: ${ar(s.ben)}` : ""}${arr(s.cls).length ? ` • ${esc(arr(s.cls).map(api.className || (x => x)).join("، "))}` : ""}</small>${s.txt ? `<div class="tx">${esc(s.txt)}</div>` : ""}${L.filter(([id]) => src[id]).length ? `<div class="ph">${L.filter(([id]) => src[id]).map(([id, m]) => `<figure><img src="${src[id]}"><figcaption>${esc(m.cap || t.t)}</figcaption></figure>`).join("")}</div>` : ""}</div>`; }
  const due = T.S.filter(s => s !== "soon").length;
  return `${dec}<section class="pg"><div class="hd"><div class="r">المملكة العربية السعودية • وزارة التعليم<br>${esc(ACT_INFO.region)}<br><b>${esc(api.school || "")}</b></div><div class="t">ملف المعلم في النشاط الطلابي</div><img src="${api.moeLogo || ""}"></div>
  <div class="pf"><div class="av">${esc(T.n.trim()[0])}</div><div><b>${esc(T.n)}</b><small>${T.tk.cls.length ? "الفصول: " + esc(T.tk.cls.map(api.className || (x => x)).join("، ")) : ""} • الفصل الدراسي ${ACT_INFO.term} ${ar(ACT_INFO.year)}هـ</small></div></div>
  <div class="st"><div><b>${ar(T.tk.T.length)}</b><small>مهمة مسندة</small></div><div><b>${ar(T.done)}</b><small>تقريراً مرفوعاً</small></div><div><b>${ar(T.late)}</b><small>متأخراً</small></div><div><b>${ar(due ? Math.round(T.done / due * 100) : 0)}٪</b><small>نسبة الإنجاز</small></div></div>
  <div class="h">المهام المسندة وحالة تنفيذها</div><table><tr><th>م</th><th>المهمة</th><th>آخر موعد</th><th>الحالة</th><th>تاريخ الرفع</th><th>الصور</th></tr>${rows}</table>
  ${reps ? `<div class="h">التقارير والشواهد</div>${reps}` : ""}
  <div class="sg"><div><i></i><b>المعلم</b>${esc(T.n)}</div><div><i></i><b>رائد النشاط</b>${esc(cfgS.lead)}</div><div><i></i><b>مدير المدرسة</b>${esc(cfgS.principal)}</div></div>
  <div class="ft"><span>${esc(api.school || "")}</span><span>${esc(ACT_INFO.dept)}</span><span>${hij(now, { day: "numeric", month: "long", year: "numeric" })}</span></div></section>`;
}

// ═════════════ بوابة المعلم: مهامي في النشاط الطلابي
export function ActMy({ api, me }) {
  const [X, setX] = useState(null); const [op, setOp] = useState(null); const [f, setF] = useState({}); const [saving, setSaving] = useState(false);
  const [pp, setPp] = useState(null); const [pf, setPf] = useState({}); const [sigFor, setSigFor] = useState(null); const [pfl, setPfl] = useState(""); const [pmore, setPmore] = useState(false);
  useEffect(() => { loadAll(api).then(setX); }, []);
  if (!X) return <div style={{ padding: 30, textAlign: "center", fontWeight: 900, color: "#64748b" }}>⏳</div>;
  const k = tidOf(me?.name); const mine0 = X.by[k];
  const myP = progsOf(me?.name, X.cfg, mine0 ? tasksOf(mine0.decs, X.cfg.start).lsp : []);
  const mine = mine0 || (myP.length ? { n: me.name, decs: [] } : null);
  const SigPad = api.SigPad;
  const sign = async (d, img) => { const g = { img, at: Date.now(), n: me.name }; const ok = await api.maPut(`${N.SIG}/${d.id}/${k}`, g); if (ok === false) { alert("⚠️ تعذّر حفظ التوقيع"); return; }
    setX(o => { const decs = o.decs.map(x => x.id === d.id ? { ...x, sg: { ...obj(x.sg), [k]: g } } : x); const by = { ...o.by, [k]: { ...o.by[k], decs: o.by[k].decs.map(x => x.id === d.id ? { ...x, sg: { ...obj(x.sg), [k]: g } } : x) } }; return { ...o, decs, by }; });
    api.push && api.push({ to: { roles: ["a"], names: [X.cfg.lead] }, title: "✍️ توقيع على قرار تكليف", body: `${me.name} اطّلع على قرار التكليف${d.no ? ` رقم ${d.no}` : ""} ووقّع بالعلم`, url: "/", tag: "act-sig-" + k + d.id }); };
  const openP = p => { const Q = obj(obj(X.D.p)[progKey(p.t)]); setPp(p); setPf({ txt: Q.txt || "", imgs: { ...obj(Q.imgs) } }); };
  const markS = async (a, v) => { const sk = slot(a.w, a.d, a.k); const nv = obj(X.D.s)[sk] === v ? null : v; await api.maPut(`${N.LSP}/s/${sk}`, nv); setX(o => { const s2 = { ...obj(o.D.s) }; if (nv) s2[sk] = nv; else delete s2[sk]; return { ...o, D: { ...o.D, s: s2 } }; }); };
  const saveP = async () => { const pk = progKey(pp.t); setSaving(true);
    const a = await api.maPut(`${N.LSP}/p/${pk}/imgs`, pf.imgs || null); const b = await api.maPut(`${N.LSP}/p/${pk}/txt`, pf.txt || ""); await api.maPut(`${N.LSP}/p/${pk}/tb`, { n: me.name, at: Date.now() });
    if (a !== false && b !== false) { setX(o => ({ ...o, D: { ...o.D, p: { ...obj(o.D.p), [pk]: { ...obj(obj(o.D.p)[pk]), imgs: pf.imgs, txt: pf.txt, tb: { n: me.name, at: Date.now() } } } } }));
      const n = Object.values(obj(pf.imgs)).filter(m => m.by === me.name).length; api.push && api.push({ to: { roles: ["a"], names: [X.cfg.lead] }, title: "📷 شواهد برنامج في الخطة", body: `${me.name}: «${pp.t}»${n ? ` • ${n} صورة` : ""}`, url: "/", tag: "act-prog-" + pk }); setPp(null); alert("✅ حُفظت الشواهد في سجل الخطة ووصلت لرائد النشاط"); } else alert("⚠️ تعذّر الحفظ");
    setSaving(false); };
  if (!mine) return <div className="at-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}><style>{CSS}</style><div style={{ fontSize: 44 }}>🏅</div>لا توجد لديك تكليفات في النشاط الطلابي حالياً.<br /><small>عند صدور قرار تكليفك من رائد النشاط ستظهر مهامك هنا لترفع تقاريرها وشواهدها.</small></div>;
  const now = new Date(); const tk = mine.decs.length ? tasksOf(mine.decs, X.cfg.start) : { T: [], cls: [], lsp: [], slots: [] }; const S = obj(X.sub[k]);
  const st = tk.T.map(t => stOf(t, S[t.key], now)); const due = st.filter(s => s !== "soon").length; const done = st.filter(s => s === "done").length;
  const openT = t => { setOp(t); setF({ ...obj(S[t.key]) }); };
  const submit = async () => { if (!(f.txt || "").trim() && !Object.keys(obj(f.imgs)).length) { alert("اكتب وصف التنفيذ أو أضف صوراً"); return; } setSaving(true);
    const s = { ...f, at: f.at || Date.now(), upd: Date.now(), by: me.name, ok: f.ok === 1 ? 1 : null, title: op.t }; const ok = await api.maPut(`${N.SUB}/${k}/${op.key}`, s);
    if (ok !== false) { setX(o => ({ ...o, sub: { ...o.sub, [k]: { ...obj(o.sub[k]), [op.key]: s } } })); api.push && api.push({ to: { roles: ["a"], names: [X.cfg.lead] }, title: "📥 تقرير نشاط جديد", body: `${me.name}: ${op.t}${s.ben ? ` • ${s.ben} مستفيد` : ""}`, url: "/", tag: "act-sub-" + k + op.key }); setOp(null); alert("✅ رُفع التقرير ووصل لرائد النشاط"); } else alert("⚠️ تعذّر الحفظ");
    setSaving(false); };
  return <div className="at"><style>{CSS}</style>
    <div className="at-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 36 }}>🏅</span><div style={{ flex: 1 }}><h3>مهامي في النشاط الطلابي</h3><small style={{ fontWeight: 700, opacity: .9 }}>ارفع تقرير كل برنامج مع صوره بعد تنفيذه — يصل مباشرة لرائد النشاط ويُحفظ في سجل المدرسة</small></div>
      {mine.decs.length > 0 && <button className="at-b g" onClick={() => printTk(api, { lead: X.cfg.lead, principal: X.cfg.principal, ...X.tkc }, mine.decs.map(d => ({ ...d, names: [mine.n] })))}>📄 قرار تكليفي</button>}</div>
      <div className="at-k"><div><b>{ar(tk.T.length)}</b><span>مهمة</span></div><div><b>{ar(done)}</b><span>تقريراً مرفوعاً</span></div><div><b>{ar(st.filter(s => s === "late").length)}</b><span>متأخراً</span></div><div><b>{ar(due ? Math.round(done / due * 100) : 0)}٪</b><span>إنجازي</span></div></div></div>
    {mine.decs.map(d => { const g = obj(obj(d.sg)[k]); return <div key={d.id} className="at-card" style={{ gap: 8, borderColor: g.img ? "#bbf7d0" : "#fde68a", background: g.img ? "#f0fdf4" : "#fffbeb" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 26 }}>{g.img ? "✅" : "✍️"}</span><div style={{ flex: 1, minWidth: 200 }}><b>قرار التكليف{d.no ? ` رقم ${ar(d.no)}` : ""}{d.at ? ` — ${hij(new Date(d.at), { day: "numeric", month: "long", year: "numeric" })}` : ""}</b><small style={{ display: "block", color: "#475569", fontWeight: 700 }}>{g.img ? `وقّعت بالعلم والاطلاع في ${hij(new Date(g.at), { day: "numeric", month: "long", year: "numeric" })} — يظهر توقيعك في خانة «تبلّغت بالقرار» عند طباعته` : "اطّلع على قرارك ثم وقّع بالعلم — يظهر توقيعك على القرار المطبوع ويصل إشعار لرائد النشاط"}</small></div>
        {g.img && <img src={g.img} alt="توقيعي" style={{ height: 46, maxWidth: 160, objectFit: "contain", background: "#fff", border: "1px solid #bbf7d0", borderRadius: 10, padding: 3 }} />}
        <button className="at-b" onClick={() => printTk(api, { lead: X.cfg.lead, principal: X.cfg.principal, ...X.tkc }, [{ ...d, names: [mine.n] }])}>👁️ عرض القرار</button>
        {SigPad && <button className={`at-b ${g.img ? "" : "d"}`} onClick={() => setSigFor(d)}>{g.img ? "↻ إعادة التوقيع" : "✍️ التوقيع بالعلم"}</button>}</div></div>; })}
    {(tk.cls.length > 0 || tk.slots.length > 0) && <div className="at-card" style={{ gap: 6 }}>{tk.cls.length > 0 && <div><b>الفصول المسندة: </b>{tk.cls.map(api.className || (c => c)).join("، ")}</div>}{tk.slots.length > 0 && <div><b>حصص النشاط: </b>{tk.slots.map(s => `${["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"][s.d]} — الحصة ${["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة"][s.p]}`).join(" • ")}</div>}</div>}
    {myP.length > 0 && <div className="at-card" style={{ gap: 8 }}><div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><b style={{ fontSize: 16, color: "#0b3a4a" }}>🎯 برامجي في خطة الفترات اللاصفية</b><small style={{ color: "#64748b", fontWeight: 700 }}>أنت مسؤول تنفيذها في الخطة — ارفع صورها ووصف تنفيذها فتُحفظ مباشرة في سجل الخطة وتقاريرها</small></div>
      {(() => { const G = { need: [], ok: [], soon: [] }; myP.forEach(p => { const n = Object.keys(obj(obj(obj(X.D.p)[progKey(p.t)]).imgs)).length; const past = p.at.some(a => dayDate(X.cfg.start, a.w, a.d) <= now); G[n ? "ok" : past ? "need" : "soon"].push(p); });
        const cur = pfl || (G.need.length ? "need" : G.soon.length ? "soon" : "ok"); const L = G[cur]; const LIM = 8;
        return <><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{[["need", "📷 بانتظار الشواهد", "#c2410c"], ["soon", "⏳ القادمة", "#475569"], ["ok", "✔ موثّقة", "#15803d"]].map(([id, lb, c]) => <button key={id} className={`at-b ${cur === id ? "d" : ""}`} style={cur === id ? {} : { color: c }} onClick={() => { setPfl(id); setPmore(false); }}>{lb} ({ar(G[id].length)})</button>)}</div>
        {!L.length && <small style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 8 }}>لا توجد برامج هنا</small>}
        {(pmore ? L : L.slice(0, LIM)).map(p => { const Q = obj(obj(X.D.p)[progKey(p.t)]); const n = Object.keys(obj(Q.imgs)).length; const past = p.at.filter(a => dayDate(X.cfg.start, a.w, a.d) <= now); const dn = p.at.filter(a => obj(X.D.s)[slot(a.w, a.d, a.k)] === "y").length; const need = past.length && !n; const nx = p.at.map(a => dayDate(X.cfg.start, a.w, a.d)).find(d => d >= now);
        return <div key={p.t} className="at-tk" style={need ? { borderColor: "#fed7aa", background: "#fff7ed" } : {}}><span style={{ fontSize: 20 }}>🎯</span><div style={{ flex: 1, minWidth: 200 }}><b>{p.t}</b><small>{LSP_PER[p.k]} • {past.length ? `آخر تنفيذ: ${hij(dayDate(X.cfg.start, past[past.length - 1].w, past[past.length - 1].d))}` : nx ? `موعده: ${hij(nx)}` : ""} • نُفّذ {ar(dn)}/{ar(p.at.length)} • 📷 {ar(n)}</small></div>
          <span className="at-st" style={n ? { color: "#15803d", background: "#dcfce7" } : past.length ? { color: "#c2410c", background: "#ffedd5" } : { color: "#64748b", background: "#f1f5f9" }}>{n ? "✔ موثّق بالشواهد" : past.length ? "📷 بانتظار الشواهد" : "⏳ لم يحن بعد"}</span>
          <button className={`at-b ${n ? "" : "d"}`} onClick={() => openP(p)}>{n ? "✏️ الشواهد" : "📤 رفع الشواهد"}</button></div>; })}
        {L.length > LIM && <button className="at-b" style={{ justifySelf: "center" }} onClick={() => setPmore(v => !v)}>{pmore ? "▲ عرض أقل" : `▼ عرض الكل (${ar(L.length)})`}</button>}</>; })()}</div>}
    {tk.T.length > 0 && <div className="at-card">{tk.T.map((t, i) => { const [lb, c, bg] = ST[st[i]]; const s = obj(S[t.key]); return <div key={t.key} className="at-tk" style={st[i] === "late" ? { borderColor: "#fecaca", background: "#fff7f7" } : {}}><span style={{ fontSize: 20 }}>{t.kind === "occ" ? "🇸🇦" : "📅"}</span><div style={{ flex: 1, minWidth: 200 }}><b>{t.t}</b><small>{t.sub} • آخر موعد: {hij(t.due)}{s.ok === 0 && s.rn ? ` • ملاحظة الرائد: ${s.rn}` : ""}</small></div><span className="at-st" style={{ color: c, background: bg }}>{lb}</span>
      {st[i] !== "soon" && <button className={`at-b ${s.at ? "" : "d"}`} onClick={() => openT(t)}>{s.at ? "✏️ تعديل التقرير" : "📤 رفع التقرير"}</button>}</div>; })}</div>}
    {pp && <div className="at-modal" onClick={e => e.target === e.currentTarget && setPp(null)}><div className="at-dlg">
      <div className="at-dh"><span style={{ fontSize: 28 }}>🎯</span><div style={{ flex: 1 }}><b>{pp.t}</b><small>{LSP_PER[pp.k]} • شواهد البرنامج في خطة الفترات اللاصفية</small></div><button className="at-b" onClick={() => setPp(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 10 }}>
        <b style={{ fontSize: 13 }}>مواعيد التنفيذ — حدّد ما نُفّذ</b>
        <div style={{ display: "grid", gap: 5, maxHeight: 210, overflow: "auto" }}>{pp.at.map(a => { const dt = dayDate(X.cfg.start, a.w, a.d); const v = obj(X.D.s)[slot(a.w, a.d, a.k)]; const can = dt <= now; return <div key={slot(a.w, a.d, a.k)} className="at-tk" style={{ padding: "6px 10px" }}><div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>الأسبوع {WN[a.w - 1]} — {DAYS[a.d]}</b><small>{hij(dt)} • {ar(a.m)} دقيقة</small></div>
          {can ? <><button className={`at-b ${v === "y" ? "d" : ""}`} style={{ padding: "4px 10px" }} onClick={() => markS(a, "y")}>✔ نُفّذ</button><button className={`at-b ${v === "n" ? "r" : ""}`} style={{ padding: "4px 10px" }} onClick={() => markS(a, "n")}>✘ لم ينفذ</button></> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>لم يحن بعد</small>}</div>; })}</div>
        <label style={{ fontWeight: 900, fontSize: 12.5 }}>وصف التنفيذ والملاحظات<textarea className="at-in" style={{ minHeight: 90, lineHeight: 1.9 }} value={pf.txt || ""} placeholder="ما الذي قُدّم في البرنامج؟ كيف شارك الطلاب؟" onChange={e => setPf(o => ({ ...o, txt: e.target.value }))} /></label>
        <b style={{ fontSize: 13 }}>📷 صور الشواهد <small style={{ color: "#64748b" }}>(تظهر في تقرير البرنامج وسجل النشاط)</small></b>
        <Pics api={api} bucket={"p_" + progKey(pp.t)} meta={pf.imgs} canEdit max={8} by={me.name} cap0={pp.t} onMeta={m => setPf(o => ({ ...o, imgs: m }))} />
        <button className="at-b d" style={{ justifySelf: "start", fontSize: 14, padding: "9px 18px" }} disabled={saving} onClick={saveP}>{saving ? "⏳ جارٍ الحفظ…" : "💾 حفظ الشواهد وإرسالها لرائد النشاط"}</button>
      </div></div></div>}
    {sigFor && SigPad && <SigPad title="التوقيع بالعلم على قرار التكليف" onCancel={() => setSigFor(null)} onDone={img => { const d = sigFor; setSigFor(null); sign(d, img); }} />}
    {op && <div className="at-modal" onClick={e => e.target === e.currentTarget && setOp(null)}><div className="at-dlg">
      <div className="at-dh"><span style={{ fontSize: 28 }}>{op.kind === "occ" ? "🇸🇦" : "📅"}</span><div style={{ flex: 1 }}><b>{op.t}</b><small>{op.sub}</small></div><button className="at-b" onClick={() => setOp(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 10 }}>
        {tk.cls.length > 0 && <div><b style={{ fontSize: 13 }}>الفصول التي نُفّذ فيها</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>{tk.cls.map(c => { const on = arr(f.cls).includes(c); return <button key={c} className={`at-b ${on ? "d" : ""}`} onClick={() => setF(o => ({ ...o, cls: on ? arr(o.cls).filter(x => x !== c) : [...arr(o.cls), c] }))}>{(api.className || (x => x))(c)}</button>; })}</div></div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 8 }}><label style={{ fontWeight: 900, fontSize: 12.5 }}>عدد المستفيدين<input className="at-in" type="number" value={f.ben || ""} onChange={e => setF(o => ({ ...o, ben: e.target.value }))} /></label><label style={{ fontWeight: 900, fontSize: 12.5 }}>أدوات التقويم المستخدمة<input className="at-in" value={f.ev || ""} placeholder="ورقة عمل • أسئلة شفهية • بطاقة ملاحظة…" onChange={e => setF(o => ({ ...o, ev: e.target.value }))} /></label></div>
        <label style={{ fontWeight: 900, fontSize: 12.5 }}>وصف التنفيذ<textarea className="at-in" style={{ minHeight: 110, lineHeight: 1.9 }} value={f.txt || ""} placeholder="ما الذي نُفّذ؟ كيف تفاعل الطلاب؟ ما المحتوى المستخدم من قناة عين؟" onChange={e => setF(o => ({ ...o, txt: e.target.value }))} /></label>
        <b style={{ fontSize: 13 }}>📷 صور الشواهد</b><Pics api={api} bucket={`t_${k}_${op.key}`} meta={f.imgs} canEdit by={me.name} onMeta={m => setF(o => ({ ...o, imgs: m }))} cap0={op.t} />
        <button className="at-b d" style={{ justifySelf: "start", fontSize: 14, padding: "9px 18px" }} disabled={saving} onClick={submit}>{saving ? "⏳ جارٍ الرفع…" : "📤 رفع التقرير لرائد النشاط"}</button>
      </div></div></div>}
  </div>;
}

// ═════ ملخّصات خفيفة لصفحة «يومي»
export async function myActStatus(api, name) {
  const X = await loadAll(api); const k = tidOf(name); const mine = X.by[k]; const now = new Date();
  const decs = mine ? mine.decs : []; const tk = decs.length ? tasksOf(decs, X.cfg.start) : { T: [], lsp: [] }; const S = obj(X.sub[k]);
  const st = tk.T.map(t => stOf(t, S[t.key], now));
  const P = progsOf(name, X.cfg, tk.lsp).filter(p => p.at.some(a => dayDate(X.cfg.start, a.w, a.d) <= now) && !Object.keys(obj(obj(obj(X.D.p)[progKey(p.t)]).imgs)).length);
  if (!decs.length && !P.length) return null;
  return { unsigned: decs.filter(d => !obj(obj(d.sg)[k]).img).length, late: st.filter(s => s === "late" || s === "ret").length, open: st.filter(s => s === "open").length, progNeed: P.length };
}
export async function actAlertsCount(api) { const A = computeAlerts(await loadAll(api)); const R = A.filter(a => a.lv === 3); return { red: R.length, top: R[0] ? R[0].t : "" }; }
