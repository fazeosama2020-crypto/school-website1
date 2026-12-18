import React, { useEffect, useMemo, useState } from "react";

// ═══ 📅 التقويم الدراسي ١٤٤٨هـ — شريط في واجهة الموقع + لوحة جانبية تستعرض العام كله ═══
// المصدر: التقويم الدراسي المعتمد من وزارة التعليم ١٤٤٨هـ (جميع المناطق عدا الغربية)،
// وتقويم إدارات تعليم مكة والمدينة وجدة والطائف كما أُعلن (بداية متأخرة أسبوعاً، وإجازة أضحى أطول، وإجازة إضافية واحدة).
// التاريخ الهجري يُحسب بتقويم أم القرى من المتصفح.

const D = s => new Date(s + "T12:00:00");
const DAY = 864e5;
const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const hf = (d, o) => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", o).format(d); } catch { return ""; } };
const gf = (d, o) => { try { return new Intl.DateTimeFormat("ar-EG-u-ca-gregory-nu-latn", o).format(d); } catch { return ""; } };
const hNum = d => { try { const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d); const g = t => +(p.find(x => x.type === t) || {}).value; return { d: g("day"), m: g("month"), y: g("year") }; } catch { return { d: 0, m: 0, y: 0 }; } };
const HM = ["", "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
const hShort = d => { const h = hNum(d); return `${h.d}/${h.m}/${h.y}`; };
const gShort = d => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
const WD = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const ORD = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر", "السابع عشر", "الثامن عشر", "التاسع عشر", "العشرون", "الحادي والعشرون"];

// أنواع المحطات: ألوان وأيقونات
const T = {
  start: { c: "#1d4ed8", bg: "#dbeafe", i: "📘", n: "بداية الدراسة" },
  staff: { c: "#475569", bg: "#e2e8f0", i: "🧑‍🏫", n: "عودة الكوادر" },
  nat: { c: "#15803d", bg: "#dcfce7", i: "🇸🇦", n: "اليوم الوطني" },
  aut: { c: "#c2410c", bg: "#ffedd5", i: "🍁", n: "الخريف" },
  mid: { c: "#a16207", bg: "#fef3c7", i: "🏖️", n: "منتصف العام" },
  fnd: { c: "#7c2d12", bg: "#fde4d2", i: "🏛️", n: "يوم التأسيس" },
  fitr: { c: "#0f766e", bg: "#ccfbf1", i: "🌙", n: "عيد الفطر" },
  adha: { c: "#334155", bg: "#e2e8f0", i: "🕋", n: "عيد الأضحى" },
  extra: { c: "#7c3aed", bg: "#ede9fe", i: "⭐", n: "إجازة إضافية" },
  exam: { c: "#be185d", bg: "#fce7f3", i: "📝", n: "الاختبارات النهائية" },
  end: { c: "#b45309", bg: "#fef3c7", i: "☀️", n: "نهاية العام" },
};

const COMMON = [
  { t: "nat", n: "إجازة اليوم الوطني", a: "2026-09-23", b: "2026-09-26" },
  { t: "aut", n: "إجازة الخريف", a: "2026-11-20", b: "2026-11-28" },
  { t: "mid", n: "إجازة منتصف العام الدراسي", a: "2027-01-08", b: "2027-01-16" },
  { t: "fnd", n: "إجازة يوم التأسيس", a: "2027-02-19", b: "2027-02-22" },
  { t: "fitr", n: "إجازة عيد الفطر", a: "2027-02-26", b: "2027-03-13" },
];
export const REGIONS = {
  west: {
    n: "جدة والمنطقة الغربية", s: "مكة • المدينة • جدة • الطائف",
    note: "تقويم إدارات تعليم مكة المكرمة والمدينة المنورة وجدة والطائف كما أُعلن: تبدأ الدراسة بعد بقية المناطق بأسبوع، وإجازة عيد الأضحى أطول بسبب موسم الحج، وإجازة إضافية واحدة. مواعيد الاختبارات النهائية تُعتمد من إدارة التعليم.",
    t1: ["2026-08-30", "2027-01-07"], t2: ["2027-01-17", "2027-07-01"],
    ev: [
      { t: "staff", n: "عودة الهيئة الإدارية والمشرفين", a: "2026-08-16", one: 1 },
      { t: "staff", n: "عودة المعلمين", a: "2026-08-23", one: 1 },
      { t: "start", n: "بداية العام الدراسي — الفصل الأول", a: "2026-08-30", one: 1 },
      ...COMMON.slice(0, 1),
      { t: "extra", n: "إجازة إضافية", a: "2026-10-25", b: "2026-10-25" },
      ...COMMON.slice(1, 3),
      { t: "start", n: "بداية الفصل الدراسي الثاني", a: "2027-01-17", one: 1 },
      ...COMMON.slice(3),
      { t: "adha", n: "إجازة عيد الأضحى", a: "2027-04-30", b: "2027-05-22" },
      { t: "end", n: "بداية إجازة نهاية العام الدراسي", a: "2027-07-02", one: 1, d: "آخر يوم دراسي الخميس ١ يوليو ٢٠٢٧" },
      { t: "start", n: "بداية العام الدراسي ١٤٤٩هـ", a: "2027-08-29", one: 1 },
    ],
  },
  other: {
    n: "بقية مناطق المملكة", s: "جميع المناطق عدا الغربية",
    note: "وفق التقويم الدراسي المعتمد من وزارة التعليم ١٤٤٨هـ. الإجازات الإضافية تُعلَن على مستوى كل إدارة تعليم. الإجازات تبدأ بنهاية دوام اليوم السابق للتاريخ المحدد.",
    t1: ["2026-08-23", "2027-01-07"], t2: ["2027-01-17", "2027-06-24"],
    exams: [["2027-01-03", "2027-01-07"], ["2027-06-13", "2027-06-24"]],
    ev: [
      { t: "staff", n: "عودة الهيئة الإدارية والمشرفين", a: "2026-08-11", one: 1 },
      { t: "staff", n: "عودة المعلمين", a: "2026-08-16", one: 1 },
      { t: "start", n: "بداية العام الدراسي — الفصل الأول", a: "2026-08-23", one: 1 },
      ...COMMON.slice(0, 1),
      { t: "extra", n: "إجازة إضافية (أغلب الإدارات)", a: "2026-10-25", b: "2026-10-25" },
      ...COMMON.slice(1, 2),
      { t: "extra", n: "إجازة إضافية (أغلب الإدارات)", a: "2026-11-29", b: "2026-11-29" },
      { t: "exam", n: "اختبارات نهاية الفصل الأول", a: "2027-01-03", b: "2027-01-07", study: 1 },
      ...COMMON.slice(2, 3),
      { t: "start", n: "بداية الفصل الدراسي الثاني", a: "2027-01-17", one: 1 },
      ...COMMON.slice(3),
      { t: "extra", n: "إجازة إضافية (أغلب الإدارات)", a: "2027-04-11", b: "2027-04-11" },
      { t: "adha", n: "إجازة عيد الأضحى", a: "2027-05-07", b: "2027-05-22" },
      { t: "exam", n: "الاختبارات النهائية للفصل الثاني", a: "2027-06-13", b: "2027-06-24", study: 1 },
      { t: "end", n: "بداية إجازة نهاية العام الدراسي", a: "2027-06-24", one: 1, d: "تبدأ بنهاية دوام الخميس ٢٤ يونيو ٢٠٢٧" },
      { t: "start", n: "بداية العام الدراسي ١٤٤٩هـ", a: "2027-08-22", one: 1 },
    ],
  },
};

// يبني بيانات العام: الأيام المعطلة، الأسابيع الدراسية لكل فصل، المحطة الحالية والقادمة
function build(R) {
  const off = new Set(); R.ev.forEach(e => { if (e.one || e.study) return; for (let t = +D(e.a); t <= +D(e.b); t += DAY) off.add(key(new Date(t))); });
  const exam = new Set(); (R.exams || []).forEach(([a, b]) => { for (let t = +D(a); t <= +D(b); t += DAY) exam.add(key(new Date(t))); });
  const terms = [R.t1, R.t2].map(([a, b], ti) => { const weeks = []; let n = 0; const end = D(b);
    for (let s = D(a); s <= end; s = new Date(+s + 7 * DAY)) { const days = []; let study = 0;
      for (let k = 0; k < 5; k++) { const d = new Date(+s + k * DAY); const k2 = key(d); const o = off.has(k2) || d > end; if (!o) study++; days.push({ d, off: o, exam: exam.has(k2), ev: R.ev.find(e => !e.one && !e.study && k2 >= e.a && k2 <= e.b) }); }
      if (study) weeks.push({ n: ++n, s, days }); else weeks.push({ brk: 1, s, ev: days[0].ev || days[4].ev }); }
    return { n: ti + 1, a: D(a), b: end, weeks }; });
  return { off, exam, terms };
}
function status(R, Y, now) {
  const today = key(now); const t = new Date(today + "T12:00:00");
  const curHol = R.ev.find(e => !e.one && !e.study && today >= e.a && today <= e.b);
  let term = null, week = null;
  Y.terms.forEach(tm => tm.weeks.forEach(w => { if (w.brk) return; const s = key(w.s), e = key(new Date(+w.s + 6 * DAY)); if (today >= s && today <= e) { term = tm; week = w; } }));
  const next = R.ev.filter(e => !e.study && e.t !== "staff" && e.a > today).sort((a, b) => a.a < b.a ? -1 : 1)[0];
  const days = next ? Math.round((+D(next.a) - +t) / DAY) : 0;
  // أيام الدراسة المتبقية حتى المحطة القادمة
  let sd = 0; if (next) for (let x = +t + DAY; x < +D(next.a); x += DAY) { const d = new Date(x); if (d.getDay() <= 4 && !Y.off.has(key(d))) sd++; }
  const y0 = +D(R.t1[0]), y1 = +D(R.t2[1]); const pct = Math.max(0, Math.min(100, (+t - y0) / (y1 - y0) * 100));
  return { today, t, curHol, term, week, next, days, sd, pct, before: +t < y0, after: +t > y1 };
}
const span = e => e.one ? 1 : Math.round((+D(e.b) - +D(e.a)) / DAY) + 1;

const CSS = `.sc{font-family:Tajawal,Cairo,system-ui,sans-serif;direction:rtl;color:#0B2545}.sc *{box-sizing:border-box}
.sc-strip{position:relative;overflow:hidden;border-radius:26px;padding:16px 16px 14px;margin:0 0 14px;background:linear-gradient(135deg,#0A2A4A 0%,#0E3D66 55%,#11507E 100%);color:#fff;box-shadow:0 14px 34px -14px rgba(10,42,74,.55)}
.sc-strip:before{content:"";position:absolute;inset:-40% -10% auto auto;width:360px;height:360px;background:radial-gradient(closest-side,rgba(212,175,55,.28),transparent);pointer-events:none}
.sc-strip:after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M30 0l8 22 22 8-22 8-8 22-8-22L0 30l22-8z' fill='%23ffffff' fill-opacity='.035'/%3E%3C/svg%3E");pointer-events:none}
.sc-row{position:relative;z-index:1;display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center}
.sc-ring{width:92px;height:92px;position:relative;flex:none}.sc-ring b{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.05;font-size:28px;font-weight:900;color:#F5D77A}.sc-ring b small{display:block;font-size:11px;color:#cfe3f5;font-weight:800}
.sc-k{font-size:12px;font-weight:800;color:#F5D77A;letter-spacing:.3px}.sc-h{font-size:clamp(17px,2.6vw,22px);font-weight:900;margin:2px 0 4px;line-height:1.35}.sc-s{font-size:13px;font-weight:700;color:#cfe3f5;line-height:1.7}
.sc-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.sc-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);font-size:12px;font-weight:800;color:#fff}
.sc-open{border:0;cursor:pointer;border-radius:16px;padding:12px 14px;background:linear-gradient(135deg,#E9C766,#C9A227);color:#0A2A4A;font:900 14px Tajawal,system-ui;box-shadow:0 8px 18px -8px rgba(201,162,39,.8);display:grid;gap:2px;text-align:center;min-width:104px}
.sc-open:hover{filter:brightness(1.06)}.sc-open small{font-size:11px;font-weight:800;opacity:.8}
.sc-tl{position:relative;z-index:1;margin-top:14px}.sc-bar{position:relative;height:14px;border-radius:9px;background:rgba(255,255,255,.12);overflow:visible}
.sc-bar .seg{position:absolute;top:0;bottom:0;border-radius:4px}.sc-bar .now{position:absolute;top:-6px;width:4px;height:26px;border-radius:4px;background:#F5D77A;box-shadow:0 0 0 3px rgba(245,215,122,.25),0 0 14px #F5D77A;transform:translateX(50%)}
.sc-bar .done{position:absolute;top:0;bottom:0;right:0;border-radius:9px;background:linear-gradient(270deg,rgba(255,255,255,.28),rgba(255,255,255,.1))}
.sc-ml{display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;color:#9fbcd8;margin-top:6px}
@media(max-width:640px){.sc-row{grid-template-columns:auto 1fr}.sc-open{grid-column:1/-1;display:flex;justify-content:center;gap:8px;align-items:center}.sc-ring{width:80px;height:80px}.sc-ring b{font-size:24px}}
.sc-ov{position:fixed;inset:0;z-index:9990;background:rgba(6,20,38,.5);backdrop-filter:blur(3px);animation:scF .2s}
@keyframes scF{from{opacity:0}}@keyframes scS{from{transform:translateX(100%)}}
.sc-dr{position:fixed;top:0;bottom:0;right:0;z-index:9991;width:min(620px,100%);background:#F7F4EC;display:flex;flex-direction:column;box-shadow:-20px 0 60px rgba(0,0,0,.35);animation:scS .28s cubic-bezier(.2,.8,.2,1)}
.sc-dh{padding:calc(env(safe-area-inset-top) + 14px) 16px 12px;background:linear-gradient(135deg,#0A2A4A,#11507E);color:#fff;position:relative;overflow:hidden}
.sc-dh:after{content:"";position:absolute;left:-60px;bottom:-80px;width:220px;height:220px;border-radius:50%;border:26px solid rgba(212,175,55,.18)}
.sc-x{position:absolute;left:12px;top:calc(env(safe-area-inset-top) + 12px);width:40px;height:40px;border-radius:12px;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;cursor:pointer;z-index:2}
.sc-rg{display:flex;gap:6px;margin-top:10px;position:relative;z-index:1}.sc-rg button{flex:1;border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:#fff;border-radius:13px;padding:8px 6px;font:900 13px Tajawal,system-ui;cursor:pointer;line-height:1.3}
.sc-rg button small{display:block;font-size:10.5px;font-weight:700;opacity:.75}.sc-rg button.on{background:#F5D77A;color:#0A2A4A;border-color:#F5D77A}
.sc-tabs{display:flex;gap:6px;padding:10px 12px;background:#fff;border-bottom:1px solid #e9e2cf;position:sticky;top:0;z-index:2}
.sc-tabs button{flex:1;border:0;border-radius:12px;padding:9px 4px;background:#f3efe3;color:#0A2A4A;font:900 13.5px Tajawal,system-ui;cursor:pointer}.sc-tabs button.on{background:#0A2A4A;color:#F5D77A}
.sc-body{flex:1;overflow-y:auto;padding:14px 12px 30px;-webkit-overflow-scrolling:touch}
.sc-ev{position:relative;display:grid;grid-template-columns:52px 1fr;gap:10px;margin-bottom:10px}
.sc-ev:before{content:"";position:absolute;right:25px;top:52px;bottom:-12px;width:2px;background:repeating-linear-gradient(#d6c89c 0 6px,transparent 6px 11px)}.sc-ev:last-child:before{display:none}
.sc-dot{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:24px;box-shadow:0 6px 14px -6px rgba(0,0,0,.3);position:relative;z-index:1}
.sc-card{background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 1px 0 #eadfc0,0 8px 20px -14px rgba(10,42,74,.35);border-inline-start:5px solid var(--c)}
.sc-card.past{opacity:.55}.sc-card.cur{box-shadow:0 0 0 2.5px var(--c),0 10px 24px -12px rgba(10,42,74,.4)}
.sc-card b{font-size:15.5px}.sc-dt{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;font-size:13px;font-weight:700;color:#334155;margin-top:4px}
.sc-dt i{font-style:normal;font-weight:900;color:var(--c)}.sc-tag{display:inline-block;font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:999px;margin-inline-start:6px;vertical-align:middle}
.sc-term{font-weight:900;font-size:16px;color:#fff;background:linear-gradient(135deg,#0A2A4A,#11507E);border-radius:14px;padding:10px 12px;margin:4px 0 10px;display:flex;justify-content:space-between;align-items:center}
.sc-term small{color:#F5D77A;font-size:12px}
.sc-wk{display:grid;grid-template-columns:repeat(auto-fill,minmax(172px,1fr));gap:8px;margin-bottom:16px}
.sc-w{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 0 #eadfc0,0 6px 16px -12px rgba(10,42,74,.4);border:1.5px solid transparent}
.sc-w.cur{border-color:#C9A227;box-shadow:0 0 0 3px rgba(201,162,39,.25)}
.sc-wh{display:flex;align-items:center;gap:6px;padding:6px 9px;background:#0A2A4A;color:#fff;font-weight:900;font-size:13px}.sc-wh i{font-style:normal;background:#F5D77A;color:#0A2A4A;border-radius:7px;min-width:24px;height:22px;display:grid;place-items:center;font-size:12.5px}
.sc-w table{width:100%;border-collapse:collapse;font-size:11.5px;font-weight:700}.sc-w td{padding:3px 6px;border-top:1px solid #f1ecdd;white-space:nowrap}.sc-w td:first-child{color:#64748b;width:52px}.sc-w td:last-child{text-align:left;color:#64748b}
.sc-w tr.off td{background:var(--bg);color:var(--c)}.sc-w tr.ex td{background:#fce7f3;color:#9d174d}.sc-w tr.td td{background:#fff7d6;color:#0A2A4A;font-weight:900}
.sc-brk{grid-column:1/-1;display:flex;align-items:center;gap:10px;border-radius:14px;padding:10px 12px;font-weight:900;font-size:14px;border:1.5px dashed var(--c);background:var(--bg);color:var(--c)}
.sc-mo{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.sc-m{background:#fff;border-radius:16px;padding:10px;box-shadow:0 1px 0 #eadfc0,0 6px 16px -12px rgba(10,42,74,.4)}
.sc-m h4{margin:0 0 6px;display:flex;justify-content:space-between;font-size:14.5px;color:#0A2A4A}.sc-m h4 small{color:#a16207;font-size:11px;font-weight:800}
.sc-g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}.sc-g span{font-size:10px;font-weight:900;color:#94a3b8}
.sc-g div{aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:800;position:relative;line-height:1}.sc-g div small{position:absolute;bottom:1px;left:2px;font-size:7.5px;color:#a16207;font-weight:800}
.sc-g .we{color:#cbd5e1}.sc-g .hol{background:var(--bg);color:var(--c)}.sc-g .ex{background:#fce7f3;color:#9d174d}.sc-g .td{background:#0A2A4A;color:#F5D77A}.sc-g .td small{color:#F5D77A}
.sc-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.sc-leg span{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;background:#fff;border-radius:999px;padding:4px 9px}.sc-leg i{width:10px;height:10px;border-radius:3px;display:inline-block}
.sc-note{font-size:12.5px;font-weight:700;color:#7c5a10;background:#fff8e1;border:1px solid #f3d98b;border-radius:14px;padding:10px 12px;line-height:1.8;margin-bottom:12px}
@media print{.sc-ov,.sc-x,.sc-tabs,.sc-strip{display:none!important}.sc-dr{position:static;width:auto;box-shadow:none;animation:none}.sc-body{overflow:visible}}`;

function Ring({ v, max, children }) { const r = 40, C = 2 * Math.PI * r, p = max ? Math.max(0, Math.min(1, v / max)) : 0;
  return <div className="sc-ring"><svg viewBox="0 0 92 92" width="100%" height="100%"><circle cx="46" cy="46" r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="7" /><circle cx="46" cy="46" r={r} fill="none" stroke="url(#scg)" strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 46 46)" /><defs><linearGradient id="scg" x1="0" x2="1"><stop offset="0" stopColor="#F5D77A" /><stop offset="1" stopColor="#C9A227" /></linearGradient></defs></svg><b>{children}</b></div>; }

function EventCard({ e: e0, now }) {
  const e = e0.b && e0.a === e0.b ? { ...e0, one: 1, d: e0.d || "يوم واحد" } : e0; const ty = T[e.t]; const a = D(e.a), b = e.one ? a : D(e.b); const td = key(now);
  const past = (e.one ? e.a : e.b) < td, cur = !e.one && td >= e.a && td <= e.b; const left = Math.round((+a - +D(td)) / DAY);
  return <div className="sc-ev"><div className="sc-dot" style={{ background: ty.bg }}>{ty.i}</div>
    <div className={"sc-card" + (past ? " past" : "") + (cur ? " cur" : "")} style={{ "--c": ty.c }}>
      <b>{e.n}</b>{cur ? <span className="sc-tag" style={{ background: ty.c, color: "#fff" }}>الآن</span> : past ? <span className="sc-tag" style={{ background: "#f1f5f9", color: "#64748b" }}>مضت</span> : <span className="sc-tag" style={{ background: ty.bg, color: ty.c }}>بعد {ar(left)} يوماً</span>}
      <div className="sc-dt">
        <i>{e.one ? "اليوم" : "من"}</i><span>{WD[a.getDay()]} {ar(hf(a, { day: "numeric", month: "long", year: "numeric" }))} — {ar(gShort(a))}م</span>
        {!e.one && <><i>إلى</i><span>{WD[b.getDay()]} {ar(hf(b, { day: "numeric", month: "long", year: "numeric" }))} — {ar(gShort(b))}م</span></>}
      </div>
      {(!e.one || e.d) && <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", marginTop: 4 }}>{!e.one && !e.study ? `⏱ ${ar(span(e))} أيام` : ""}{!e.one && e.study ? `⏱ ${ar(span(e))} أيام (ضمن أيام الدراسة)` : ""}{e.d ? (e.one ? "" : " • ") + e.d : ""}</div>}
    </div></div>;
}

function Weeks({ R, Y, now }) { const td = key(now);
  return <>{Y.terms.map(tm => <div key={tm.n}>
    <div className="sc-term"><span>الفصل الدراسي {tm.n === 1 ? "الأول" : "الثاني"}</span><small>{ar(tm.weeks.filter(w => !w.brk).length)} أسبوعاً • {ar(gShort(tm.a))} ← {ar(gShort(tm.b))}</small></div>
    <div className="sc-wk">{tm.weeks.map((w, i) => { if (w.brk) { const ty = T[(w.ev || {}).t] || T.mid; return <div key={i} className="sc-brk" style={{ "--c": ty.c, "--bg": ty.bg }}><span style={{ fontSize: 22 }}>{ty.i}</span>{(w.ev || {}).n || "إجازة"}<span style={{ marginInlineStart: "auto", fontSize: 12 }}>{ar(gShort(w.s))}</span></div>; }
      const cur = td >= key(w.s) && td <= key(new Date(+w.s + 6 * DAY));
      return <div key={i} className={"sc-w" + (cur ? " cur" : "")}><div className="sc-wh"><i>{ar(w.n)}</i>الأسبوع {ORD[w.n] || ar(w.n)}{cur && <span style={{ marginInlineStart: "auto", color: "#F5D77A", fontSize: 11.5 }}>● الآن</span>}</div>
        <table><tbody>{w.days.map((x, k) => { const ty = x.ev ? T[x.ev.t] : null; const h = hNum(x.d);
          return <tr key={k} className={key(x.d) === td ? "td" : x.off ? "off" : x.exam ? "ex" : ""} style={ty ? { "--c": ty.c, "--bg": ty.bg } : null}><td>{WD[k]}</td><td>{ar(h.d)} {HM[h.m] && h.d === 1 ? <b style={{ color: "#a16207" }}>{HM[h.m]}</b> : ar("/" + h.m)}</td><td>{x.off && ty ? ty.i + " " : x.exam ? "📝 " : ""}{ar(x.d.getDate() + "/" + (x.d.getMonth() + 1))}</td></tr>; })}</tbody></table></div>; })}</div>
  </div>)}</>;
}

function Months({ R, Y, now }) { const td = key(now); const ms = []; for (let d = new Date(2026, 7, 1); d <= new Date(2027, 6, 1); d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) ms.push(d);
  return <div className="sc-mo">{ms.map((m, mi) => { const first = m.getDay(); const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); const h0 = hNum(new Date(m.getFullYear(), m.getMonth(), 1, 12)), h1 = hNum(new Date(m.getFullYear(), m.getMonth(), n, 12));
    return <div key={mi} className="sc-m"><h4>{gf(m, { month: "long", year: "numeric" }).replace(/\d+/g, x => ar(x))}<small>{HM[h0.m]}{h0.m !== h1.m ? " – " + HM[h1.m] : ""} {ar(h1.y)}هـ</small></h4>
      <div className="sc-g">{["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"].map(w => <span key={w}>{w}</span>)}
        {Array.from({ length: first }, (_, i) => <div key={"e" + i} />)}
        {Array.from({ length: n }, (_, i) => { const d = new Date(m.getFullYear(), m.getMonth(), i + 1, 12); const k = key(d); const ev = R.ev.find(e => !e.one && !e.study && k >= e.a && k <= e.b); const one = R.ev.find(e => e.one && e.a === k && e.t !== "staff"); const ty = ev ? T[ev.t] : one ? T[one.t] : null; const h = hNum(d);
          const cls = k === td ? "td" : ev ? "hol" : Y.exam.has(k) ? "ex" : d.getDay() >= 5 ? "we" : one ? "hol" : "";
          return <div key={i} className={cls} style={ty ? { "--c": ty.c, "--bg": ty.bg } : null} title={(ev || one || {}).n || ""}>{ar(i + 1)}<small>{ar(h.d)}</small></div>; })}
      </div></div>; })}</div>;
}

export function SchoolCal({ compact }) {
  const [rg, setRg] = useState(() => { try { return localStorage.getItem("sc-rg") || "west"; } catch { return "west"; } });
  const [open, setOpen] = useState(false); const [tab, setTab] = useState("ev"); const [now, setNow] = useState(() => new Date());
  useEffect(() => { try { localStorage.setItem("sc-rg", rg); } catch {} }, [rg]);
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 6e4); return () => clearInterval(t); }, []);
  useEffect(() => { if (!open) return; const o = document.body.style.overflow; document.body.style.overflow = "hidden"; const k = e => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => { document.body.style.overflow = o; window.removeEventListener("keydown", k); }; }, [open]);
  const R = REGIONS[rg]; const Y = useMemo(() => build(R), [rg]); const st = status(R, Y, now);
  const y0 = +D(R.t1[0]), y1 = +D(R.t2[1]); const pos = s => (+D(s) - y0) / (y1 - y0) * 100;
  const segs = R.ev.filter(e => !e.one && D(e.a) >= D(R.t1[0]) && D(e.a) <= D(R.t2[1]));
  const head = st.before ? "العام الدراسي لم يبدأ بعد" : st.after ? "انتهى العام الدراسي ١٤٤٨هـ" : st.curHol ? `أنتم الآن في ${st.curHol.n} ${T[st.curHol.t].i}` : st.week ? `الفصل الدراسي ${st.term.n === 1 ? "الأول" : "الثاني"} • الأسبوع ${ORD[st.week.n] || ar(st.week.n)}` : "إجازة نهاية الأسبوع";
  const nx = st.next;
  return <div className="sc"><style>{CSS}</style>
    <div className="sc-strip">
      <div className="sc-row">
        <Ring v={nx ? Math.max(0, 60 - st.days) : 0} max={60}>{nx ? <span>{ar(st.days)}<small>يوماً</small></span> : "✓"}</Ring>
        <div style={{ minWidth: 0 }}>
          <div className="sc-k">📅 التقويم الدراسي ١٤٤٨هـ • {R.n}</div>
          <div className="sc-h">{head}</div>
          {nx && <div className="sc-s">القادم: <b style={{ color: "#fff" }}>{T[nx.t].i} {nx.n}</b> — {WD[D(nx.a).getDay()]} {ar(hf(D(nx.a), { day: "numeric", month: "long" }))} • <bdi>{ar(gShort(D(nx.a)))}م</bdi>{st.sd ? <> • باقي <b style={{ color: "#F5D77A" }}>{ar(st.sd)}</b> يوم دراسي</> : null}</div>}
          {!compact && <div className="sc-chips"><span className="sc-chip">🗓 {ar(hf(now, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}</span><span className="sc-chip">{ar(gf(now, { day: "numeric", month: "long", year: "numeric" }))}م</span></div>}
        </div>
        <button className="sc-open" onClick={() => setOpen(true)}>📅 العام كاملاً<small>الإجازات والأسابيع</small></button>
      </div>
      <div className="sc-tl">
        <div className="sc-bar"><div className="done" style={{ width: st.pct + "%" }} />
          {segs.map((e, i) => <div key={i} className="seg" title={e.n} style={{ right: pos(e.a) + "%", width: Math.max(0.7, pos(e.b) - pos(e.a) + 100 / ((y1 - y0) / DAY)) + "%", background: T[e.t].c, opacity: e.study ? .7 : 1 }} />)}
          {!st.before && !st.after && <div className="now" style={{ right: st.pct + "%" }} title="اليوم" />}
        </div>
        <div className="sc-ml"><span>بداية العام {ar(gShort(D(R.t1[0])))}</span><span>منتصف العام</span><span>نهاية العام {ar(gShort(D(R.t2[1])))}</span></div>
      </div>
    </div>
    {open && <><div className="sc-ov" onClick={() => setOpen(false)} />
      <aside className="sc-dr sc" role="dialog" aria-label="التقويم الدراسي">
        <div className="sc-dh"><button className="sc-x" onClick={() => setOpen(false)} aria-label="إغلاق">✕</button>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#F5D77A", position: "relative", zIndex: 1 }}>وزارة التعليم • العام الدراسي</div>
          <div style={{ fontSize: 24, fontWeight: 900, position: "relative", zIndex: 1 }}>التقويم الدراسي ١٤٤٨ / ١٤٤٩هـ</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#cfe3f5", position: "relative", zIndex: 1 }}>٢٠٢٦ – ٢٠٢٧م • {head}</div>
          <div className="sc-rg">{Object.entries(REGIONS).map(([k, r]) => <button key={k} className={k === rg ? "on" : ""} onClick={() => setRg(k)}>{r.n}<small>{r.s}</small></button>)}</div>
        </div>
        <div className="sc-tabs">{[["ev", "🎯 المحطات والإجازات"], ["wk", "🗓 الأسابيع"], ["mo", "📆 الأشهر"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
        <div className="sc-body">
          <div className="sc-note">ℹ️ {R.note}</div>
          {tab !== "ev" && <div className="sc-leg">{["nat", "aut", "mid", "fnd", "fitr", "adha", "extra"].concat(R.exams ? ["exam"] : []).map(k => <span key={k}><i style={{ background: T[k].c }} />{T[k].n}</span>)}<span><i style={{ background: "#0A2A4A" }} />اليوم</span></div>}
          {tab === "ev" && R.ev.map((e, i) => <EventCard key={i} e={e} now={now} />)}
          {tab === "wk" && <Weeks R={R} Y={Y} now={now} />}
          {tab === "mo" && <Months R={R} Y={Y} now={now} />}
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 16 }}><button className="sc-open" style={{ minWidth: 0 }} onClick={() => window.print()}>🖨️ طباعة</button></div>
        </div>
      </aside></>}
  </div>;
}
export default SchoolCal;
