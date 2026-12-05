// ══════════════════════════════════════════════════════════════════════════════
// 🌟 «اكتشف موهبتك» — دليل مصوّر للبرنامج الوطني للكشف عن الموهوبين (موهبة) + تسجيل رغبة الطالب
//   • تبويب في بوابة الطالب/ولي الأمر: الشرح الكامل + اختبار سمات + نموذج «سجّلني» (يُربط تلقائياً بالاسم والفصل)
//   • صفحة الإدارة: المسجلون حسب الفصل والمستوى، المتابعة حتى نتيجة المقياس، الإضافة من الكشوف، الطباعة، ضبط الموعد
// المصادر: موقع موهبة (mawhiba.sa) — صفحة البرنامج الوطني للكشف عن الموهوبين، والمركز الوطني للقياس، وأخبار وزارة التعليم.
// قاعدة البيانات:  school-talent/{sid} = { sid, n, ck, g, ints[], nom, prev, ph, tr, at, st, sc, nt }   •   school-talent-cfg = { dl, yr, note }
// ══════════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-talent", CFG = "school-talent-cfg";
const NAVY = "#0b2545", GOLD = "#c9a227", TEAL = "#0e7490", PURP = "#6d28d9";
const DL0 = "2026-12-28"; // آخر موعد للتسجيل في النسخة ١٧ وفق إعلان موهبة (قابل للتعديل من الإدارة)
const MAWHIBA = "https://www.mawhiba.sa", QIYAS = "https://www.etec.gov.sa";
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ixKey = s => String(s).replace(/[.#$[\]/]/g, "");
const hij = ms => { try { return new Date(ms).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };
const gOf = ck => { const m = String(ck || "").match(/^(\d)/); return m ? +m[1] : 0; }; // ١،٢،٣ متوسط
const LV = g => g === 3 ? 3 : g ? 2 : 0;
const G_NAME = { 1: "الأول المتوسط", 2: "الثاني المتوسط", 3: "الثالث المتوسط" };
const INTS = [["math", "الرياضيات", "➗"], ["sci", "العلوم", "🔬"], ["lang", "اللغة والقراءة", "📖"], ["tech", "التقنية والبرمجة", "💻"], ["robot", "الروبوت والهندسة", "🤖"], ["med", "الطب والأحياء", "🩺"], ["art", "الإبداع والابتكار", "🎨"], ["lead", "القيادة والريادة", "🚀"]];
const ST = { new: ["سجّل رغبته", "#475569", "#f1f5f9"], nom: ["رُشّح (ترشيح مدعوم)", "#0e7490", "#cffafe"], reg: ["سُجّل في قياس", "#1d4ed8", "#dbeafe"], done: ["أدى المقياس", "#6d28d9", "#ede9fe"], pass: ["مجتاز 🌟", "#15803d", "#dcfce7"], fail: ["لم يجتز", "#b45309", "#fef3c7"] };
const TRAITS = ["أطرح أسئلة كثيرة عن «لماذا» و«كيف» وأبحث عن الإجابات بنفسي", "أتعلم الأشياء الجديدة بسرعة وأتذكرها بسهولة", "أستمتع بحل الألغاز والمسائل الصعبة أكثر من السهلة", "أقرأ كثيراً خارج الكتب المدرسية", "ألاحظ تفاصيل وأنماطاً لا يلاحظها زملائي", "أبتكر حلولاً أو أفكاراً غير مألوفة", "أتعمق في موضوع يشدني لساعات دون ملل", "أحب الأجهزة والبرمجة أو تفكيك الأشياء لمعرفة طريقة عملها", "أفضّل التحدي والمهام التي تتطلب تفكيراً", "يلجأ إليّ زملائي لشرح ما لم يفهموه"];

const CSS = `.tl{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:14px}.tl *{box-sizing:border-box}
.tl-hero{position:relative;overflow:hidden;border-radius:26px;color:#fff;padding:20px;background:radial-gradient(circle at 85% 15%,rgba(201,162,39,.5),transparent 40%),radial-gradient(circle at 10% 90%,rgba(109,40,217,.55),transparent 45%),linear-gradient(135deg,#0b2545,#1e1b4b 60%,#312e81);border-bottom:4px solid #c9a227;display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center}
.tl-hero h1{margin:0;font-size:28px;font-weight:900;line-height:1.35}.tl-hero h1 span{color:#fcd34d}.tl-hero p{margin:6px 0 0;font-size:14.5px;font-weight:700;line-height:1.95;opacity:.95}
@media(max-width:680px){.tl-hero{grid-template-columns:1fr}.tl-hero svg{max-width:240px;margin:0 auto}}
.tl-cd{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:center}.tl-cd div{background:rgba(255,255,255,.12);border:1px solid rgba(252,211,77,.5);border-radius:14px;padding:6px 12px;text-align:center;min-width:64px}.tl-cd b{display:block;font-size:24px;color:#fcd34d;line-height:1.1}.tl-cd small{font-size:11px;font-weight:800;opacity:.9}
.tl-sec{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:16px;box-shadow:0 2px 14px rgba(15,23,42,.05)}
.tl-h{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:18px;font-weight:900;color:#0b2545}.tl-h i{font-style:normal;width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,#0b2545,#312e81);color:#fcd34d;display:grid;place-items:center;font-size:17px;box-shadow:0 3px 0 #c9a227}
.tl-p{font-size:14px;font-weight:700;line-height:2;color:#334155;margin:0}
.tl-grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.tl-card{border:1.5px solid #e2e8f0;border-radius:18px;padding:12px;background:linear-gradient(180deg,#fff,#f8fafc);position:relative;overflow:hidden}.tl-card::before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--c,#c9a227)}
.tl-card b{display:block;font-size:15px;color:#0b2545;margin:6px 0 2px}.tl-card p{margin:0;font-size:12.8px;font-weight:700;color:#475569;line-height:1.85}
.tl-lv{display:grid;gap:10px;grid-template-columns:repeat(3,1fr)}@media(max-width:640px){.tl-lv{grid-template-columns:1fr}}
.tl-lv div{border:2px solid #e2e8f0;border-radius:18px;padding:12px;text-align:center;background:#fff}.tl-lv div.me{border-color:#c9a227;background:linear-gradient(180deg,#fffbeb,#fff);box-shadow:0 10px 24px -16px #c9a227}.tl-lv b{display:block;font-size:16px;color:#0b2545}.tl-lv small{display:block;font-size:12.5px;font-weight:800;color:#64748b;line-height:1.8}
.tl-steps{display:grid;gap:0;counter-reset:s}.tl-step{display:grid;grid-template-columns:44px 1fr;gap:10px;position:relative;padding-bottom:12px}.tl-step:not(:last-child)::after{content:"";position:absolute;right:21px;top:44px;bottom:0;width:2px;background:repeating-linear-gradient(#c9a227 0 6px,transparent 6px 11px)}
.tl-step span{width:44px;height:44px;border-radius:50%;background:#0b2545;color:#fcd34d;display:grid;place-items:center;font-weight:900;font-size:18px;border:3px solid #c9a227}.tl-step b{font-size:15px;color:#0b2545}.tl-step p{margin:2px 0 0;font-size:13px;font-weight:700;color:#475569;line-height:1.85}
.tl-two{display:grid;gap:10px;grid-template-columns:1fr 1fr}@media(max-width:640px){.tl-two{grid-template-columns:1fr}}
.tl-nom{border-radius:20px;padding:14px;color:#fff}.tl-nom h3{margin:0 0 6px;font-size:17px}.tl-nom ul{margin:0;padding-right:18px;font-size:13.2px;font-weight:700;line-height:2}
.tl-btn{font:inherit;font-weight:900;border-radius:13px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:9px 15px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;justify-content:center;text-decoration:none;white-space:nowrap}.tl-btn.p{background:linear-gradient(135deg,#0b2545,#312e81);color:#fff;border-color:#0b2545;box-shadow:0 4px 0 #c9a227}.tl-btn.g{background:#c9a227;border-color:#c9a227;color:#0b2545}.tl-btn.s{padding:5px 11px;font-size:12.5px}.tl-btn:disabled{opacity:.5;cursor:not-allowed}
.tl-chip{font:inherit;font-weight:800;font-size:13.5px;border-radius:999px;padding:7px 13px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;cursor:pointer}.tl-chip.on{background:#0b2545;color:#fff;border-color:#c9a227}
.tl-inp{font:inherit;width:100%;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 12px;background:#f8fafc;font-weight:700;font-size:14px;outline:none}.tl-inp:focus{border-color:#c9a227;background:#fff}
.tl-tr{display:flex;gap:8px;align-items:flex-start;border:1px solid #e2e8f0;border-radius:12px;padding:8px 10px;cursor:pointer;font-weight:700;font-size:13.5px;line-height:1.8;background:#fff}.tl-tr.on{border-color:#c9a227;background:#fffbeb}
.tl-meter{height:14px;border-radius:99px;background:#f1f5f9;overflow:hidden}.tl-meter i{display:block;height:100%;background:linear-gradient(90deg,#0e7490,#6d28d9,#c9a227);border-radius:99px;transition:width .4s}
.tl-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.tl-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.85}
.tl-tabs{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;z-index:5;background:rgba(248,250,252,.92);backdrop-filter:blur(6px);padding:6px 0}
.tl-kpi{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}.tl-kpi div{background:#fff;border:1.5px solid #e2e8f0;border-top:4px solid var(--c);border-radius:16px;padding:9px 12px}.tl-kpi b{font-size:24px;color:var(--c);display:block}.tl-kpi small{font-size:12px;font-weight:800;color:#64748b}
.tl-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid #e2e8f0;border-radius:14px;padding:8px 10px;background:#fff}`;
const Wrap = ({ children }) => <div className="tl"><style>{CSS}</style>{children}</div>;

// ── رسومات
function HeroArt({ w = 250 }) {
  return <svg viewBox="0 0 280 240" width={w} style={{ display: "block", maxWidth: "100%" }} aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#c9a227" /></linearGradient><radialGradient id="tglow"><stop offset="0" stopColor="#fcd34d" stopOpacity=".7" /><stop offset="1" stopColor="#fcd34d" stopOpacity="0" /></radialGradient></defs>
    <circle cx="140" cy="100" r="92" fill="url(#tglow)" />
    <g transform="translate(140,98)"><path d="M-38 6c0-30 18-50 38-50s38 20 38 50c0 14-8 24-14 32v14h-48v-14c-6-8-14-18-14-32z" fill="url(#tg)" stroke="#fff" strokeWidth="3" /><rect x="-20" y="54" width="40" height="8" rx="4" fill="#fff" /><rect x="-16" y="66" width="32" height="7" rx="3.5" fill="#fff" opacity=".85" />
      <path transform="translate(-14,-6) scale(1.15)" d="M12 0l3.2 8 8.6.7-6.6 5.6 2 8.4L12 18.2 4.8 22.7l2-8.4L.2 8.7 8.8 8z" fill="#0b2545" /></g>
    {[[52, 54, "⚛️"], [228, 60, "🧬"], [40, 160, "➗"], [238, 162, "💻"], [140, 222, "🤖"]].map(([x, y, e], i) => <g key={i}><circle cx={x} cy={y} r="22" fill="rgba(255,255,255,.14)" stroke="rgba(252,211,77,.6)" strokeWidth="1.5" /><text x={x} y={y + 7} textAnchor="middle" fontSize="20">{e}</text></g>)}
    {[[90, 24], [196, 26], [20, 104], [262, 112], [86, 206], [200, 208]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) scale(.5)`} d="M12 0l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="#fcd34d" opacity=".9" />)}
    <path d="M78 76 Q140 30 202 76" stroke="rgba(252,211,77,.55)" strokeWidth="1.5" fill="none" strokeDasharray="4 5" /><path d="M62 150 Q140 196 218 150" stroke="rgba(252,211,77,.55)" strokeWidth="1.5" fill="none" strokeDasharray="4 5" />
  </svg>;
}
const DomIcon = ({ k }) => { const P = { flex: [PURP, <g key="f"><circle cx="24" cy="24" r="9" fill="none" stroke="#fff" strokeWidth="3" /><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>], sci: [TEAL, <g key="s"><path d="M19 8h10M21 8v12l-9 16a3 3 0 002.6 4.5h18.8A3 3 0 0036 36l-9-16V8" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" /><circle cx="22" cy="33" r="2.5" fill="#fcd34d" /><circle cx="28" cy="29" r="2" fill="#fcd34d" /></g>], lang: ["#b45309", <g key="l"><path d="M8 12c6-3 11-3 16 1 5-4 10-4 16-1v24c-6-3-11-3-16 1-5-4-10-4-16-1z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" /><path d="M24 13v24" stroke="#fff" strokeWidth="3" /></g>], math: [NAVY, <g key="m"><rect x="9" y="9" width="30" height="30" rx="5" fill="none" stroke="#fff" strokeWidth="3" /><path d="M15 18h8M19 14v8M27 18h7M15 31l6-6M21 31l-6-6M27 28h7M27 32h7" stroke="#fcd34d" strokeWidth="2.6" strokeLinecap="round" /></g>] }[k];
  return <svg viewBox="0 0 48 48" width="48" height="48"><rect width="48" height="48" rx="14" fill={P[0]} />{P[1]}</svg>; };

function useCountdown(dl) { const [now, setNow] = useState(Date.now()); useEffect(() => { const t = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(t); }, []);
  const end = new Date(dl + "T23:59:00+03:00").getTime(); const d = end - now; return d > 0 ? { d: Math.floor(d / 864e5), h: Math.floor(d % 864e5 / 36e5), m: Math.floor(d % 36e5 / 6e4), open: true } : { open: false }; }

// ══════════ الدليل المصوّر (مشترك) ══════════
function Guide({ cfg, g, onReg }) {
  const cd = useCountdown(cfg.dl || DL0); const lv = LV(g);
  return <>
    <div className="tl-hero"><div>
      <h1>🌟 اكتشف <span>موهبتك</span>… وابدأ رحلتك مع «موهبة»</h1>
      <p>البرنامج الوطني للكشف عن الموهوبين بوابتك إلى برامج إثرائية في أعرق الجامعات، ومسابقات محلية ودولية، وفصول متقدمة. سجّل رغبتك هنا لتتابعك المدرسة في الترشيح والتسجيل للمقياس، ويُلحقك معلم الموهوبين بالاختبار.</p>
      {cd.open ? <div className="tl-cd"><span style={{ fontWeight: 900, fontSize: 13 }}>⏳ يغلق التسجيل خلال</span><div><b>{ar(cd.d)}</b><small>يوماً</small></div><div><b>{ar(cd.h)}</b><small>ساعة</small></div><div><b>{ar(cd.m)}</b><small>دقيقة</small></div></div>
        : <div className="tl-cd"><div style={{ minWidth: 0 }}><small>انتهت فترة التسجيل المعلنة — سجّل رغبتك ليُرشحك معلم الموهوبين في الدورة القادمة</small></div></div>}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>{onReg && <button className="tl-btn g" onClick={onReg}>✍️ سجّلني الآن</button>}<a className="tl-btn" href={MAWHIBA} target="_blank" rel="noreferrer">🌐 موقع موهبة</a></div>
    </div><HeroArt /></div>

    <div className="tl-sec"><div className="tl-h"><i>💡</i>ما البرنامج الوطني للكشف عن الموهوبين؟</div>
      <p className="tl-p">برنامج سنوي منذ عام ٢٠١١م بشراكة بين <b>وزارة التعليم</b> و<b>مؤسسة الملك عبدالعزيز ورجاله للموهبة والإبداع «موهبة»</b> و<b>هيئة تقويم التعليم والتدريب (المركز الوطني للقياس)</b>. يهدف إلى اكتشاف المواهب الوطنية الكامنة وصقلها عبر برامج الرعاية المناسبة. وبوابته <b>«مقياس موهبة للقدرات العقلية المتعددة»</b>: المحطة الأولى لرحلة الطالب الموهوب، ومدخل معظم خدمات موهبة وبرامجها.</p>
      <div className="tl-grid" style={{ marginTop: 10 }}>{[["🏛️", "٣ جهات وطنية", "وزارة التعليم • موهبة • المركز الوطني للقياس", GOLD], ["🎯", "من الثالث الابتدائي", "حتى الأول الثانوي، في ثلاثة مستويات", TEAL], ["🖥️", "اختبار محوسب", "في مقرات قياس، باللغة العربية أو الإنجليزية", PURP], ["🔁", "مرة لكل مستوى", "يحق للطالب دخول المقياس مرة واحدة في كل مستوى", NAVY]].map(([e, t, d, c]) => <div key={t} className="tl-card" style={{ "--c": c }}><span style={{ fontSize: 26 }}>{e}</span><b>{t}</b><p>{d}</p></div>)}</div></div>

    <div className="tl-sec"><div className="tl-h"><i>🎓</i>هل أنا مستهدف هذا العام؟</div>
      <div className="tl-lv">{[[1, "المستوى الأول", "الثالث والرابع والخامس الابتدائي", "٦٤ سؤالاً"], [2, "المستوى الثاني", "السادس الابتدائي والأول والثاني المتوسط", "٩٦ سؤالاً"], [3, "المستوى الثالث", "الثالث المتوسط والأول الثانوي", "١٢٠ سؤالاً"]].map(([n, t, d, q]) => <div key={n} className={lv === n ? "me" : ""}>{lv === n && <span className="tl-pill" style={{ background: GOLD, color: NAVY, marginBottom: 4 }}>⭐ مستواك{g ? ` — ${G_NAME[g]}` : ""}</span>}<b>{t}</b><small>{d}</small><small style={{ color: NAVY }}>📝 {q}</small></div>)}</div>
      <p className="tl-note" style={{ marginTop: 8 }}>💡 طلاب الأول والثاني المتوسط يدخلون المستوى الثاني إن فاتهم في السادس الابتدائي، وطلاب الثالث المتوسط هم الفرصة الأساسية للمستوى الثالث — فلا تفوّت دورك.</p></div>

    <div className="tl-sec"><div className="tl-h"><i>🧠</i>ماذا يقيس «مقياس موهبة»؟</div>
      <div className="tl-grid">{[["flex", "المرونة العقلية", "سرعة التكيف مع الأنماط الجديدة وإيجاد علاقات غير مألوفة"], ["math", "الاستدلال الرياضي والمكاني", "التفكير في الأعداد والأشكال والتصور المكاني"], ["sci", "الاستدلال العلمي والميكانيكي", "فهم الظواهر العلمية والآلات والعلاقات السببية"], ["lang", "الاستدلال اللغوي وفهم المقروء", "إدراك المعاني والعلاقات بين الكلمات وفهم النصوص"]].map(([k, t, d]) => <div key={k} className="tl-card" style={{ display: "flex", gap: 10, alignItems: "flex-start", "--c": "transparent" }}><DomIcon k={k} /><div><b style={{ marginTop: 0 }}>{t}</b><p>{d}</p></div></div>)}</div>
      <div className="tl-grid" style={{ marginTop: 10 }}>{[["📊", "الدرجة", "من ١٠٠٠ إلى ٢٠٠٠، وتختلف درجة التأهيل حسب كل برنامج"], ["🧭", "الفائدة", "تعرّف نقاط قوتك وضعفك لتُبنى لك خطة رعاية مناسبة"], ["⚠️", "تنبيه", "التسجيل في صف غير صفك الفعلي أو مخالفة السياسات يحجب الدرجة"]].map(([e, t, d]) => <div key={t} className="tl-card" style={{ "--c": "#cbd5e1" }}><span style={{ fontSize: 22 }}>{e}</span><b>{t}</b><p>{d}</p></div>)}</div></div>

    <div className="tl-sec"><div className="tl-h"><i>🛤️</i>طريقتان للترشيح</div><div className="tl-two">
      <div className="tl-nom" style={{ background: `linear-gradient(135deg,${TEAL},#155e75)` }}><h3>🤝 الترشيح المدعوم (عن طريق المدرسة)</h3><ul><li>يرشحك معلم الموهوبين عبر ممثلي الموهوبين في إدارة التعليم.</li><li><b>دون رسوم</b> على الطالب.</li><li>سجّل رغبتك في هذه الصفحة لتكون ضمن قائمة المدرسة للترشيح.</li><li>إذا أبلغك معلم الموهوبين بترشيحك فاتبع تعليماته لتأكيد الحضور.</li></ul></div>
      <div className="tl-nom" style={{ background: `linear-gradient(135deg,${PURP},#4c1d95)` }}><h3>🙋 الترشيح الذاتي (يسجّل ولي الأمر)</h3><ul><li>التسجيل عبر موقع قياس (هيئة تقويم التعليم والتدريب).</li><li>مساهمة ولي الأمر: <b>٢٠٠ ريال</b>.</li><li>تختار مقر الاختبار وموعده ولغته.</li><li>بعد التسجيل أبلغ المدرسة من هذه الصفحة لنتابعك.</li></ul></div></div></div>

    <div className="tl-sec"><div className="tl-h"><i>🧾</i>خطوات التسجيل الذاتي في المقياس</div><div className="tl-steps">{[["ادخل منصة التسجيل في قياس", "من موقع هيئة تقويم التعليم والتدريب، بإنشاء حساب أو الدخول بالحساب السابق."], ["أكّد بياناتك", "الاسم والصف الفعلي والمدرسة وإدارة التعليم — بدقة؛ فالطالب يتحمل نتيجة الخطأ."], ["اختر «مقياس موهبة للقدرات العقلية المتعددة»", "ضمن الاختبارات المتاحة للبرنامج الوطني للكشف عن الموهوبين."], ["حدد المقر والموعد واللغة", "عربية أو إنجليزية — والمقاعد محدودة فلا تنتظر الأيام الأخيرة."], ["وافق على الشروط وادفع المساهمة", "٢٠٠ ريال للترشيح الذاتي، ثم احتفظ برسالة إتمام التسجيل."], ["يوم الاختبار", "احضر مبكراً مع إثبات الهوية المطلوب والتزم بتعليمات قياس."]].map(([t, d], i) => <div key={i} className="tl-step"><span>{ar(i + 1)}</span><div><b>{t}</b><p>{d}</p></div></div>)}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><a className="tl-btn p" href={QIYAS} target="_blank" rel="noreferrer">🖥️ موقع قياس</a><a className="tl-btn" href={MAWHIBA} target="_blank" rel="noreferrer">🌐 صفحة البرنامج في موهبة</a></div></div>

    <div className="tl-sec"><div className="tl-h"><i>🚀</i>ماذا ينتظرك بعد اجتياز المقياس؟</div><div className="tl-grid">{[
      ["☀️", "برنامج موهبة الإثرائي الصيفي", "ثلاثة أسابيع مع جامعات ومراكز بحثية، بوحدات في الروبوت والبرمجة والفيزياء والهندسة والطب والأمن السيبراني وعلم البيانات.", GOLD],
      ["🏫", "فصول موهبة", "فصول في مدارس شريكة متميزة بمناهج إثرائية إضافية ومعلمين ذوي كفاءة عالية.", TEAL],
      ["🔬", "معرض «إبداع» للعلوم والهندسة", "حوّل فكرتك إلى مشروع بحثي ينافس محلياً، والطريق إلى المعارض الدولية.", PURP],
      ["🏆", "المسابقات والأولمبيادات", "كانجارو للرياضيات، وبيبراس للمعلوماتية، ومسابقة موهوب، والأولمبيادات العلمية.", NAVY],
      ["🌍", "المنافسات الدولية", "تمثيل المملكة في مسابقات عالمية — شاركت موهبة في ١٩ مسابقة في ١٩ دولة.", "#be123c"],
      ["🧑‍🏫", "رعاية الموهوبين في المدرسة", "برامج إثرائية ومتابعة من معلم الموهوبين وفق نتيجتك ونقاط قوتك.", "#15803d"]].map(([e, t, d, c]) => <div key={t} className="tl-card" style={{ "--c": c }}><span style={{ fontSize: 28 }}>{e}</span><b>{t}</b><p>{d}</p></div>)}</div>
      <p className="tl-note" style={{ marginTop: 8 }}>تختلف الدرجات المؤهلة لكل برنامج، وتُعلن شروطه ومواعيده في موقع موهبة.</p></div>
  </>;
}

// ── اختبار السمات (مؤشر للترشيح وليس تشخيصاً)
function Traits({ v, set }) {
  const n = v.length; const pct = Math.round(n / TRAITS.length * 100);
  return <div className="tl-sec"><div className="tl-h"><i>🔎</i>هل تظهر عليك سمات الموهبة؟</div><p className="tl-note">اختر ما ينطبق عليك بصدق — النتيجة مؤشر يساعد معلم الموهوبين، وليست حكماً؛ فالمقياس هو الفيصل.</p>
    <div style={{ display: "grid", gap: 6, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", marginTop: 8 }}>{TRAITS.map((t, i) => { const on = v.includes(i); return <label key={i} className={"tl-tr" + (on ? " on" : "")}><input type="checkbox" checked={on} onChange={() => set(on ? v.filter(x => x !== i) : [...v, i])} style={{ width: 18, height: 18, marginTop: 4 }} />{t}</label>; })}</div>
    <div style={{ marginTop: 10 }}><div className="tl-meter"><i style={{ width: pct + "%" }} /></div><b style={{ fontSize: 14, color: NAVY }}>{n >= 7 ? "🌟 مؤشرات قوية — لا تتردد في التسجيل!" : n >= 4 ? "✨ مؤشرات واعدة — جرّب المقياس واكتشف قدراتك." : "💪 كل طالب لديه قدرات كامنة — المقياس يكشف ما لا تراه بنفسك."} ({ar(n)} من {ar(TRAITS.length)})</b></div></div>;
}

// ══════════ صفحة الطالب / ولي الأمر ══════════
export function TalentStudent({ api, me }) {
  const sid = me && me.sid ? ixKey(me.sid) : ""; const g = gOf(me && me.ck);
  const [cfg, setCfg] = useState({}); const [rec, setRec] = useState(undefined); const [tab, setTab] = useState("guide"); const [tr, setTr] = useState([]);
  const [f, setF] = useState({ ints: [], nom: "sup", prev: "", ph: "", ok: false }); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  useEffect(() => { api.maGet(CFG).then(c => setCfg(obj(c))).catch(() => {}); if (sid) api.maGet(`${NODE}/${sid}`).then(r => { setRec(r || null); if (r) { setTr(Array.isArray(r.tr) ? r.tr : []); setF(x => ({ ...x, ints: r.ints || [], nom: r.nom || "sup", prev: r.prev || "", ph: r.ph || "", ok: true })); } }).catch(() => setRec(null)); else setRec(null); }, [sid]);
  const save = async () => { if (!sid) return setErr("ادخل من حسابك في بوابة الطالب"); if (!f.ints.length) return setErr("اختر مجالاً واحداً على الأقل من اهتماماتك"); if (!f.ok) return setErr("أكّد الإقرار أولاً");
    setBusy(true); setErr(""); const o = { ...(rec || {}), sid, n: me.name, ck: me.ck || "", g, ints: f.ints, nom: f.nom, prev: f.prev.trim().slice(0, 40), ph: f.ph.replace(/[^\d+٠-٩]/g, "").slice(0, 15), tr, at: rec && rec.at || Date.now(), up: Date.now(), st: rec && rec.st || (f.nom === "self" ? "reg" : "new") };
    const ok = await api.maPut(`${NODE}/${sid}`, o); setBusy(false); if (!ok) return setErr("تعذّر الحفظ — أعد المحاولة"); setRec(o);
    try { api.push && !rec && api.push({ to: { roles: ["a"] }, title: "🌟 تسجيل جديد في «اكتشف موهبتك»", body: `${me.name} — ${G_NAME[g] || ""}`, url: "/#staff:talent" }); } catch {} };
  const S = rec && (ST[rec.st] || ST.new);
  return <Wrap>
    <div className="tl-tabs">{[["guide", "📘 الدليل الشامل"], ["traits", "🔎 سمات الموهبة"], ["reg", rec ? "✅ تسجيلي" : "✍️ سجّلني"]].map(([k, l]) => <button key={k} className={"tl-chip" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "guide" && <Guide cfg={cfg} g={g} onReg={() => setTab("reg")} />}
    {tab === "traits" && <><Traits v={tr} set={setTr} /><button className="tl-btn p" onClick={() => setTab("reg")}>✍️ التالي: سجّل رغبتك</button></>}
    {tab === "reg" && (rec === undefined ? <div className="tl-sec tl-note">⏳</div> : <div className="tl-sec" style={{ display: "grid", gap: 12 }}>
      <div className="tl-h"><i>✍️</i>{rec ? "تسجيلك في «اكتشف موهبتك»" : "سجّل رغبتك في الترشيح لمقياس موهبة"}</div>
      {rec && <div className="tl-row" style={{ borderInlineStart: `5px solid ${S[1]}`, background: S[2] }}><b style={{ color: S[1], fontSize: 15 }}>الحالة: {S[0]}</b>{rec.sc ? <span className="tl-pill" style={{ background: "#fff", color: NAVY }}>درجة المقياس: {ar(rec.sc)}</span> : null}<span className="tl-note">سُجّل {hij(rec.at)}</span>{rec.nt ? <div style={{ flexBasis: "100%", fontWeight: 800, color: NAVY }}>💬 من المدرسة: {rec.nt}</div> : null}</div>}
      <div className="tl-row" style={{ background: "#f8fafc" }}><b>👤 {me.name}</b><span className="tl-pill" style={{ background: "#e0e7ff", color: NAVY }}>{api.className ? api.className(me.ck) : me.ck}</span>{LV(g) ? <span className="tl-pill" style={{ background: "#fef3c7", color: "#92400e" }}>المستوى {LV(g) === 3 ? "الثالث" : "الثاني"} في المقياس</span> : null}</div>
      <div><b style={{ color: NAVY }}>مجالات اهتمامك</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>{INTS.map(([k, l, e]) => <button key={k} type="button" className={"tl-chip" + (f.ints.includes(k) ? " on" : "")} onClick={() => setF(x => ({ ...x, ints: x.ints.includes(k) ? x.ints.filter(y => y !== k) : [...x.ints, k] }))}>{e} {l}</button>)}</div></div>
      <div><b style={{ color: NAVY }}>طريقة الترشيح</b><div className="tl-two" style={{ marginTop: 6 }}>{[["sup", "🤝 أرغب أن ترشحني المدرسة (ترشيح مدعوم)", "يرشحك معلم الموهوبين حسب المقاعد المتاحة"], ["self", "🙋 سجّلت ذاتياً في قياس", "أبلغ المدرسة لتتابعك وتهيئك للاختبار"]].map(([k, t, d]) => <label key={k} className={"tl-tr" + (f.nom === k ? " on" : "")}><input type="radio" checked={f.nom === k} onChange={() => setF(x => ({ ...x, nom: k }))} style={{ marginTop: 5 }} /><div><b>{t}</b><div className="tl-note">{d}</div></div></label>)}</div></div>
      <div className="tl-two"><input className="tl-inp" value={f.prev} onChange={e => setF(x => ({ ...x, prev: e.target.value }))} placeholder="درجتك السابقة في المقياس إن وجدت (اختياري)" /><input className="tl-inp" inputMode="tel" value={f.ph} onChange={e => setF(x => ({ ...x, ph: e.target.value }))} placeholder="جوال ولي الأمر للتواصل (اختياري)" /></div>
      {tr.length > 0 && <div className="tl-note">🔎 سمات الموهبة المختارة: {ar(tr.length)} من {ar(TRAITS.length)}</div>}
      <label className="tl-tr" style={{ background: "#fff" }}><input type="checkbox" checked={f.ok} onChange={e => setF(x => ({ ...x, ok: e.target.checked }))} style={{ width: 18, height: 18, marginTop: 4 }} />أقرّ بصحة البيانات وبرغبتي في الترشيح، وأن ولي أمري على علم بذلك، وأن الترشيح المدعوم يخضع للمقاعد المتاحة وتعليمات إدارة التعليم.</label>
      {err && <div style={{ color: "#b91c1c", fontWeight: 800 }}>⚠️ {err}</div>}
      <button className="tl-btn p" style={{ fontSize: 16 }} disabled={busy} onClick={save}>{busy ? "⏳ جارٍ الحفظ…" : rec ? "💾 تحديث تسجيلي" : "🌟 سجّلني لاكتشاف موهبتي"}</button>
      {rec && <p className="tl-note">✅ وصل تسجيلك لإدارة المدرسة ومعلم الموهوبين، وستتابع حالتك هنا: الترشيح ← التسجيل في قياس ← أداء المقياس ← النتيجة.</p>}
    </div>)}
  </Wrap>;
}

// ══════════ صفحة الإدارة ══════════
export function TalentAdmin({ api, me }) {
  const [all, setAll] = useState(null); const [cfg, setCfg] = useState({}); const [ros, setRos] = useState([]); const [fc, setFc] = useState(""); const [fs, setFs] = useState(""); const [q, setQ] = useState(""); const [tab, setTab] = useState("list"); const [msg, setMsg] = useState(""); const [add, setAdd] = useState("");
  const name = ck => api.className ? api.className(ck) : ck;
  useEffect(() => { (async () => { const [a, c, r] = await Promise.all([api.maGet(NODE), api.maGet(CFG), api.maGet(api.MA_ROSTER)]); setAll(Object.values(obj(a)).filter(x => x && x.sid)); setCfg(obj(c)); const L = []; Object.entries(obj(r)).forEach(([ck, c2]) => (Array.isArray(obj(c2).students) ? c2.students : Object.values(obj(obj(c2).students))).forEach(s => s && s.id && L.push({ sid: ixKey(s.id), n: s.name, ck }))); setRos(L); })().catch(() => setAll([])); }, []);
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 3000); };
  const upd = async (x, p) => { const n = { ...x, ...p, up: Date.now() }; await api.maPut(`${NODE}/${x.sid}`, n); setAll(a => a.map(y => y.sid === x.sid ? n : y)); };
  const addS = async sid => { const s = ros.find(r => r.sid === sid); if (!s || all.some(x => x.sid === sid)) return; const o = { sid, n: s.n, ck: s.ck, g: gOf(s.ck), ints: [], nom: "sup", tr: [], at: Date.now(), st: "nom", by: "teacher", nt: "" }; await api.maPut(`${NODE}/${sid}`, o); setAll(a => [...a, o]); setAdd(""); say("✅ أُضيف كترشيح من المدرسة"); };
  const del = async x => { if (!window.confirm(`حذف ${x.n} من القائمة؟`)) return; await api.maPut(`${NODE}/${x.sid}`, null); setAll(a => a.filter(y => y.sid !== x.sid)); };
  const saveCfg = async c => { setCfg(c); await api.maPut(CFG, c); say("✅ حُفظ"); };
  if (all === null) return <Wrap><div className="tl-sec tl-note" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  const V = all.filter(x => (!fc || x.ck === fc) && (!fs || (x.st || "new") === fs) && (!q.trim() || x.n.includes(q.trim()))).sort((a, b) => String(a.ck).localeCompare(String(b.ck)) || a.n.localeCompare(b.n, "ar"));
  const cks = [...new Set(all.map(x => x.ck))].sort(); const cnt = k => all.filter(x => (x.st || "new") === k).length;
  const printList = () => { const rows = V.map((x, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right">${esc(x.n)}</td><td>${esc(name(x.ck))}</td><td>${LV(x.g) === 3 ? "الثالث" : "الثاني"}</td><td>${x.nom === "self" ? "ذاتي" : "مدعوم"}</td><td style="font-size:10px">${esc((x.ints || []).map(k => (INTS.find(y => y[0] === k) || [0, ""])[1]).join("، "))}</td><td>${ar((x.tr || []).length)}/١٠</td><td>${(ST[x.st] || ST.new)[0]}</td><td>${x.sc ? ar(x.sc) : ""}</td></tr>`).join("");
    api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>المرشحون لمقياس موهبة</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:9mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:12px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:58px}h1{margin:0;color:${NAVY};font-size:19px;text-align:center}table{width:100%;border-collapse:collapse;margin-top:10px}th{background:${NAVY};color:#fff;padding:5px;border-bottom:2px solid ${GOLD}}td{border:1px solid #cbd5e1;padding:4px;text-align:center}tr:nth-child(even) td{background:#f8fafc}.sg{display:flex;justify-content:space-around;margin-top:22px;font-weight:800}</style></head><body>
<div class="hd"><div style="font-weight:800;line-height:1.7">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "")}</div><div><h1>كشف الطلاب الراغبين في الترشيح لمقياس موهبة للقدرات العقلية المتعددة</h1><div style="text-align:center;font-weight:800;color:#a16207">البرنامج الوطني للكشف عن الموهوبين • ${hij(Date.now())}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}</div>
<table><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>المستوى</th><th>الترشيح</th><th>الاهتمامات</th><th>السمات</th><th>الحالة</th><th>الدرجة</th></tr>${rows}</table>
<div class="sg"><div>معلم الموهوبين<br><br>..........</div><div>وكيل شؤون الطلاب<br><br>..........</div><div>مدير المدرسة<br><br>${esc(api.mgr || "")}</div></div><script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); };
  return <Wrap>
    <div className="tl-hero" style={{ padding: 16 }}><div><h1 style={{ fontSize: 22 }}>🌟 اكتشاف الموهوبين — متابعة الترشيح لمقياس موهبة</h1><p>يسجّل الطالب رغبته من بوابته بعد الاطلاع على الدليل المصوّر، فيظهر هنا باسمه وفصله ومستواه، وتتابعه حتى نتيجة المقياس. ويمكنك إضافة من يرشحه المعلمون مباشرة من الكشوف.</p></div><HeroArt w={150} /></div>
    {msg && <div className="tl-sec" style={{ padding: 10, fontWeight: 800, color: "#065f46", background: "#ecfdf5" }}>{msg}</div>}
    <div className="tl-kpi">{[["المسجلون", all.length, NAVY], ["الأول والثاني (المستوى ٢)", all.filter(x => LV(x.g) === 2).length, TEAL], ["الثالث (المستوى ٣)", all.filter(x => LV(x.g) === 3).length, PURP], ["رُشّحوا/سُجّلوا", cnt("nom") + cnt("reg"), "#1d4ed8"], ["أدوا المقياس", cnt("done") + cnt("pass") + cnt("fail"), "#7c3aed"], ["مجتازون 🌟", cnt("pass"), "#15803d"]].map(([l, n, c]) => <div key={l} style={{ "--c": c }}><b>{ar(n)}</b><small>{l}</small></div>)}</div>
    <div className="tl-tabs">{[["list", "📋 المسجلون"], ["guide", "👁️ معاينة صفحة الطالب"], ["set", "⚙️ الإعدادات"]].map(([k, l]) => <button key={k} className={"tl-chip" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "list" && <div className="tl-sec" style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><input className="tl-inp" style={{ flex: "1 1 180px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم" /><select className="tl-inp" style={{ flex: "0 1 160px" }} value={fc} onChange={e => setFc(e.target.value)}><option value="">كل الفصول</option>{cks.map(c => <option key={c} value={c}>{name(c)} ({ar(all.filter(x => x.ck === c).length)})</option>)}</select><select className="tl-inp" style={{ flex: "0 1 170px" }} value={fs} onChange={e => setFs(e.target.value)}><option value="">كل الحالات</option>{Object.entries(ST).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select><button className="tl-btn" onClick={printList}>🖨️ طباعة الكشف ({ar(V.length)})</button></div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: 13, color: NAVY }}>➕ ترشيح من المعلمين:</b><select className="tl-inp" style={{ flex: "1 1 260px" }} value={add} onChange={e => addS(e.target.value)}><option value="">اختر طالباً من كشوف المدرسة…</option>{[...new Set(ros.map(r => r.ck))].sort().map(ck => <optgroup key={ck} label={name(ck)}>{ros.filter(r => r.ck === ck && !all.some(x => x.sid === r.sid)).map(r => <option key={r.sid} value={r.sid}>{r.n}</option>)}</optgroup>)}</select></div>
      {!V.length && <div className="tl-note" style={{ textAlign: "center", padding: 14 }}>لا يوجد مسجلون بعد — يظهر للطلاب تبويب «🌟 اكتشف موهبتك» في بوابتهم.</div>}
      {V.map(x => { const S = ST[x.st || "new"]; return <div key={x.sid} className="tl-row" style={{ borderInlineStart: `5px solid ${S[1]}` }}>
        <div style={{ flex: "1 1 230px", minWidth: 0 }}><b>{x.n}</b> <span className="tl-pill" style={{ background: "#e0e7ff", color: NAVY }}>{name(x.ck)}</span> <span className="tl-pill" style={{ background: "#fef3c7", color: "#92400e" }}>م{LV(x.g) === 3 ? "٣" : "٢"}</span> <span className="tl-pill" style={{ background: x.nom === "self" ? "#ede9fe" : "#cffafe", color: x.nom === "self" ? PURP : TEAL }}>{x.nom === "self" ? "ذاتي" : x.by === "teacher" ? "ترشيح معلم" : "مدعوم"}</span>
          <div className="tl-note">{(x.ints || []).map(k => (INTS.find(y => y[0] === k) || [0, "", ""])[2] + " " + (INTS.find(y => y[0] === k) || [0, ""])[1]).join(" • ")}{(x.tr || []).length ? ` • السمات ${ar(x.tr.length)}/١٠` : ""}{x.prev ? ` • درجة سابقة ${x.prev}` : ""}{x.ph ? <> • 📞 <a href={`tel:${x.ph}`}>{x.ph}</a></> : ""}</div></div>
        <select className="tl-inp" style={{ width: 170, padding: "5px 8px", color: S[1], background: S[2], fontWeight: 900 }} value={x.st || "new"} onChange={e => upd(x, { st: e.target.value })}>{Object.entries(ST).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select>
        <input className="tl-inp" style={{ width: 96, padding: "5px 8px" }} inputMode="numeric" defaultValue={x.sc || ""} placeholder="الدرجة" onBlur={e => { const v = e.target.value.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, ""); if (v !== String(x.sc || "")) upd(x, { sc: v ? +v : null, ...(v && ["new", "nom", "reg"].includes(x.st || "new") ? { st: "done" } : {}) }); }} />
        <input className="tl-inp" style={{ flex: "1 1 160px", padding: "5px 8px" }} defaultValue={x.nt || ""} placeholder="ملاحظة تظهر للطالب" onBlur={e => e.target.value !== (x.nt || "") && upd(x, { nt: e.target.value })} />
        <button className="tl-btn s" onClick={() => del(x)}>🗑️</button></div>; })}</div>}
    {tab === "guide" && <Guide cfg={cfg} g={3} />}
    {tab === "set" && <div className="tl-sec" style={{ display: "grid", gap: 10 }}><div className="tl-h"><i>⚙️</i>إعدادات الصفحة</div>
      <label style={{ fontWeight: 800 }}>آخر موعد للتسجيل في المقياس (يظهر عدّاد تنازلي للطلاب)<input type="date" className="tl-inp" style={{ maxWidth: 220, display: "block", marginTop: 4 }} defaultValue={cfg.dl || DL0} onBlur={e => e.target.value && saveCfg({ ...cfg, dl: e.target.value })} /></label>
      <p className="tl-note">الافتراضي ٢٨ ديسمبر ٢٠٢٦م وفق إعلان النسخة السابعة عشرة من البرنامج. حدّثه كل عام عند إعلان موهبة الجديد.</p></div>}
  </Wrap>;
}
