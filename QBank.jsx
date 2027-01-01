// ══════════ بنك الاختبارات المركزية — أسئلة النماذج بنصّها وأرقامها مع الإجابات والشروح ══════════
// كل مادة في ملف بيانات مستقل يُحمَّل عند فتحها فقط (qb/*.js) والصور تُحمَّل مع سؤالها فقط
import React, { useEffect, useMemo, useState } from "react";

const SUBJ = [
  { k: "math", t: "الرياضيات", i: "📐", c: "#1d4ed8", g: "linear-gradient(135deg,#1d4ed8,#0e7490)", load: () => import("./qb/math.js") },
  { k: "sci", t: "العلوم", i: "🔬", c: "#047857", g: "linear-gradient(135deg,#047857,#0d9488)", load: () => import("./qb/sci.js") },
  { k: "eng", t: "اللغة الإنجليزية", i: "🔤", c: "#7c3aed", g: "linear-gradient(135deg,#7c3aed,#2563eb)", load: () => import("./qb/eng.js") },
];
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const AL = ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح"]; const EL = ["a", "b", "c", "d", "e", "f", "g", "h"];
const norm = s => String(s || "").replace(/[ًٌٍَُِّْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[٠-٩]/g, d => AD.indexOf(d)).toLowerCase();

// تنسيق: {أ/ب} كسر رأسي • **نص** غامق • __نص__ مسطّر
function F({ s }) {
  if (s == null) return null;
  const parts = String(s).split(/(\[\[[^\]]+\]\]|\{[^{}]+\/[^{}]+\}|\*\*[^*]+\*\*|__[^_]+__)/);
  return <>{parts.map((p, i) => {
    if (/^\[\[.+\]\]$/.test(p)) return <span key={i} dir="ltr" style={{ unicodeBidi: "isolate", fontFamily: "Segoe UI,Arial,sans-serif" }}>{p.slice(2, -2)}</span>;
    if (/^\{[^{}]+\/[^{}]+\}$/.test(p)) { const [a, b] = p.slice(1, -1).split("/"); return <span key={i} className="qb-fr"><span>{a}</span><span>{b}</span></span>; }
    if (/^\*\*.+\*\*$/.test(p)) return <b key={i}>{p.slice(2, -2)}</b>;
    if (/^__.+__$/.test(p)) return <u key={i}>{p.slice(2, -2)}</u>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  })}</>;
}

const CSS = `.qb{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a}.qb *{box-sizing:border-box}
.qb-w{max-width:900px;margin:0 auto;display:grid;gap:12px}
.qb-hero{border-radius:24px;padding:18px;color:#fff;background:linear-gradient(150deg,#0A3D6B 0%,#0B4D5C 45%,#0E6E78 100%);box-shadow:0 18px 40px -26px #0A3D6B;position:relative;overflow:hidden}
.qb-hero:after{content:"";position:absolute;inset:auto -60px -80px auto;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(94,234,212,.35),transparent 70%)}
.qb-hero h1{margin:4px 0;font-size:clamp(22px,5vw,30px);font-weight:900}.qb-hero p{margin:0;font-weight:700;color:#d5f5f1;font-size:14px;line-height:1.8}
.qb-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.qb-tab{border:0;border-radius:18px;padding:12px 6px;font-family:inherit;font-weight:900;font-size:15px;cursor:pointer;background:#fff;color:#0f172a;box-shadow:0 8px 20px -16px #0f172a;display:grid;gap:2px;justify-items:center;border:2px solid transparent}
.qb-tab i{font-style:normal;font-size:24px}.qb-tab.on{color:#fff}
.qb-card{background:#fff;border-radius:20px;padding:14px;border:1px solid #e2e8f0;box-shadow:0 12px 28px -24px rgba(10,61,107,.8)}
.qb-mod{display:grid;gap:6px;cursor:pointer;transition:.15s;border-right:6px solid var(--c)}.qb-mod:hover{transform:translateY(-2px)}
.qb-chip{display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:2px 10px;font-weight:900;font-size:12px}
.qb-bar{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.96);backdrop-filter:blur(6px);border-radius:16px;padding:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;border:1px solid #e2e8f0}
.qb-btn{border:0;border-radius:12px;padding:8px 12px;font-family:inherit;font-weight:900;font-size:13.5px;cursor:pointer;background:#f1f5f9;color:#0f172a}
.qb-btn.on{background:#0A3D6B;color:#fff}.qb-in{border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;font-family:inherit;font-weight:700;font-size:14px;flex:1;min-width:120px}
.qb-sec{background:linear-gradient(135deg,#0A3D6B,#0E6E78);color:#fff;border-radius:16px;padding:10px 14px;font-weight:900;font-size:15.5px;line-height:1.7}
.qb-pass{background:#fffbeb;border:1.5px solid #fcd34d;border-radius:16px;padding:12px 14px;font-weight:600;line-height:1.9;font-size:15px;white-space:pre-line}
.qb-q{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;scroll-margin-top:70px}
.qb-qh{display:flex;gap:10px;align-items:flex-start}
.qb-n{flex:none;min-width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-weight:900;background:#e0f2fe;color:#0A3D6B;font-size:15px;padding:0 6px}
.qb-qt{flex:1;font-weight:800;font-size:16.5px;line-height:1.95;white-space:pre-line}
.qb-fig{display:flex;justify-content:center}.qb-fig img{max-width:min(100%,520px);max-height:280px;border-radius:12px;border:1px solid #e2e8f0;background:#fff}
.qb-tbl{border-collapse:collapse;margin:4px auto;font-weight:800}.qb-tbl td{border:1.5px solid #94a3b8;padding:5px 12px;text-align:center}.qb-tbl tr:first-child td{background:#f1f5f9}
.qb-op{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px}
.qb-o{display:flex;gap:8px;align-items:center;text-align:start;border:2px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:9px 10px;font-family:inherit;font-weight:800;font-size:15.5px;cursor:pointer;color:#0f172a;line-height:1.7}
.qb-o i{font-style:normal;flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:#fff;border:1.5px solid #cbd5e1;font-weight:900;font-size:13.5px}
.qb-o.ok{border-color:#16a34a;background:#f0fdf4}.qb-o.ok i{background:#16a34a;color:#fff;border-color:#16a34a}
.qb-o.no{border-color:#dc2626;background:#fef2f2}.qb-o.no i{background:#dc2626;color:#fff;border-color:#dc2626}
.qb-o.dim{opacity:.55}
.qb-ans{background:#f0fdf4;border:2px dashed #86efac;border-radius:14px;padding:10px 12px;font-weight:800;line-height:1.9;color:#14532d}
.qb-ex{background:linear-gradient(180deg,#f0f9ff,#fff);border:1.5px solid #bae6fd;border-radius:14px;padding:10px 12px;font-weight:700;line-height:1.95;font-size:14.5px}
.qb-ex ol{margin:4px 0 0;padding-inline-start:22px;list-style:arabic-indic}.qb-ltr .qb-ex ol{list-style:decimal}.qb-ex li{margin:2px 0}
.qb-h{background:#faf5ff;border:1.5px solid #ddd6fe;border-radius:12px;padding:8px 12px;font-weight:800;color:#5b21b6;font-size:14px;line-height:1.8}
.qb-tools{display:flex;gap:6px;flex-wrap:wrap}
.qb-t{border:1.5px solid #e2e8f0;background:#fff;border-radius:99px;padding:5px 12px;font-family:inherit;font-weight:900;font-size:13px;cursor:pointer}
.qb-t.on{background:#0e7490;color:#fff;border-color:#0e7490}
.qb-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.82em;line-height:1.15;margin:0 2px}.qb-fr>span:first-child{border-bottom:1.6px solid currentColor;padding:0 2px}
.qb-arx{direction:rtl;text-align:right;background:#ecfeff;border:1.5px solid #a5f3fc;border-radius:14px;padding:8px 12px;color:#0e4f5c;font-weight:700;line-height:1.9;font-family:Tajawal,Cairo,system-ui,sans-serif}.qb-arx b{color:#0e7490}
.qb-pa{direction:rtl;text-align:right;background:#f0fdfa;border:1.5px dashed #5eead4;border-radius:14px;padding:10px 12px;line-height:2;font-weight:600;white-space:pre-line;font-family:Tajawal,Cairo,system-ui,sans-serif;margin-top:8px}
.qb-ltr{direction:ltr;text-align:left;font-family:"Segoe UI",Tajawal,system-ui,sans-serif}
.qb-ltr .qb-o,.qb-ltr .qb-qt{text-align:left}
.qb-src{font-size:11.5px;font-weight:900;border-radius:99px;padding:2px 8px}
@media(max-width:560px){.qb-qt{font-size:15.5px}.qb-o{font-size:14.5px}}
@media print{.qb-bar,.qb-tools,.qb-tabs,.qb-back{display:none!important}.qb-card{box-shadow:none;break-inside:avoid}}`;

// رسم بياني نظيف: lines=[[م، ب]] أو v=[س] (رأسي) ، pts=[[س،ص]]
function Plot({ g }) { const cid = useMemo(() => "qbc" + Math.random().toString(36).slice(2, 8), []); const R = g.r || 6, S = 22, W = (2 * R + 1) * S, c = W / 2, X = x => c + x * S, Y = y => c - y * S;
  const ln = (g.lines || []).map(([m, b], i) => { const x1 = -R - .5, x2 = R + .5; return <line key={i} x1={X(x1)} y1={Y(m * x1 + b)} x2={X(x2)} y2={Y(m * x2 + b)} stroke={["#0e7490", "#dc2626", "#7c3aed"][i % 3]} strokeWidth="3" />; });
  return <svg viewBox={`0 0 ${W} ${W}`} style={{ width: "min(100%,300px)", background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0" }}>
    <defs><clipPath id={cid}><rect x="0" y="0" width={W} height={W} /></clipPath></defs>
    {Array.from({ length: 2 * R + 1 }, (_, i) => i - R).map(i => <g key={i}><line x1={X(i)} y1="0" x2={X(i)} y2={W} stroke="#e2e8f0" /><line x1="0" y1={Y(i)} x2={W} y2={Y(i)} stroke="#e2e8f0" /></g>)}
    <line x1="0" y1={c} x2={W} y2={c} stroke="#0f172a" strokeWidth="1.6" /><line x1={c} y1="0" x2={c} y2={W} stroke="#0f172a" strokeWidth="1.6" />
    <text x={W - 12} y={c - 6} fontSize="13" fontWeight="800">س</text><text x={c + 6} y="14" fontSize="13" fontWeight="800">ص</text>
    <g clipPath={`url(#${cid})`}>{ln}{(g.poly || []).map((P, i) => <polyline key={"p" + i} points={P.map(([x, y]) => X(x) + "," + Y(y)).join(" ")} fill="none" stroke="#0e7490" strokeWidth="3" />)}{(g.v || []).map((x, i) => <line key={i} x1={X(x)} y1="0" x2={X(x)} y2={W} stroke="#dc2626" strokeWidth="3" />)}</g>
    {(g.pts || []).map(([x, y], i) => <g key={i}><circle cx={X(x)} cy={Y(y)} r="5" fill="#c2410c" /><text x={X(x) + 7} y={Y(y) - 7} fontSize="12" fontWeight="900" fill="#c2410c">({ar(x)}، {ar(y)})</text></g>)}
  </svg>; }

// خط أعداد: a..b ، step ، seg=[[من،إلى]] ، ray=[[س،±١]] ، pts=[[س، مغلقة ١/٠]]
function NL({ n }) { const { a, b } = n, st = n.step || 1, W = 340, P = 22, X = x => P + (x - a) / (b - a) * (W - 2 * P), y = 26; const T = []; for (let v = a; v <= b + 1e-9; v += st) T.push(+v.toFixed(4));
  const lab = v => ar(String(+v.toFixed(2)).replace("-", "−").replace(".", "٫"));
  return <svg viewBox={`0 0 ${W} 50`} style={{ width: "min(100%,380px)", background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0" }} direction="ltr">
    <line x1="4" y1={y} x2={W - 4} y2={y} stroke="#0f172a" strokeWidth="1.5" /><path d={`M4 ${y}l7 -4v8zM${W - 4} ${y}l-7 -4v8z`} fill="#0f172a" />
    {T.map(v => <g key={v}><line x1={X(v)} y1={y - 5} x2={X(v)} y2={y + 5} stroke="#0f172a" /><text x={X(v)} y={y + 18} fontSize="10.5" fontWeight="800" textAnchor="middle">{lab(v)}</text></g>)}
    {(n.seg || []).map(([u, v], i) => <line key={i} x1={X(u)} y1={y} x2={X(v)} y2={y} stroke="#0e7490" strokeWidth="5" />)}
    {(n.ray || []).map(([u, d], i) => <g key={i}><line x1={X(u)} y1={y} x2={d > 0 ? W - 6 : 6} y2={y} stroke="#0e7490" strokeWidth="5" /><path d={d > 0 ? `M${W - 2} ${y}l-10 -6v12z` : `M2 ${y}l10 -6v12z`} fill="#0e7490" /></g>)}
    {(n.pts || []).map(([u, c], i) => <circle key={i} cx={X(u)} cy={y} r="5.5" fill={c ? "#0e7490" : "#fff"} stroke="#0e7490" strokeWidth="2.5" />)}
  </svg>; }

function Table({ rows }) { return <table className="qb-tbl"><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><F s={c} /></td>)}</tr>)}</tbody></table>; }

// ── سؤال واحد ──
function QItem({ q, n, mode, ltr, letters, open, setOpen, pick, setPick, base }) {
  const L = q.L || letters; const kind = q.k || (q.o ? "mc" : "fill");
  const shown = mode === "rev" || pick != null;
  const [hint, setHint] = useState(false); const [fig, setFig] = useState(false);
  const isOk = kind === "mc" ? pick === q.a : kind === "tf" ? pick === (q.a ? 1 : 0) : null;
  return <div className="qb-card qb-q" id={"qb-" + n}>
    <div className="qb-qh"><span className="qb-n">{ltr ? n : ar(n)}</span><div className="qb-qt">{q.q && <F s={q.q} />}</div>
      {shown && pick != null && isOk != null && <b style={{ fontSize: 22 }}>{isOk ? "✅" : "❌"}</b>}</div>
    {q.tb && <Table rows={q.tb} />}
    {q.f && <div className="qb-fig"><img loading="lazy" src={base + q.f} alt="شكل السؤال" /></div>}
    {q.pg && <div className="qb-fig"><Plot g={q.pg} /></div>}
    {q.pn && <div className="qb-fig"><NL n={q.pn} /></div>}
    {kind === "mc" && <div className="qb-op" style={q.L ? { gridTemplateColumns: "repeat(auto-fill,minmax(92px,1fr))" } : q.o.some(o => o && (o.tb || o.pg)) ? { gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))" } : q.o.some(o => String(o).length > 28) ? { gridTemplateColumns: "1fr" } : null}>{q.o.map((o, i) => {
      const c = shown ? (i === q.a ? "ok" : i === pick ? "no" : "dim") : "";
      return <button key={i} className={"qb-o " + c} onClick={() => mode === "test" && pick == null && setPick(i)}><i>{L[i]}</i><span style={{ flex: 1 }}>{o && o.tb ? <Table rows={o.tb} /> : o && o.pg ? <Plot g={o.pg} /> : typeof o === "string" && o.startsWith("img:") ? <img loading="lazy" src={base + o.slice(4)} alt="" style={{ maxWidth: "100%", maxHeight: 90, display: "block" }} /> : <F s={o} />}</span>{shown && i === q.a && <b style={{ color: "#16a34a" }}>✓</b>}</button>;
    })}</div>}
    {kind === "tf" && <div className="qb-op" style={{ gridTemplateColumns: "1fr 1fr" }}>{[[1, ltr ? "✔ True" : "✔ صح"], [0, ltr ? "✘ False" : "✘ خطأ"]].map(([x, l]) => {
      const right = (x === 1) === !!q.a; const c = shown ? (right ? "ok" : x === pick ? "no" : "dim") : "";
      return <button key={x} className={"qb-o " + c} style={{ justifyContent: "center" }} onClick={() => mode === "test" && pick == null && setPick(x)}><span>{l}</span></button>;
    })}</div>}
    {(kind === "fill" || kind === "open") && (shown ? <div className="qb-ans">{ltr ? "✔ Answer: " : "✔ الإجابة: "}{Array.isArray(q.a) ? <div style={{ marginTop: 4 }}>{q.a.map((l, i) => <div key={i}><F s={l} /></div>)}</div> : <b><F s={q.a} /></b>}</div>
      : <button className="qb-t" style={{ justifySelf: "start", background: "#0A3D6B", color: "#fff", borderColor: "#0A3D6B" }} onClick={() => setPick(1)}>{ltr ? "👁 Show answer" : "👁 أظهر الإجابة"}</button>)}
    {shown && q.ar && <div className="qb-arx"><b>💬 بالعربي: </b><F s={q.ar} /></div>}
    {shown && q.g && <div className="qb-fig"><Plot g={q.g} /></div>}
    {shown && q.nl && <div className="qb-fig"><NL n={q.nl} /></div>}
    {shown && kind === "mc" && pick != null && !isOk && q.w && q.w[pick] && <div className="qb-h" style={{ background: "#fef2f2", borderColor: "#fecaca", color: "#991b1b" }}>📍 {q.w[pick]}</div>}
    <div className="qb-tools">
      {q.h && !shown && <button className={"qb-t" + (hint ? " on" : "")} onClick={() => setHint(!hint)}>💡 {ltr ? "Hint" : "تلميح"}</button>}
      {q.x && shown && <button className={"qb-t" + (open ? " on" : "")} onClick={() => setOpen(!open)}>🧮 {ltr ? (open ? "Hide explanation" : "Explanation") : (open ? "إخفاء الشرح" : "الشرح خطوة بخطوة")}</button>}
      {q.xf && shown && <button className={"qb-t" + (fig ? " on" : "")} onClick={() => setFig(!fig)}>🖼️ {fig ? "إخفاء الرسم" : "رسم توضيحي"}</button>}
      {mode === "test" && pick != null && <button className="qb-t" onClick={() => setPick(null)}>↺ {ltr ? "Retry" : "أعد المحاولة"}</button>}
      {q.s === 0 && <span className="qb-src" style={{ background: "#fef3c7", color: "#92400e" }}>{ltr ? "solved — no official key" : "محلول ومراجَع — لا يوجد نموذج إجابة رسمي"}</span>}
    </div>
    {hint && !shown && q.h && <div className="qb-h">💡 <F s={q.h} /></div>}
    {shown && q.xf && (fig || open) && <div className="qb-fig"><img loading="lazy" src={base + q.xf} alt="رسم توضيحي" style={{ maxWidth: "min(100%,640px)", maxHeight: "none", width: "100%", border: 0 }} /></div>}
    {open && shown && q.x && <div className="qb-ex"><b style={{ color: "#0A3D6B" }}>{ltr ? "🧮 Why?" : "🧮 لماذا هذه الإجابة؟"}</b><ol>{(Array.isArray(q.x) ? q.x : [q.x]).map((s, i) => <li key={i}><F s={s} /></li>)}</ol></div>}
  </div>;
}


// ── عارض الصفحة الكاملة (مثل تصفّح الكتاب على الجوال) — سؤال في كل صفحة مع سحب وشريط أدوات ──
const RCSS = `.qr{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:radial-gradient(120% 80% at 50% 0%,#14506f 0%,#0A3D6B 45%,#06223d 100%);direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a;overscroll-behavior:none}
.qr *{box-sizing:border-box}.qr-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 8px) 10px 8px;color:#fff}
.qr-top b{flex:1;font-size:14px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.qr-top small{display:block;font-size:11.5px;color:#99f6e4;font-weight:800}
.qr-ib{min-width:42px;height:42px;border-radius:13px;border:0;background:rgba(255,255,255,.14);color:#fff;font:900 17px Tajawal,system-ui;cursor:pointer;display:grid;place-items:center;padding:0 10px}
.qr-ib:active{transform:scale(.94)}.qr-ib.on{background:#fbbf24;color:#0A3D6B}
.qr-prog{height:4px;background:rgba(255,255,255,.15);margin:0 12px 6px;border-radius:9px;overflow:hidden}.qr-prog i{display:block;height:100%;background:linear-gradient(90deg,#fbbf24,#34d399);transition:width .25s}
.qr-stage{flex:1;position:relative;overflow:hidden;padding:0 8px}
.qr-page{position:absolute;inset:0 8px 0;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#fffdf7;border-radius:18px 18px 0 0;box-shadow:0 -6px 30px rgba(0,0,0,.35),inset 0 0 0 1px #f1e8cf;padding:14px 12px 30px;transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s}
.qr-page .qb-card{box-shadow:none;border:0;padding:4px 2px;background:transparent}
.qr-sh{font-weight:900;font-size:13px;color:#0e7490;background:#ecfeff;border:1px solid #a5f3fc;border-radius:12px;padding:6px 10px;margin-bottom:10px;line-height:1.6}
.qr-pass{background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:10px 12px;margin-bottom:10px;line-height:1.9;font-weight:600;white-space:pre-line}
.qr-pb{border:1.5px solid #fbbf24;background:#fffbeb;color:#92400e;border-radius:12px;padding:7px 12px;font:900 13.5px Tajawal,system-ui;cursor:pointer;margin-bottom:10px}
.qr-bot{display:grid;grid-template-columns:auto auto 1fr auto auto auto;gap:7px;align-items:center;padding:9px 10px calc(env(safe-area-inset-bottom) + 9px);background:#06223d;border-top:1px solid rgba(255,255,255,.08)}
.qr-cnt{height:44px;border-radius:14px;background:rgba(255,255,255,.12);color:#fff;font:900 16px Tajawal,system-ui;display:flex;align-items:center;justify-content:center;gap:6px;border:0;cursor:pointer}
.qr-nav{width:48px;height:44px;border-radius:14px;border:0;background:#fbbf24;color:#0A3D6B;font:900 22px system-ui;cursor:pointer}.qr-nav:disabled{opacity:.35}
.qr-sheet{position:absolute;inset:auto 0 0 0;max-height:78%;overflow:auto;background:#fff;border-radius:22px 22px 0 0;padding:14px 12px 24px;box-shadow:0 -10px 40px rgba(0,0,0,.4);z-index:3;animation:qrUp .22s ease}
@keyframes qrUp{from{transform:translateY(40px);opacity:0}}
.qr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;margin:6px 0 12px}
.qr-grid button{height:40px;border-radius:11px;border:1.5px solid #e2e8f0;background:#f8fafc;font:900 14px Tajawal,system-ui;cursor:pointer}
.qr-grid button.cur{background:#0A3D6B;color:#fff;border-color:#0A3D6B}.qr-grid button.ok{background:#dcfce7;border-color:#86efac}.qr-grid button.no{background:#fee2e2;border-color:#fca5a5}.qr-grid button.seen{background:#e0f2fe;border-color:#7dd3fc}
.qr-hint{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(6,34,61,.85);color:#fff;font:800 12.5px Tajawal;padding:6px 12px;border-radius:20px;pointer-events:none;animation:qrF 3s forwards}
@keyframes qrF{0%,70%{opacity:1}100%{opacity:0}}`;

function Reader({ S, M, flat, ltr, base, onClose }) {
  const key = "qr-pos-" + M.id;
  const [i, setI] = useState(() => { try { return Math.min(flat.length - 1, Math.max(0, +(localStorage.getItem(key) || 1) - 1)); } catch { return 0; } });
  const [pick, setPick] = useState({}); const [rev, setRev] = useState({}); const [ex, setEx] = useState({});
  const [fs, setFs] = useState(() => { try { return +localStorage.getItem("qr-fs") || 17; } catch { return 17; } });
  const [sheet, setSheet] = useState(null); const [pass, setPass] = useState(false); const [anim, setAnim] = useState(0); const [allRev, setAllRev] = useState(false);
  const x = flat[i]; const sec = M.secs[x.si]; const q = sec.col && !x.q.o ? { ...x.q, o: sec.col, L: sec.L } : x.q;
  const go = d => { const j = i + d; if (j < 0 || j >= flat.length) return; setAnim(d); setPass(false); setTimeout(() => { setI(j); setAnim(-d * .5); setTimeout(() => setAnim(0), 20); }, 140); };
  const jump = j => { setSheet(null); setPass(false); setI(j); };
  useEffect(() => { try { localStorage.setItem(key, i + 1); } catch {} const pg = document.getElementById("qr-page"); if (pg) pg.scrollTop = 0; }, [i]);
  useEffect(() => { try { localStorage.setItem("qr-fs", fs); } catch {} }, [fs]);
  useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    const k = e => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") go(ltr ? -1 : 1); if (e.key === "ArrowRight") go(ltr ? 1 : -1); };
    window.addEventListener("keydown", k); return () => { document.body.style.overflow = o; window.removeEventListener("keydown", k); }; });
  // السحب: في العربي السحب لليمين = التالي (كتقليب الكتاب العربي)، وفي الإنجليزي السحب لليسار = التالي
  const t0 = React.useRef(null);
  const ts = e => { const t = e.touches[0]; t0.current = { x: t.clientX, y: t.clientY, s: e.target.closest && e.target.closest(".qb-tbl,svg,.qr-noswipe") }; };
  const te = e => { const a = t0.current; t0.current = null; if (!a || a.s) return; const t = e.changedTouches[0]; const dx = t.clientX - a.x, dy = t.clientY - a.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) go((dx > 0) === !ltr ? 1 : -1); };
  const full = () => { try { const d = document; if (d.fullscreenElement) d.exitFullscreen(); else (d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen).call(d.documentElement); } catch {} };
  const kind = z => z.k || (z.o ? "mc" : "fill"); const okOf = z => { const p = pick[z.n]; if (p == null) return null; const k = kind(z.q); return k === "mc" ? p === z.q.a : k === "tf" ? p === (z.q.a ? 1 : 0) : null; };
  const graded = flat.filter(z => okOf(z) != null); const right = graded.filter(z => okOf(z)).length;
  const shownMode = allRev || rev[x.n] ? "rev" : "test";
  const off = anim ? `translateX(${(ltr ? -1 : 1) * anim * 100}%)` : "none";
  return <div className={"qr" + (ltr ? "" : "")}><style>{RCSS}</style>
    <div className="qr-top">
      <button className="qr-ib" onClick={onClose} aria-label="إغلاق">✕</button>
      <b><small>{S.i} {S.t} • {M.unit || ""}</small>{M.t}</b>
      <button className={"qr-ib" + (allRev ? " on" : "")} onClick={() => setAllRev(!allRev)} title="إظهار كل الإجابات">{allRev ? "👁" : "✍️"}</button>
      <button className="qr-ib" onClick={() => setFs(f => f >= 23 ? 15 : f + 2)} title="حجم الخط">A<sup style={{ fontSize: 10 }}>±</sup></button>
      <button className="qr-ib" onClick={full} title="ملء الشاشة">⛶</button>
    </div>
    <div className="qr-prog"><i style={{ width: ((i + 1) / flat.length * 100) + "%" }} /></div>
    <div className="qr-stage" onTouchStart={ts} onTouchEnd={te}>
      <div id="qr-page" className={"qr-page qb" + (ltr ? " qb-ltr" : "")} style={{ transform: off, opacity: anim ? .2 : 1, fontSize: fs }}>
        <div className="qr-sh" style={ltr ? { direction: "ltr", textAlign: "left" } : null}><F s={sec.t} />{sec.m ? <span style={{ opacity: .7 }}> • {sec.m}</span> : null}</div>
        {sec.p && (pass || x.qi === 0 ? <div className="qr-pass"><F s={sec.p} />{sec.pa && <PassAr t={sec.pa} />}{x.qi !== 0 && <div><button className="qr-pb" style={{ margin: "8px 0 0" }} onClick={() => setPass(false)}>{ltr ? "▲ Hide passage" : "▲ إخفاء النص"}</button></div>}</div>
          : <button className="qr-pb" onClick={() => setPass(true)}>📄 {ltr ? "Show the reading passage" : "اعرض نص القطعة"}</button>)}
        {sec.f && <div className="qb-fig" style={{ marginBottom: 10 }}><img loading="lazy" src={base + sec.f} alt="" /></div>}
        {sec.col && <div className="qr-noswipe" style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>{sec.col.map((c, k) => <span key={k} className="qb-chip" style={{ background: "#f1f5f9", fontSize: 13.5 }}><b style={{ color: "#0e7490" }}>{(sec.L || AL)[k]}</b> <F s={c} /></span>)}</div>}
        <QItem key={x.n} q={q} n={x.n} mode={shownMode} ltr={ltr} letters={ltr ? EL : AL} base={base}
          open={!!ex[x.n]} setOpen={v => setEx(o => ({ ...o, [x.n]: v }))}
          pick={shownMode === "test" ? pick[x.n] : null} setPick={v => { if (v == null) { setPick(o => { const c = { ...o }; delete c[x.n]; return c; }); return; } const k = kind(q); if (k === "fill" || k === "open") setRev(o => ({ ...o, [x.n]: true })); else setPick(o => ({ ...o, [x.n]: v })); }} />
        {shownMode === "test" && kind(q) !== "fill" && kind(q) !== "open" && pick[x.n] == null && <div style={{ textAlign: "center", marginTop: 4 }}><button className="qr-pb" style={{ background: "#eff6ff", borderColor: "#93c5fd", color: "#1e3a8a" }} onClick={() => setRev(o => ({ ...o, [x.n]: true }))}>👁 {ltr ? "Show answer without trying" : "أظهر الإجابة دون محاولة"}</button></div>}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 14 }}>
          <button className="qr-pb" style={{ margin: 0, background: "#f8fafc", borderColor: "#cbd5e1", color: "#334155" }} disabled={i === 0} onClick={() => go(-1)}>{ltr ? "← السابق" : "→ السابق"}</button>
          <button className="qr-pb" style={{ margin: 0, background: "#0A3D6B", borderColor: "#0A3D6B", color: "#fff" }} onClick={() => i === flat.length - 1 ? setSheet("end") : go(1)}>{i === flat.length - 1 ? "🏁 النتيجة" : ltr ? "التالي →" : "التالي ←"}</button>
        </div>
      </div>
      {i === 0 && <div className="qr-hint">👆 اسحب الصفحة {ltr ? "لليسار" : "لليمين"} للسؤال التالي</div>}
      {sheet && <div className="qr-sheet" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}><b style={{ flex: 1, color: "#0A3D6B", fontSize: 17 }}>{sheet === "end" ? "🏁 نتيجتك في هذا النموذج" : "📑 المحتويات"}</b><button className="qr-ib" style={{ background: "#f1f5f9", color: "#0f172a" }} onClick={() => setSheet(null)}>✕</button></div>
        <div style={{ fontWeight: 800, color: "#475569", fontSize: 13.5, marginBottom: 6 }}>✅ {ar(right)} صحيحة من {ar(graded.length)} محاولة • {ar(flat.length)} سؤالاً</div>
        {sheet === "end" && <div style={{ display: "flex", gap: 8, margin: "6px 0 12px", flexWrap: "wrap" }}><button className="qr-pb" onClick={() => { setPick({}); setRev({}); jump(0); }}>↺ أعد النموذج من البداية</button><button className="qr-pb" onClick={onClose}>✕ إغلاق العرض</button></div>}
        {M.secs.map((sc, si) => { const its = flat.filter(z => z.si === si); if (!its.length) return null; return <div key={si}>
          <div style={{ fontWeight: 900, fontSize: 13, color: "#0e7490", direction: ltr ? "ltr" : "rtl", textAlign: ltr ? "left" : "right" }}><F s={sc.t} /></div>
          <div className="qr-grid" style={ltr ? { direction: "ltr" } : null}>{its.map(z => { const o = okOf(z); return <button key={z.n} className={z.n === x.n ? "cur" : o === true ? "ok" : o === false ? "no" : rev[z.n] ? "seen" : ""} onClick={() => jump(z.n - 1)}>{ltr ? z.n : ar(z.n)}</button>; })}</div></div>; })}
      </div>}
    </div>
    <div className="qr-bot" style={ltr ? { direction: "ltr" } : null}>
      <button className="qr-ib" style={{ height: 44 }} onClick={() => setSheet(sheet ? null : "toc")} title="المحتويات">☰</button>
      <button className="qr-nav" disabled={i === 0} onClick={() => go(-1)} aria-label="السابق">{ltr ? "‹" : "›"}</button>
      <button className="qr-cnt" style={{ direction: "rtl" }} onClick={() => setSheet(sheet ? null : "toc")}>{ar(i + 1)} <span style={{ opacity: .6, fontSize: 13 }}>/ {ar(flat.length)}</span></button>
      <button className="qr-nav" disabled={i === flat.length - 1} onClick={() => go(1)} aria-label="التالي">{ltr ? "›" : "‹"}</button>
      <button className="qr-ib" style={{ height: 44 }} onClick={() => setSheet("end")} title="النتيجة">📊</button>
      <button className={"qr-ib" + (ex[x.n] ? " on" : "")} style={{ height: 44 }} disabled={!q.x} onClick={() => { if (pick[x.n] == null) setRev(o => ({ ...o, [x.n]: true })); setEx(o => ({ ...o, [x.n]: !o[x.n] })); }} title="الشرح">🧮</button>
    </div>
  </div>;
}

function PassAr({ t }) { const [o, setO] = useState(false); return <div style={{ direction: "rtl", textAlign: "right" }}><button className="qb-t" style={{ marginTop: 8, background: o ? "#0e7490" : "#f0fdfa", color: o ? "#fff" : "#0e7490", borderColor: "#5eead4" }} onClick={() => setO(!o)}>🇸🇦 {o ? "إخفاء الترجمة" : "ترجمة القطعة بالعربي"}</button>{o && <div className="qb-pa">{t}</div>}</div>; }
// ── عرض نموذج ──
function ModelView({ S, M, back }) {
  const ltr = !!M.ltr || S.k === "eng"; const [mode, setMode] = useState("rev"); const [qs, setQs] = useState(""); const [open, setOpen] = useState({}); const [pick, setPick] = useState({}); const [allX, setAllX] = useState(false);
  const [rd, setRd] = useState(false);
  const base = (import.meta.env.BASE_URL || "/") + "qb/";
  let n = 0; const flat = []; M.secs.forEach((sec, si) => (sec.qs || []).forEach((q, qi) => flat.push({ si, qi, q, n: ++n })));
  const nq = norm(qs); const hit = x => !nq || norm(x.q.q + " " + (x.q.o || []).join(" ") + " " + x.n).includes(nq) || String(x.n) === nq;
  const tested = Object.keys(pick).length; const right = flat.filter(x => { const p = pick[x.n]; if (p == null) return false; const k = x.q.k || (x.q.o ? "mc" : "fill"); return k === "mc" ? p === x.q.a : k === "tf" ? p === (x.q.a ? 1 : 0) : false; }).length;
  const graded = flat.filter(x => pick[x.n] != null && ["mc", "tf"].includes(x.q.k || (x.q.o ? "mc" : "fill"))).length;
  if (rd) return <Reader S={S} M={M} flat={flat} ltr={ltr} base={base} onClose={() => { setRd(false); }} />;
  return <div className={"qb-w" + (ltr ? " qb-ltr" : "")}>
    <div className="qb-card" style={{ display: "grid", gap: 6, direction: "rtl", textAlign: "right", borderTop: `5px solid ${S.c}` }}>
      <button className="qb-btn qb-back" style={{ justifySelf: "start" }} onClick={back}>→ كل النماذج</button>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><span className="qb-chip" style={{ background: "#eff6ff", color: S.c }}>{S.i} {S.t}</span>{M.unit && <span className="qb-chip" style={{ background: "#f1f5f9" }}>{M.unit}</span>}{M.off ? <span className="qb-chip" style={{ background: "#dcfce7", color: "#166534" }}>✓ إجابات نموذج الإجابة الرسمي</span> : <span className="qb-chip" style={{ background: "#fef3c7", color: "#92400e" }}>محلول ومراجَع</span>}</div>
      <b style={{ fontSize: 20, color: "#0A3D6B" }}>{M.t}</b>{M.d && <div style={{ fontWeight: 700, color: "#475569", fontSize: 13.5 }}>{M.d}</div>}
      <button className="qb-btn" style={{ background: "linear-gradient(135deg,#0A3D6B,#0e7490)", color: "#fff", fontSize: 16, padding: "12px 14px", justifySelf: "stretch" }} onClick={() => setRd(true)}>📱 تصفّح بصفحة كاملة — سؤال في كل صفحة</button>
      <div style={{ fontWeight: 800, color: "#64748b", fontSize: 13 }}>{ar(flat.length)} سؤالاً{M.marks ? ` • ${ar(M.marks)} درجة` : ""}{M.time ? ` • ${M.time}` : ""}</div>
    </div>
    <div className="qb-bar" style={{ direction: "rtl" }}>
      <button className={"qb-btn" + (mode === "rev" ? " on" : "")} onClick={() => setMode("rev")}>📖 مراجعة بالإجابات</button>
      <button className={"qb-btn" + (mode === "test" ? " on" : "")} onClick={() => { setMode("test"); setPick({}); }}>✍️ اختبر نفسك</button>
      {mode === "rev" && <button className="qb-btn" onClick={() => { const v = !allX; setAllX(v); setOpen(Object.fromEntries(flat.map(x => [x.n, v]))); }}>{allX ? "🙈 طيّ الشروح" : "🧮 افتح كل الشروح"}</button>}
      <input className="qb-in" placeholder="🔎 ابحث برقم السؤال أو كلمة" value={qs} onChange={e => setQs(e.target.value)} />
      {mode === "test" && <b style={{ fontSize: 13.5, color: "#0A3D6B" }}>✅ {ar(right)} / {ar(graded)} • أجبت {ar(tested)} من {ar(flat.length)}</b>}
      <button className="qb-btn" onClick={() => window.print()}>🖨️</button>
    </div>
    {M.secs.map((sec, si) => { const items = flat.filter(x => x.si === si && hit(x)); if (!items.length && nq) return null;
      return <React.Fragment key={si}>
        <div className="qb-sec" style={ltr ? { direction: "ltr", textAlign: "left" } : null}><F s={sec.t} />{sec.m ? <span style={{ float: ltr ? "right" : "left", fontSize: 13, opacity: .85 }}>{ltr ? sec.m : `(${sec.m})`}</span> : null}</div>
        {sec.p && !nq && <div className="qb-pass"><F s={sec.p} />{sec.pa && <PassAr t={sec.pa} />}</div>}
        {sec.f && !nq && <div className="qb-fig"><img loading="lazy" src={base + sec.f} alt="" /></div>}
        {sec.col && !nq && <div className="qb-card" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: "#0A3D6B" }}>{ltr ? "Column B:" : "العمود الثاني:"}</b>{sec.col.map((c, i) => <span key={i} className="qb-chip" style={{ background: "#f1f5f9", fontSize: 14 }}><b style={{ color: "#0e7490" }}>{(sec.L || AL)[i]}</b> <F s={c} /></span>)}</div>}
        {items.map(x => { const q = sec.col && !x.q.o ? { ...x.q, o: sec.col, L: sec.L } : x.q;
          return <QItem key={x.n} q={q} n={x.n} mode={mode} ltr={ltr} letters={ltr ? EL : AL} base={base}
            open={mode === "rev" ? !!open[x.n] : true} setOpen={v => setOpen(o => ({ ...o, [x.n]: v }))}
            pick={mode === "test" ? pick[x.n] : null} setPick={v => setPick(o => { const c = { ...o }; if (v == null) delete c[x.n]; else c[x.n] = v; return c; })} />; })}
      </React.Fragment>; })}
    <div className="qb-card" style={{ textAlign: "center", direction: "rtl", fontWeight: 800, color: "#64748b" }}>انتهت أسئلة النموذج • <button className="qb-btn" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }}>⬆ للأعلى</button> <button className="qb-btn" onClick={back}>→ نموذج آخر</button></div>
  </div>;
}

export function QBank({ onClose }) {
  const [sk, setSk] = useState(() => { try { return localStorage.getItem("qb-subj") || "math"; } catch { return "math"; } });
  const [D, setD] = useState({}); const [mid, setMid] = useState(null); const [err, setErr] = useState("");
  const S = SUBJ.find(s => s.k === sk);
  useEffect(() => { try { localStorage.setItem("qb-subj", sk); } catch {} if (D[sk]) return; setErr(""); S.load().then(m => setD(o => ({ ...o, [sk]: m.default || m.QB }))).catch(() => setErr("تعذّر تحميل أسئلة المادة — تحقق من الاتصال")); }, [sk]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [mid, sk]);
  const data = D[sk]; const M = data && mid ? data.models.find(m => m.id === mid) : null;
  const cnt = m => m.secs.reduce((s, x) => s + (x.qs || []).length, 0);
  return <div className="qb" style={{ padding: "12px 8px 50px" }}><style>{CSS}</style>
    {M ? <ModelView S={S} M={M} back={() => setMid(null)} /> : <div className="qb-w">
      <div className="qb-hero">{onClose && <button className="qb-btn" style={{ float: "left", background: "rgba(255,255,255,.18)", color: "#fff" }} onClick={onClose}>✕</button>}
        <div style={{ fontWeight: 800, color: "#99f6e4", fontSize: 13 }}>الصف الثالث المتوسط • الفصل الدراسي الأول ١٤٤٧هـ</div>
        <h1>📚 بنك الاختبارات المركزية</h1>
        <p>أسئلة الاختبارات المركزية بنصّها وأرقامها كما وردت، مع الإجابة الصحيحة والشرح خطوة بخطوة والتلميحات. راجع بالإجابات أو اختبر نفسك.</p></div>
      <div className="qb-tabs">{SUBJ.map(s => <button key={s.k} className={"qb-tab" + (s.k === sk ? " on" : "")} style={s.k === sk ? { background: s.g } : null} onClick={() => { setSk(s.k); setMid(null); }}><i>{s.i}</i>{s.t}</button>)}</div>
      {err && <div className="qb-card" style={{ color: "#b91c1c", fontWeight: 900 }}>⚠️ {err}</div>}
      {!data && !err && <div className="qb-card" style={{ textAlign: "center", fontWeight: 800 }}>⏳ جارٍ تحميل أسئلة {S.t}…</div>}
      {data && !data.models.length && <div className="qb-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b", lineHeight: 1.9 }}>🛠️ أسئلة {S.t} قيد الإعداد والمراجعة — تُضاف قريباً بإذن الله</div>}
      {data && data.models.length > 0 && <>
        <div className="qb-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: S.c, fontSize: 16 }}>{S.i} {S.t}</b>
          <span className="qb-chip" style={{ background: "#eff6ff", color: "#1e3a8a" }}>{ar(data.models.length)} نموذجاً</span>
          <span className="qb-chip" style={{ background: "#f0fdf4", color: "#166534" }}>{ar(data.models.reduce((s, m) => s + cnt(m), 0))} سؤالاً بإجاباتها</span>
          {data.note && <div style={{ flexBasis: "100%", fontWeight: 700, color: "#64748b", fontSize: 13 }}>{data.note}</div>}</div>
        {(data.groups || [{ t: null, ids: data.models.map(m => m.id) }]).map((g, gi) => <React.Fragment key={gi}>
          {g.t && <div className="qb-sec" style={{ background: S.g }}>{g.t}</div>}
          {g.ids.map(id => data.models.find(m => m.id === id)).filter(Boolean).map(m => <div key={m.id} className="qb-card qb-mod" style={{ "--c": S.c }} onClick={() => setMid(m.id)}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{m.unit && <span className="qb-chip" style={{ background: "#f1f5f9" }}>{m.unit}</span>}{m.off ? <span className="qb-chip" style={{ background: "#dcfce7", color: "#166534" }}>✓ إجابة رسمية</span> : <span className="qb-chip" style={{ background: "#fef3c7", color: "#92400e" }}>محلول ومراجَع</span>}</div>
            <b style={{ fontSize: 17.5, color: "#0A3D6B" }}>{m.t}</b>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, color: "#64748b", fontSize: 13 }}><span>{ar(cnt(m))} سؤالاً{m.d ? " • " + m.d : ""}</span><span style={{ color: S.c }}>افتح ←</span></div>
          </div>)}
        </React.Fragment>)}
      </>}
    </div>}
  </div>;
}
export { F, Plot, NL, Table, CSS as QB_CSS };
export default QBank;
