// ══════════════════════════════════════════════════════════════════
// 🗓️ جدول الاختبارات النهائية — الفصل الدراسي الأول ١٤٤٨هـ (المرحلة المتوسطة)
// • وزاري = منصة الوزارة • مركزي = منصة إدارة تعليم جدة
// • يظهر للزائر وولي الأمر والطالب، ويُطبع ضمن سجل خطة الاختبارات، وينبّه قبل الاختبار بيوم
// ملف خفيف مستقل (بلا اعتماد على App) ليُحمَّل في أي صفحة
// ══════════════════════════════════════════════════════════════════
import React, { useState } from "react";

export const XT_SCHOOL = "متوسطة الأمير عبدالمجيد الأولى";
export const XT_KIND = {
  w: { t: "وزاري", sub: "منصة الوزارة", c: "#1d4ed8", bg: "#dbeafe", bd: "#93c5fd", ic: "🏛️" },
  m: { t: "مركزي", sub: "منصة تعليم جدة", c: "#b45309", bg: "#fef3c7", bd: "#fcd34d", ic: "🏢" },
  s: { t: "مدرسي", sub: "من إعداد المدرسة", c: "#047857", bg: "#d1fae5", bd: "#6ee7b7", ic: "🏫" },
};
export const XT_GR = [["1", "الأول المتوسط"], ["2", "الثاني المتوسط"], ["3", "الثالث المتوسط"]];
// الأيام: h = التاريخ الهجري، g = الميلادي، x = { الصف: [المادة، النوع] }
export const XT_DAYS = [
  { d: "الأحد", h: "1448/07/25", g: "2027-01-03", x: { 1: ["رياضيات", "s"], 2: ["رياضيات", "m"], 3: ["رياضيات", "w"] } },
  { d: "الاثنين", h: "1448/07/26", g: "2027-01-04", x: { 1: ["لغتي الخالدة", "s"], 2: ["لغتي الخالدة", "s"], 3: ["لغتي الخالدة", "w"] } },
  { d: "الثلاثاء", h: "1448/07/27", g: "2027-01-05", x: { 1: ["علوم", "s"], 2: ["علوم", "m"], 3: ["علوم", "w"] } },
  { d: "الأربعاء", h: "1448/07/28", g: "2027-01-06", x: { 1: ["لغة إنجليزية", "m"], 2: ["لغة إنجليزية", "s"], 3: ["لغة إنجليزية", "m"] } },
];
export const XT_TIPS = [
  ["⏰", "الحضور المبكر", "الحضور إلى المدرسة مبكراً بالزي الرسمي (الثوب)، إذ يبدأ الدخول إلى القاعات الساعة ٧:١٥ صباحاً، مع الالتزام التام بالمواعيد المحددة في الجدول."],
  ["🚪", "التأخر عن الاختبار", "من يتأخر عن بدء الاختبار حتى (١٥) دقيقة يُوقّع تعهداً، ولا يُسمح بالدخول بعد مضيّها، ولا يُسمح بالخروج قبل انتهاء نصف وقت الاختبار."],
  ["✏️", "الأدوات المناسبة", "للاختبارات الورقية: قلم رصاص (HB) أو (2B) للتظليل — وليس (H2B) — مع ممحاة ومبراة وقلم أزرق، والتظليل الكامل للدائرة دون تجاوز حدودها."],
  ["💻", "اختبارات المنصة", "الاختبارات الوزارية والمركزية تُؤدّى إلكترونياً عبر المنصة داخل المدرسة؛ احرص على معرفة بيانات الدخول، واقرأ كل سؤال بتأنٍّ قبل اختيار الإجابة."],
  ["📵", "الممنوعات", "يُمنع إحضار الجوال نهائياً، والمدرسة غير مسؤولة عن فقدانه أو سرقته. كما تُمنع الساعة الذكية وأي أوراق ومذكرات في لجنة الاختبار."],
  ["📚", "الاستعداد المبكر", "المراجعة والمذاكرة المنتظمة قبل الاختبارات بوقت كافٍ، والنوم المبكر، وتناول وجبة الإفطار صباح يوم الاختبار."],
  ["📞", "الغياب بعذر", "عند الغياب لعذر قاهر يُبلَّغ وكيل شؤون الطلاب فوراً، ويُقدَّم العذر الرسمي في أقرب وقت."],
];
// 📌 تعليمات دخول الاختبار: تظهر مع رقم الجلوس في كل مكان (بطاقة الاستعلام، بوابة ولي الأمر والطالب، رسائل واتساب)
export const XT_RULES = [
  ["🕢", "الحضور المبكر", "يبدأ الدخول إلى القاعات الساعة ٧:١٥ صباحاً، ويبدأ الاختبار ٧:٣٠."],
  ["✏️", "الأدوات", "إحضار قلم أزرق وقلم رصاص."],
  ["👔", "الزي الرسمي", "الحضور بالزي الرسمي (الثوب)."],
  ["📵", "الجوال ممنوع نهائياً", "يُمنع إحضار الجوال نهائياً، والمدرسة غير مسؤولة عن فقدانه أو سرقته.", 1],
];
export const xtRulesTxt = () => `📌 تعليمات مهمة:\n${XT_RULES.map(([i, t, x]) => `${i} ${x}`).join("\n")}`;
export function XtRules({ style }) { return <div dir="rtl" style={{ display: "grid", gap: 8, ...style }}><b style={{ color: "#0b2d4a", fontSize: 16, fontWeight: 900 }}>📌 تعليمات دخول الاختبار</b>{XT_RULES.map(([i, t, x, no]) => <div key={t} style={{ display: "flex", gap: 11, alignItems: "center", borderRadius: 15, padding: "10px 12px", background: no ? "#fef2f2" : "#f6f9fc", border: `1.5px solid ${no ? "#fca5a5" : "#dbe4ee"}`, breakInside: "avoid" }}><span style={{ fontSize: 24, flex: "none" }}>{i}</span><span style={{ minWidth: 0, lineHeight: 1.75 }}><b style={{ display: "block", fontSize: 15, fontWeight: 900, color: no ? "#b91c1c" : "#0b2d4a" }}>{t}</b><span style={{ fontSize: 14, fontWeight: 700, color: no ? "#7f1d1d" : "#334155" }}>{x}</span></span></div>)}</div>; }
const ar = s => String(s ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hTxt = h => { const [y, m, d] = String(h).split("/"); return `${ar(+d)} / ${ar(+m)} / ${ar(y)}هـ`; };
const gTxt = g => { const [y, m, d] = String(g).split("-"); return `${ar(+d)}-${ar(+m)}-${ar(y)}م`; };
// اليوم بتوقيت الرياض بصيغة YYYY-MM-DD
export const xtToday = () => { try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); } catch { return new Date().toISOString().slice(0, 10); } };
const addDay = (k, n) => { const d = new Date(k + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const nextWork = k => { let x = addDay(k, 1); for (let i = 0; i < 4; i++) { const w = new Date(x + "T12:00:00Z").getUTCDay(); if (w === 5 || w === 6) x = addDay(x, 1); else break; } return x; };
// تنبيه الاختبار القادم لصف معيّن (أو لكل الصفوف إن لم يُحدَّد)
export function xtNotice(grade, today = xtToday()) {
  const G = grade ? [String(grade)] : ["1", "2", "3"]; const last = XT_DAYS[XT_DAYS.length - 1].g; if (today > last) return null;
  const items = (day) => G.map(g => day.x[g] ? { g, s: day.x[g][0], k: day.x[g][1] } : null).filter(Boolean);
  const tdy = XT_DAYS.find(x => x.g === today), tmr = XT_DAYS.find(x => x.g === nextWork(today));
  if (tdy && items(tdy).length) return { when: "today", day: tdy, items: items(tdy), next: tmr && items(tmr).length ? { day: tmr, items: items(tmr) } : null };
  if (tmr && items(tmr).length) return { when: "tomorrow", day: tmr, items: items(tmr) };
  const first = XT_DAYS.find(x => x.g >= today && items(x).length); if (!first) return null;
  const left = Math.round((new Date(first.g + "T12:00:00Z") - new Date(today + "T12:00:00Z")) / 864e5);
  return { when: "soon", day: first, items: items(first), left };
}
const CSS = `.xt{direction:rtl;font-family:'Noto Kufi Arabic','Tajawal','Segoe UI',Tahoma,sans-serif;color:#0f172a}.xt *{box-sizing:border-box}
.xt-hd{text-align:center;margin-bottom:12px}.xt-hd .sc{display:inline-block;background:#0b2d4a;color:#fde68a;border-radius:99px;padding:4px 16px;font-weight:900;font-size:13px}.xt-hd h2{margin:8px 0 2px;font-size:21px;font-weight:900;color:#0b2d4a}.xt-hd p{margin:0;font-weight:700;color:#64748b;font-size:13px}
 .xt .xt-tb{width:100%;border-collapse:separate;border-spacing:0;border-radius:16px;overflow:hidden;border:1.5px solid #cbd5e1;font-size:14px}
 .xt .xt-tb th{background:linear-gradient(180deg,#13466f,#0b2d4a);color:#fff;font-weight:900;padding:10px 6px;border-left:1px solid rgba(255,255,255,.15);border-bottom:3px solid #c9a227}
 .xt .xt-tb th.g{font-size:15px} .xt .xt-tb td{border-left:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;padding:8px 6px;text-align:center;vertical-align:middle;height:74px}
 .xt .xt-tb td.xt-dt{background:#fdf8e6;font-weight:900;color:#0b2d4a;white-space:nowrap} .xt .xt-tb td.xt-dt .sm{display:block;color:#94a3b8;font-weight:700;font-size:11.5px;margin-top:2px}
 .xt .xt-tb td.xt-dy{background:#f8fafc;font-weight:900;font-size:15px;color:#0b2d4a}
.xt-c{display:inline-grid;gap:4px;justify-items:center;border-radius:14px;padding:7px 12px;min-width:120px;border:1.5px solid}.xt-c b{font-size:15.5px;font-weight:900}.xt-c span{font-size:11.5px;font-weight:800;border-radius:99px;padding:2px 10px;color:#fff}
.xt-no{color:#cbd5e1;font-weight:900}.xt-c em{font-style:normal} .xt .xt-tb th.cd{width:120px} .xt .xt-tb th.cy{width:90px}
.xt-lg{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:10px 0 4px;font-size:12.5px;font-weight:800}.xt-lg span{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:4px 12px;border:1.5px solid}
.xt-tp{margin-top:14px;border:1.5px solid #e2c56b;border-radius:16px;overflow:hidden}.xt-tp h3{margin:0;background:linear-gradient(90deg,#0b2d4a,#13466f);color:#fde68a;font-size:15.5px;font-weight:900;padding:9px 14px}
.xt-tp ol{margin:0;padding:8px 12px;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:6px 12px}.xt-tp li{display:grid;grid-template-columns:30px 1fr;gap:8px;align-items:start;font-size:13px;line-height:1.85;font-weight:600}.xt-tp li i{font-style:normal;font-size:18px;text-align:center}.xt-tp li b{color:#0b2d4a;font-weight:900}
@media(max-width:640px){ .xt .xt-tb{font-size:12px} .xt .xt-tb th{padding:7px 2px;font-size:11.5px} .xt .xt-tb th.g{font-size:12px} .xt .xt-tb th.cd, .xt .xt-tb th.cy{width:auto} .xt .xt-tb td{padding:5px 2px;height:auto} .xt .xt-tb td.xt-dt{font-size:11px;white-space:normal} .xt .xt-tb td.xt-dt .sm{font-size:9.5px} .xt .xt-tb td.xt-dy{font-size:12px}.xt-c{min-width:0;width:100%;padding:5px 3px;border-radius:10px}.xt-c b{font-size:12.5px}.xt-c span{font-size:10px;padding:1px 6px}.xt-c .sb{display:none}.xt-tp ol{grid-template-columns:1fr}.xt-hd h2{font-size:17px}}
@media print{ .xt .xt-tb td{height:50px;padding:5px}.xt-tp li{font-size:12px;line-height:1.6}.xt-tp ol{gap:3px 12px}.xt-lg{margin:6px 0 2px}.xt-tp{margin-top:8px}} .xt .xt-tb td{line-height:1.5;font-weight:700} .xt .xt-tb td.xt-dt{white-space:nowrap}`;
export function xtHtml(opt = {}) { const term = opt.term || "الأول", year = opt.year || "1448";
  const cell = (g, day) => { const v = day.x[g]; if (!v) return `<span class="xt-no">—</span>`; const K = XT_KIND[v[1]]; return `<div class="xt-c" style="background:${K.bg};border-color:${K.bd};color:${K.c}"><b>${esc(v[0])}</b><span style="background:${K.c}">${K.ic} ${K.t}<em class="sb"> — ${K.sub}</em></span></div>`; };
  return `<style>${CSS}</style><div class="xt">${opt.bare ? "" : `<div class="xt-hd"><span class="sc">${esc(opt.school || XT_SCHOOL)}</span><h2>جدول الاختبارات النهائية — الفصل الدراسي ${esc(term)} للعام الدراسي ${ar(year)}هـ</h2><p>الاختبارات الوزارية والمركزية والمدرسية للمرحلة المتوسطة</p></div>`}
  <table class="xt-tb"><thead><tr><th class="cd">التاريخ</th><th class="cy">اليوم</th>${XT_GR.map(([, n]) => `<th class="g">${n}</th>`).join("")}</tr></thead><tbody>
  ${XT_DAYS.map(day => `<tr><td class="xt-dt">${hTxt(day.h)}<span class="sm">${gTxt(day.g)}</span></td><td class="xt-dy">${day.d}</td>${XT_GR.map(([g]) => `<td>${cell(g, day)}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <div class="xt-lg">${Object.values(XT_KIND).map(K => `<span style="background:${K.bg};border-color:${K.bd};color:${K.c}">${K.ic} ${K.t}: ${K.sub}</span>`).join("")}</div>
  <div class="xt-tp"><h3>⚠️ تنبيهات حول الاختبارات</h3><ol>${XT_TIPS.map(([i, t, x]) => `<li><i>${i}</i><div><b>${esc(t)}:</b> ${esc(x)}</div></li>`).join("")}</ol></div></div>`; }

// ── بطاقة الجدول (تفاعلية) — grade يبرز صف الطالب
export function XtTable({ grade, opt }) { return <div dangerouslySetInnerHTML={{ __html: xtHtml(opt).replace(grade ? new RegExp(`<th class="g">${XT_GR.find(x => x[0] === String(grade))?.[1] || "@@"}</th>`) : /@@/, m => m.replace('class="g"', 'class="g" style="background:linear-gradient(180deg,#c9a227,#a16207)"')) }} />; }

// ── شريط تنبيه الاختبار القادم + زر عرض الجدول كاملاً
export function XtBanner({ grade, name, open0 = false }) {
  const [open, setOpen] = useState(open0); const N = xtNotice(grade); const last = XT_DAYS[XT_DAYS.length - 1].g; if (xtToday() > last) return null;
  const gN = grade ? (XT_GR.find(x => x[0] === String(grade)) || [])[1] : "";
  const lbl = N ? (N.when === "today" ? "اليوم" : N.when === "tomorrow" ? (N.day.g === addDay(xtToday(), 1) ? "غداً" : "القادم") : `بعد ${ar(N.left)} ${N.left > 10 ? "يوماً" : "أيام"}`) : "";
  const txt = N ? N.items.map(x => `${x.s} (${XT_KIND[x.k].t}${grade ? "" : " — " + XT_GR.find(z => z[0] === x.g)[1]})`).join(" • ") : "";
  const hot = N && (N.when === "today" || N.when === "tomorrow");
  return <div style={{ display: "grid", gap: 8 }}>
    <button type="button" onClick={() => setOpen(o => !o)} style={{ textAlign: "right", fontFamily: "inherit", cursor: "pointer", display: "flex", gap: 12, alignItems: "center", border: 0, borderRadius: 18, padding: "12px 14px", color: "#fff", background: hot ? "linear-gradient(135deg,#b91c1c,#ea580c)" : "linear-gradient(135deg,#0b2d4a,#13466f 60%,#1d5a8a)", boxShadow: "0 12px 28px -16px #0b2d4a" }}>
      <span style={{ width: 48, height: 48, flex: "none", borderRadius: 14, display: "grid", placeItems: "center", background: "rgba(255,255,255,.16)", fontSize: 24 }}>{hot ? "📣" : "🗓️"}</span>
      <span style={{ flex: 1, minWidth: 0 }}><b style={{ display: "block", fontSize: 15.5 }}>{N ? `${hot ? "تنبيه: " : ""}اختبار ${lbl} ${N.day.d} ${hTxt(N.day.h)}` : "جدول الاختبارات النهائية — الفصل الدراسي الأول ١٤٤٨هـ"}</b>
        <span style={{ display: "block", fontSize: 13, fontWeight: 700, opacity: .92, marginTop: 2 }}>{N ? `${name ? name + " — " : ""}${gN ? gN + ": " : ""}${txt}` : "اضغط لعرض الجدول والتنبيهات"}</span>
        {N && N.next && <span style={{ display: "block", fontSize: 12, fontWeight: 800, color: "#fde68a", marginTop: 2 }}>وغداً {N.next.day.d}: {N.next.items.map(x => x.s).join(" • ")}</span>}</span>
      <span style={{ fontSize: 12.5, fontWeight: 900, background: "rgba(255,255,255,.18)", borderRadius: 99, padding: "5px 12px", whiteSpace: "nowrap" }}>{open ? "إخفاء ▲" : "الجدول ▼"}</span></button>
    {open && <div style={{ background: "#fff", borderRadius: 18, padding: 12, border: "1px solid #e2e8f0", overflowX: "auto" }}><XtTable grade={grade} /></div>}
  </div>;
}
export default XtBanner;

// ── 🪑 بطاقة رقم الجلوس واللجنة والقاعة لولي الأمر (من توزيع اللجان في خطة الاختبارات)
export function XtSeat({ load, sid, name }) {
  const [x, setX] = useState(undefined);
  React.useEffect(() => { let on = true; (async () => { try { const L = await load(); const cm = Array.isArray(L && L.cm) ? L.cm : []; const nn = s => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
    let f = null; cm.forEach((c, i) => (Array.isArray(c) ? c : []).forEach(r => { const [ck, id, nm, seat] = String(r).split("|"); if (f) return; if ((sid && String(id) === String(sid)) || (!sid && name && nn(nm) === nn(name))) f = { ck, nm, seat, i, hall: (Array.isArray(L.halls) && String(L.halls[i] || "").trim()) || `القاعة ( ${ar(i + 1)} )` }; }));
    if (on) setX(f); } catch { if (on) setX(null); } })(); return () => { on = false; }; }, [sid, name]);
  if (!x) return null;
  return <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", borderRadius: 18, padding: "12px 14px", background: "linear-gradient(135deg,#fffbeb,#fff)", border: "1.5px solid #e2c56b", boxShadow: "0 10px 24px -18px #a16207" }}>
    <div style={{ width: 64, height: 64, borderRadius: "50%", flex: "none", display: "grid", placeContent: "center", textAlign: "center", background: "radial-gradient(circle at 35% 30%,#fde68a,#c9a227 60%,#a16207)", color: "#0b2d4a" }}><small style={{ fontSize: 10.5, fontWeight: 900, lineHeight: 1 }}>لجنة</small><b style={{ fontSize: 26, fontWeight: 900, lineHeight: 1 }}>{ar(x.i + 1)}</b></div>
    <div style={{ flex: "1 1 200px", minWidth: 0 }}><b style={{ display: "block", color: "#0b2d4a", fontSize: 15 }}>🪑 بيانات لجنة الاختبار</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{x.nm}</span></div>
    {[["رقم الجلوس", ar(x.seat), "#0b2d4a"], ["اللجنة", `( ${ar(x.i + 1)} )`, "#a16207"], ["القاعة", x.hall, "#0f766e"]].map(([l, v, c]) => <div key={l} style={{ textAlign: "center", background: "#fff", border: "1px solid #eef2f7", borderRadius: 14, padding: "6px 12px", minWidth: 90 }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#94a3b8" }}>{l}</div><b style={{ fontSize: 17, color: c }}>{v}</b></div>)}
    <XtRules style={{ flex: "1 1 100%", borderTop: "1.5px dashed #e2c56b", paddingTop: 12 }} />
  </div>;
}
