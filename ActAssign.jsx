// ═══════════════════════════════════════════════════════════════════════════
//  📝 قرارات التكليف بحصة النشاط الطلابي — الفصل الدراسي الأول 1448هـ
//  بنفس نموذج المدرسة: الترويسة (شعار الوزارة واسم المدرسة) • نص القرار • رائد النشاط يميناً • مدير المدرسة يساراً
//  اختيار المعلم من قائمة الموقع • الفصول • المناسبات • الفترات اللاصفية • حصة النشاط • طباعة فردية وجماعية
// ═══════════════════════════════════════════════════════════════════════════
import React, { useState, useEffect, useMemo } from "react";
import { OCC_LIST, LSP_PER, ACT_INFO } from "./actSeed.js";

const N = { TK: "school-actp/tk", CFG: "school-actp/tkcfg", SIG: "school-actp/tksig" };
const normN = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, "");
export const tidOf = s => normN(s).replace(/[.#$/\[\]]/g, "_") || "x";
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hij = (d, o = { day: "numeric", month: "long", year: "numeric" }) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", o).format(d); } catch { return ""; } };
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const PERIODS = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة"];
const BODY = "بناءً على الصلاحيات الممنوحة لنا، وبناءً على ما ورد في دليل الخطط الدراسية (الإصدار السادس) عليه يعتمد تكليفكم بتنفيذ برامج النشاط الطلابي حسب الجدول المرفق لحصص النشاط الطلابي لهذا الفصل الدراسي الأول كما يمتد تكليفكم لتنفيذ برامج الأيام والمناسبات الوطنية والعالمية للفصول المسندة إليكم وفق المحتوى المعتمد من المركز الوطني للمناهج، والتقيد بالمدة الزمنية المحددة، واستخدام أدوات التقويم المحددة لكل برنامج، على أن يتم تزويد رائد النشاط الطلابي بالتقارير المعتمدة مع نهاية البرنامج مدعومةً بالصور آملين وكما عهدناكم أن تنال هذه البرامج رعايتكم واهتمامكم";
const tkDate = t => t && t.dd ? new Date(t.dd + "T12:00:00") : t && t.at ? new Date(t.at) : null; // تاريخ القرار: المختار من الإدارة/رائد النشاط وإلا تاريخ الإنشاء
const tdy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const blank = () => ({ id: "", from: tdy(), names: [], cls: [], occ: OCC_LIST.map((_, i) => i), lsp: [], slots: [], extra: "", ack: true, at: 0 });

const CSS = `
.tk{display:grid;gap:14px}
.tk-hero{border-radius:24px;padding:20px 22px;color:#fff;background:radial-gradient(circle at 12% 0%,rgba(201,162,39,.35),transparent 45%),linear-gradient(135deg,#0b3a4a,#14596b 60%,#1f7488);box-shadow:0 18px 40px -22px rgba(11,58,74,.9);position:relative;overflow:hidden}
.tk-hero:after{content:"";position:absolute;left:-40px;bottom:-60px;width:240px;height:240px;border-radius:50%;border:28px solid rgba(255,255,255,.06);pointer-events:none}
.tk-hero h2{margin:0;font-size:25px;font-weight:900}.tk-hero small{font-weight:700;opacity:.88}
.tk-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:14px;align-items:start}
@media (max-width:1000px){.tk-grid{grid-template-columns:1fr}}
.tk-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;box-shadow:0 10px 26px -22px rgba(15,23,42,.6);display:grid;gap:11px}
.tk-h{font-size:15px;font-weight:900;color:#0b3a4a;display:flex;align-items:center;gap:8px}
.tk-h i{font-style:normal;width:26px;height:26px;border-radius:9px;background:#0b3a4a;color:#fde68a;display:grid;place-items:center;font-size:13px}
.tk-chips{display:flex;flex-wrap:wrap;gap:6px}
.tk-chip{font-family:inherit;cursor:pointer;border-radius:999px;border:1.5px solid #cbd5e1;background:#fff;padding:5px 12px;font-weight:800;font-size:12.5px;color:#334155}
.tk-chip.on{background:#14596b;border-color:#14596b;color:#fff}
.tk-chip.g{border-style:dashed}
.tk-name{display:inline-flex;align-items:center;gap:6px;background:#0b3a4a;color:#fff;border-radius:999px;padding:4px 6px 4px 12px;font-weight:800;font-size:13px}
.tk-name button{border:none;background:rgba(255,255,255,.25);color:#fff;border-radius:99px;width:20px;height:20px;cursor:pointer}
.tk-sel{font-family:inherit;width:100%;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;font-size:14px;font-weight:700;background:#fff}
.tk-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.tk-b{font-family:inherit;cursor:pointer;border-radius:12px;padding:8px 14px;font-weight:900;font-size:13px;border:1.5px solid #14596b;background:#fff;color:#0b3a4a}
.tk-b.d{background:#0b3a4a;color:#fff;border-color:#0b3a4a}.tk-b.g{background:linear-gradient(135deg,#fde68a,#c9a227);border-color:#c9a227;color:#3b2a00}.tk-b.r{border-color:#fca5a5;color:#b91c1c}
.tk-b:disabled{opacity:.5;cursor:default}
.tk-prev{background:#e5e7eb;border-radius:18px;padding:12px;position:sticky;top:10px}
.tk-paper{background:#fff;aspect-ratio:210/297;width:100%;container-type:inline-size;box-shadow:0 12px 30px -14px rgba(0,0,0,.45);border-radius:4px;overflow:hidden}
.tk-list{display:grid;gap:8px}
.tk-it{display:flex;gap:10px;align-items:center;border:1px solid #e2e8f0;border-radius:14px;padding:9px 12px;background:#fbfdfe;flex-wrap:wrap}
.tk-it b{font-size:14.5px;color:#0f172a}.tk-it small{display:block;font-size:12px;color:#64748b;font-weight:700}
.tk-sig{display:flex;align-items:center;gap:8px;border:1.5px dashed #cbd5e1;border-radius:14px;padding:6px 10px;min-height:52px}.tk-sig img{height:40px;max-width:160px;object-fit:contain}
`;

// ── ورقة القرار (تُستخدم للمعاينة داخل الموقع وللطباعة) — الوحدة cqw للمعاينة و mm للطباعة
export const paperHtml = (api, cfg, t, name, u) => {
  const U = v => u === "mm" ? `${v}mm` : `${(v / 210 * 100).toFixed(3)}cqw`;
  const cls = arr(t.cls).map(api.className || (x => x)); const occ = arr(t.occ).map(i => OCC_LIST[i]).filter(Boolean);
  const lsp = arr(t.lsp).map(k => LSP_PER[k]).filter(Boolean); const slots = arr(t.slots).filter(s => s && s.d !== undefined && s.p !== undefined);
  const sch = String(api.school || "").replace(/^مدرسة\s*/, "");
  const rows = [cls.length && ["الفصول المسندة", cls.join(" ، ")], slots.length && ["حصة النشاط الطلابي", slots.map(s => `${DAYS[s.d]} — الحصة ${PERIODS[s.p]}${s.c ? ` (${(api.className || (x => x))(s.c)})` : ""}`).join(" • ")], occ.length && ["الأيام والمناسبات", occ.map(o => `${o.t} (${ar(o.h)})`).join(" • ")], lsp.length && ["الفترات اللاصفية", lsp.join(" • ")], t.extra && ["مهام إضافية", t.extra]].filter(Boolean);
  const tsg = obj(obj(t.sg)[tidOf(name)]); const ackOn = !!(t.ack || tsg.img);
  const sigImg = (src, h) => src ? `<img src="${src}" style="height:${U(h)};max-width:${U(45)};object-fit:contain;display:block;margin:${U(1)} auto 0">` : `<div style="height:${U(h)}"></div>`;
  return `<div style="position:relative;width:100%;height:100%;font-family:Tajawal,Cairo,sans-serif;color:#0f172a;direction:rtl;padding:${U(7)};box-sizing:border-box">
  <div style="position:absolute;inset:${U(4)};border:${U(.9)} solid #14485a;border-radius:${U(2)}"></div><div style="position:absolute;inset:${U(5.4)};border:${U(.3)} solid #c9a227;border-radius:${U(1.5)}"></div>
  <div style="position:relative;margin:${U(1.5)} ${U(1.5)} 0;height:${U(30)};border-radius:${U(2)} ${U(2)} ${U(9)} ${U(9)};background:linear-gradient(180deg,#0e3442,#164c5c 70%,#1a5868);overflow:hidden;box-shadow:0 ${U(1)} ${U(3)} rgba(0,0,0,.25)">
    <div style="position:absolute;top:0;left:0;right:0;height:${U(1.6)};background:linear-gradient(90deg,#1aa79c,#4fbf8f,#2b8fb3)"></div>
    <div style="position:absolute;right:${U(7)};top:${U(3.6)};color:#fff;font-weight:800;font-size:${U(3.05)};line-height:1.42;text-align:center">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(ACT_INFO.region)}<br>إدارة النشاط الطلابي — قطاع الجنوب<br><span style="color:#fde68a">${esc(sch)}</span><br>العام الدراسي ${ar(ACT_INFO.year)}هـ</div>
    ${api.moeLogo ? `<img src="${api.moeLogo}" style="position:absolute;left:50%;top:${U(5.5)};transform:translateX(-50%);height:${U(19)};filter:brightness(0) invert(1)">` : ""}
    ${api.logo ? `<img src="${api.logo}" style="position:absolute;left:${U(9)};top:${U(5)};height:${U(19)};width:${U(19)};border-radius:50%;border:${U(.7)} solid #fde68a;background:#fff">` : ""}
  </div>
  <div style="text-align:center;margin-top:${U(7)}"><div style="display:inline-block;font-size:${U(6)};font-weight:900;color:#0b2d5c;border-bottom:${U(.7)} solid #c9a227;padding:0 ${U(4)} ${U(1)}">قرار تكليف بحصة النشاط الطلابي</div>
    <div style="font-size:${U(3.4)};font-weight:800;color:#14596b;margin-top:${U(1.6)}">الفصل الدراسي ${ACT_INFO.term} — ${ar(ACT_INFO.year)}هـ${t.no ? ` &nbsp;•&nbsp; رقم القرار: ${ar(t.no)}` : ""}${tkDate(t) ? ` &nbsp;•&nbsp; التاريخ: ${hij(tkDate(t))}` : ""}</div></div>
  <div style="display:flex;justify-content:space-between;margin:${U(7)} ${U(6)} 0;font-size:${U(4)};font-weight:900"><span>المكرم المعلم / <span style="color:#0b2d5c;border-bottom:${U(.3)} dotted #64748b;padding:0 ${U(2)}">${esc(name || "........................................")}</span></span><span>الموقر</span></div>
  <div style="margin:${U(5)} ${U(6)} 0;font-size:${U(3.7)};font-weight:800">السلام عليكم ورحمة الله وبركاته، تحية طيبة وبعد ،،،</div>
  <div style="margin:${U(4)} ${U(6)} 0;font-size:${U(3.55)};font-weight:700;line-height:2.05;text-align:justify">${esc(BODY)}${cls.length ? ` <b style="color:#0b2d5c">(${esc(cls.join("، "))})</b>` : ""} ،،،</div>
  ${rows.length ? `<table style="margin:${U(4)} ${U(6)} 0;width:calc(100% - ${U(12)});border-collapse:collapse;font-size:${U(3)}"><tr><td colspan="2" style="background:#14596b;color:#fff;font-weight:900;text-align:center;padding:${U(1.4)};border-radius:${U(1)} ${U(1)} 0 0">بيان التكليف</td></tr>${rows.map(([a, b]) => `<tr><td style="width:${U(36)};background:#e6f1f4;color:#0b3a4a;font-weight:900;padding:${U(1.5)} ${U(2)};border:${U(.25)} solid #b8cfd7">${a}</td><td style="padding:${U(1.5)} ${U(2.5)};border:${U(.25)} solid #b8cfd7;font-weight:700;line-height:1.7">${esc(b)}</td></tr>`).join("")}</table>` : ""}
  <div style="text-align:center;margin-top:${U(5)};font-size:${U(3.9)};font-weight:900;color:#0b2d5c">جهدكم محلُّ التقدير … والمتميّز يستحق التكريم</div>
  <div style="position:absolute;left:${U(12)};right:${U(12)};bottom:${ackOn ? U(36) : U(18)};display:grid;grid-template-columns:1fr ${U(30)} 1fr;align-items:start;text-align:center;font-size:${U(3.4)};font-weight:900">
    <div>رائد النشاط<br><span style="color:#0b2d5c">${esc(cfg.lead || ACT_INFO.lead)}</span>${sigImg(cfg.leadSig, 13)}</div>
    <div>${cfg.stamp ? `<img src="${cfg.stamp}" alt="الختم" style="width:${U(36)};max-height:${U(30)};object-fit:contain;margin:${U(-4)} auto 0;display:block;opacity:.95">` : `<div style="width:${U(25)};height:${U(25)};margin:auto;border-radius:50%;border:${U(.5)} dashed #94a3b8;display:grid;place-items:center;color:#94a3b8;font-size:${U(3)}">الختم</div>`}</div>
    <div>مدير المدرسة<br><span style="color:#0b2d5c">${esc(cfg.principal || ACT_INFO.principal)}</span>${sigImg(cfg.useMgr !== false ? cfg.mgrSig : "", 13)}</div></div>
  ${ackOn ? `<div style="position:absolute;left:${U(12)};right:${U(12)};bottom:${U(13)};border:${U(.3)} solid ${tsg.img ? "#86c5a4" : "#cfe0e6"};border-radius:${U(1.5)};padding:${U(1.6)} ${U(3)};display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:${U(3)};align-items:center;min-height:${U(15)};font-size:${U(3)};font-weight:800;background:${tsg.img ? "#f0fdf4" : "#f6fafb"}"><span>تبلّغت بالقرار — المعلم: <span style="color:#0b2d5c">${esc(name || "")}</span></span><span style="display:flex;align-items:center;gap:${U(1.5)}">التوقيع: ${tsg.img ? `<img src="${tsg.img}" style="height:${U(11)};max-width:${U(34)};object-fit:contain">` : "..................."}</span><span>التاريخ: ${tsg.at ? hij(new Date(tsg.at)) : `....../....../${ar(ACT_INFO.year)}هـ`}</span></div>` : ""}
  <div style="position:absolute;left:${U(9)};right:${U(9)};bottom:${U(7)};display:flex;justify-content:space-between;font-size:${U(2.4)};font-weight:700;color:#64748b;border-top:${U(.3)} solid #14596b;padding-top:${U(1)}"><span>${esc(ACT_INFO.dept)}</span><span>${esc(api.school || "")}</span></div>
</div>`;
};

// يُفتح نافذة الطباعة فوراً عند الضغط (قبل أي انتظار) حتى لا يحجبها المتصفح، ثم تُكتب فيها القرارات
export const tkWin = () => { const w = window.open("", "_blank"); if (w) { try { w.document.write('<html dir="rtl"><body style="font-family:Tajawal,sans-serif;display:grid;place-items:center;height:90vh;color:#0b3a4a;font-size:20px;font-weight:800">⏳ جارٍ تجهيز القرارات…</body></html>'); } catch {} } return w; };
export function printTk(api, cfg, list, w0) {
  const pages = list.flatMap(t => arr(t.names).map(n => `<section class="pg">${paperHtml(api, cfg, t, n, "mm")}</section>`)).join("");
  const html = `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>قرارات التكليف بحصة النشاط الطلابي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet"><base href="${location.origin}/">
  <style>@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;background:#e5e7eb;-webkit-print-color-adjust:exact;print-color-adjust:exact}.bar{position:sticky;top:0;z-index:9;background:#0b3a4a;color:#fff;padding:10px;text-align:center;font-family:Tajawal,sans-serif;font-weight:800}.bar button{font-family:inherit;font-weight:900;border:none;border-radius:10px;padding:8px 22px;background:#c9a227;color:#3b2a00;cursor:pointer;margin-right:10px}.pg{width:210mm;height:297mm;margin:6mm auto;background:#fff;page-break-after:always;overflow:hidden;box-shadow:0 4mm 10mm rgba(0,0,0,.15)}@media print{.bar{display:none}body{background:#fff}.pg{margin:0;box-shadow:none}}</style></head>
  <body><div class="bar">قرارات التكليف (${ar(list.reduce((a, t) => a + arr(t.names).length, 0))}) <button onclick="print()">🖨 طباعة</button><span style="font-size:12px;opacity:.85;margin-right:8px">أو «⬇️ تنزيل PDF» أسفل الصفحة</span></div>${pages}<script>(async()=>{try{await document.fonts.ready}catch(e){}await Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));setTimeout(()=>{try{print()}catch(e){}},500)})()</script></body></html>`;
  const out = api.wrapPrint ? api.wrapPrint(html) : html;
  const w = w0 && !w0.closed ? w0 : window.open("", "_blank"); if (!w) { alert("المتصفح منع فتح نافذة الطباعة — اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة"); return; } w.document.open(); w.document.write(out); w.document.close();
}

// تصغير صورة الختم/التوقيع قبل الحفظ (أقصى عرض ٥٠٠ بكسل، PNG يحافظ على الشفافية)
const tkImg = (f, mx = 500) => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const k = Math.min(1, mx / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/png")); }; im.src = r.result; }; r.readAsDataURL(f); });
// رابط مباشر للمعلم: يدخل برقم هويته فيرى قرار تكليفه وبطاقات النشاط الخاصة به ويوقّع عليها
export const TK_LINK = () => `${location.origin}/#teacher:actmy`;
export function TkLink({ style }) { const [cp, setCp] = useState(false); const u = TK_LINK(); const msg = `السلام عليكم ورحمة الله\nنأمل الاطلاع على قرار تكليفكم في النشاط الطلابي وما يخصكم في خطة النشاط وبطاقات تنفيذ النشاط والتوقيع عليها — بالدخول برقم الهوية من الرابط:\n${u}`;
  return <div style={{ border: "1.5px solid #bae6fd", background: "#f0f9ff", borderRadius: 14, padding: "10px 12px", margin: "0 0 10px", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", ...style }}>
    <b style={{ color: "#0b3a4a" }}>🔗 رابط توقيع المعلمين</b><code dir="ltr" style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 8px", fontSize: 12.5, flex: "1 1 200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u}</code>
    <button style={{ fontFamily: "inherit", cursor: "pointer", borderRadius: 12, padding: "8px 14px", fontWeight: 900, fontSize: 13, border: "1.5px solid #cbd5e1", background: "#fff", color: "#0b3a4a" }} onClick={() => { try { navigator.clipboard.writeText(msg); setCp(true); setTimeout(() => setCp(false), 1800); } catch { prompt("انسخ الرسالة:", msg); } }}>{cp ? "✅ نُسخت" : "📋 نسخ الرسالة"}</button>
    <a style={{ ...{ fontFamily: "inherit", cursor: "pointer", borderRadius: 12, padding: "8px 14px", fontWeight: 900, fontSize: 13, border: "1.5px solid #cbd5e1", background: "#fff", color: "#0b3a4a" }, textDecoration: "none", background: "#16a34a", borderColor: "#16a34a", color: "#fff" }} href={`https://wa.me/?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">🟢 واتساب</a>
    <small style={{ width: "100%", color: "#475569", fontWeight: 700 }}>يدخل المعلم برقم هويته فيرى في صفحة واحدة: قرار تكليفه، وما يخصه من خطة النشاط وملفاته، وبطاقات النشاط المسجّلة باسمه — ويوقّع عليها — ويصلك إشعار بكل توقيع.</small></div>; }
export function ActAssign({ api, canEdit = true, lead, principal }) {
  const [staff, setStaff] = useState([]); const [classes, setClasses] = useState([]); const [list, setList] = useState(null);
  const [cfg, setCfg] = useState({}); const [t, setT] = useState(blank()); const [pick, setPick] = useState(""); const [pad, setPad] = useState(false); const [msg, setMsg] = useState(""); const [pv, setPv] = useState(0);
  useEffect(() => { (async () => {
    const [st, cl, L, c, mg, SG] = await Promise.all([api.loadStaff ? api.loadStaff().catch(() => []) : [], api.classes ? api.classes().catch(() => []) : [], api.maGet(N.TK), api.maGet(N.CFG), api.mgrSig ? api.mgrSig().catch(() => "") : "", api.maGet(N.SIG)]);
    setStaff(arr(st)); setClasses(arr(cl)); setList(Object.values(obj(L)).map(x => ({ ...x, sg: obj(obj(SG)[x.id]) })).sort((a, b) => (b.at || 0) - (a.at || 0))); const g = obj(api.signs ? await api.signs().catch(() => null) : null); const C0 = obj(c); const R = obj(g.raw); gUse.current = !C0.stamp && !!(R.stamp || g.stamp); setCfg({ lead: lead || ACT_INFO.lead, principal: principal || ACT_INFO.principal, ...C0, leadSig: C0.leadSig || R.lead || g.lead || "", stamp: C0.stamp || R.stamp || g.stamp || "", ...(C0.stamp || R.rot == null ? {} : { stampRot: R.rot }), mgrSig: mg || R.mgr || g.mgr || "" });
  })(); }, []);
  // نسخ مفرّغة من الخلفية للعرض والطباعة (الأصل يبقى محفوظاً كما رُفع)
  const gUse = React.useRef(false); const rotSt = r => { saveCfg({ stampRot: r }); if (gUse.current) api.maPut("school-actdocs-cfg/stampRot", r); };
  const [vis, setVis] = useState({}); useEffect(() => { const icl = api.clean || (x => Promise.resolve(x)); let a = true; Promise.all([icl(cfg.leadSig || ""), icl(cfg.stamp || "", { deskew: 1, rot: cfg.stampRot }), icl(cfg.mgrSig || "")]).then(([l, st, m]) => a && setVis({ leadSig: l, stamp: st, mgrSig: m })); return () => { a = false; }; }, [cfg.leadSig, cfg.stamp, cfg.stampRot, cfg.mgrSig]);
  const cfgV = { ...cfg, ...Object.fromEntries(Object.entries(vis).filter(([, v]) => v)) };
  const flash = x => { setMsg(x); setTimeout(() => setMsg(""), 2000); };
  // ✍️ جلب تواقيع المعلمين المحفوظة في الموقع ووضعها في قرارات التكليف بتاريخ يُختار (يظهر هجرياً أسفل القرار)
  const [sgD, setSgD] = useState("2026-09-02"); const [sgAll, setSgAll] = useState(true); const [sgBusy, setSgBusy] = useState(false);
  const pullSigs = async () => { if (!api.tSigs) { alert("غير متاح"); return; } const L = arr(list); if (!L.length) return; setSgBusy(true);
    try { const S = await api.tSigs(); const tok = s => String(s || "").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ|أ\/)\s*/, "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim().split(/\s+/).filter(Boolean);
      const find = n => { const a = tok(n); if (!a.length) return null; const ex = S.filter(x => normN(x.n) === normN(n)); if (ex.length) return ex[0]; const c = S.filter(x => { const b = tok(x.n); return b.length >= 2 && b[0] === a[0] && b[b.length - 1] === a[a.length - 1]; }); return c.length === 1 ? c[0] : null; };
      const at = +new Date(sgD + "T09:00:00"); let put = 0, re = 0; const miss = new Set(); const upd = {};
      for (const x of L) for (const n of arr(x.names)) { const k = tidOf(n); const g0 = obj(obj(x.sg)[k]);
        if (g0.img) { if (sgAll && g0.at !== at) { const g = { ...g0, at }; if (await api.maPut(`${N.SIG}/${x.id}/${k}`, g) !== false) { (upd[x.id] = upd[x.id] || {})[k] = g; re++; } } continue; }
        const f = find(n); if (!f) { miss.add(n); continue; } const g = { img: f.img, at, n, src: "site" }; if (await api.maPut(`${N.SIG}/${x.id}/${k}`, g) !== false) { (upd[x.id] = upd[x.id] || {})[k] = g; put++; } }
      setList(L2 => arr(L2).map(x => upd[x.id] ? { ...x, sg: { ...obj(x.sg), ...upd[x.id] } } : x)); if (t.id && upd[t.id]) setT(o => ({ ...o, sg: { ...obj(o.sg), ...upd[t.id] } }));
      alert(`✅ وُضع توقيع ${put} معلم من تواقيعهم المحفوظة في الموقع${re ? ` • وعُدّل تاريخ ${re} توقيع سابق` : ""}\nالتاريخ أسفل القرار: ${hij(new Date(at))}${miss.size ? `\n\n⚠️ لم يُعثر على توقيع محفوظ لـ ${miss.size}: ${[...miss].join("، ")}\n(يوقّعون من رابط توقيع المعلمين)` : ""}`); }
    finally { setSgBusy(false); } };
  const [bd, setBd] = useState(""); const bdV = bd; const [allP, setAllP] = useState(false); const [bRe, setBRe] = useState(true); const [bBusy, setBBusy] = useState(false);
  // تغيير تاريخ جميع القرارات دفعة واحدة + إعادة طلب توقيع المعلمين وإشعارهم
  const bulkDate = async (bd0) => { const bd = typeof bd0 === "string" ? bd0 : bdV; const L = arr(list); if (!bd || !L.length) return; if (bd > tdy()) { alert("لا يمكن اختيار تاريخ مستقبلي"); return; }
    if (!window.confirm(`تغيير تاريخ ${L.length} قرار تكليف إلى ${hij(new Date(bd + "T12:00:00"))}${bRe ? "\nوسيُطلب من جميع المعلمين التوقيع من جديد ويصلهم إشعار." : ""}؟`)) return;
    setBBusy(true); let ok = 0; const nm = new Set();
    for (const x of L) { const { sg, ...rec } = x; const r = await api.maPut(`${N.TK}/${x.id}`, { ...rec, dd: bd, upd: Date.now() }); if (r === false) continue; ok++;
      if (bRe) { await api.maPut(`${N.SIG}/${x.id}`, null); arr(x.names).forEach(n => nm.add(n)); } }
    setList(L2 => arr(L2).map(x => ({ ...x, dd: bd, ...(bRe ? { sg: {} } : {}) }))); if (t.id) setT(o => ({ ...o, dd: bd, ...(bRe ? { sg: {} } : {}) }));
    if (bRe && nm.size && api.push) { try { await api.push({ to: { names: [...nm] }, title: "✍️ قرار تكليفك في النشاط الطلابي", body: `صدر قرار التكليف بتاريخ ${hij(new Date(bd + "T12:00:00"))} — نأمل الاطلاع والتوقيع بالعلم من «مهامي في النشاط الطلابي».`, url: "/#teacher:actmy", tag: "act-sig-rem" }); } catch {} }
    setBBusy(false); flash(`✅ حُدّث تاريخ ${ok} قرار${bRe ? ` وأُرسل لـ ${nm.size} معلم للتوقيع` : ""}`); };
  const set = (k, v) => setT(o => ({ ...o, [k]: v }));
  const tog = (k, v) => setT(o => ({ ...o, [k]: arr(o[k]).includes(v) ? arr(o[k]).filter(x => x !== v) : [...arr(o[k]), v] }));
  const addName = n => { n = (n || "").trim(); if (n && !t.names.includes(n)) set("names", [...t.names, n]); setPick(""); };
  const save = async () => { if (!t.names.length) { alert("اختر اسم المعلم أولاً"); return null; } const no = t.no || (Math.max(0, ...arr(list).map(x => +x.no || 0)) + 1);
    const x = { ...t, id: t.id || "t" + Date.now().toString(36), no, at: t.at || Date.now(), upd: Date.now() };
    const { sg, ...rec } = x; const ok = await api.maPut(`${N.TK}/${x.id}`, rec); if (ok === false) { flash("⚠️ تعذّر الحفظ"); return null; }
    setList(L => [x, ...arr(L).filter(y => y.id !== x.id)]); setT(x); flash("✅ حُفظ القرار"); return x; };
  const del = async x => { if (!window.confirm(`حذف قرار تكليف «${x.names.join("، ")}»؟`)) return; await api.maPut(`${N.TK}/${x.id}`, null); setList(L => L.filter(y => y.id !== x.id)); if (t.id === x.id) setT(blank()); };
  const saveCfg = async c => { const n = { ...cfg, ...c }; setCfg(n); const { mgrSig, ...keep } = n; await api.maPut(N.CFG, keep); };
  const SigPad = api.SigPad;
  const prevName = t.names[pv] || t.names[0] || "";
  const html = useMemo(() => paperHtml(api, cfgV, t, prevName, "cqw"), [t, cfg, vis, prevName]);
  if (!list) return <div style={{ padding: 30, textAlign: "center", fontWeight: 900, color: "#64748b" }}>⏳ جارٍ التحميل…</div>;
  return <div className="tk"><style>{CSS}</style>
    <div className="tk-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>📝</span><div style={{ flex: 1 }}><h2>قرارات التكليف بحصة النشاط الطلابي</h2><small>بنموذج المدرسة المعتمد • اختيار المعلم والفصول والمناسبات والفترات من بيانات الموقع • طباعة فردية أو جماعية</small></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><span style={{ background: "rgba(255,255,255,.14)", borderRadius: 14, padding: "8px 14px", fontWeight: 900 }}>{ar(list.length)} قرار • {ar(list.reduce((a, x) => a + arr(x.names).length, 0))} معلم</span>{list.length > 0 && <button className="tk-b g" onClick={() => printTk(api, cfgV, list)}>🖨 طباعة كل القرارات</button>}</div></div></div>
    <div className="tk-grid">
      <div style={{ display: "grid", gap: 12 }}>
        <div className="tk-card"><div className="tk-h"><i>١</i>المعلم / المعلمون المكلفون</div>
          <div className="tk-row"><select className="tk-sel" style={{ flex: 1, minWidth: 220 }} value="" disabled={!canEdit} onChange={e => addName(e.target.value)}><option value="">— اختر من قائمة معلمي المدرسة ({ar(staff.length)}) —</option>{staff.filter(n => !t.names.includes(n)).map(n => <option key={n} value={n}>{n}</option>)}</select></div>
          <div className="tk-row"><input className="tk-sel" style={{ flex: 1 }} list="tk-staff" value={pick} disabled={!canEdit} onChange={e => setPick(e.target.value)} onKeyDown={e => e.key === "Enter" && addName(pick)} placeholder="أو اكتب الاسم…" /><datalist id="tk-staff">{staff.map(n => <option key={n} value={n} />)}</datalist><button className="tk-b" disabled={!canEdit} onClick={() => addName(pick)}>➕ إضافة</button></div>
          {canEdit && staff.length > 0 && <div className="tk-row" style={{ gap: 6 }}><button className="tk-b d" onClick={() => setAllP(v => !v)}>👥 {allP ? "إخفاء قائمة المعلمين" : "تحديد من جميع المعلمين"}</button>{allP && <><button className="tk-b" onClick={() => set("names", [...new Set([...t.names, ...staff])])}>☑ تحديد الكل ({ar(staff.length)})</button><button className="tk-b" onClick={() => { set("names", []); setPv(0); }}>☐ إلغاء الكل</button></>}<small style={{ color: "#64748b", fontWeight: 800 }}>المحدد: {ar(t.names.length)}</small></div>}
          {allP && canEdit && <div className="tk-chips" style={{ maxHeight: 260, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 12, padding: 8, background: "#f8fafc" }}>{staff.map(n => { const on = t.names.includes(n); return <button key={n} className={`tk-chip ${on ? "on" : ""}`} onClick={() => { set("names", on ? t.names.filter(x => x !== n) : [...t.names, n]); setPv(0); }}>{on ? "✓ " : ""}{n}</button>; })}</div>}
          {t.names.length > 0 && <div className="tk-chips">{t.names.map((n, i) => <span key={n} className="tk-name" style={{ outline: i === pv ? "2px solid #c9a227" : "none", cursor: "pointer" }} onClick={() => setPv(i)}>{n}<button onClick={e => { e.stopPropagation(); set("names", t.names.filter(x => x !== n)); setPv(0); }}>✕</button></span>)}</div>}
          {t.names.length > 1 && <small style={{ color: "#64748b", fontWeight: 700 }}>يُطبع قرار مستقل لكل معلم بالبيانات نفسها — اضغط الاسم لمعاينة قراره</small>}
        </div>
        <div className="tk-card"><div className="tk-h"><i>٢</i>الفصول المسندة</div>
          <div className="tk-chips">{[1, 2, 3].map(l => { const L = classes.filter(c => String(c.ck).startsWith(l + "-")); if (!L.length) return null; const all = L.every(c => t.cls.includes(c.ck)); return <button key={l} className={`tk-chip g ${all ? "on" : ""}`} disabled={!canEdit} onClick={() => set("cls", all ? t.cls.filter(k => !L.some(c => c.ck === k)) : [...new Set([...t.cls, ...L.map(c => c.ck)])])}>كل {L[0].lv}</button>; })}</div>
          <div className="tk-chips">{classes.map(c => <button key={c.ck} className={`tk-chip ${t.cls.includes(c.ck) ? "on" : ""}`} disabled={!canEdit} onClick={() => tog("cls", c.ck)}>{c.n}</button>)}{!classes.length && <small style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد فصول في كشوف الموقع</small>}</div>
        </div>
        <div className="tk-card"><div className="tk-h"><i>٣</i>حصة النشاط الطلابي (اليوم والحصة)</div>
          <label className="tk-row" style={{ fontWeight: 900, fontSize: 13 }}>📅 تاريخ القرار<input type="date" className="tk-sel" style={{ width: 170 }} max={tdy()} value={t.dd || (t.at ? new Date(t.at).toISOString().slice(0, 10) : tdy())} disabled={!canEdit} onChange={e => set("dd", e.target.value)} /><small style={{ color: "#64748b", fontWeight: 700 }}>{hij(t.dd ? new Date(t.dd + "T12:00:00") : t.at ? new Date(t.at) : new Date())} — يمكن اختيار تاريخ سابق، ويظهر في القرار المطبوع وعند المعلم{t.names.length > 1 ? ` • يُثبَّت لجميع المعلمين المحددين (${ar(t.names.length)})` : ""}</small>{canEdit && arr(list).length > 0 && <button type="button" className="tk-b g" style={{ padding: "5px 10px", fontSize: 12 }} onClick={e => { e.preventDefault(); bulkDate(t.dd || tdy()); }}>📌 تثبيت هذا التاريخ لكل القرارات المحفوظة</button>}</label>
          <label className="tk-row" style={{ fontWeight: 900, fontSize: 13 }}>يبدأ التكليف من<input type="date" className="tk-sel" style={{ width: 170 }} value={t.from || ""} disabled={!canEdit} onChange={e => set("from", e.target.value)} /><small style={{ color: "#64748b", fontWeight: 700 }}>{t.from ? hij(new Date(t.from + "T12:00:00")) : ""} — تُطلب التقارير من هذا التاريخ فقط</small></label>
          {t.slots.map((s, i) => <div key={i} className="tk-row"><select className="tk-sel" style={{ width: 120 }} value={s.d ?? ""} disabled={!canEdit} onChange={e => set("slots", t.slots.map((x, j) => j === i ? { ...x, d: +e.target.value } : x))}>{DAYS.map((d, k) => <option key={k} value={k}>{d}</option>)}</select>
            <select className="tk-sel" style={{ width: 130 }} value={s.p ?? ""} disabled={!canEdit} onChange={e => set("slots", t.slots.map((x, j) => j === i ? { ...x, p: +e.target.value } : x))}>{PERIODS.map((d, k) => <option key={k} value={k}>الحصة {d}</option>)}</select>
            <select className="tk-sel" style={{ flex: 1, minWidth: 130 }} value={s.c || ""} disabled={!canEdit} onChange={e => set("slots", t.slots.map((x, j) => j === i ? { ...x, c: e.target.value } : x))}><option value="">— الفصل (اختياري) —</option>{classes.map(c => <option key={c.ck} value={c.ck}>{c.n}</option>)}</select>
            <button className="tk-b r" disabled={!canEdit} onClick={() => set("slots", t.slots.filter((_, j) => j !== i))}>✕</button></div>)}
          <button className="tk-b" style={{ justifySelf: "start" }} disabled={!canEdit} onClick={() => set("slots", [...t.slots, { d: 0, p: 5 }])}>➕ إضافة حصة نشاط</button>
        </div>
        <div className="tk-card"><div className="tk-h"><i>٤</i>برامج الأيام والمناسبات الوطنية والعالمية</div>
          <div className="tk-chips">{OCC_LIST.map((o, i) => <button key={i} className={`tk-chip ${t.occ.includes(i) ? "on" : ""}`} disabled={!canEdit} onClick={() => tog("occ", i)}>{o.t} <small style={{ opacity: .75 }}>({ar(o.h)})</small></button>)}</div>
          <div className="tk-h" style={{ marginTop: 4 }}><i>٥</i>الفترات اللاصفية (اختياري)</div>
          <div className="tk-chips">{Object.entries(LSP_PER).map(([k, v]) => <button key={k} className={`tk-chip ${t.lsp.includes(k) ? "on" : ""}`} disabled={!canEdit} onClick={() => tog("lsp", k)}>{v}</button>)}</div>
          <label style={{ display: "grid", gap: 4, fontWeight: 900, fontSize: 12.5, color: "#334155" }}>مهام إضافية (اختياري)<textarea className="tk-sel" style={{ minHeight: 56 }} disabled={!canEdit} value={t.extra} onChange={e => set("extra", e.target.value)} placeholder="مثال: الإشراف على النادي الثقافي، تنفيذ مسابقة القراءة…" /></label>
          <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, fontSize: 13 }}><input type="checkbox" checked={!!t.ack} disabled={!canEdit} onChange={e => set("ack", e.target.checked)} /> إضافة خانة «تبلّغت بالقرار» لتوقيع المعلم <small style={{ color: "#64748b" }}>(تظهر تلقائياً بتوقيعه متى وقّع من بوابته)</small></label>
        </div>
        <div className="tk-card"><div className="tk-h"><i>٦</i>التوقيعات</div>
          <div className="tk-row"><b style={{ minWidth: 110 }}>رائد النشاط</b><input className="tk-sel" style={{ flex: 1 }} value={cfg.lead || ""} disabled={!canEdit} onChange={e => setCfg(c => ({ ...c, lead: e.target.value }))} onBlur={() => saveCfg({})} /></div>
          <div className="tk-sig">{cfg.leadSig ? <img src={vis.leadSig || cfg.leadSig} alt="" /> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد توقيع محفوظ لرائد النشاط</small>}<span style={{ marginRight: "auto", display: "flex", gap: 6 }}>{SigPad && canEdit && <button className="tk-b" onClick={() => setPad(true)}>✍️ {cfg.leadSig ? "تغيير" : "إضافة"} التوقيع</button>}{cfg.leadSig && canEdit && <button className="tk-b r" onClick={() => saveCfg({ leadSig: "" })}>حذف</button>}</span></div>
          <div className="tk-row"><b style={{ minWidth: 110 }}>مدير المدرسة</b><input className="tk-sel" style={{ flex: 1 }} value={cfg.principal || ""} disabled={!canEdit} onChange={e => setCfg(c => ({ ...c, principal: e.target.value }))} onBlur={() => saveCfg({})} /></div>
          <div className="tk-sig">{cfg.mgrSig ? <img src={vis.mgrSig || cfg.mgrSig} alt="" /> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>توقيع المدير غير محفوظ في الموقع بعد</small>}{cfg.mgrSig && <label style={{ marginRight: "auto", display: "flex", gap: 6, alignItems: "center", fontWeight: 800, fontSize: 12.5 }}><input type="checkbox" checked={cfg.useMgr !== false} onChange={e => saveCfg({ useMgr: e.target.checked })} /> إظهار توقيع المدير المحفوظ</label>}</div>
          <div className="tk-row"><b style={{ minWidth: 110 }}>ختم المدرسة</b></div>
          <div className="tk-sig">{cfg.stamp ? <img src={vis.stamp || cfg.stamp} alt="" style={{ height: 70, background: "repeating-conic-gradient(#eef2f6 0 25%,#fff 0 50%) 0 0/12px 12px", borderRadius: 8, padding: 4 }} /> : <small style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد ختم محفوظ — ارفع صورة الختم (PNG بخلفية شفافة أفضل)</small>}{canEdit && <span style={{ marginRight: "auto", display: "flex", gap: 6 }}><label className="tk-b" style={{ cursor: "pointer" }}>🏷️ {cfg.stamp ? "تغيير" : "رفع"} الختم<input type="file" accept="image/*" style={{ display: "none" }} onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; tkImg(f, 1100).then(d => saveCfg({ stamp: d, stampRot: 0 })).catch(() => alert("تعذّر قراءة الصورة")); }} /></label>{cfg.stamp && <><button className="tk-b" title="تدوير ٩٠° عكس الساعة" onClick={() => rotSt(((+cfg.stampRot || 0) + 270) % 360)}>↺</button><button className="tk-b" title="تدوير ٩٠° مع الساعة" onClick={() => rotSt(((+cfg.stampRot || 0) + 90) % 360)}>↻</button><button className="tk-b" title="قلب ١٨٠°" onClick={() => rotSt(((+cfg.stampRot || 0) + 180) % 360)}>⇅</button><button className="tk-b r" onClick={() => saveCfg({ stamp: "", stampRot: 0 })}>حذف</button></>}</span>}</div>
          <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>✨ تُفرَّغ خلفية التوقيع والختم تلقائياً ويُعدَّل الميل البسيط للختم. إن ظهر الختم مقلوباً أو جانبياً استخدم ↺ ↻ ⇅. • 🔒 يظهران في القرارات المطبوعة وملفات PDF فقط.</div>
        </div>
        {canEdit && <div className="tk-row"><button className="tk-b d" onClick={save}>💾 حفظ القرار</button><button className="tk-b g" onClick={async () => { const w = tkWin(); const x = await save(); if (x) printTk(api, cfgV, [x], w); else if (w) w.close(); }}>🖨 حفظ وطباعة</button><button className="tk-b" onClick={() => { setT(blank()); setPv(0); }}>➕ قرار جديد</button></div>}
      </div>
      <div className="tk-prev"><div style={{ fontWeight: 900, color: "#0b3a4a", marginBottom: 8, display: "flex", justifyContent: "space-between" }}><span>👁️ معاينة القرار</span>{prevName && <span style={{ color: "#64748b", fontSize: 13 }}>{prevName}</span>}</div><div className="tk-paper" dangerouslySetInnerHTML={{ __html: html }} /></div>
    </div>
    <div className="tk-card"><div className="tk-h"><i>📂</i>القرارات المحفوظة</div>
      {canEdit && arr(list).length > 0 && <div style={{ border: "1.5px dashed #c9a227", background: "#fffbeb", borderRadius: 14, padding: "10px 12px", margin: "4px 0 10px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <b style={{ color: "#0b3a4a" }}>🗓️ تغيير تاريخ جميع القرارات دفعة واحدة</b>
        <input type="date" className="tk-sel" max={tdy()} value={bd} onChange={e => setBd(e.target.value)} style={{ width: "auto" }} />
        {bd && <span style={{ color: "#64748b", fontSize: 13, fontWeight: 800 }}>{hij(new Date(bd + "T12:00:00"))}</span>}
        <label style={{ display: "flex", gap: 5, alignItems: "center", fontWeight: 800, fontSize: 13.5, cursor: "pointer" }}><input type="checkbox" checked={bRe} onChange={e => setBRe(e.target.checked)} />إرسالها للمعلمين للتوقيع من جديد</label>
        <button className="tk-b g" disabled={!bd || bBusy} onClick={() => bulkDate()}>{bBusy ? "⏳ جارٍ التحديث…" : `✅ تطبيق على ${arr(list).length} قرار`}</button></div>}
      {canEdit && arr(list).length > 0 && api.tSigs && <div style={{ border: "1.5px dashed #16a34a", background: "#f0fdf4", borderRadius: 14, padding: "10px 12px", margin: "0 0 10px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <b style={{ color: "#14532d" }}>✍️ جلب تواقيع المعلمين من الموقع</b>
        <label style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: 800, fontSize: 13.5 }}>تاريخ التوقيع<input type="date" className="tk-sel" style={{ width: "auto" }} value={sgD} onChange={e => setSgD(e.target.value)} /></label>
        {sgD && <span style={{ color: "#166534", fontSize: 13, fontWeight: 900 }}>{hij(new Date(sgD + "T09:00:00"))}</span>}
        <label style={{ display: "flex", gap: 5, alignItems: "center", fontWeight: 800, fontSize: 13, cursor: "pointer" }}><input type="checkbox" checked={sgAll} onChange={e => setSgAll(e.target.checked)} />توحيد التاريخ للتواقيع السابقة أيضاً</label>
        <button className="tk-b g" disabled={sgBusy || !sgD} onClick={pullSigs}>{sgBusy ? "⏳ جارٍ البحث عن التواقيع…" : "✍️ وضع التواقيع في القرارات"}</button>
        <small style={{ width: "100%", color: "#166534", fontWeight: 700 }}>يأخذ آخر توقيع لكل معلم من تواقيعه على التعاميم والمناوبة في الموقع، ويضعه في خانة «تبلّغت بالقرار» مع التاريخ الهجري.</small></div>}
      {canEdit && <TkLink />}
      <div className="tk-list">{list.map(x => <div key={x.id} className="tk-it"><span style={{ fontSize: 24 }}>📄</span><div style={{ flex: 1, minWidth: 200 }}><b>{x.names.join("، ")}</b><span style={{ display: "flex", gap: 5, flexWrap: "wrap", margin: "3px 0" }}>{x.names.map(n => obj(obj(x.sg)[tidOf(n)]).img ? <span key={n} style={{ fontSize: 11.5, fontWeight: 900, color: "#15803d", background: "#dcfce7", borderRadius: 8, padding: "1px 8px" }}>✍️ وقّع {x.names.length > 1 ? n.split(" ")[0] : "المعلم"} بالعلم</span> : <span key={n} style={{ fontSize: 11.5, fontWeight: 900, color: "#b45309", background: "#fef3c7", borderRadius: 8, padding: "1px 8px" }}>⏳ لم يوقّع {x.names.length > 1 ? n.split(" ")[0] : "المعلم"} بعد</span>)}</span><small>رقم {ar(x.no)} • {hij(tkDate(x))} • {arr(x.cls).length ? arr(x.cls).map(api.className || (y => y)).join("، ") : "بدون فصول"} • {ar(arr(x.occ).length)} مناسبات</small></div>
        <button className="tk-b" onClick={() => { setT({ ...blank(), ...x }); setPv(0); window.scrollTo({ top: 0, behavior: "smooth" }); }}>✏️ فتح</button><button className="tk-b g" onClick={() => printTk(api, cfgV, [x])}>🖨 طباعة</button>{canEdit && <button className="tk-b r" onClick={() => del(x)}>🗑</button>}</div>)}
        {!list.length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 14 }}>لا توجد قرارات محفوظة بعد — اختر المعلم واحفظ أول قرار</div>}</div></div>
    {pad && SigPad && <SigPad title="توقيع رائد النشاط" onCancel={() => setPad(false)} onDone={img => { setPad(false); saveCfg({ leadSig: img }); }} />}
    {msg && <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", background: "#0f172a", color: "#fff", borderRadius: 12, padding: "9px 18px", fontWeight: 900, zIndex: 10000 }}>{msg}</div>}
  </div>;
}
