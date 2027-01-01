// ══════════════════════════════════════════════════════════════════
// 🎯 المراجعة الشاملة للاختبارات المركزية — الثاني والثالث المتوسط (رابط عام بلا دخول: #review ، #review2 ، #review3)
//   رسالة البداية ← الصف ← المادة ← النموذج ← سؤال سؤال: الإجابة والشرح يظهران فور الحل ← تقييم المستوى وخطة المراجعة
//   المصادر: qb/math|sci|eng (نماذج المناطق ١٤٤٧هـ) • MathReviewData (رياضيات ٢) • /show/sc2.json • /rev/*.json
//   التقدم يُحفظ في جهاز الطالب فقط (بلا قاعدة بيانات ولا أسماء)
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { Mth } from "./mathAr.jsx";
import { F, Plot, NL, Table, QB_CSS } from "./QBank.jsx";

const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const AL = ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح"], EL = ["a", "b", "c", "d", "e", "f", "g", "h"];
const KEY = "cxrev-v1"; const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; } }; const store = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };
const J = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
const chunk = (S, n = 40, z = 25) => S.flatMap(s => { if (s.qs.length <= n) return [s]; const k = Math.ceil(s.qs.length / z), w = Math.ceil(s.qs.length / k); return Array.from({ length: k }, (_, i) => ({ ...s, id: `${s.id}-${i + 1}`, t: `${s.t} (${ar(i + 1)} من ${ar(k)})`, qs: s.qs.slice(i * w, (i + 1) * w) })); });
// نموذج من بنك الأسئلة ← أسئلة الاختيار والصح والخطأ فقط (تُصحَّح آلياً)
const fromQb = (D, ltr) => chunk([...D.models].sort((a, b) => /jeddah|j1447/.test(b.id) - /jeddah|j1447/.test(a.id)).map(M => ({ id: M.id, t: ltr ? `اختبار ${M.unit} — نهاية الفصل الأول ١٤٤٧هـ` : M.t, src: /الفصل \d|الفصل [٠-٩]/.test(M.t) ? M.unit : M.off ? "نموذج إجابة رسمي" : "محلول ومراجَع", qs: M.secs.flatMap(s => s.qs.map(q => s.col && !q.o && typeof q.a === "number" ? { ...q, o: s.col, L: s.L } : q).filter(q => (q.o && typeof q.a === "number") || q.k === "tf").map(q => ({ ...q, st: s.t, p: s.p, pa: s.pa, sf: s.f, base: "/qb/", ltr }))) })).filter(s => s.qs.length));
const G = {
  2: [
    { k: "m", t: "الرياضيات", i: "📐", c: "#1d4ed8", d: "١٢٠ سؤالاً على نمط الاختبارات المركزية", get: async () => { const { MR2_Q, MR2_LES } = await import("./MathReviewData.js"); const T = ["الأعداد النسبية", "الأعداد الحقيقية ونظرية فيثاغورس", "التناسب والتشابه", "النسبة المئوية", "الهندسة والتحويلات الهندسية"];
      return T.map((t, i) => ({ id: "c" + (i + 1), t: `الفصل ${ar(i + 1)}: ${t}`, src: "بنك الأسئلة: إعداد الأستاذ علي الأسمري", qs: MR2_Q.filter(q => q[3] === i + 1).map(q => ({ crop: { c: q[3], y: q[4], h: q[5] }, o: ["", "", "", ""], a: AL.indexOf(q[2]), x: [q[6]], ls: MR2_LES[q[1]], math: 1 })) })); } },
    { k: "a", t: "لغتي الخالدة", i: "📖", c: "#b45309", d: "فهم المقروء والنحو والإملاء", get: () => J("/rev/ar2.json") },
    { k: "s", t: "العلوم", i: "🔬", c: "#047857", d: "من اختبارات الحدود الشمالية والطائف والقصيم ١٤٤٧هـ", get: async () => (await J("/show/sc2.json")).groups.map((g, i) => ({ id: "g" + i, t: g.t, src: "من اختبارات المناطق ١٤٤٧هـ مع إضافات من المنهج", qs: g.qs.filter(q => q.o).map(q => ({ ...q, k: undefined, x: q.s, s: undefined })) })) },
    { k: "e", t: "اللغة الإنجليزية", i: "🔤", c: "#7c3aed", ltr: 1, d: "القراءة والقواعد والمفردات", get: () => J("/rev/en2.json") },
  ],
  3: [
    { k: "m", t: "الرياضيات", i: "📐", c: "#1d4ed8", d: "نماذج ١٠ مناطق لعام ١٤٤٧هـ، ومنها جدة", get: async () => fromQb((await import("./qb/math.js")).default) },
    { k: "a", t: "لغتي الخالدة", i: "📖", c: "#b45309", d: "نصوص الاختبار المركزي والمعجم والنحو", get: () => J("/rev/ar3.json") },
    { k: "s", t: "العلوم", i: "🔬", c: "#047857", d: "تجميعات الاختبارات المركزية لستة فصول", get: async () => fromQb((await import("./qb/sci.js")).default) },
    { k: "e", t: "اللغة الإنجليزية", i: "🔤", c: "#7c3aed", ltr: 1, d: "نماذج ٨ مناطق لعام ١٤٤٧هـ، ومنها جدة", get: async () => fromQb((await import("./qb/eng.js")).default, 1) },
  ],
};
const GN = { 2: "الصف الثاني المتوسط", 3: "الصف الثالث المتوسط" };
const lvl = p => p >= 90 ? { t: "ممتاز", c: "#15803d", b: "#dcfce7", m: "مستواك ممتاز. حافظ عليه بحل نموذج آخر.", i: "🏆" } : p >= 75 ? { t: "جيد جداً", c: "#0e7490", b: "#cffafe", m: "مستواك قوي. راجع أخطاءك لتصل إلى الإتقان.", i: "🌟" } : p >= 60 ? { t: "جيد", c: "#1d4ed8", b: "#dbeafe", m: "مستواك جيد. راجع شرح أخطائك ثم أعد حلها.", i: "👍" } : p >= 50 ? { t: "مقبول", c: "#b45309", b: "#fef3c7", m: "تحتاج تدريباً أكثر. ابدأ بأخطائك ثم أعد النموذج.", i: "💪" } : { t: "يحتاج دعماً", c: "#b91c1c", b: "#fee2e2", m: "لا تقلق، الأخطاء طريق التعلم. اقرأ الشرح، واسأل معلمك عمّا لم تفهمه، ثم أعد الحل.", i: "📚" };
const okOf = (q, p) => q.k === "tf" ? p === (q.a ? 1 : 0) : p === q.a;

const CSS = `.rv{direction:rtl;min-height:100vh;background:linear-gradient(180deg,#eaf0f7,#f8fafc);font-family:Tajawal,Cairo,'Noto Kufi Arabic',system-ui,sans-serif;color:#0f172a;padding:12px 12px 90px}.rv *{box-sizing:border-box}.rv button{font-family:inherit;cursor:pointer}
.rv-w{max-width:820px;margin:0 auto;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rv-hero{background:linear-gradient(150deg,#0b2d4a,#13466f);color:#fff;border-radius:22px;padding:20px 18px;border-bottom:5px solid #c9a227}.rv-hero h1{margin:0;font-size:clamp(20px,5.2vw,27px);font-weight:900;line-height:1.5}.rv-hero p{margin:6px 0 0;font-weight:700;color:#dbe4ee;line-height:1.9;font-size:15px}
.rv-msg{font-size:clamp(20px,5.4vw,26px);font-weight:900;line-height:1.95;color:#0b2d4a;text-align:center}
.rv-card{background:#fff;border-radius:20px;border:1px solid #e2e8f0;padding:16px;box-shadow:0 14px 30px -26px #0b2d4a}
.rv-b{border:0;border-radius:16px;padding:14px 20px;font-size:17px;font-weight:900;background:#0b2d4a;color:#fde68a}.rv-b.l{background:#eef2f7;color:#0b2d4a}.rv-b:disabled{opacity:.4}
.rv-li{width:100%;text-align:right;background:#fff;border:1.5px solid #e2e8f0;border-radius:18px;padding:14px;display:flex;gap:12px;align-items:center;color:#0f172a}.rv-li:hover{border-color:#c9a227}.rv-li i{font-style:normal;flex:none;width:50px;height:50px;border-radius:15px;display:grid;place-items:center;font-size:25px;color:#fff;font-weight:900}
.rv-li b{display:block;font-size:16.5px;font-weight:900;line-height:1.6}.rv-li small{display:block;font-size:13px;font-weight:700;color:#475569;line-height:1.7}.rv-bar{height:7px;border-radius:9px;background:#e2e8f0;overflow:hidden;margin-top:6px}.rv-bar u{display:block;height:100%;border-radius:9px}
.rv-g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
.rv-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.rv-pill{font-size:13px;font-weight:900;border-radius:99px;padding:4px 12px;background:#eef2f7;color:#334155;border:0}
.rv-crop{position:relative;width:100%;overflow:hidden;border-radius:12px;border:1px solid #e2e8f0;background:#fff}.rv-crop img{position:absolute;left:0;top:0;width:100%;display:block}
.rv-l4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.rv-l4 .qb-o{justify-content:center;font-size:20px;padding:12px 0}
.rv-nav{position:fixed;inset:auto 0 0 0;background:rgba(255,255,255,.97);border-top:1px solid #e2e8f0;padding:9px 12px calc(9px + env(safe-area-inset-bottom));z-index:20}.rv-nav>div{max-width:820px;margin:0 auto;display:flex;gap:8px;align-items:center}.rv-nav .rv-b{flex:1}
.rv-dots{display:flex;flex-wrap:wrap;gap:5px}.rv-dots button{min-width:36px;height:36px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font-weight:900;font-size:13px;color:#334155}.rv-dots .ok{background:#16a34a;color:#fff;border-color:#16a34a}.rv-dots .no{background:#dc2626;color:#fff;border-color:#dc2626}.rv-dots .cur{outline:3px solid #c9a227}
.rv .qb-o{font-size:17px}.rv .qb-qt{font-size:18px}.rv .qb-ex{font-size:16px}.rv .qb-o:disabled{cursor:default;color:#0f172a}
#pam-vbtn{display:none!important}@media(min-width:800px){.rv-zm{display:none}}@media(max-width:560px){.rv .qb-qt{font-size:17px}.rv .qb-o{font-size:16px}}`;

const T = ({ s, m }) => m ? <Mth t={s} math /> : <F s={s} />;
function Passage({ p, pa, ltr, first }) { const [o, setO] = useState(first); const [tr, setTr] = useState(false); useEffect(() => { setO(first); setTr(false); }, [p]);
  return <div><button className="rv-pill" style={{ background: "#fffbeb", color: "#92400e", border: "1.5px solid #fbbf24", padding: "8px 14px" }} onClick={() => setO(!o)}>📄 {o ? "إخفاء النص" : "اعرض نص القراءة"}</button>
    {o && <div className="qb-pass" style={{ marginTop: 8, direction: ltr ? "ltr" : "rtl", textAlign: ltr ? "left" : "right", fontSize: 16 }}><F s={p} /></div>}{o && pa && <button className="rv-pill" style={{ marginTop: 8 }} onClick={() => setTr(!tr)}>{tr ? "إخفاء الترجمة" : "ترجمة النص بالعربي"}</button>}{o && tr && <div className="qb-pa">{pa}</div>}</div>; }

// سؤال مصوّر: تكبير بالنقر (يُحرَّك يميناً ويساراً)
function Crop({ q, n }) { const [z, setZ] = useState(() => { try { return localStorage.getItem("cxrev-z") === "1"; } catch { return false; } }); const box = React.useRef(null); useEffect(() => { if (box.current) box.current.scrollLeft = 0; }, [q, z]);
  const tg = () => setZ(v => { try { localStorage.setItem("cxrev-z", v ? "0" : "1"); } catch {} return !v; });
  return <div style={{ margin: "0 -12px" }}><div ref={box} style={{ overflowX: z ? "auto" : "hidden", borderRadius: 12 }} onClick={tg}><div style={{ width: z ? "max(100%,680px)" : "100%" }}><div className="rv-crop" style={{ paddingTop: `${q.crop.h / 760 * 100}%` }}><img src={`/mr2-c${q.crop.c}.webp`} alt={`نص السؤال ${n}`} style={{ marginTop: `-${q.crop.y / 760 * 100}%` }} /></div></div></div>
    <button className="rv-pill rv-zm" style={{ margin: "8px 12px 0", padding: "7px 14px" }} onClick={tg}>{z ? "🔍 حجم عادي" : "🔍 تكبير السؤال"}</button></div>; }

function Question({ q, n, pick, onPick, firstOfPass }) {
  const ltr = !!q.ltr, L = q.L || (ltr ? EL : AL), done = pick != null, ok = done && okOf(q, pick); const [hint, setHint] = useState(false); useEffect(() => setHint(false), [q]);
  const X = q.x ? (Array.isArray(q.x) ? q.x : [q.x]) : []; const src = f => f && (/^(\/|https?:|data:)/.test(f) ? f : (q.base || "") + f);
  const cls = i => done ? (i === q.a ? "ok" : i === pick ? "no" : "dim") : "";
  return <div className={"rv-card qb" + (ltr ? " qb-ltr" : "")} style={{ display: "grid", gap: 12, gridTemplateColumns: "minmax(0,1fr)" }}>
    {q.p && <Passage p={q.p} pa={q.pa} ltr={ltr} first={firstOfPass} />}{q.sf && <div className="qb-fig"><img src={src(q.sf)} alt="شكل السؤال" /></div>}
    {q.st && <div style={{ fontSize: 14, fontWeight: 800, color: "#0e7490" }}><F s={q.st} /></div>}
    <div className="qb-qh"><span className="qb-n">{ltr ? n : ar(n)}</span><div className="qb-qt">{q.crop ? <span style={{ fontSize: 15, color: "#475569" }}>{q.ls}</span> : <T s={q.q} m={q.math} />}</div></div>
    {q.crop && <Crop q={q} n={n} />}
    {q.tb && <Table rows={q.tb} />}{(q.f || q.img) && <div className="qb-fig"><img src={src(q.f || q.img)} alt="شكل السؤال" /></div>}{q.pg && <div className="qb-fig"><Plot g={q.pg} /></div>}{q.pn && <div className="qb-fig"><NL n={q.pn} /></div>}
    {q.k === "tf" ? <div className="qb-op" style={{ gridTemplateColumns: "1fr 1fr" }}>{[[1, ltr ? "✔ True" : "✔ صح"], [0, ltr ? "✘ False" : "✘ خطأ"]].map(([v, t]) => <button key={v} disabled={done} className={"qb-o " + (done ? ((v === 1) === !!q.a ? "ok" : v === pick ? "no" : "dim") : "")} style={{ justifyContent: "center" }} onClick={() => onPick(v)}>{t}</button>)}</div>
      : q.crop ? <div className="rv-l4">{q.o.map((_, i) => <button key={i} disabled={done} className={"qb-o " + cls(i)} onClick={() => onPick(i)}>{AL[i]}</button>)}</div>
      : <div className="qb-op" style={q.o.some(o => String(o).length > 28 && typeof o === "string" && !o.startsWith("img:")) ? { gridTemplateColumns: "minmax(0,1fr)" } : null}>{q.o.map((o, i) => <button key={i} disabled={done} className={"qb-o " + cls(i)} onClick={() => onPick(i)}><i>{L[i]}</i><span style={{ flex: 1, minWidth: 0 }}>{o && o.tb ? <Table rows={o.tb} /> : o && o.pg ? <Plot g={o.pg} /> : typeof o === "string" && o.startsWith("img:") ? <img src={src(o.slice(4))} alt={`الخيار ${L[i]}`} style={{ maxWidth: "100%", maxHeight: 110, display: "block" }} /> : <T s={o} m={q.math} />}</span></button>)}</div>}
    {!done && q.h && (hint ? <div className="qb-h">💡 <T s={q.h} m={q.math} /></div> : <button className="qb-t" style={{ justifySelf: "start" }} onClick={() => setHint(true)}>💡 تلميح</button>)}
    {done && <div aria-live="polite" style={{ direction: "rtl", textAlign: "right", borderRadius: 14, padding: "11px 14px", fontWeight: 900, fontSize: 17, background: ok ? "#dcfce7" : "#fee2e2", color: ok ? "#166534" : "#991b1b" }}>{ok ? "✅ إجابة صحيحة، أحسنت" : <>❌ إجابة غير صحيحة. الصحيحة: {q.k === "tf" ? (ltr ? (q.a ? "True" : "False") : q.a ? "صح" : "خطأ") : <bdi>({L[q.a]}) {!q.crop && typeof q.o[q.a] === "string" && !q.o[q.a].startsWith("img:") && <T s={q.o[q.a]} m={q.math} />}</bdi>}</>}</div>}
    {done && !ok && q.w && q.w[pick] && <div className="qb-h" style={{ background: "#fff7ed", borderColor: "#fed7aa", color: "#9a3412" }}>📍 {<F s={q.w[pick]} />}</div>}
    {done && (q.g || q.nl) && <div className="qb-fig">{q.g ? <Plot g={q.g} /> : <NL n={q.nl} />}</div>}{done && q.xf && <div className="qb-fig"><img src={src(q.xf)} alt="رسم توضيحي" style={{ width: "100%", maxWidth: 640, maxHeight: "none" }} /></div>}
    {done && X.length > 0 && <div className="qb-ex"><b style={{ color: "#0A3D6B" }}>{ltr ? "Explanation — الشرح" : "الشرح"}</b><ol>{X.map((s, i) => <li key={i} dir="auto"><T s={s} m={q.math} /></li>)}</ol></div>}{done && q.ar && <div className="qb-arx"><b>بالعربي: </b><F s={q.ar} /></div>}
  </div>;
}

const stat = (S, A) => { const a = A || {}; let d = 0, ok = 0; S.qs.forEach((q, i) => { if (a[i] != null) { d++; if (okOf(q, a[i])) ok++; } }); return { n: S.qs.length, d, ok, p: d ? Math.round(ok / d * 100) : 0 }; };
const Lv = ({ p }) => { const l = lvl(p); return <span className="rv-pill" style={{ background: l.b, color: l.c, whiteSpace: "nowrap" }}>{l.i} {l.t} {ar(p)}٪</span>; };

export default function CxReview() {
  const [go, setGo] = useState(false); const [g, setG] = useState(() => { const m = /^#review([23])/.exec(location.hash); return m ? +m[1] : 0; }); const [s, setS] = useState(null); const [secs, setSecs] = useState(null); const [err, setErr] = useState(0); const [si, setSi] = useState(null); const [i, setI] = useState(0); const [only, setOnly] = useState(null); const [end, setEnd] = useState(false); const [A, setA] = useState(load);
  const subj = g && s ? G[g].find(x => x.k === s) : null; const pre = `${g}${s}-`;
  useEffect(() => { if (!subj) return; let on = true; setSecs(null); setErr(0); subj.get().then(x => on && setSecs(x)).catch(() => on && setErr(e => e + 1)); return () => { on = false; }; }, [g, s, err > 50]);
  useEffect(() => { try { window.scrollTo(0, 0); } catch {} }, [go, g, s, si, i, end]);
  useEffect(() => { document.title = "المراجعة الشاملة للاختبارات المركزية"; }, []);
  const S = secs && si != null ? secs[si] : null; const a = S ? A[pre + S.id] || {} : {}; const list = S ? (only || S.qs.map((_, k) => k)) : []; const qi = list[i];
  const save = N => { setA(N); store(N); };
  const open = k => { const X = secs[k], b = A[pre + X.id] || {}; const f = X.qs.findIndex((_, z) => b[z] == null); setSi(k); setOnly(null); setEnd(f < 0); setI(Math.max(0, f)); };
  const redo = ks => { const b = { ...a }; ks.forEach(k => delete b[k]); save({ ...A, [pre + S.id]: b }); setOnly(ks.length === S.qs.length ? null : ks); setI(0); setEnd(false); };
  const back = () => { if (S) { setSi(null); setOnly(null); setEnd(false); } else if (s) { setS(null); setSecs(null); } else if (g) setG(0); else setGo(false); };
  const wrap = c => <div className="rv"><style>{QB_CSS + CSS}</style><div className="rv-w">{c}</div></div>;
  if (!go) return wrap(<><div className="rv-hero" style={{ textAlign: "center" }}><p style={{ margin: 0 }}>مدرسة الأمير عبدالمجيد المتوسطة الأولى</p><h1>المراجعة الشاملة للاختبارات المركزية</h1><p>الصف الثاني والثالث المتوسط</p></div>
    <div className="rv-card" style={{ display: "grid", gap: 18, padding: "26px 18px" }}><div style={{ fontSize: 46, textAlign: "center" }}>🎯</div><div className="rv-msg">هذه مراجعة شاملة للاختبارات المركزية السابقة، يرجى حلها والتدرب على طريقتها.</div>
      <div style={{ fontWeight: 700, lineHeight: 2, color: "#475569", textAlign: "center", fontSize: 15.5 }}>اختر إجابتك، فتظهر لك الإجابة الصحيحة مباشرة ومعها الشرح في معظم الأسئلة، ثم يُقيَّم مستواك في النهاية.</div><button className="rv-b" style={{ fontSize: 20, padding: 17 }} onClick={() => setGo(true)}>ابدأ المراجعة</button></div></>);
  const head = (t, d) => <div className="rv-hero"><div className="rv-top" style={{ marginBottom: 6 }}><button className="rv-pill" style={{ background: "rgba(255,255,255,.18)", color: "#fff", padding: "7px 14px" }} onClick={back}>→ رجوع</button>{g > 0 && <span className="rv-pill" style={{ background: "#c9a227", color: "#0b2d4a" }}>{GN[g]}</span>}</div><h1>{t}</h1>{d && <p>{d}</p>}</div>;
  if (!g) return wrap(<>{head("اختر صفك")}<div className="rv-g2">{[2, 3].map(x => <button key={x} className="rv-li" style={{ padding: 20 }} onClick={() => setG(x)}><i style={{ background: x === 2 ? "#0e7490" : "#0b2d4a" }}>{ar(x)}</i><span><b style={{ fontSize: 19 }}>{GN[x]}</b><small>رياضيات • لغتي • علوم • إنجليزي</small></span></button>)}</div></>);
  if (!subj) return wrap(<>{head("اختر المادة")}<div className="rv-g2">{G[g].map(x => <button key={x.k} className="rv-li" onClick={() => setS(x.k)}><i style={{ background: x.c }}>{x.i}</i><span style={{ flex: 1 }}><b>{x.t}</b><small>{x.d}</small></span></button>)}</div></>);
  if (!secs) return wrap(<>{head(subj.t)}<div className="rv-card" style={{ textAlign: "center", fontWeight: 900 }}>{err ? <><p>تعذر تحميل الأسئلة. تأكد من الاتصال بالإنترنت.</p><button className="rv-b" onClick={() => { const k = s; setS(null); setTimeout(() => setS(k), 50); }}>أعد المحاولة</button></> : "جارٍ تحميل الأسئلة…"}</div></>);
  if (!S) { const Z = secs.map(x => stat(x, A[pre + x.id])), d = Z.reduce((t, x) => t + x.d, 0), ok = Z.reduce((t, x) => t + x.ok, 0), n = Z.reduce((t, x) => t + x.n, 0), p = d ? Math.round(ok / d * 100) : 0;
    return wrap(<>{head(`${subj.i} ${subj.t}`, `${ar(secs.length)} أقسام • ${ar(n)} سؤالاً`)}
      {d > 0 && <div className="rv-card"><div className="rv-top"><b style={{ flex: 1, fontSize: 16 }}>مستواك في المادة</b>{d >= 5 ? <Lv p={p} /> : <span className="rv-pill">حل ٥ أسئلة ليظهر مستواك</span>}</div><div style={{ marginTop: 6, fontWeight: 700, color: "#475569" }}>أجبت عن {ar(d)} من {ar(n)}، والصحيح منها {ar(ok)}.</div><div className="rv-bar"><u style={{ width: `${d / n * 100}%`, background: subj.c }} /></div></div>}
      {secs.map((x, k) => <button key={x.id} className="rv-li" onClick={() => open(k)}><i style={{ background: subj.c, fontSize: 19 }}>{ar(k + 1)}</i><span style={{ flex: 1, minWidth: 0 }}><b dir="auto" style={{ textAlign: "right" }}>{x.t}</b><small>{ar(x.qs.length)} سؤالاً{x.src ? ` • ${x.src}` : ""}</small>{Z[k].d > 0 && <div className="rv-bar"><u style={{ width: `${Z[k].d / Z[k].n * 100}%`, background: subj.c }} /></div>}{Z[k].d === Z[k].n && <span style={{ display: "inline-block", marginTop: 8 }}><Lv p={Z[k].p} /></span>}</span>{Z[k].d > 0 && Z[k].d < Z[k].n ? <span className="rv-pill">{ar(Z[k].d)}/{ar(Z[k].n)}</span> : null}</button>)}</>); }
  const st = stat(S, a), wrong = S.qs.map((q, k) => k).filter(k => a[k] != null && !okOf(S.qs[k], a[k])), left = S.qs.map((q, k) => k).filter(k => a[k] == null);
  const dots = <div className="rv-dots">{S.qs.map((q, k) => <button key={k} aria-label={`السؤال ${k + 1}`} className={(a[k] == null ? "" : okOf(q, a[k]) ? "ok" : "no") + (!end && k === qi ? " cur" : "")} onClick={() => { setOnly(null); setI(k); setEnd(false); }}>{ar(k + 1)}</button>)}</div>;
  if (end) { const l = lvl(st.p); const LS = Object.entries(wrong.reduce((o, k) => { const t = S.qs[k].ls; if (t) o[t] = (o[t] || 0) + 1; return o; }, {})).sort((x, y) => y[1] - x[1]).slice(0, 4);
    return wrap(<>{head("نتيجتك ومستواك", S.t)}<div className="rv-card" style={{ textAlign: "center", display: "grid", gap: 10 }}>{st.d ? <><div style={{ fontSize: 50 }}>{l.i}</div><div style={{ fontSize: 44, fontWeight: 900, color: l.c, lineHeight: 1.2 }}>{ar(st.p)}٪</div><div style={{ fontSize: 22, fontWeight: 900, color: l.c }}>مستواك: {l.t}</div><div style={{ fontWeight: 800, lineHeight: 1.9 }}>{l.m}</div></> : <b>لم تحل أي سؤال بعد.</b>}
      <div className="rv-top" style={{ justifyContent: "center" }}><span className="rv-pill" style={{ background: "#dcfce7", color: "#166534" }}>صحيحة {ar(st.ok)}</span><span className="rv-pill" style={{ background: "#fee2e2", color: "#991b1b" }}>خاطئة {ar(wrong.length)}</span>{left.length > 0 && <span className="rv-pill">لم تُحل {ar(left.length)}</span>}</div>
      {LS.length > 0 && <div style={{ fontWeight: 800, lineHeight: 2, background: "#fffbeb", borderRadius: 14, padding: 10, color: "#78350f" }}>راجع هذه الدروس: {LS.map(x => x[0]).join("، ")}</div>}</div>
      <div className="rv-g2">{left.length > 0 && <button className="rv-b" onClick={() => { setOnly(null); setI(left[0]); setEnd(false); }}>أكمل الأسئلة الباقية</button>}{wrong.length > 0 && <button className="rv-b" onClick={() => redo(wrong)}>أعد حل أخطائي ({ar(wrong.length)})</button>}{si < secs.length - 1 && <button className="rv-b l" onClick={() => open(si + 1)}>القسم التالي</button>}<button className="rv-b l" onClick={() => { if (window.confirm("هل تريد مسح إجاباتك في هذا القسم والبدء من جديد؟")) redo(S.qs.map((_, k) => k)); }}>أعد القسم من البداية</button><button className="rv-b l" onClick={back}>جميع الأقسام</button></div>
      <div className="rv-card"><b>اضغط على السؤال لمراجعته</b><div style={{ marginTop: 10 }}>{dots}</div></div></>); }
  const q = { ltr: subj.ltr, ...S.qs[qi], p: S.qs[qi].p || S.p }; const prevP = i > 0 ? (S.qs[list[i - 1]].p || S.p) : null;
  return wrap(<><div className="rv-card" style={{ padding: 12 }}><div className="rv-top"><button className="rv-pill" onClick={back}>→ رجوع</button><b dir="auto" style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1.6, textAlign: "right" }}>{S.t}</b><span className="rv-pill" style={{ background: "#dcfce7", color: "#166534" }}>✔ {ar(st.ok)}</span><span className="rv-pill" style={{ background: "#fee2e2", color: "#991b1b" }}>✘ {ar(wrong.length)}</span></div><div className="rv-bar"><u style={{ width: `${(i + 1) / list.length * 100}%`, background: subj.c }} /></div></div>
    <Question key={pre + S.id + qi} q={q} n={qi + 1} pick={a[qi]} firstOfPass={q.p !== prevP} onPick={v => save({ ...A, [pre + S.id]: { ...a, [qi]: v } })} />
    <details className="rv-card" style={{ padding: 12 }}><summary style={{ fontWeight: 900, cursor: "pointer" }}>جميع الأسئلة</summary><div style={{ marginTop: 10 }}>{dots}</div></details>
    <div className="rv-nav"><div><button className="rv-b l" disabled={i === 0} onClick={() => setI(i - 1)}>السابق</button><span style={{ fontWeight: 900, whiteSpace: "nowrap" }}>{ar(i + 1)} / {ar(list.length)}</span><button className="rv-b" onClick={() => i < list.length - 1 ? setI(i + 1) : setEnd(true)}>{i < list.length - 1 ? "التالي" : "قيّم مستواي"}</button></div></div></>);
}
