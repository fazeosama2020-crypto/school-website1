// ══════════════════════════════════════════════════════════════════
// 📊 المدرسة في أرقام — إحصائية عامة للزوار (#stats) + طباعة A3
// أعداد الطلاب تُحسب مباشرة من كشوف الفصول (school-mroster) — أعداد فقط بلا أسماء
// أعداد الكادر تُعدَّل من صفحة الإدارة وتُحفظ في school-stats-cfg
// ══════════════════════════════════════════════════════════════════
import React, { useState, useEffect } from "react";

const CFG = "school-stats-cfg";
const DEF = { principal: 1, deputies: 2, counselors: 2, activity: 1, admins: 4, guards: 1, teachers: 27, ld: 1, ext: "لم تُقوَّم خارجياً بعد — والمدرسة تستعد للتقويم الخارجي", year: "" };
const STAFF = [["principal", "مدير المدرسة", "M12 3l8 4v2H4V7l8-4zM5 10h14v9H5z"], ["deputies", "وكلاء المدرسة", "M8 7a3 3 0 1 0 0 .1M16 7a3 3 0 1 0 0 .1M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"], ["counselors", "موجهون طلابيون", "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"], ["activity", "رائد النشاط", "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"], ["teachers", "معلمون", "M3 7l9-4 9 4-9 4-9-4zM7 9v5c0 2 2.5 3.5 5 3.5s5-1.5 5-3.5V9"], ["ld", "معلم صعوبات التعلم", "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"], ["admins", "إداريون", "M4 5h16v12H4zM8 21h8M12 17v4"], ["guards", "حارس المدرسة", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"]];
const ar = v => String(v ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const GN = { 1: "الأول المتوسط", 2: "الثاني المتوسط", 3: "الثالث المتوسط" };
const GC = { 1: ["#0e7490", "#22d3ee"], 2: ["#1d4ed8", "#60a5fa"], 3: ["#7c3aed", "#c4b5fd"] };

function build(ros, cfg) {
  const C = {}; Object.entries(obj(ros)).forEach(([ck, r]) => { const L = Array.isArray(r && r.students) ? r.students : Object.values(obj(r && r.students)); const n = L.filter(s => s && s.name && !s.nf).length; if (!n || !/^\d-\d+$/.test(ck)) return; const g = ck.split("-")[0]; (C[g] = C[g] || []).push({ ck, s: ck.split("-")[1], n }); });
  Object.values(C).forEach(L => L.sort((a, b) => +a.s - +b.s));
  const grades = Object.keys(C).sort().map(g => ({ g, L: C[g], n: C[g].reduce((a, x) => a + x.n, 0) }));
  const stu = grades.reduce((a, x) => a + x.n, 0), cls = grades.reduce((a, x) => a + x.L.length, 0);
  const s = { ...DEF, ...obj(cfg) }; const tch = (+s.teachers || 0) + (+s.ld || 0); const adm = ["principal", "deputies", "counselors", "activity", "admins", "guards"].reduce((a, k) => a + (+s[k] || 0), 0);
  return { grades, stu, cls, s, tch, adm, staff: tch + adm, ratio: tch ? stu / tch : 0, avg: cls ? stu / cls : 0 };
}

// القالب الموحد (الشاشة والطباعة)
function html(D, school, logo, a3) {
  const ic = p => `<svg viewBox="0 0 24 24" width="${a3 ? 34 : 26}" height="${a3 ? 34 : 26}" fill="none" stroke="#c9a227" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  const mx = Math.max(1, ...D.grades.flatMap(g => g.L.map(x => x.n)));
  return `<div class="ss${a3 ? " a3" : ""}">
  <header class="ss-hd"><div class="ss-org">${logo ? `<img src="${logo}" alt="">` : ""}<div><span>المملكة العربية السعودية — وزارة التعليم</span><span>الإدارة العامة للتعليم بمحافظة جدة</span><b>${school}</b></div></div>
    <div class="ss-tt"><small>${D.s.year ? `العام الدراسي ${ar(D.s.year)}` : "بطاقة تعريفية"}</small><h1>المدرسة في أرقام</h1></div></header>
  <section class="ss-kpi">${[["طالباً", D.stu, "M12 3l10 5-10 5L2 8zM6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"], ["فصلاً دراسياً", D.cls, "M3 4h18v12H3zM8 20h8M12 16v4"], ["معلماً", D.tch, "M3 7l9-4 9 4-9 4-9-4zM7 9v5c0 2 2.5 3.5 5 3.5s5-1.5 5-3.5V9"], ["من الكادر الإداري والمساند", D.adm, "M8 7a3 3 0 1 0 0 .1M16 7a3 3 0 1 0 0 .1M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"]].map(([l, v, p]) => `<div>${ic(p)}<b>${ar(v)}</b><span>${l}</span></div>`).join("")}</section>
  <h2>الطلاب حسب الصفوف والفصول</h2>
  <section class="ss-gr">${D.grades.map(g => `<div class="ss-g" style="--a:${(GC[g.g] || GC[1])[0]};--b:${(GC[g.g] || GC[1])[1]}"><div class="ss-gh"><b>الصف ${GN[g.g] || g.g}</b><span><em>${ar(g.n)}</em> طالباً في ${ar(g.L.length)} فصول</span></div>
    ${g.L.map(x => `<div class="ss-c"><span>فصل ${ar(x.s)}</span><i><u style="width:${Math.round(x.n / mx * 100)}%"></u></i><b>${ar(x.n)}</b></div>`).join("")}</div>`).join("")}</section>
  <h2>الهيئة التعليمية والإدارية</h2>
  <section class="ss-st">${STAFF.map(([k, l, p]) => `<div>${ic(p)}<b>${ar(+D.s[k] || 0)}</b><span>${l}</span></div>`).join("")}</section>
  <section class="ss-row">
    <div class="ss-in"><b>${ar((Math.round(D.avg * 10) / 10).toFixed(1).replace(/\.0$/, "").replace(".", "٫"))}</b><span>متوسط عدد الطلاب في الفصل</span></div>
    <div class="ss-in"><b>${ar((Math.round(D.ratio * 10) / 10).toFixed(1).replace(/\.0$/, "").replace(".", "٫"))}</b><span>طالباً لكل معلم</span></div>
    <div class="ss-in"><b>${ar(D.stu + D.staff)}</b><span>إجمالي مجتمع المدرسة</span></div>
    <div class="ss-ex"><span>التقويم الخارجي</span><b>${D.s.ext || "—"}</b></div>
  </section>
  <footer class="ss-ft"><span>معاً… لبيئة تعليمية متميزة</span><span>تُحدَّث أعداد الطلاب تلقائياً من كشوف الفصول</span></footer>
</div>`;
}
const CSS = `
.ss{--n:#0b2545;--g:#c9a227;font-family:'Tajawal','Cairo',sans-serif;color:#0f172a;background:#fbf8f0;border-radius:28px;overflow:hidden;box-shadow:0 30px 60px -40px #0b2545;direction:rtl}
.ss-hd{background:radial-gradient(60% 140% at 0% 0%,#c9a22733,transparent 60%),linear-gradient(135deg,#0b2545,#13315c 60%,#1e4b8f);color:#fff;padding:26px 30px 70px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
.ss-org{display:flex;gap:14px;align-items:center}.ss-org img{width:70px;height:70px;border-radius:18px;background:#fff;object-fit:contain;padding:4px}.ss-org div{display:grid;font-size:13px;font-weight:700;color:#dbe4f3;line-height:1.6}.ss-org b{color:#fff;font-size:18px;font-weight:900}
.ss-tt{text-align:left}.ss-tt small{color:#e9c95a;font-weight:800;font-size:13px}.ss-tt h1{margin:2px 0 0;font-size:40px;font-weight:900;line-height:1.1}
.ss-kpi{margin:-46px 24px 0;position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.ss-kpi>div{background:#fff;border-radius:22px;padding:16px 10px;text-align:center;box-shadow:0 18px 34px -26px #0b2545;border-top:4px solid var(--g);display:grid;justify-items:center;gap:2px}
.ss-kpi b{font-size:42px;font-weight:900;color:var(--n);line-height:1.1}.ss-kpi span{font-size:13.5px;font-weight:800;color:#475569}
.ss h2{margin:26px 26px 12px;font-size:20px;font-weight:900;color:var(--n);display:flex;gap:10px;align-items:center}.ss h2:before{content:"";width:8px;height:26px;border-radius:5px;background:var(--g)}
.ss-gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 24px}
.ss-g{background:#fff;border-radius:22px;padding:14px;display:grid;gap:8px;align-content:start;border:1px solid #efe7d2}
.ss-gh{display:grid;gap:2px;padding-bottom:6px;border-bottom:1px dashed #e7dcc0}.ss-gh b{font-size:16px;color:var(--a)}.ss-gh span{font-size:13px;font-weight:700;color:#475569}.ss-gh em{font-style:normal;font-size:26px;font-weight:900;color:var(--n)}
.ss-c{display:grid;grid-template-columns:52px minmax(0,1fr) 34px;gap:8px;align-items:center;font-size:13px;font-weight:800}.ss-c i{height:10px;border-radius:99px;background:#f1ecdf;overflow:hidden;display:flex}.ss-c u{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--b),var(--a))}.ss-c b{color:var(--n);text-align:center}
.ss-st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 24px}
.ss-st>div{background:#fff;border-radius:18px;padding:12px;display:grid;grid-template-columns:auto auto 1fr;gap:10px;align-items:center;border:1px solid #efe7d2}.ss-st b{font-size:28px;font-weight:900;color:var(--n)}.ss-st span{font-size:13.5px;font-weight:800;color:#334155;line-height:1.4}
.ss-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,1.6fr);gap:10px;margin:16px 24px 0}
.ss-in{background:var(--n);color:#fff;border-radius:18px;padding:12px;text-align:center;display:grid}.ss-in b{font-size:28px;font-weight:900;color:#e9c95a}.ss-in span{font-size:12.5px;font-weight:700;color:#dbe4f3}
.ss-ex{background:linear-gradient(135deg,#fff7e0,#fff);border:2px solid var(--g);border-radius:18px;padding:12px 16px;display:grid;align-content:center;gap:4px}.ss-ex span{font-size:12.5px;font-weight:900;color:#9a7412}.ss-ex b{font-size:15px;font-weight:900;color:var(--n);line-height:1.6}
.ss-ft{margin-top:22px;background:var(--n);color:#e9c95a;padding:12px 26px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-weight:800;font-size:13px}.ss-ft span:last-child{color:#cbd5e1;font-weight:600}
@media(max-width:820px){.ss-kpi,.ss-st{grid-template-columns:repeat(2,minmax(0,1fr))}.ss-gr{grid-template-columns:minmax(0,1fr)}.ss-row{grid-template-columns:repeat(3,minmax(0,1fr))}.ss-ex{grid-column:1/-1}.ss-tt{text-align:right}.ss-tt h1{font-size:30px}.ss-kpi b{font-size:32px}}
.ss.a3{border-radius:0;box-shadow:none;min-height:100%}.ss.a3 .ss-hd{padding:40px 46px 100px}.ss.a3 .ss-tt h1{font-size:64px}.ss.a3 .ss-org img{width:104px;height:104px}.ss.a3 .ss-org div{font-size:18px}.ss.a3 .ss-org b{font-size:26px}
.ss.a3 .ss-kpi{margin:-70px 38px 0;gap:18px}.ss.a3 .ss-kpi b{font-size:70px}.ss.a3 .ss-kpi span{font-size:19px}.ss.a3 h2{font-size:30px;margin:40px 40px 18px}.ss.a3 h2:before{height:36px}
.ss.a3 .ss-gr,.ss.a3 .ss-st{margin:0 38px;gap:18px}.ss.a3 .ss-g{padding:22px;gap:12px}.ss.a3 .ss-gh b{font-size:23px}.ss.a3 .ss-gh span{font-size:17px}.ss.a3 .ss-gh em{font-size:38px}.ss.a3 .ss-c{font-size:18px;grid-template-columns:76px minmax(0,1fr) 48px}.ss.a3 .ss-c i{height:14px}
.ss.a3 .ss-st>div{padding:18px}.ss.a3 .ss-st b{font-size:42px}.ss.a3 .ss-st span{font-size:18px}.ss.a3 .ss-row{margin:26px 38px 0;gap:18px}.ss.a3 .ss-in b{font-size:44px}.ss.a3 .ss-in span{font-size:17px}.ss.a3 .ss-ex b{font-size:21px}.ss.a3 .ss-ex span{font-size:17px}.ss.a3 .ss-ft{font-size:18px;padding:18px 40px;margin-top:40px}
`;
function printA3(D, school, logo) {
  const w = window.open("", "_blank"); if (!w) { alert("اسمح بالنوافذ المنبثقة للطباعة"); return; }
  w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${school} — المدرسة في أرقام</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A3 portrait;margin:0}html,body{margin:0;height:100%;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#fbf8f0}${CSS}.bar{position:fixed;top:12px;left:12px;z-index:9}@media print{.bar{display:none}}.pg{width:297mm;min-height:420mm;margin:0 auto;display:flex}.pg>.ss{flex:1;display:flex;flex-direction:column}.pg .ss-ft{margin-top:auto}</style></head><body><div class="bar"><button onclick="print()" style="background:#0b2545;color:#fde68a;border:0;border-radius:12px;padding:12px 18px;font:900 15px Tajawal,sans-serif;cursor:pointer">🖨️ طباعة A3 / حفظ PDF</button></div><div class="pg">${html(D, school, logo, true)}</div></body></html>`);
  w.document.close();
}

export function SchoolStats({ api, admin, onBack }) {
  const [ros, setRos] = useState(null); const [cfg, setCfg] = useState(null); const [ed, setEd] = useState(false); const [msg, setMsg] = useState("");
  useEffect(() => { Promise.all([api.maGet("school-mroster"), api.maGet(CFG)]).then(([r, c]) => { setRos(obj(r)); setCfg(obj(c)); }).catch(() => { setRos({}); setCfg({}); }); }, []);
  if (!ros || !cfg) return <div style={{ padding: 40, textAlign: "center", fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ تجهيز الإحصائية…</div>;
  const D = build(ros, cfg); const school = api.school || ""; const logo = api.moeLogo || "";
  const save = async (k, v) => { const n = { ...cfg, [k]: v }; setCfg(n); const ok = await api.maPut(`${CFG}/${k}`, v); setMsg(ok ? "✅ حُفظ" : "⚠️ تعذّر الحفظ"); setTimeout(() => setMsg(""), 1800); };
  const link = (() => { try { return `${location.origin}${location.pathname}#stats`; } catch { return "#stats"; } })();
  const bt = { border: "1px solid #cbd5e1", background: "#fff", borderRadius: 12, padding: "9px 14px", fontWeight: 900, cursor: "pointer", fontFamily: "inherit", fontSize: 14 };
  return <div dir="rtl" style={{ maxWidth: 1100, margin: "0 auto", padding: onBack ? "14px 10px 40px" : 0, display: "grid", gap: 12, fontFamily: "'Tajawal','Cairo',sans-serif" }}><style>{CSS}</style>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <button style={{ ...bt, background: "#0b2545", color: "#fde68a", borderColor: "#0b2545" }} onClick={() => printA3(D, school, logo)}>🖨️ طباعة A3 / PDF</button>
      {admin && <><button style={bt} onClick={() => setEd(!ed)}>✏️ {ed ? "إغلاق التعديل" : "تعديل أعداد الكادر"}</button><button style={bt} onClick={() => { try { navigator.clipboard.writeText(link); setMsg("📋 نُسخ رابط الإحصائية"); setTimeout(() => setMsg(""), 1800); } catch {} }}>🔗 نسخ رابط الزوار</button></>}
      {msg && <b style={{ color: msg[0] === "⚠" ? "#b91c1c" : "#15803d" }}>{msg}</b>}
      {onBack && <button style={{ ...bt, marginInlineStart: "auto" }} onClick={onBack}>🏠 الرئيسية</button>}
    </div>
    {admin && ed && <div style={{ background: "#fff", border: "2px solid #fde68a", borderRadius: 18, padding: 14, display: "grid", gap: 10 }}>
      <b>✏️ أعداد الكادر (أعداد الطلاب والفصول تُحسب تلقائياً من كشوف الفصول)</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 10 }}>{STAFF.map(([k, l]) => <label key={k} style={{ fontWeight: 800, fontSize: 13 }}>{l}<input type="number" min="0" defaultValue={D.s[k]} onBlur={e => { const v = Math.max(0, +e.target.value || 0); if (v !== +D.s[k]) save(k, v); }} style={{ display: "block", width: "100%", marginTop: 4, height: 40, borderRadius: 10, border: "1px solid #cbd5e1", textAlign: "center", fontFamily: "inherit", fontWeight: 900, fontSize: 16 }} /></label>)}</div>
      <label style={{ fontWeight: 800, fontSize: 13 }}>التقويم الخارجي<input defaultValue={D.s.ext} onBlur={e => e.target.value !== D.s.ext && save("ext", e.target.value)} style={{ display: "block", width: "100%", marginTop: 4, height: 40, borderRadius: 10, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }} /></label>
      <label style={{ fontWeight: 800, fontSize: 13 }}>العام الدراسي (اختياري)<input defaultValue={D.s.year} placeholder="مثال: ١٤٤٨هـ" onBlur={e => e.target.value !== D.s.year && save("year", e.target.value)} style={{ display: "block", width: "100%", marginTop: 4, height: 40, borderRadius: 10, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }} /></label>
    </div>}
    <div dangerouslySetInnerHTML={{ __html: html(D, school, logo, false) }} />
  </div>;
}
