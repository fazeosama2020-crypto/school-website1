// 🎯 نافس خطط وتدريب — صفحة واحدة تجمع كل ما يخص نافس: الخطط، السجلات، التدريب، النتائج والمتابعة
// لا تنسخ أي بيانات: تفتح الأدوات الأصلية نفسها داخلها مع زر رجوع موحد
import React, { useEffect, useState } from "react";
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]).replace(/(\d|[٠-٩])\.(?=[٠-٩])/g, "$1٫");
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
export const NH_T = "نافس خطط وتدريب";
const G = [
  { t: "الخطط", ic: "🗺️", c: "#0b3a6b", L: [
    ["plan", "📘", "الخطة التنفيذية للاستعداد لنافس", "الأهداف والمبررات، ومواءمة البرامج مع مهارات نافس، والمراحل الزمنية"],
    ["adamni", "🤝", "مبادرة ادعمني", "مبادرة علاجية لطلاب الثالث المتوسط استعداداً للاختبارات الوطنية"],
    ["ipadmin", "📈", "نافس في خطة التحسين", "بطاقة نتائج المدرسة في نافس والاحتياج المبني عليها"],
    ["opplan", "🗂️", "نافس في الخطة التشغيلية", "برامج القراءة والرياضيات والعلوم ومتابعة تنفيذها"]] },
  { t: "السجلات", ic: "📚", c: "#0b5c55", L: [
    ["team", "🎯", "سجل فريق اختبارات نافس", "الأعضاء والمهام، والأهداف، والمنجزات، والعقبات، وخطة العمل"],
    ["rec", "📒", "سجل واقع المدرسة في التدريب", "واقع كل مرحلة، وأضعف المهارات، والتوصيات، جاهز للطباعة"]] },
  { t: "التدريب", ic: "✏️", c: "#9a4b0c", L: [
    ["nafes", "📝", "منصة الاختبارات التدريبية", "إنشاء الاختبارات ونشرها وقائمة الطلاب المعتمدين"],
    ["nafsbooks", "📖", "مراجع نافس", "إنجاز الطلاب في مراجع لغتي والرياضيات والعلوم"],
    ["treasureadm", "🧭", "رحلة الكنز إلى نافس", "مسابقة تدريبية أسبوعية ومتابعة المشاركين"]] },
  { t: "النتائج والمتابعة", ic: "📊", c: "#5b2a86", L: [
    ["res", "📊", "نتائج الطلاب وتحليلها", "الدرجات والمهارات وتحليل الأسئلة لكل اختبار"],
    ["track", "📋", "من اختبر ومن بقي", "متابعة إنجاز كل طالب في كل اختبار"],
    ["pp", "📈", "التحسن بين القبلي والبعدي", "مقارنة المهارات قبل التدريب وبعده"],
    ["doc", "🩺", "فحص دخول الطلاب", "سبب تعذر دخول طالب إلى اختباره"]] },
];
const PG = { res: "nafes", track: "nafes", pp: "nafes", doc: "nafes", rec: "nafes", team: "nafes", plan: "activities", adamni: "activities" };
const LINKS = [["nafes", "الاختبارات التدريبية"], ["marji", "مراجع نافس"], ["treasure", "رحلة الكنز"]];
const CSS = `.nh{max-width:1120px;margin:0 auto;color:#0b2545;font-family:inherit}.nh *{box-sizing:border-box}.nh button{font-family:inherit;cursor:pointer}
.nh-hero{border-radius:22px;padding:22px 24px;color:#fff;background:linear-gradient(125deg,#061a33,#0b2545 50%,#0b4a6b);border-bottom:5px solid #c9a227}.nh-hero h1{margin:0;font-size:30px;font-weight:900;line-height:1.5;color:#fde68a}.nh-hero p{margin:2px 0 0;font-size:15px;font-weight:700;line-height:1.8}
.nh-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:16px}.nh-k div{background:rgba(255,255,255,.1);border:1px solid rgba(253,230,138,.4);border-radius:14px;padding:8px 12px;text-align:center}.nh-k b{display:block;font-size:25px;font-weight:900;line-height:1.5}.nh-k span{font-size:14px;font-weight:700}
.nh-g{margin-top:20px}.nh-g h2{margin:0 0 10px;font-size:20px;font-weight:900;color:var(--c);line-height:1.6}.nh-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(258px,1fr));gap:12px}
.nh-c{display:flex;gap:12px;align-items:flex-start;text-align:right;background:#fff;border:1.5px solid #dbe3ec;border-radius:16px;padding:14px;color:#0b2545;min-height:96px;transition:border-color .15s,box-shadow .15s}.nh-c:hover,.nh-c:focus-visible{border-color:var(--c);box-shadow:0 8px 20px -12px var(--c);outline:none}.nh-c i{font-style:normal;font-size:24px;width:46px;height:46px;border-radius:13px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--c) 12%,#fff)}.nh-c b{display:block;font-size:16.5px;font-weight:900;line-height:1.6}.nh-c small{display:block;font-size:14px;font-weight:600;color:#475569;line-height:1.7}
.nh-box{margin-top:20px;background:#fff;border:1.5px solid #dbe3ec;border-radius:18px;padding:16px 18px}.nh-box h2{margin:0 0 10px;font-size:18px;font-weight:900}.nh-r{display:grid;grid-template-columns:90px 1fr 170px;gap:12px;align-items:center;font-size:15px;font-weight:800;padding:6px 0}.nh-bar{position:relative;height:14px;border-radius:9px;background:#e8eef5}.nh-bar u{position:absolute;inset-block:0;right:0;border-radius:9px;background:#0b5c55}.nh-bar s{position:absolute;top:-4px;bottom:-4px;width:4px;border-radius:3px;background:#c9a227}
.nh-lk{display:flex;flex-wrap:wrap;gap:8px}.nh-lk button,.nh-top button{border:1.5px solid #c9a227;background:#fffdf3;color:#0b2545;border-radius:12px;padding:9px 16px;font-size:15px;font-weight:800}
.nh-top{max-width:1120px;margin:0 auto 10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-weight:800;font-size:15px;color:#475569}.nh-top button{background:#0b2545;color:#fff;border-color:#0b2545}
@media(max-width:620px){.nh-hero{padding:18px}.nh-hero h1{font-size:25px}.nh-r{grid-template-columns:76px 1fr;gap:6px 10px}.nh-r span:last-child{grid-column:1/-1;color:#475569;font-size:14px}.nh-k{grid-template-columns:1fr 1fr}}`;
export function NafsHub({ api, off = {}, render }) {
  const [v, setV] = useState(""), [K, setK] = useState(null), [cp, setCp] = useState("");
  useEffect(() => { let on = true; (async () => { const y = "school-nafs-rec/1448"; const [team, base, ex, stu] = await Promise.all([api.maGet(`${y}/team`), api.maGet(`${y}/base`), api.shallow("school-nq-ex"), api.maGet("school-nq-stu")].map(p => Promise.resolve(p).catch(() => null))); if (on) setK({ team: arr(team).length, base: arr(base), ex: Object.keys(ex || {}).length, stu: arr(stu && stu.list).length }); })(); return () => { on = false; }; }, []);
  const open = k => { setV(k); window.scrollTo({ top: 0 }); };
  const back = () => open("");
  const card = G.flatMap(g => g.L).find(x => x[0] === v);
  if (card) return <div dir="rtl" className="px-2 md:px-6 py-4"><style>{CSS}</style><div className="nh-top"><button type="button" onClick={back}>→ {NH_T}</button><span>{card[2]}</span></div>{render(v, back)}</div>;
  const copy = async h => { const u = location.origin + location.pathname + "#" + h; try { await navigator.clipboard.writeText(u); setCp(h); setTimeout(() => setCp(""), 2200); } catch { window.prompt("انسخ الرابط:", u); } };
  return <div dir="rtl" className="px-2 md:px-6 py-4"><style>{CSS}</style><div className="nh">
    <div className="nh-hero"><h1>🎯 {NH_T}</h1><p>كل ما يخص اختبارات نافس للصف الثالث المتوسط في مكان واحد: الخطط والسجلات والتدريب والنتائج.</p>
      {K && <div className="nh-k">{[[K.stu, "طالباً في القائمة المعتمدة"], [K.team, "عضواً في فريق نافس"], [K.ex, "اختباراً في المنصة"]].filter(x => x[0]).map(([n, t]) => <div key={t}><b>{ar(n)}</b><span>{t}</span></div>)}</div>}</div>
    {G.map(g => { const L = g.L.filter(x => !off[PG[x[0]] || x[0]]); return L.length ? <section key={g.t} className="nh-g" style={{ "--c": g.c }}><h2>{g.ic} {g.t}</h2><div className="nh-l">{L.map(([k, ic, t, d]) => <button type="button" key={k} className="nh-c" onClick={() => open(k)}><i>{ic}</i><span><b>{t}</b><small>{d}</small></span></button>)}</div></section> : null; })}
    {K && K.base.length > 0 && <div className="nh-box"><h2>مستهدفات نافس: نسبة من يبلغون الحد الأدنى للإتقان</h2>{K.base.map(b => <div key={b.s} className="nh-r"><span>{b.s}</span><div className="nh-bar"><u style={{ width: `${b.a}%` }} /><s style={{ right: `calc(${b.b}% - 2px)` }} /></div><span>{ar(b.a)}٪، والمستهدف {ar(b.b)}٪</span></div>)}</div>}
    <div className="nh-box"><h2>روابط الطلاب</h2><div className="nh-lk">{LINKS.map(([h, t]) => <button type="button" key={h} onClick={() => copy(h)}>{cp === h ? "✓ نُسخ الرابط" : `📋 ${t}`}</button>)}</div></div>
  </div></div>;
}
