// ══════════════════════════════════════════════════════════════════
// 📘 مراجعة الرياضيات — الثاني المتوسط — الفصل الدراسي الأول ١٤٤٨هـ
// الأسئلة صور مقصوصة من بنك الأسئلة كما هي (طبق الأصل)، مجمّعة في صورة واحدة لكل فصل
// تُحمَّل صورة الفصل فقط عند فتحه (١٠٠–٢٦٠ ك.ب) — الحل والشرح نص خفيف
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
import { Mth } from "./mathAr.jsx";
import { MR2_Q, MR2_LES, MR2_DEF } from "./MathReviewData.js";

const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const W = 760;
const CH = [
  { n: 1, t: "الأعداد النسبية", ic: "➗", c: "#2563eb" },
  { n: 2, t: "الأعداد الحقيقية ونظرية فيثاغورس", ic: "📐", c: "#0f766e" },
  { n: 3, t: "التناسب والتشابه", ic: "⚖️", c: "#7c3aed" },
  { n: 4, t: "النسبة المئوية", ic: "٪", c: "#c2410c" },
  { n: 5, t: "الهندسة والتحويلات الهندسية", ic: "🔷", c: "#be185d" },
];
const LET = ["أ", "ب", "ج", "د"];
const KEY = "mr2-prog-v1";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; } };
const store = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };
const CSS = `.mr{direction:rtl;font-family:'Noto Kufi Arabic','Tajawal','Segoe UI',Tahoma,sans-serif;color:#0f172a;max-width:860px;margin:0 auto;padding:12px 10px 60px}.mr *{box-sizing:border-box}
.mr-hero{background:linear-gradient(135deg,#0b2d4a,#13466f 60%,#1d5a8a);color:#fff;border-radius:22px;padding:16px 18px;box-shadow:inset 0 -4px 0 #c9a227;position:relative;overflow:hidden}
.mr-hero h1{margin:0;font-size:20px;font-weight:900;padding-left:76px}.mr-hero p{margin:4px 0 0;font-size:13px;font-weight:700;color:#cbd5e1}.mr-hero .cr{display:inline-block;margin-top:8px;font-size:11.5px;font-weight:800;color:#fde68a;background:rgba(253,230,138,.12);border:1px solid rgba(253,230,138,.35);border-radius:99px;padding:2px 10px}
.mr-bk{font-family:inherit;border:0;background:rgba(255,255,255,.15);color:#fff;font-weight:900;border-radius:12px;padding:6px 12px;cursor:pointer;position:absolute;top:14px;left:14px}
.mr-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:12px 0}.mr-ch button{font-family:inherit;text-align:right;border:1.5px solid #e2e8f0;background:#fff;border-radius:16px;padding:10px;cursor:pointer;display:grid;gap:4px}
.mr-ch button.on{box-shadow:0 0 0 3px #c9a22788;border-color:#c9a227}.mr-ch b{font-size:13.5px;font-weight:900}.mr-ch small{font-size:11.5px;font-weight:800;color:#64748b}.mr-bar{height:6px;border-radius:99px;background:#eef2f7;overflow:hidden}.mr-bar i{display:block;height:100%}
.mr-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:12px;box-shadow:0 12px 30px -24px #0b2d4a}
.mr-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}.mr-pill{font-size:12px;font-weight:900;border-radius:99px;padding:3px 10px;background:#f1f5f9;color:#334155}
.mr-img{position:relative;width:100%;overflow:hidden;border-radius:12px;border:1px solid #e2e8f0;background:#f8fafc}.mr-img img{position:absolute;left:0;top:0;width:100%;display:block}
.mr-op{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}.mr-op button{font-family:inherit;font-size:20px;font-weight:900;border-radius:14px;border:2px solid #cbd5e1;background:#fff;padding:10px 0;cursor:pointer;color:#0b2d4a}
.mr-op button.ok{background:#dcfce7;border-color:#16a34a;color:#166534}.mr-op button.no{background:#fee2e2;border-color:#dc2626;color:#991b1b}.mr-op button:disabled{cursor:default}
.mr-ex{border-radius:14px;padding:10px 12px;font-size:14px;font-weight:700;line-height:1.95}.mr-ex b{font-weight:900}
.mr-nav{display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:10px}.mr-nav button{font-family:inherit;font-weight:900;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;padding:8px 14px;cursor:pointer}.mr-nav button.g{background:#0b2d4a;color:#fff;border-color:#0b2d4a}
.mr-dots{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}.mr-dots button{font-family:inherit;width:30px;height:30px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;font-size:11px;font-weight:900;cursor:pointer;color:#475569}.mr-dots .ok{background:#16a34a;color:#fff;border-color:#16a34a}.mr-dots .no{background:#dc2626;color:#fff;border-color:#dc2626}.mr-dots .cur{outline:2px solid #c9a227}
.mr-tab{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.mr-tab button{font-family:inherit;font-weight:900;font-size:14.5px;border-radius:16px;border:2px solid #e2e8f0;background:#fff;padding:12px 8px;cursor:pointer;color:#0b2d4a}.mr-tab button.on{background:linear-gradient(135deg,#0b2d4a,#13466f);color:#fde68a;border-color:#0b2d4a}
.mr-df{display:grid;gap:8px}.mr-df>div{display:grid;grid-template-columns:30px 1fr;gap:8px;align-items:start;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;font-size:15px;font-weight:700;line-height:2}.mr-df .n{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#fdf8e6;border:1.5px solid #e2c56b;font-size:12.5px;font-weight:900;color:#0b2d4a}
.mr-t{background:#fde68a;color:#0b2d4a;border-radius:6px;padding:0 4px;font-weight:900}.mr-t.hid{background:#e2e8f0;color:transparent;cursor:pointer;min-width:70px;display:inline-block;text-align:center;border:1.5px dashed #94a3b8}.mr-t.hid:after{content:"؟";color:#64748b}
.mr-law{width:100%;display:block;border-radius:14px;border:1px solid #e2e8f0;background:#fff}
.mr-tip{margin-top:12px;background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:10px 12px;font-size:12.5px;font-weight:700;color:#78350f;line-height:1.9}
@media(max-width:560px){.mr-op button{font-size:18px;padding:8px 0}.mr-hero h1{font-size:17px}}`;

function QImg({ q, zoom }) { const [, , , c, y, h] = q;
  return <div style={{ overflowX: zoom ? "auto" : "visible", borderRadius: 12 }}><div style={{ width: zoom ? "170%" : "100%" }}><div className="mr-img" style={{ paddingTop: `${(h / W) * 100}%` }}><img src={`/mr2-c${c}.webp`} alt={`السؤال ${q[0]}`} style={{ marginTop: `-${(y / W) * 100}%` }} decoding="async" /></div></div></div>; }

// متابعة الإدارة: school-cx-visit/g2/{sid} = {n, ck, first, last, cnt} • school-mr2-res/{sid} = {n, ck, at, d, ok, P:{رقم السؤال: الحرف}}
const VIS = "school-cx-visit/g2", RES = "school-mr2-res";
export default function MathReview({ onBack, api }) {
  const [me, setMe] = useState(() => { try { return JSON.parse(sessionStorage.getItem("mr2-me") || "null"); } catch { return null; } }); const [nid, setNid] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const [ch, setCh] = useState(1); const [mode, setMode] = useState("all"); const [P, setP] = useState(load); const [i, setI] = useState(0); const [zoom, setZoom] = useState(false); const [view, setView] = useState(() => { try { return location.hash.includes("hifz") ? "def" : "q"; } catch { return "q"; } }); const [hide, setHide] = useState(false); const [shown, setShown] = useState({}); const [lawOpen, setLawOpen] = useState(true);
  const all = useMemo(() => MR2_Q.filter(q => q[3] === ch), [ch]);
  const list = mode === "wrong" ? all.filter(q => P[q[0]] && P[q[0]] !== q[2]) : mode === "new" ? all.filter(q => !P[q[0]]) : all;
  const q = list[Math.min(i, list.length - 1)]; const ans = q ? P[q[0]] : null;
  useEffect(() => { setI(0); setShown({}); }, [ch, mode]);
  useEffect(() => { try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch {} }, [ch]);
  // دخول الطالب برقم الهوية + تسجيل الدخول والتقدم للإدارة
  const find = async () => { setErr(""); const n = String(nid).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, ""); if (n.length !== 10) { setErr("أدخل رقم هويتك كاملاً (١٠ أرقام)"); return; } setBusy(true); const x = await api.findNid(n).catch(() => null); setBusy(false); if (!x) { setErr("لم يُعثر عليك — تأكد من رقم الهوية"); return; }
    const m = { sid: String(x.sid), name: x.name, ck: x.ck };
    try { const [v, r] = await Promise.all([api.maGet(`${VIS}/${m.sid}`), api.maGet(`${RES}/${m.sid}`)]); const now = Date.now(); await api.maPut(`${VIS}/${m.sid}`, { n: m.name, ck: m.ck, first: (v && v.first) || now, last: now, cnt: ((v && v.cnt) || 0) + 1 });
      if (r && r.P && typeof r.P === "object") { const N = { ...r.P, ...load() }; setP(N); store(N); } } catch {}
    setMe(m); try { sessionStorage.setItem("mr2-me", JSON.stringify(m)); } catch {} };
  useEffect(() => { if (!api || !me) return; const t = setTimeout(() => { const ok = MR2_Q.filter(x => P[x[0]] === x[2]).length, d = MR2_Q.filter(x => P[x[0]]).length; api.maPut(`${RES}/${me.sid}`, { n: me.name, ck: me.ck, at: Date.now(), d, ok, P }).catch(() => {}); }, 4000); return () => clearTimeout(t); }, [P, me]);
  const pick = L => { if (!q || ans) return; const N = { ...P, [q[0]]: L }; setP(N); store(N); };
  const reset = () => { if (!window.confirm("مسح إجاباتك في هذا الفصل والبدء من جديد؟")) return; const N = { ...P }; all.forEach(x => delete N[x[0]]); setP(N); store(N); setMode("all"); setI(0); };
  const st = n => { const Q = MR2_Q.filter(x => x[3] === n); const d = Q.filter(x => P[x[0]]); const ok = d.filter(x => P[x[0]] === x[2]).length; return { n: Q.length, d: d.length, ok }; };
  const S = st(ch); const C = CH[ch - 1];
  const weak = Object.entries(all.reduce((a, x) => { if (P[x[0]] && P[x[0]] !== x[2]) a[x[1]] = (a[x[1]] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  return <div className="mr"><style>{CSS}</style>
    <div className="mr-hero">{onBack && <button className="mr-bk" onClick={onBack}>→ رجوع</button>}
      <h1>📘 مراجعة الرياضيات — الصف الثاني المتوسط</h1><p>الفصل الدراسي الأول ١٤٤٨هـ • ١٢٠ سؤالاً على نمط الاختبارات المركزية • الحل والشرح فور الإجابة</p>
      <span className="cr">بنك الأسئلة: إعداد الأستاذ علي الأسمري — جزاه الله خيراً</span></div>
    {api && !me && <div className="mr-card" style={{ marginTop: 12, display: "grid", gap: 10 }}><b style={{ fontSize: 17, color: "#0b2d4a" }}>🪪 أدخل رقم هويتك لتبدأ المراجعة</b><div style={{ fontSize: 13, fontWeight: 700, color: "#64748b" }}>يُحفظ تقدمك وتطّلع عليه إدارة المدرسة ومعلمك للمتابعة والتشجيع.</div>
      <div style={{ display: "flex", gap: 8 }}><input inputMode="numeric" maxLength={10} value={nid} onChange={e => setNid(e.target.value)} onKeyDown={e => e.key === "Enter" && find()} placeholder="١٠ أرقام" style={{ flex: 1, fontFamily: "inherit", fontSize: 18, fontWeight: 800, borderRadius: 14, border: "2px solid #cbd5e1", padding: "10px 12px", textAlign: "center", letterSpacing: 2 }} /><button disabled={busy} onClick={find} style={{ fontFamily: "inherit", fontWeight: 900, fontSize: 16, borderRadius: 14, border: 0, background: "#0b2d4a", color: "#fde68a", padding: "0 20px", cursor: "pointer" }}>{busy ? "⏳" : "دخول"}</button></div>{err && <b style={{ color: "#b91c1c" }}>{err}</b>}</div>}
    {api && !me ? null : <>
    {me && <div className="mr-card" style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center" }}><span style={{ width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", background: "#15803d", color: "#fff", fontWeight: 900, fontSize: 18 }}>{String(me.name).trim()[0]}</span><div style={{ flex: 1 }}><b style={{ color: "#0b2d4a" }}>{me.name}</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{api && api.className ? api.className(me.ck) : ""} • حللت {ar(MR2_Q.filter(x => P[x[0]]).length)} من {ar(MR2_Q.length)} سؤالاً</div></div><button onClick={() => { setMe(null); try { sessionStorage.removeItem("mr2-me"); } catch {} }} style={{ fontFamily: "inherit", fontWeight: 900, borderRadius: 12, border: "1.5px solid #cbd5e1", background: "#fff", padding: "6px 12px", cursor: "pointer" }}>خروج</button></div>}
    <div className="mr-tab"><button className={view === "q" ? "on" : ""} onClick={() => setView("q")}>✍️ حل الأسئلة</button><button className={view === "def" ? "on" : ""} onClick={() => setView("def")}>📖 الحفظ: التعريفات والقوانين</button></div>
    <div className="mr-ch">{CH.map(x => { const s = st(x.n); return <button key={x.n} className={ch === x.n ? "on" : ""} onClick={() => setCh(x.n)}><b style={{ color: x.c }}>{x.ic} الفصل {ar(x.n)}</b><small>{x.t}</small><div className="mr-bar"><i style={{ width: `${s.d / s.n * 100}%`, background: x.c }} /></div><small>{ar(s.d)}/{ar(s.n)} • صحيح {ar(s.ok)}</small></button>; })}</div>
    {view === "def" ? <div className="mr-card">
      <div className="mr-top"><b style={{ color: C.c, fontSize: 15 }}>{C.ic} تعريفات الفصل {ar(ch)}: {C.t}</b><span style={{ flex: 1 }} /><button type="button" className="mr-pill" onClick={() => { setHide(h => !h); setShown({}); }} style={{ border: 0, cursor: "pointer", fontFamily: "inherit", background: hide ? "#0b2d4a" : "#f1f5f9", color: hide ? "#fde68a" : "#334155" }}>{hide ? "👁️ إظهار المصطلحات" : "🙈 اختبر حفظك (إخفاء المصطلحات)"}</button></div>
      {hide && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b", marginBottom: 8 }}>تذكّر المصطلح المخفي، ثم اضغط عليه لترى إن كانت إجابتك صحيحة.</div>}
      <div className="mr-df">{(MR2_DEF[ch] || []).map((t, k) => <div key={k}><span className="n">{ar(k + 1)}</span><span>{t.split(/(\[\[[^\]]+\]\])/).map((p, j) => { const m = p.match(/^\[\[(.+)\]\]$/); if (!m) return <React.Fragment key={j}>{p}</React.Fragment>; const id = `${k}_${j}`; const h = hide && !shown[id]; return <span key={j} className={`mr-t ${h ? "hid" : ""}`} onClick={() => h && setShown(s => ({ ...s, [id]: 1 }))}>{h ? "" : m[1]}</span>; })}</span></div>)}</div>
      <div className="mr-top" style={{ marginTop: 14 }}><b style={{ color: "#0b2d4a", fontSize: 15 }}>📐 قوانين الفصل {ar(ch)} ومفاهيمه الأساسية</b><span style={{ flex: 1 }} /><button type="button" className="mr-pill" onClick={() => setLawOpen(o => !o)} style={{ border: 0, cursor: "pointer", fontFamily: "inherit" }}>{lawOpen ? "إخفاء ▲" : "إظهار ▼"}</button></div>
      {lawOpen && <div style={{ overflowX: zoom ? "auto" : "visible" }}><img className="mr-law" style={{ width: zoom ? "170%" : "100%", maxWidth: "none" }} src={`/mr2-law${ch}.webp`} alt={`قوانين الفصل ${ch}`} loading="lazy" decoding="async" /></div>}
      {lawOpen && <div style={{ textAlign: "left", marginTop: 4 }}><button type="button" onClick={() => setZoom(z => !z)} className="mr-pill" style={{ border: 0, cursor: "pointer", fontFamily: "inherit" }}>{zoom ? "🔍 حجم عادي" : "🔍 تكبير القوانين"}</button></div>}
      <div className="mr-tip">📝 <b>طريقة الحفظ:</b> اقرأ التعريفات مرتين، ثم فعّل «اختبر حفظك» وحاول تذكّر كل مصطلح قبل كشفه. التعريفات تأتي في الاختبار المركزي غالباً على صورة «ما المصطلح المناسب؟» أو «اختر التعريف الصحيح».</div>
    </div> : <div className="mr-card">
      <div className="mr-top"><b style={{ color: C.c, fontSize: 15 }}>{C.ic} {C.t}</b><span style={{ flex: 1 }} />
        {[["all", "الكل"], ["new", "لم أحلّها"], ["wrong", "أخطائي"]].map(([k, t]) => <button key={k} type="button" className="mr-pill" onClick={() => setMode(k)} style={{ border: 0, cursor: "pointer", fontFamily: "inherit", background: mode === k ? "#0b2d4a" : "#f1f5f9", color: mode === k ? "#fde68a" : "#334155" }}>{t}</button>)}
        <span className="mr-pill" style={{ background: "#dcfce7", color: "#166534" }}>✔ {ar(S.ok)}</span><span className="mr-pill" style={{ background: "#fee2e2", color: "#991b1b" }}>✘ {ar(S.d - S.ok)}</span></div>
      {!q ? <div style={{ textAlign: "center", padding: 30, fontWeight: 900, color: "#64748b" }}>{mode === "wrong" ? "🎉 لا توجد أخطاء في هذا الفصل" : "✅ حللت كل أسئلة هذا الفصل"}</div> : <>
        <div className="mr-top"><span className="mr-pill">السؤال {ar(q[0])}</span><span className="mr-pill">({ar(q[1].replace("-", " – "))}) {MR2_LES[q[1]]}</span><span style={{ flex: 1 }} /><span className="mr-pill">{ar(Math.min(i, list.length - 1) + 1)} من {ar(list.length)}</span></div>
        <QImg q={q} zoom={zoom} /><div style={{ textAlign: "left", marginTop: 4 }}><button type="button" onClick={() => setZoom(z => !z)} className="mr-pill" style={{ border: 0, cursor: "pointer", fontFamily: "inherit" }}>{zoom ? "🔍 حجم عادي" : "🔍 تكبير السؤال"}</button></div>
        <div className="mr-op">{LET.map(L => <button key={L} disabled={!!ans} className={ans ? (L === q[2] ? "ok" : L === ans ? "no" : "") : ""} onClick={() => pick(L)}>{L}</button>)}</div>
        {!ans ? <div style={{ textAlign: "center", fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>اختر الإجابة الصحيحة (أ، ب، ج، د) كما في السؤال</div>
          : <div className="mr-ex" style={{ background: ans === q[2] ? "#f0fdf4" : "#fef2f2", border: `1px solid ${ans === q[2] ? "#bbf7d0" : "#fecaca"}` }}><b style={{ color: ans === q[2] ? "#15803d" : "#b91c1c" }}>{ans === q[2] ? "✔ إجابة صحيحة! " : `✘ الإجابة الصحيحة: (${q[2]}) `}</b><br />💡 <b>الشرح:</b> <Mth t={q[6]} math /></div>}
        <div className="mr-nav"><button disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}>→ السابق</button><button className="g" disabled={i >= list.length - 1} onClick={() => setI(i + 1)}>التالي ←</button></div>
        <div className="mr-dots">{list.map((x, k) => <button key={x[0]} className={`${P[x[0]] ? (P[x[0]] === x[2] ? "ok" : "no") : ""} ${k === i ? "cur" : ""}`} onClick={() => setI(k)}>{ar(x[0])}</button>)}</div></>}
      {S.d > 0 && <div className="mr-tip"><b>📊 نتيجتك في هذا الفصل:</b> {ar(S.ok)} من {ar(S.d)} ({ar(Math.round(S.ok / S.d * 100))}٪).{weak.length > 0 && <> راجع هذه الدروس: {weak.slice(0, 4).map(([k, n]) => `(${ar(k.replace("-", " – "))}) ${MR2_LES[k]}`).join("، ")}.</>} <button type="button" onClick={reset} style={{ fontFamily: "inherit", border: 0, background: "none", color: "#b91c1c", fontWeight: 900, cursor: "pointer", textDecoration: "underline" }}>البدء من جديد</button></div>}
    </div>}
    </>}
    {view === "q" && (!api || me) && <div className="mr-tip">✏️ <b>نصيحة:</b> حلّ السؤال في ورقة أولاً ثم اختر الإجابة، واقرأ الشرح حتى لو أجبت صحيحاً. وأعد «أخطائي» حتى تصبح كلها صحيحة قبل الاختبار.</div>}
  </div>;
}
