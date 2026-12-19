// 📊 «المحلل الذكي» — صفحة التقارير اليومية والأسبوعية، وما لم يُنجز وما يحتاج متابعة، ومنحنى التحسن
// البيانات: school/school-brief/{daily|weekly}/{مفتاح} يكتبها api/brief.js آلياً (GitHub Actions) أو يدوياً من هنا
import React, { useEffect, useMemo, useState } from "react";
const FB = "https://school-faza-default-rtdb.firebaseio.com/school";
const ar = n => String(n ?? "—").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const arr = v => Array.isArray(v) ? v.filter(Boolean) : v && typeof v === "object" ? Object.values(v).filter(Boolean) : [];
const DAYS = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const dLbl = d => { try { const x = new Date(d + "T12:00:00Z"); return `${DAYS[x.getUTCDay()]} ${new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long" }).format(x)}`; } catch { return d; } };
async function last(mode, n) { try { const r = await fetch(`${FB}/school-brief/${mode}.json?orderBy=${encodeURIComponent('"$key"')}&limitToLast=${n}`); const j = await r.json(); return j && !j.error ? j : {}; } catch { return {}; } }
const CSS = `
.bf{--nv:#0b2545;--nv2:#13315c;--gd:#c9a227;--gd2:#f4e4b0;--ok:#0f9d58;--bad:#d93025;--warn:#e8a317;--mut:#64748b;--ln:#e5e7eb;font-family:inherit;direction:rtl;color:#0f172a;max-width:1180px;margin:0 auto}
.bf *{box-sizing:border-box}
.bf-hero{background:linear-gradient(135deg,var(--nv),var(--nv2) 60%,#1d4e89);color:#fff;border-radius:22px;padding:22px;display:grid;grid-template-columns:auto 1fr auto;gap:20px;align-items:center;position:relative;overflow:hidden;box-shadow:0 14px 40px -18px #0b2545}
.bf-hero:after{content:"";position:absolute;inset:auto -60px -80px auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#c9a22733,transparent 70%)}
.bf-hero h1{margin:0;font-size:22px;font-weight:900}.bf-hero .hl{margin:8px 0 0;font-size:15.5px;line-height:1.7;color:#f1f5f9}
.bf-hero .meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.bf-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:99px;font-size:12px;font-weight:700;background:#ffffff1a;border:1px solid #ffffff2a}
.bf-chip.g{background:var(--gd);color:var(--nv);border:0}
.bf-acts{display:flex;flex-direction:column;gap:8px;z-index:1}
.bf-btn{border:0;border-radius:12px;padding:9px 14px;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit;display:inline-flex;gap:6px;align-items:center;justify-content:center}
.bf-btn.p{background:var(--gd);color:var(--nv)}.bf-btn.s{background:#ffffff1f;color:#fff;border:1px solid #ffffff33}.bf-btn.l{background:#fff;color:var(--nv);border:1px solid var(--ln)}
.bf-btn:disabled{opacity:.55;cursor:wait}
.bf-tabs{display:flex;gap:6px;margin:16px 0 12px;background:#f1f5f9;padding:5px;border-radius:14px;width:fit-content;flex-wrap:wrap}
.bf-tabs button{border:0;background:transparent;padding:8px 16px;border-radius:10px;font-weight:800;font-size:13.5px;cursor:pointer;color:var(--mut);font-family:inherit}
.bf-tabs button.on{background:#fff;color:var(--nv);box-shadow:0 2px 8px -3px #0003}
.bf-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}
.bf-k{background:#fff;border:1px solid var(--ln);border-radius:16px;padding:13px 14px;position:relative;overflow:hidden}
.bf-k:before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:var(--c,var(--nv))}
.bf-k .t{font-size:12px;color:var(--mut);font-weight:700}.bf-k .v{font-size:26px;font-weight:900;color:var(--nv);margin-top:2px}.bf-k .v small{font-size:13px;color:var(--mut)}
.bf-k .d{font-size:12px;font-weight:800;margin-top:3px}.bf-k .d.up{color:var(--ok)}.bf-k .d.dn{color:var(--bad)}.bf-k .d.eq{color:var(--mut)}
.bf-g2{display:grid;grid-template-columns:1.25fr 1fr;gap:12px;margin-top:12px}
.bf-card{background:#fff;border:1px solid var(--ln);border-radius:18px;padding:16px}
.bf-card h3{margin:0 0 10px;font-size:15.5px;font-weight:900;color:var(--nv);display:flex;align-items:center;gap:8px}
.bf-card h3 .n{margin-inline-start:auto;background:var(--nv);color:#fff;border-radius:99px;padding:1px 10px;font-size:12px}
.bf-sum{font-size:14.5px;line-height:1.95;color:#1e293b;margin:0}
.bf-li{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.bf-li li{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;line-height:1.7;padding:8px 10px;border-radius:11px}
.bf-li.g li{background:#ecfdf3}.bf-li.w li{background:#fff7e6}
.bf-tb{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:13.5px}
.bf-tb td{background:#f8fafc;padding:9px 10px}.bf-tb td:first-child{border-radius:0 10px 10px 0;font-weight:900;color:var(--gd);width:34px;text-align:center;background:var(--nv)}
.bf-tb td:last-child{border-radius:10px 0 0 10px}
.bf-tg{display:inline-block;background:var(--gd2);color:#7a5c00;border-radius:7px;padding:1px 8px;font-size:11.5px;font-weight:800;margin-inline-start:6px}
.bf-pd{display:grid;gap:8px}
.bf-p{display:grid;grid-template-columns:38px 1fr auto;gap:10px;align-items:center;padding:10px 12px;border-radius:13px;border:1px solid var(--ln);background:#fff;border-inline-start:5px solid var(--c);cursor:pointer;text-align:start;font-family:inherit;width:100%}
.bf-p:hover{background:#f8fafc}.bf-p .i{font-size:20px;text-align:center}.bf-p b{display:block;font-size:13.8px;color:#0f172a}.bf-p span{font-size:12px;color:var(--mut);line-height:1.6}
.bf-p .s{font-size:11px;font-weight:900;border-radius:99px;padding:2px 9px;color:#fff;background:var(--c)}
.bf-empty{text-align:center;padding:30px 10px;color:var(--mut);font-size:14px}
.bf-rk{display:grid;gap:6px}.bf-r{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;font-size:13px;padding:7px 10px;border-radius:10px;background:#fef2f2}
.bf-r em{font-style:normal;color:var(--mut);font-size:11.5px}
.bf-bar{height:8px;border-radius:9px;background:#eef2f7;overflow:hidden;margin-top:4px}.bf-bar i{display:block;height:100%;border-radius:9px}
.bf-arc{display:grid;gap:6px}.bf-arc button{display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;border:1px solid var(--ln);background:#fff;border-radius:12px;padding:9px 12px;cursor:pointer;font-family:inherit;text-align:start;font-size:13px}
.bf-arc button.on{border-color:var(--gd);background:#fffbeb}
.bf-cfg label{display:flex;gap:8px;align-items:center;font-size:13.5px;padding:6px 0}
.bf-cfg textarea{width:100%;border:1px solid var(--ln);border-radius:10px;padding:8px;font-family:inherit;font-size:13px;min-height:60px}
.bf-note{font-size:12px;color:var(--mut);line-height:1.8;background:#f8fafc;border-radius:12px;padding:10px 12px;margin-top:10px}
@media(max-width:820px){.bf-hero{grid-template-columns:1fr;text-align:center}.bf-hero .meta{justify-content:center}.bf-acts{flex-direction:row;flex-wrap:wrap;justify-content:center}.bf-g2{grid-template-columns:1fr}.bf-hero h1{font-size:19px}}
@media print{.bf-acts,.bf-tabs,.bf-noprint{display:none!important}.bf-card,.bf-k{break-inside:avoid}.bf-hero{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
const SEV = { 3: ["#d93025", "عاجل"], 2: ["#e8a317", "متابعة"], 1: ["#2563eb", "للعلم"] };
function Ring({ v }) {
  const p = Math.max(0, Math.min(100, +v || 0)), R = 44, C = 2 * Math.PI * R, col = p >= 85 ? "#34d399" : p >= 70 ? "#c9a227" : "#f87171";
  return <svg width="112" height="112" viewBox="0 0 112 112" style={{ zIndex: 1, justifySelf: "center" }}><circle cx="56" cy="56" r={R} fill="none" stroke="#ffffff22" strokeWidth="10" /><circle cx="56" cy="56" r={R} fill="none" stroke={col} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform="rotate(-90 56 56)" /><text x="56" y="56" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="900">{ar(Math.round(p))}</text><text x="56" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">مؤشر الحالة</text></svg>;
}
function Kpi({ t, v, u, cur, prev, good = "up", c, dec = 1 }) {
  let d = null; if (cur != null && prev != null) d = Math.round((cur - prev) * 10 ** dec) / 10 ** dec;
  const better = d == null || d === 0 ? "eq" : (d > 0) === (good === "up") ? "up" : "dn";
  return <div className="bf-k" style={{ "--c": c }}><div className="t">{t}</div><div className="v">{ar(v ?? "—")}{u && <small> {u}</small>}</div>{d != null && <div className={"d " + better}>{d === 0 ? "● دون تغيير" : `${d > 0 ? "▲" : "▼"} ${ar(Math.abs(d))} عن الفترة السابقة`}</div>}</div>;
}
function Curve({ W }) {
  const pts = W.filter(w => w.m && w.m.cur && w.m.cur.attRate != null); if (pts.length < 2) return <div className="bf-empty">يظهر منحنى التحسن بعد تقريرين أسبوعيين على الأقل.</div>;
  const w = 640, h = 190, px = 34, py = 22; const xs = i => px + i * (w - px * 2) / (pts.length - 1);
  const ser = [{ k: "att", c: "#0b2545", n: "نسبة الحضور ٪", f: x => x.m.cur.attRate }, { k: "sc", c: "#c9a227", n: "مؤشر الحالة", f: x => +(x.w && x.w.score) || null }];
  const all = ser.flatMap(s => pts.map(s.f)).filter(v => v != null); const lo = Math.floor(Math.min(...all) - 3), hi = Math.ceil(Math.max(...all) + 1); const ys = v => h - py - (v - lo) / (hi - lo || 1) * (h - py * 2);
  return <div><svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", direction: "ltr" }}>
    {[0, .5, 1].map(t => { const v = lo + (hi - lo) * t; return <g key={t}><line x1={px} x2={w - px} y1={ys(v)} y2={ys(v)} stroke="#e5e7eb" /><text x={4} y={ys(v) + 4} fontSize="10" fill="#94a3b8">{ar(Math.round(v))}</text></g>; })}
    {ser.map(s => { const P = pts.map((x, i) => [xs(i), s.f(x)]).filter(p => p[1] != null); return <g key={s.k}><polyline fill="none" stroke={s.c} strokeWidth="3" strokeLinejoin="round" points={P.map(p => `${p[0]},${ys(p[1])}`).join(" ")} />{P.map((p, i) => <circle key={i} cx={p[0]} cy={ys(p[1])} r="4.5" fill="#fff" stroke={s.c} strokeWidth="2.5" />)}</g>; })}
    {pts.map((x, i) => <text key={i} x={xs(i)} y={h - 4} textAnchor="middle" fontSize="10" fill="#64748b">{ar(x.k.slice(5).replace("-", "/"))}</text>)}
  </svg><div style={{ display: "flex", gap: 14, justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{ser.map(s => <span key={s.k} style={{ color: s.c }}>● {s.n}</span>)}</div></div>;
}
export default function Brief({ me = {}, go, get, put, hashId }) {
  const [tab, setTab] = useState("daily"); const [D, setD] = useState({}); const [Wk, setWk] = useState({}); const [sel, setSel] = useState(null);
  const [busy, setBusy] = useState(""); const [msg, setMsg] = useState(""); const [cfg, setCfg] = useState(null);
  const load = async () => { const [a, b, c] = await Promise.all([last("daily", 30), last("weekly", 16), get ? get("school-brief-cfg") : null]); setD(obj(a)); setWk(obj(b)); setCfg(obj(c)); };
  useEffect(() => { load(); }, []);
  const dl = useMemo(() => Object.keys(D).sort().reverse(), [D]), wl = useMemo(() => Object.keys(Wk).sort().reverse(), [Wk]);
  const R = tab === "weekly" ? Wk[sel && Wk[sel] ? sel : wl[0]] : tab === "daily" ? D[sel && D[sel] ? sel : dl[0]] : null;
  const run = async mode => {
    // التحقق: هوية الدخول، أو رقم السجل المدني يُطلب مرة واحدة ويُحفظ مشفّراً في هذا الجهاز
    let hash = me.hash; try { hash = hash || localStorage.getItem("brief-h") || ""; } catch {}
    if (!hash) { const nid = (window.prompt("للتحقق من صلاحية التحليل: أدخل رقم سجلك المدني (مرة واحدة على هذا الجهاز)") || "").trim(); if (!nid) return; if (!hashId) { setMsg("تعذّر التحقق"); return; } hash = await hashId(nid); }
    setBusy(mode); setMsg("⏳ جارٍ جمع البيانات وتحليلها… قد يستغرق حتى ٣٠ ثانية");
    try { const r = await fetch("/api/brief", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hash, mode }) });
      if (r.status === 404) { setMsg("⚠️ لم يُنشر ملف api/brief.js على الخادم بعد — تأكد من رفعه ثم انتظر دقيقتين"); setBusy(""); return; } const j = await r.json(); if (!j.ok) { setMsg("⚠️ " + (j.msg || "تعذّر التحديث")); if (r.status === 403 && !me.hash) try { localStorage.removeItem("brief-h"); } catch {} } else { try { if (!me.hash) localStorage.setItem("brief-h", hash); } catch {} setMsg(j.ai ? "✅ تم التحليل بالذكاء الاصطناعي" : "✅ تم التحديث (تحليل آلي دون ذكاء اصطناعي — تحقق من مفتاح ANTHROPIC_API_KEY)"); setSel(null); setTab(mode); await load(); } }
    catch { setMsg("تعذّر الاتصال بالخادم — هل رُفع الملف api/brief.js؟"); }
    setBusy("");
  };
  const saveCfg = async c => { setCfg(c); if (put) await put("school-brief-cfg", c); };
  const H = R || Wk[wl[0]] || D[dl[0]];
  const m = R && R.m, w = (R && R.w) || {}, cur = m && m.cur || {}, prev = m && m.prev || {}, isW = R && R.mode === "weekly";
  const per = isW ? "الأسبوع" : "اليوم";
  const hw = (H && H.w) || {}, hW = H && H.mode === "weekly";
  return <div className="bf"><style>{CSS}</style>
    <div className="bf-hero">
      {H ? <Ring v={hw.score} /> : <div style={{ fontSize: 54, zIndex: 1 }}>🧠</div>}
      <div style={{ zIndex: 1 }}>
        <h1>🧠 المحلل الذكي — {hW ? "التقرير الأسبوعي" : "التقرير اليومي"}</h1>
        <p className="hl">{H ? (hw.headline || "") : "لم يصدر تقرير بعد. اضغط «تحليل الآن» لإصدار أول تقرير، وستصدر التقارير بعدها آلياً كل يوم دوام وكل خميس."}</p>
        {H && <div className="meta"><span className="bf-chip g">{hW ? `أسبوع ${dLbl(H.k)}` : dLbl(H.day)}</span><span className="bf-chip">🕐 {ar((H.atS || "").slice(11, 16))}</span><span className="bf-chip">{H.ai ? "✨ تحليل الذكاء الاصطناعي" : "⚙️ تحليل آلي"}</span><span className="bf-chip">{H.by === "manual" ? "تحديث يدوي" : "إصدار تلقائي"}</span></div>}
      </div>
      <div className="bf-acts">
        <button className="bf-btn p" disabled={!!busy} onClick={() => run("daily")}>{busy === "daily" ? "⏳ يحلل…" : "⚡ تحليل اليوم الآن"}</button>
        <button className="bf-btn s" disabled={!!busy} onClick={() => run("weekly")}>{busy === "weekly" ? "⏳ يحلل…" : "📅 تحليل الأسبوع"}</button>
        <button className="bf-btn s" onClick={() => window.print()}>🖨️ طباعة</button>
      </div>
    </div>
    {msg && <div className="bf-note" style={{ background: "#fffbeb", color: "#7a5c00", fontWeight: 700 }}>{msg}</div>}
    <div className="bf-tabs">{[["daily", "📊 اليومي"], ["weekly", "📅 الأسبوعي"], ["arc", "📈 منحنى التحسن والأرشيف"], ["cfg", "⚙️ الإعداد"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => { setTab(k); setSel(null); }}>{t}</button>)}</div>

    {(tab === "daily" || tab === "weekly") && (!R ? <div className="bf-card bf-empty">لا يوجد تقرير {tab === "weekly" ? "أسبوعي" : "يومي"} بعد — اضغط زر التحليل في الأعلى.</div> : <>
      <div className="bf-kp">
        <Kpi t={`نسبة الحضور (${per})`} v={cur.attRate} u="٪" cur={cur.attRate} prev={prev.attRate} c="#0f9d58" />
        <Kpi t="حالات الغياب" v={cur.absN} cur={cur.recDays ? cur.absN / cur.recDays : null} prev={prev.recDays ? prev.absN / prev.recDays : null} good="dn" c="#d93025" />
        <Kpi t="حالات التأخر الصباحي" v={cur.lateN} cur={cur.recDays ? cur.lateN / cur.recDays : null} prev={prev.recDays ? prev.lateN / prev.recDays : null} good="dn" c="#e8a317" />
        <Kpi t="ملاحظات سلوكية" v={cur.bnN} cur={cur.days ? cur.bnN / cur.days : null} prev={prev.days ? prev.bnN / prev.days : null} good="dn" c="#7c3aed" />
        <Kpi t="سجلات المتابعة اليومية" v={cur.sdN} cur={cur.days ? cur.sdN / cur.days : null} prev={prev.days ? prev.sdN / prev.days : null} c="#2563eb" />
        <Kpi t="طلاب في الخطر / المتابعة" v={`${ar(m.risk.r)} / ${ar(m.risk.y)}`} c="#be123c" />
        <Kpi t="المهام: معتمدة من الكل" v={`${ar(m.tk.done)} / ${ar(m.tk.tot)}`} c="#0891b2" />
        <Kpi t="إنجاز الخطة التشغيلية" v={m.op.avg} u="٪" c="#c9a227" />
      </div>
      <div className="bf-note">المقارنة: {isW ? "هذا الأسبوع مقابل الأسبوع الماضي" : "اليوم مقابل متوسط آخر ٥ أيام دوام"} • الغياب والتأخر والملاحظات تُقارن بمتوسطها اليومي • الإنذار المبكر محسوب على آخر ٣٠ يوماً.</div>
      <div className="bf-g2">
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="bf-card"><h3>📝 الخلاصة</h3><p className="bf-sum">{w.summary}</p></div>
          <div className="bf-card"><h3>🎯 القرارات المقترحة<span className="n">{ar(arr(w.actions).length)}</span></h3>
            <table className="bf-tb"><tbody>{arr(w.actions).map((a, i) => <tr key={i}><td>{ar(i + 1)}</td><td>{a.t}<div style={{ marginTop: 4 }}>{a.who && <span className="bf-tg">👤 {a.who}</span>}{a.when && <span className="bf-tg">⏱️ {a.when}</span>}</div></td></tr>)}</tbody></table></div>
          <div className="bf-card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><h3>🌱 ما تحسّن</h3><ul className="bf-li g">{arr(w.good).map((x, i) => <li key={i}>✅ {x}</li>)}</ul></div>
            <div><h3>👁️ ما يحتاج انتباهاً</h3><ul className="bf-li w">{arr(w.watch).map((x, i) => <li key={i}>⚠️ {x}</li>)}</ul></div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="bf-card"><h3>📌 لم يُنجز / يحتاج متابعة<span className="n">{ar(arr(R.pend).length)}</span></h3>
            {arr(R.pend).length ? <div className="bf-pd">{arr(R.pend).map((p, i) => { const [c, t] = SEV[p.sev] || SEV[1]; return <button key={i} className="bf-p" style={{ "--c": c }} onClick={() => go && p.pg && go(p.pg)}><div className="i">{p.ic}</div><div><b>{p.t}</b><span>{p.d}</span></div><div className="s">{t}</div></button>; })}</div> : <div className="bf-empty">🎉 لا توجد أعمال متأخرة</div>}</div>
          {arr(R.top).length > 0 && <div className="bf-card"><h3>🚨 أعلى الطلاب خطراً (آخر ٣٠ يوماً)</h3><div className="bf-rk">{arr(R.top).map((s, i) => <div key={i} className="bf-r"><div><b>{s.n}</b> <em>{s.ck}</em></div><em>غياب {ar(s.abs)} • تأخر {ar(s.late)} • سلوك {ar(s.bn)}</em></div>)}</div></div>}
          {arr(R.rc).length > 0 && <div className="bf-card"><h3>🏫 الفصول الأكثر حاجة للتدخل</h3>{arr(R.rc).map((c, i) => <div key={i} style={{ marginBottom: 9 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}><span>{c.cn}</span><span style={{ color: "#64748b" }}>خطر {ar(c.r)} • متابعة {ar(c.y)} من {ar(c.n)}</span></div><div className="bf-bar" style={{ display: "flex" }}><i style={{ width: `${c.r / (c.n || 1) * 100}%`, background: "#d93025", borderRadius: 0 }} /><i style={{ width: `${c.y / (c.n || 1) * 100}%`, background: "#e8a317", borderRadius: 0 }} /></div></div>)}</div>}
        </div>
      </div>
      <div className="bf-card bf-noprint" style={{ marginTop: 12 }}><h3>🗓️ تقارير سابقة</h3><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{(tab === "weekly" ? wl : dl).slice(0, 20).map(k => <button key={k} className="bf-btn l" style={R.k === k ? { borderColor: "#c9a227", background: "#fffbeb" } : {}} onClick={() => setSel(k)}>{tab === "weekly" ? `أسبوع ${ar(k.slice(5).replace("-", "/"))}` : dLbl(k)}</button>)}</div></div>
    </>)}

    {tab === "arc" && <div style={{ display: "grid", gap: 12 }}>
      <div className="bf-card"><h3>📈 منحنى التحسن الأسبوعي</h3><Curve W={wl.slice().reverse().map(k => Wk[k])} /></div>
      <div className="bf-card"><h3>📚 أرشيف التقارير الأسبوعية</h3>{wl.length ? <div className="bf-arc">{wl.map(k => { const x = Wk[k]; return <button key={k} onClick={() => { setTab("weekly"); setSel(k); }}><b>أسبوع {dLbl(k)}</b><span style={{ color: "#64748b" }}>{(x.w && x.w.headline) || ""}</span><span className="bf-tg">حضور {ar(x.m && x.m.cur && x.m.cur.attRate)}٪</span><span className="bf-tg">مؤشر {ar(x.w && x.w.score)}</span></button>; })}</div> : <div className="bf-empty">لا توجد تقارير أسبوعية بعد.</div>}</div>
    </div>}

    {tab === "cfg" && cfg && <div className="bf-card bf-cfg"><h3>⚙️ إعداد المحلل الذكي</h3>
      <label><input type="checkbox" checked={!cfg.noDaily} onChange={e => saveCfg({ ...cfg, noDaily: !e.target.checked })} /> إصدار تقرير يومي تلقائي (أيام الدوام بعد نهاية اليوم الدراسي)</label>
      <label><input type="checkbox" checked={!cfg.noWeekly} onChange={e => saveCfg({ ...cfg, noWeekly: !e.target.checked })} /> إصدار تقرير أسبوعي تلقائي (كل خميس)</label>
      <label><input type="checkbox" checked={!cfg.noAI} onChange={e => saveCfg({ ...cfg, noAI: !e.target.checked })} /> استخدام الذكاء الاصطناعي في الصياغة والتوصيات</label>
      <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 8 }}>مستلمو إشعار التقرير (اسم في كل سطر — يُترك فارغاً لإرساله للمدير فقط):</div>
      <textarea defaultValue={arr(cfg.to).join("\n")} onBlur={e => saveCfg({ ...cfg, to: e.target.value.split("\n").map(s => s.trim()).filter(Boolean) })} />
      <div className="bf-note">🔒 <b>الخصوصية:</b> يُرسَل إلى الذكاء الاصطناعي أرقام وإحصاءات فقط (نِسَب وأعداد)، ولا يُرسل أي اسم طالب أو معلم. الأسماء تظهر هنا داخل الموقع فقط للمصرّح لهم.<br />⏰ <b>المواعيد:</b> التقرير اليومي ١:٢٠ ظهراً من الأحد إلى الخميس (لا يصدر في الإجازات)، والأسبوعي الخميس ١:٤٥ ظهراً. ويمكنك التحديث في أي وقت بزر «تحليل الآن».</div>
    </div>}
  </div>;
}
