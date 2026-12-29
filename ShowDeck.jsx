// ══════════════════════════════════════════════════════════════════
// 📱 عرض المراجعة على الجوال — بديل البوربوينت للمعلم داخل الفصل
//   كل عروض المراجعة (رياضيات ٣ و٢، علوم ٣ و٢، إنجليزي ٣ ودليل التعبير) في واجهة واحدة للجوال والسبورة:
//   • النقر على السؤال/الزر يُظهر الإجابة مظللة ثم «تحليل الإجابة» خطوة بخطوة (بصيغ الكتاب للرياضيات)
//   • عدّاد إجابات الطلاب لكل خيار ← نسب الصف ونسبة الإجابة الصحيحة ← ملخص بأضعف الأسئلة
//   • تنقّل بالسحب والأسهم، شبكة الأسئلة، مؤقت، تكبير الخط، ملء الشاشة • دليل التعبير الإنجليزي بالترجمة عند النقر
//   البيانات ملفات ثابتة: /show/index.json و /show/{key}.json (بلا قاعدة بيانات) • التحليل يُحفظ في الجهاز فقط
//   الرابط: #show  أو  #show=m3 | sci3 | eng3 | m2 | en3g | sc2
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mth } from "./mathAr.jsx";

const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const ARL = ["أ", "ب", "ج", "د", "هـ"], ENL = ["A", "B", "C", "D", "E"];
const hasAr = s => /[\u0600-\u06FF]/.test(String(s || ""));
const LS = k => `show-v1-${k}`;
const load = k => { try { return JSON.parse(localStorage.getItem(LS(k)) || "null") || {}; } catch { return {}; } };
const store = (k, v) => { try { localStorage.setItem(LS(k), JSON.stringify(v)); } catch {} };
const keyOfHash = () => { try { const m = /show=([a-z0-9]+)/i.exec(location.hash); return m ? m[1] : ""; } catch { return ""; } };

const CSS = `.sd{position:fixed;inset:0;z-index:9000;background:#eef2f7;font-family:Cairo,Tajawal,'Noto Kufi Arabic',Tahoma,sans-serif;color:#0f172a;display:flex;flex-direction:column;-webkit-tap-highlight-color:transparent}
.sd *{box-sizing:border-box}.sd button{font-family:inherit;cursor:pointer}
.sd-top{display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px);background:linear-gradient(135deg,#0b2d4a,#13466f);color:#fff;box-shadow:inset 0 -3px 0 #c9a227;flex-shrink:0}
.sd-top h1{margin:0;font-size:15.5px;font-weight:900;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sd-top small{display:block;font-size:11px;font-weight:700;color:#cbd5e1}
.sd-ib{border:0;background:rgba(255,255,255,.14);color:#fff;font-weight:900;border-radius:12px;min-width:38px;height:38px;padding:0 10px;font-size:15px}.sd-ib.on{background:#c9a227;color:#0b2d4a}
.sd-prog{height:5px;background:#dbe4ee;flex-shrink:0}.sd-prog i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#f3d77a);transition:width .3s}
.sd-body{flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:12px 12px 120px}.sd-wrap{max-width:880px;margin:0 auto;display:grid;gap:12px}
.sd-hero{border-radius:24px;padding:20px 18px;color:#fff;background:radial-gradient(400px 200px at 90% 0,rgba(201,162,39,.35),transparent 60%),linear-gradient(150deg,#13466f,#0b2d4a 60%,#06162b);border:1.5px solid #c9a227}
.sd-hero h2{margin:0;font-size:21px;font-weight:900}.sd-hero p{margin:6px 0 0;font-size:13.5px;font-weight:700;color:#dbe4ee;line-height:1.9}
.sd-decks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:10px}
.sd-dk{border:0;text-align:right;background:#fff;border-radius:22px;padding:14px;box-shadow:0 10px 30px -22px #0b2d4a;display:grid;grid-template-columns:54px 1fr;gap:12px;align-items:center;border-inline-start:6px solid var(--c);transition:transform .15s}.sd-dk:active{transform:scale(.98)}
.sd-dk i{width:54px;height:54px;border-radius:16px;background:var(--c);color:#fff;display:grid;place-items:center;font-size:26px;font-style:normal}.sd-dk b{display:block;font-size:15.5px;font-weight:900}.sd-dk small{display:block;font-size:12px;font-weight:700;color:#64748b;line-height:1.7}.sd-dk em{font-style:normal;font-size:11.5px;font-weight:900;color:var(--c)}
.sd-card{background:#fff;border-radius:24px;padding:16px;box-shadow:0 14px 36px -26px #0b2d4a;border:1px solid #e5eaf1}
.sd-chips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.sd-chip{font-size:12px;font-weight:900;border-radius:99px;padding:4px 11px;background:#f1f5f9;color:#334155}.sd-chip.c{background:var(--c);color:#fff}
.sd-q{font-size:calc(19px * var(--fz));font-weight:900;line-height:1.85;margin:10px 0 4px;cursor:pointer}.sd-q.ltr{direction:ltr;text-align:left}
.sd-tap{font-size:11.5px;color:#94a3b8;font-weight:800}
.sd-crop{position:relative;width:100%;overflow:hidden;border-radius:14px;border:1px solid #e2e8f0;background:#fff;cursor:pointer;margin-top:8px}.sd-crop img{position:absolute;left:0;top:0;width:100%;display:block}
.sd-fig{display:block;max-width:min(100%,360px);margin:10px auto 0;border-radius:14px;border:1px solid #e2e8f0}
.sd-opts{display:grid;gap:9px;margin-top:12px}.sd-opts.g2{grid-template-columns:1fr 1fr}
.sd-op{display:flex;align-items:center;gap:10px;border:2px solid #e2e8f0;background:#fff;border-radius:18px;padding:11px 12px;text-align:right;font-size:calc(16px * var(--fz));font-weight:800;min-height:56px;position:relative;transition:all .25s}
.sd-op.ltr{direction:ltr;text-align:left}.sd-op .l{flex-shrink:0;width:36px;height:36px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-weight:900;font-size:16px}
.sd-op.ok{border-color:#16a34a;background:#dcfce7;box-shadow:0 0 0 4px #16a34a33;animation:sdpop .45s}.sd-op.ok .l{background:#16a34a}.sd-op.no{border-color:#e2e8f0;opacity:.55}.sd-op.bad{border-color:#dc2626;background:#fee2e2;opacity:1}.sd-op.bad .l{background:#dc2626}
.sd-op .ct{margin-inline-start:auto;display:flex;align-items:center;gap:6px}.sd-op .ct span{min-width:30px;text-align:center;font-weight:900;font-size:15px;color:#0b2d4a;background:#f1f5f9;border-radius:10px;padding:3px 6px}
.sd-op .bar{position:absolute;inset:auto 12px 5px 12px;height:5px;border-radius:9px;background:#eef2f7;overflow:hidden}.sd-op .bar i{display:block;height:100%;border-radius:9px}
@keyframes sdpop{0%{transform:scale(1)}40%{transform:scale(1.03)}100%{transform:scale(1)}}
.sd-rev{border:0;width:100%;margin-top:14px;border-radius:18px;padding:15px;font-size:17px;font-weight:900;color:#0b2d4a;background:linear-gradient(90deg,#f3d77a,#c9a227);box-shadow:0 12px 24px -14px #c9a227}
.sd-ans{border-radius:22px;padding:14px 16px;background:linear-gradient(180deg,#fffbeb,#fff);border:2px solid #f3d77a;animation:sdup .4s}.sd-ans h3{margin:0 0 6px;font-size:16px;font-weight:900;color:#92400e;display:flex;align-items:center;gap:8px}
.sd-ans .ak{display:inline-flex;align-items:center;gap:8px;background:#16a34a;color:#fff;border-radius:14px;padding:6px 14px;font-weight:900;font-size:calc(16px * var(--fz))}
.sd-st{display:grid;gap:6px;margin-top:10px}.sd-st div{display:flex;gap:8px;font-size:calc(15px * var(--fz));font-weight:700;line-height:2}.sd-st div::before{content:"";flex-shrink:0;width:8px;height:8px;border-radius:50%;background:#c9a227;margin-top:13px}.sd-st div.ltr{direction:ltr;text-align:left}
.sd-stat{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}.sd-stat div{background:#fff;border:1px solid #f3d77a;border-radius:14px;padding:6px;text-align:center;font-size:11.5px;font-weight:800;color:#64748b}.sd-stat b{display:block;font-size:19px;color:#0b2d4a}
@keyframes sdup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.sd-nav{position:fixed;left:0;right:0;bottom:0;z-index:9001;display:flex;gap:8px;align-items:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-top:1px solid #e2e8f0}
.sd-nb{border:0;border-radius:16px;height:52px;font-size:16px;font-weight:900;flex:1;background:#0b2d4a;color:#fde68a}.sd-nb.s{flex:0 0 auto;width:52px;background:#eef2f7;color:#0b2d4a;font-size:18px}.sd-nb:disabled{opacity:.35}
.sd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}.sd-grid button{border:0;height:44px;border-radius:12px;font-weight:900;background:#f1f5f9;color:#0b2d4a}.sd-grid button.cur{outline:3px solid #c9a227}.sd-grid button.ok{background:#dcfce7;color:#15803d}.sd-grid button.mid{background:#fef3c7;color:#b45309}.sd-grid button.bad{background:#fee2e2;color:#b91c1c}.sd-grid button.seen{background:#e0e7ff}
.sd-sheet{position:fixed;inset:0;z-index:9100;background:rgba(15,23,42,.5);display:flex;align-items:flex-end;justify-content:center}.sd-sheet>div{background:#fff;width:min(880px,100%);max-height:86vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));animation:sdup .25s}
.sd-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sd-btn{border:1.5px solid #cbd5e1;background:#fff;color:#0b2d4a;border-radius:14px;padding:9px 14px;font-weight:900;font-size:14px}.sd-btn.g{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}
.sd-timer{position:relative;width:38px;height:38px}.sd-timer svg{position:absolute;inset:0}.sd-timer b{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;font-weight:900}
.sd-pr{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sd-pr>div{border-radius:16px;border:1.5px solid #e2e8f0;padding:10px 12px;font-weight:800;font-size:calc(15px * var(--fz));line-height:1.8;cursor:pointer;background:#fff}.sd-pr .en{direction:ltr;text-align:left;color:#0b2d4a}.sd-pr .tr{background:#dcfce7;border-color:#86efac;color:#166534}.sd-pr .hid{color:transparent;background:repeating-linear-gradient(45deg,#f8fafc,#f8fafc 8px,#eef2f7 8px,#eef2f7 16px);position:relative}.sd-pr .hid::after{content:"👆 اضغط للترجمة";position:absolute;inset:0;display:grid;place-items:center;color:#94a3b8;font-size:12px}
.sd-para{direction:ltr;text-align:left;font-size:calc(16px * var(--fz));line-height:1.95;font-weight:600}
.sd-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.sd-tabs button{flex-shrink:0;border:1.5px solid #e2e8f0;background:#fff;border-radius:99px;padding:7px 13px;font-weight:900;font-size:13px;color:#0b2d4a}.sd-tabs button.on{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}
@media (min-width:900px){.sd-q{font-size:calc(23px * var(--fz))}.sd-op{font-size:calc(19px * var(--fz));min-height:64px}}`;

function Txt({ t, math, ltr, className, style }) { if (math && !ltr) return <Mth t={t} math className={className} style={style} />; return <span className={className} style={style}>{ar(ltr ? String(t).replace(/[٠-٩]/g, d => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]) : t)}</span>; }
const fixLtr = t => String(t ?? "");

// ── شاشة اختيار العرض
function Home({ idx, open }) {
  return <div className="sd-wrap"><div className="sd-hero"><h2>📱 عرض المراجعة على الجوال</h2><p>بديل البوربوينت داخل الفصل: افتح العرض من جوالك أو اعرضه على السبورة — اضغط على السؤال لإظهار الإجابة وتحليلها، وسجّل إجابات طلابك لتعرف أضعف الأسئلة.</p></div>
    <div className="sd-decks">{idx.map(d => <button key={d.key} className="sd-dk" style={{ "--c": d.color }} onClick={() => open(d.key)}><i>{d.ic}</i><div><b>{d.title}</b><small>{d.sub}</small><em>{ar(d.n)} سؤالاً تفاعلياً{d.guide ? " • دليل التعبير بالترجمة" : ""}</em></div></button>)}</div></div>;
}

// ── دليل الإنجليزي (المفاتيح • الجمل • الموضوعات) — الترجمة بالنقر
function Guide({ g, fz }) {
  const [tab, setTab] = useState("keys"); const [sh, setSh] = useState({}); const [ti, setTi] = useState(0); const tg = k => setSh(s => ({ ...s, [k]: !s[k] }));
  const Pair = ({ e, a, id }) => <div className="sd-pr" style={{ marginBottom: 8 }}><div className="en" onClick={() => tg(id)}>{e}</div><div className={sh[id] ? "tr" : "hid"} onClick={() => tg(id)}>{a}</div></div>;
  const T = g.topics[ti];
  return <div className="sd-wrap" style={{ "--fz": fz }}><div className="sd-tabs">{[["keys", "🗝️ مفاتيح الأسئلة"], ["sig", "📌 مرشدات القواعد"], ["gold", "✨ جمل ذهبية"], ["link", "🔗 أدوات الربط"], ["top", "📝 موضوعات التعبير"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "keys" && g.qtypes.map((q, i) => <div key={i} className="sd-card"><div className="sd-row"><b style={{ fontSize: 18, color: "#7c3aed", direction: "ltr" }}>{q.en}</b><span className="sd-chip">{q.ar} • {q.marks}</span></div>
      <div style={{ marginTop: 8, fontWeight: 900, color: "#0b2d4a" }}>صيغ السؤال:</div>{q.stems.map(([e, a], j) => <div key={j} style={{ margin: "6px 0" }}><div style={{ direction: "ltr", textAlign: "left", fontWeight: 800 }}>{e}</div><div style={{ color: "#64748b", fontWeight: 700, fontSize: 13 }}>{a}</div></div>)}
      <div style={{ marginTop: 8, fontWeight: 900, color: "#0b2d4a" }}>ركّز على:</div>{q.focus.map((f, j) => <div key={j} style={{ fontWeight: 700, lineHeight: 2 }}>◂ {f}</div>)}<div style={{ marginTop: 8, background: "#fffbeb", border: "1.5px solid #fde68a", borderRadius: 14, padding: 10, fontWeight: 800, color: "#78350f" }}>💡 {q.tips}</div></div>)}
    {tab === "sig" && <div className="sd-card">{g.signals.map(([s, r, e], i) => <div key={i} style={{ borderBottom: "1px solid #eef2f7", padding: "8px 0" }}><div className="sd-row"><b style={{ color: "#1d4ed8" }}>{s}</b><span className="sd-chip">{r}</span></div><div style={{ direction: "ltr", textAlign: "left", color: "#166534", fontWeight: 800, marginTop: 4 }}>{e}</div></div>)}</div>}
    {tab === "gold" && g.golden.map((G, i) => <div key={i} className="sd-card"><b style={{ fontSize: 16, color: "#0b2d4a" }}>{G.title}</b><div style={{ marginTop: 10 }}>{G.items.map(([e, a], j) => <Pair key={j} e={e} a={a} id={`g${i}_${j}`} />)}</div></div>)}
    {tab === "link" && <div className="sd-card"><div className="sd-pr">{g.linkers.map(([e, a], j) => <React.Fragment key={j}><div className="en" style={{ fontSize: 20, textAlign: "center" }} onClick={() => tg("l" + j)}>{e}</div><div className={sh["l" + j] ? "tr" : "hid"} style={{ textAlign: "center", fontSize: 18 }} onClick={() => tg("l" + j)}>{a}</div></React.Fragment>)}</div></div>}
    {tab === "top" && <><div className="sd-tabs">{g.topics.map((t, i) => <button key={i} className={ti === i ? "on" : ""} onClick={() => setTi(i)}>{ar(i + 1)}. {t.t.split(/[\/(]/)[0]}</button>)}</div>
      <div className="sd-card"><b style={{ fontSize: 19, direction: "ltr", display: "block", textAlign: "left", color: "#0b2d4a" }}>{T.t}</b><div style={{ color: "#64748b", fontWeight: 800, fontSize: 13 }}>{T.ar} — {T.from}</div>
        <div style={{ margin: "10px 0", background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: 14, padding: 10, direction: "ltr", textAlign: "left", fontWeight: 700 }}><b style={{ color: "#1d4ed8" }}>Guide: </b>{T.guide}</div>
        {T.lines.map(([e, a], j) => <Pair key={j} e={e} a={a} id={`t${ti}_${j}`} />)}</div>
      <div className="sd-card"><b style={{ color: "#1d4ed8" }}>📄 فقرة نموذجية</b><p className="sd-para">{T.model}</p><button className="sd-rev" onClick={() => tg("m" + ti)}>{sh["m" + ti] ? "إخفاء الترجمة" : "👁 إظهار الترجمة"}</button>{sh["m" + ti] && <div className="sd-ans" style={{ marginTop: 10, fontWeight: 700, lineHeight: 2.1 }}>{T.modelAr}</div>}</div></>}
  </div>;
}

// ── السؤال
function QView({ D, q, i, st, setSt, tally, fz, zoom, setZoom }) {
  const ltr = !!q.ltr; const L = ltr ? ENL : ARL; const opts = q.k === "img" ? L.slice(0, 4) : q.k === "tf" ? q.o : q.o || [];
  const T = st.t || (opts.length ? opts.map(() => 0) : [0, 0]); const tot = T.reduce((a, b) => a + b, 0); const rev = !!st.r;
  const okN = q.k === "num" ? T[0] : (q.a != null ? T[q.a] || 0 : 0); const pct = tot ? Math.round(okN / tot * 100) : null;
  const inc = (j, d = 1) => { const t2 = [...T]; t2[j] = Math.max(0, (t2[j] || 0) + d); setSt({ ...st, t: t2 }); };
  const reveal = () => setSt({ ...st, r: 1 });
  const W = 760; const cr = q.crop;
  return <div className="sd-wrap" style={{ "--fz": fz, "--c": D.color }}>
    <div className="sd-card"><div className="sd-chips"><span className="sd-chip c">السؤال {ar(i + 1)} من {ar(D.n)}</span>{q.u && <span className="sd-chip">{q.u}</span>}</div>
      {q.k === "img" ? <div onClick={() => setZoom(!zoom)} style={{ overflowX: zoom ? "auto" : "visible" }}><div style={{ width: zoom ? "175%" : "100%" }}><div className="sd-crop" style={{ paddingTop: `${(cr.h / W) * 100}%` }}><img src={`/mr2-c${cr.c}.webp`} alt="" style={{ marginTop: `-${(cr.y / W) * 100}%` }} /></div></div><div className="sd-tap" style={{ marginTop: 4 }}>🔍 اضغط على الصورة للتكبير</div></div>
        : <><div className={`sd-q ${ltr ? "ltr" : ""}`} onClick={!rev ? reveal : undefined}><Txt t={q.q} math={D.math} ltr={ltr} /></div>{q.img && <img className="sd-fig" src={q.img} alt="" />}</>}
      {opts.length > 0 && <div className={`sd-opts ${!tally && (q.k === "img" || q.k === "tf" || opts.every(o => String(o).length < 16)) ? "g2" : ""}`}>{opts.map((o, j) => { const ok = rev && j === q.a; const p = tot ? Math.round((T[j] || 0) / tot * 100) : 0;
        return <div key={j} className={`sd-op ${ltr ? "ltr" : ""} ${rev ? (ok ? "ok" : (tally && T[j] ? "bad" : "no")) : ""}`} onClick={() => { if (tally) inc(j); else if (!rev) reveal(); }}>
          <span className="l">{q.k === "tf" ? (j === 0 ? "✔" : "✘") : L[j]}</span>{q.k !== "img" && <span style={{ flex: 1 }}><Txt t={o} math={D.math} ltr={ltr} /></span>}
          {tally && <span className="ct" onClick={e => e.stopPropagation()}><button className="sd-btn" style={{ padding: "2px 9px" }} onClick={() => inc(j, -1)}>−</button><span>{ar(T[j] || 0)}</span><button className="sd-btn g" style={{ padding: "2px 9px" }} onClick={() => inc(j)}>＋</button></span>}
          {tally && rev && tot > 0 && <span className="bar"><i style={{ width: `${p}%`, background: ok ? "#16a34a" : "#dc2626" }} /></span>}</div>; })}</div>}
      {q.k === "num" && tally && <div className="sd-row" style={{ marginTop: 12 }}><b>إجابات الطلاب:</b><span className="sd-chip" style={{ background: "#dcfce7", color: "#15803d" }}>✔ صحيحة <button className="sd-btn" style={{ padding: "0 8px" }} onClick={() => inc(0, -1)}>−</button> {ar(T[0] || 0)} <button className="sd-btn g" style={{ padding: "0 8px" }} onClick={() => inc(0)}>＋</button></span><span className="sd-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>✘ خاطئة <button className="sd-btn" style={{ padding: "0 8px" }} onClick={() => inc(1, -1)}>−</button> {ar(T[1] || 0)} <button className="sd-btn g" style={{ padding: "0 8px" }} onClick={() => inc(1)}>＋</button></span></div>}
      {!rev && <button className="sd-rev" onClick={reveal}>👁 إظهار الإجابة وتحليلها</button>}
      {!rev && q.h && <div className="sd-tap" style={{ marginTop: 8 }}>💡 تلميح: {q.h}</div>}</div>
    {rev && <div className="sd-ans"><h3>✅ الإجابة الصحيحة</h3>
      <span className="ak">{q.k === "num" ? <Txt t={q.n} math={D.math} ltr={ltr} /> : q.k === "tf" ? (q.a === 0 ? "✔ صواب / True" : "✘ خطأ / False") : <>({L[q.a]}){q.k !== "img" && opts[q.a] != null ? <> &nbsp;<Txt t={opts[q.a]} math={D.math} ltr={ltr} /></> : null}</>}</span>
      {q.s && q.s.length > 0 && <><h3 style={{ marginTop: 12 }}>🧠 تحليل الإجابة</h3><div className="sd-st">{q.s.map((s, j) => { const l2 = !hasAr(s); return <div key={j} className={l2 ? "ltr" : ""}><Txt t={s} math={D.math && !l2} ltr={l2} /></div>; })}</div></>}
      {tot > 0 && <div className="sd-stat"><div><b>{ar(tot)}</b>أجاب</div><div><b style={{ color: "#15803d" }}>{ar(okN)}</b>إجابة صحيحة</div><div><b style={{ color: pct >= 70 ? "#15803d" : pct >= 50 ? "#b45309" : "#b91c1c" }}>{ar(pct)}٪</b>نسبة الصف</div></div>}
      {tot > 0 && pct < 50 && <div style={{ marginTop: 10, fontWeight: 800, color: "#b91c1c" }}>⚠️ أقل من نصف الصف أجاب صحيحاً — أعد شرح الفكرة بمثال آخر قبل الانتقال.</div>}</div>}
  </div>;
}

// ── ملخص تحليل الصف
function Summary({ D, flat, S, go, reset }) {
  const rows = flat.map((q, i) => { const t = (S[i] || {}).t || []; const tot = t.reduce((a, b) => a + b, 0); const ok = q.k === "num" ? t[0] || 0 : (q.a != null ? t[q.a] || 0 : 0); return { i, q, tot, ok, p: tot ? Math.round(ok / tot * 100) : null, seen: !!(S[i] || {}).r }; });
  const done = rows.filter(r => r.tot); const all = done.reduce((a, r) => a + r.tot, 0), okA = done.reduce((a, r) => a + r.ok, 0); const weak = done.filter(r => r.p < 60).sort((a, b) => a.p - b.p);
  return <div className="sd-wrap"><div className="sd-hero"><h2>📊 تحليل إجابات الصف</h2><p>{done.length ? `سُجّلت إجابات ${ar(done.length)} سؤالاً — نسبة الإجابات الصحيحة ${ar(all ? Math.round(okA / all * 100) : 0)}٪` : "لم تُسجَّل إجابات بعد — فعّل «📊 عدّاد الإجابات» ثم اضغط ＋ على الخيار الذي اختاره كل طالب."}</p></div>
    <div className="sd-card"><b style={{ color: "#0b2d4a" }}>🗺️ خريطة الأسئلة</b><div className="sd-grid" style={{ marginTop: 10 }}>{rows.map(r => <button key={r.i} className={r.p == null ? (r.seen ? "seen" : "") : r.p >= 70 ? "ok" : r.p >= 50 ? "mid" : "bad"} onClick={() => go(r.i)}>{ar(r.i + 1)}</button>)}</div>
      <div className="sd-row" style={{ marginTop: 8, fontSize: 12, fontWeight: 800, color: "#64748b" }}><span>🟩 ٧٠٪ فأكثر</span><span>🟨 ٥٠–٦٩٪</span><span>🟥 أقل من ٥٠٪</span><span>🟦 عُرضت إجابته</span></div></div>
    {weak.length > 0 && <div className="sd-card"><b style={{ color: "#b91c1c" }}>⚠️ أسئلة تحتاج إعادة شرح ({ar(weak.length)})</b>{weak.map(r => <div key={r.i} onClick={() => go(r.i)} style={{ display: "grid", gridTemplateColumns: "44px 1fr 60px", gap: 8, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #eef2f7", cursor: "pointer" }}><b className="sd-chip">{ar(r.i + 1)}</b><span style={{ fontWeight: 700, fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", direction: r.q.ltr ? "ltr" : "rtl" }}>{r.q.q || r.q.u || "سؤال مصوّر"}</span><b style={{ color: "#b91c1c" }}>{ar(r.p)}٪</b></div>)}</div>}
    <div className="sd-row"><button className="sd-btn" onClick={() => window.print()}>🖨 طباعة الملخص</button><button className="sd-btn" style={{ color: "#b91c1c" }} onClick={() => { if (window.confirm("مسح تحليل هذا العرض والبدء من جديد؟")) reset(); }}>🗑 بدء حصة جديدة</button></div></div>;
}

export function ShowDeck({ onClose }) {
  const [idx, setIdx] = useState(null); const [key, setKey] = useState(keyOfHash()); const [D, setD] = useState(null); const [i, setI] = useState(0); const [S, setS] = useState({});
  const [view, setView] = useState("q"); const [tally, setTally] = useState(false); const [fz, setFz] = useState(1); const [sheet, setSheet] = useState(null); const [zoom, setZoom] = useState(false); const [tm, setTm] = useState(0); const [left, setLeft] = useState(0);
  const body = useRef(null); const tx = useRef(null);
  useEffect(() => { fetch("/show/index.json").then(r => r.json()).then(setIdx).catch(() => setIdx([])); }, []);
  useEffect(() => { const h = () => { const k = keyOfHash(); setKey(x => x === k ? x : k); }; window.addEventListener("hashchange", h); return () => window.removeEventListener("hashchange", h); }, []);
  useEffect(() => { if (!key) { setD(null); return; } setD(null); fetch(`/show/${key}.json`).then(r => r.json()).then(d => { const sv = load(key); setD(d); setS(sv.S || {}); setI(Math.min(sv.i || 0, d.n - 1)); setTally(!!sv.tally); setFz(sv.fz || 1); setView(d.guide && !sv.S ? "guide" : "q"); }).catch(() => setD(false)); try { history.replaceState(null, "", "#show=" + key); } catch {} }, [key]);
  const flat = useMemo(() => D ? D.groups.flatMap(g => g.qs.map(q => ({ ...q, g: g.t }))) : [], [D]);
  useEffect(() => { if (D) store(key, { S, i, tally, fz }); }, [S, i, tally, fz]);
  useEffect(() => { if (body.current) body.current.scrollTop = 0; setZoom(false); setLeft(tm); }, [i, view]);
  useEffect(() => { if (!tm || !left || view !== "q" || (S[i] || {}).r) return; const t = setTimeout(() => setLeft(l => l - 1), 1000); return () => clearTimeout(t); }, [left, tm, view, i, S]);
  useEffect(() => { const k = e => { if (!D || view !== "q") return; if (e.key === "ArrowLeft") setI(x => Math.min(flat.length - 1, x + 1)); if (e.key === "ArrowRight") setI(x => Math.max(0, x - 1)); if (e.key === " " || e.key === "Enter") { e.preventDefault(); setS(s => ({ ...s, [i]: { ...(s[i] || {}), r: 1 } })); } }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [D, view, flat.length, i]);
  const close = () => { if (key) { setKey(""); try { history.replaceState(null, "", "#show"); } catch {} } else onClose && onClose(); };
  const fs = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch {} };
  const grp = flat[i] ? flat[i].g : "";
  const onTs = e => { tx.current = [e.touches[0].clientX, e.touches[0].clientY]; };
  const onTe = e => { if (!tx.current || view !== "q") return; const dx = e.changedTouches[0].clientX - tx.current[0], dy = e.changedTouches[0].clientY - tx.current[1]; tx.current = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && !zoom) setI(x => dx > 0 ? Math.min(flat.length - 1, x + 1) : Math.max(0, x - 1)); };
  return <div className="sd" dir="rtl"><style>{CSS}{`@media print{.sd{position:static}.sd-top,.sd-nav,.sd-prog{display:none!important}.sd-body{overflow:visible;padding:0}}`}</style>
    <div className="sd-top"><button className="sd-ib" onClick={close}>{key ? "→" : "✕"}</button><h1>{D ? D.title : "عرض المراجعة"}{D && <small>{view === "guide" ? "دليل التعبير والأسئلة" : view === "sum" ? "تحليل إجابات الصف" : grp}</small>}</h1>
      {D && view === "q" && tm > 0 && <div className="sd-timer"><svg viewBox="0 0 38 38"><circle cx="19" cy="19" r="16" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="4" /><circle cx="19" cy="19" r="16" fill="none" stroke={left <= 5 ? "#f87171" : "#f3d77a"} strokeWidth="4" strokeDasharray={`${100.5 * left / tm} 100.5`} transform="rotate(-90 19 19)" /></svg><b>{ar(left)}</b></div>}
      {D && <><button className={`sd-ib ${tally ? "on" : ""}`} onClick={() => setTally(!tally)} title="عدّاد إجابات الطلاب">📊</button><button className="sd-ib" onClick={() => setSheet("menu")}>☰</button></>}</div>
    {D && view === "q" && <div className="sd-prog"><i style={{ width: `${(i + 1) / flat.length * 100}%` }} /></div>}
    <div className="sd-body" ref={body} onTouchStart={onTs} onTouchEnd={onTe}>
      {!key && (idx ? <Home idx={idx} open={setKey} /> : <div style={{ textAlign: "center", padding: 40, fontWeight: 800 }}>⏳</div>)}
      {key && D === null && <div style={{ textAlign: "center", padding: 40, fontWeight: 800, color: "#64748b" }}>⏳ جارٍ تحميل العرض…</div>}
      {key && D === false && <div style={{ textAlign: "center", padding: 40, fontWeight: 800, color: "#b91c1c" }}>تعذّر تحميل العرض</div>}
      {D && view === "guide" && D.guide && <Guide g={D.guide} fz={fz} />}
      {D && view === "q" && flat[i] && <>{D.groups.find(g => g.t === grp && g.passage) && D.guide && <details className="sd-card" style={{ marginBottom: 12, maxWidth: 880, marginInline: "auto" }}><summary style={{ fontWeight: 900, color: "#047857", cursor: "pointer" }}>📖 القطعة: {D.guide.passage.title}</summary><p className="sd-para">{D.guide.passage.text}</p></details>}
        <QView D={D} q={flat[i]} i={i} st={S[i] || {}} setSt={v => setS(s => ({ ...s, [i]: v }))} tally={tally} fz={fz} zoom={zoom} setZoom={setZoom} /></>}
      {D && view === "sum" && <Summary D={D} flat={flat} S={S} go={j => { setI(j); setView("q"); }} reset={() => { setS({}); setI(0); setView("q"); }} />}
    </div>
    {D && view === "q" && <div className="sd-nav"><button className="sd-nb s" disabled={i === 0} onClick={() => setI(i - 1)}>→</button><button className="sd-nb s" onClick={() => setSheet("grid")}>▦</button>
      {(S[i] || {}).r ? <button className="sd-nb" disabled={i >= flat.length - 1 && false} onClick={() => i >= flat.length - 1 ? setView("sum") : setI(i + 1)}>{i >= flat.length - 1 ? "📊 ملخص الحصة" : "السؤال التالي ←"}</button> : <button className="sd-nb" style={{ background: "linear-gradient(90deg,#f3d77a,#c9a227)", color: "#0b2d4a" }} onClick={() => setS(s => ({ ...s, [i]: { ...(s[i] || {}), r: 1 } }))}>👁 إظهار الإجابة</button>}
      <button className="sd-nb s" disabled={i >= flat.length - 1} onClick={() => setI(i + 1)}>←</button></div>}
    {D && view !== "q" && <div className="sd-nav"><button className="sd-nb" onClick={() => setView("q")}>▶ {view === "guide" ? "ابدأ الأسئلة التفاعلية" : "العودة للأسئلة"}</button></div>}
    {sheet && <div className="sd-sheet" onClick={() => setSheet(null)}><div onClick={e => e.stopPropagation()}>
      {sheet === "grid" && <><b style={{ fontSize: 16, color: "#0b2d4a" }}>▦ الانتقال إلى سؤال</b>{D.groups.map((g, gi) => { const st0 = D.groups.slice(0, gi).reduce((a, x) => a + x.qs.length, 0); return <div key={gi} style={{ marginTop: 12 }}><div style={{ fontWeight: 900, fontSize: 13.5, color: D.color, marginBottom: 6 }}>{g.t}</div><div className="sd-grid">{g.qs.map((_, j) => { const n = st0 + j, s2 = S[n] || {}, t = s2.t || [], tot = t.reduce((a, b) => a + b, 0), q2 = flat[n], ok = q2.k === "num" ? t[0] || 0 : t[q2.a] || 0, p = tot ? ok / tot * 100 : null; return <button key={j} className={`${n === i ? "cur" : ""} ${p == null ? (s2.r ? "seen" : "") : p >= 70 ? "ok" : p >= 50 ? "mid" : "bad"}`} onClick={() => { setI(n); setView("q"); setSheet(null); }}>{ar(n + 1)}</button>; })}</div></div>; })}</>}
      {sheet === "menu" && <div style={{ display: "grid", gap: 10 }}><b style={{ fontSize: 16, color: "#0b2d4a" }}>☰ إعدادات العرض</b>
        {D.guide && <button className="sd-btn g" onClick={() => { setView("guide"); setSheet(null); }}>📚 دليل التعبير (المفاتيح • الجمل الذهبية • الموضوعات)</button>}
        <button className="sd-btn" onClick={() => { setView("sum"); setSheet(null); }}>📊 تحليل إجابات الصف وأضعف الأسئلة</button>
        <div className="sd-row"><b>حجم الخط:</b>{[0.9, 1, 1.15, 1.3].map(v => <button key={v} className={`sd-btn ${fz === v ? "g" : ""}`} onClick={() => setFz(v)}>{v === 0.9 ? "صغير" : v === 1 ? "عادي" : v === 1.15 ? "كبير" : "للسبورة"}</button>)}</div>
        <div className="sd-row"><b>مؤقت السؤال:</b>{[0, 30, 60, 90].map(v => <button key={v} className={`sd-btn ${tm === v ? "g" : ""}`} onClick={() => { setTm(v); setLeft(v); }}>{v ? `${ar(v)} ث` : "بدون"}</button>)}</div>
        <div className="sd-row"><button className={`sd-btn ${tally ? "g" : ""}`} onClick={() => setTally(!tally)}>📊 عدّاد إجابات الطلاب: {tally ? "مفعّل" : "متوقف"}</button><button className="sd-btn" onClick={fs}>⛶ ملء الشاشة</button></div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b", lineHeight: 1.9 }}>اسحب يميناً ويساراً للتنقل • اضغط على السؤال أو الزر الذهبي لإظهار الإجابة وتحليلها • مع العدّاد: اضغط ＋ على الخيار الذي اختاره كل طالب قبل الإظهار • يُحفظ تقدمك في هذا الجهاز.{D.credit ? ` • ${D.credit}` : ""}</div></div>}
    </div></div>}
  </div>;
}
export default ShowDeck;
