// ════════════════════════════════════════════════════════════════
// 📈 تحليلات النمو والمواظبة
//   • رحلة التحسن: مقارنة التشخيصي القبلي بالبعدي لكل طالب (الطالب وولي الأمر) ولكل فصل (المعلم والإدارة)
//   • مؤشرات المواظبة: رسوم الغياب والتأخر واتجاه الالتزام في صفحة الطالب
// ════════════════════════════════════════════════════════════════
import React, { useMemo, useState } from "react";
const NV = "#0b2545", NV2 = "#13315c", GD = "#c9a227", GDL = "#fdf8e6";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const pf = v => v == null || isNaN(v) ? "—" : ar(String(Math.round(v * 10) / 10).replace(".", "٫"));
const fx = v => { if (v == null || isNaN(v)) return "—"; const r = Math.round(v * 2) / 2; const w = Math.floor(Math.abs(r)), h = Math.abs(r) % 1 ? "½" : ""; return (r < 0 ? "−" : "") + (w || !h ? ar(w) : "") + h; };
const mean = L => (L.length ? L.reduce((a, b) => a + b, 0) / L.length : null);
const sd = L => { const m = mean(L); return L.length > 1 ? Math.sqrt(L.reduce((a, b) => a + (b - m) ** 2, 0) / (L.length - 1)) : 0; };
const MAX = 20;
const GROW = g => g == null ? null : g >= 5 ? { t: "قفزة نوعية", ic: "🚀", c: "#15803d", bg: "#dcfce7" } : g >= 2 ? { t: "تحسن واضح", ic: "📈", c: "#0d9488", bg: "#ccfbf1" } : g > -2 ? { t: "مستقر", ic: "➖", c: "#475569", bg: "#e2e8f0" } : g > -5 ? { t: "تراجع", ic: "📉", c: "#b45309", bg: "#fef3c7" } : { t: "تراجع كبير", ic: "⚠️", c: "#b91c1c", bg: "#fee2e2" };
const CSS = `.sg{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#1e293b;display:grid;gap:12px}.sg *{box-sizing:border-box}
@keyframes sgUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes sgGrow{from{stroke-dashoffset:var(--L)}to{stroke-dashoffset:0}}@keyframes sgSh{0%{left:-40%}100%{left:130%}}@keyframes sgPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
.sg-hero{position:relative;overflow:hidden;border-radius:24px;padding:18px 20px;color:#fff;background:radial-gradient(circle at 85% 15%,rgba(201,162,39,.28),transparent 45%),linear-gradient(130deg,#061a33,${NV} 50%,${NV2});border-bottom:5px solid ${GD};box-shadow:0 18px 40px -24px rgba(11,37,69,.95)}
.sg-hero:after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.1),transparent);animation:sgSh 7s infinite}.sg-hero>*{position:relative;z-index:1}
.sg-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:14px;box-shadow:0 6px 20px -12px rgba(15,23,42,.18);animation:sgUp .5s both}
.sg-h{display:flex;align-items:center;gap:8px;font-weight:900;color:${NV};font-size:15px;margin-bottom:8px}.sg-h small{font-weight:700;color:#64748b;font-size:12px}
.sg-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}.sg-kp>div{border-radius:16px;padding:10px 6px;text-align:center;background:#fff;border:1px solid #e2e8f0;border-top:4px solid var(--c);animation:sgPop .5s both}.sg-kp b{display:block;font-size:22px;font-weight:900;color:var(--c)}.sg-kp small{font-size:11.5px;font-weight:800;color:#475569}
.sg-chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 11px;font-size:12.5px;font-weight:900}
.sg-g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
.sg-tb{width:100%;border-collapse:collapse;font-size:12.5px}.sg-tb th{background:${NV};color:#fff;padding:7px 5px;border-bottom:3px solid ${GD};font-weight:800}.sg-tb td{padding:6px 5px;border-bottom:1px solid #eef2f7;text-align:center}.sg-tb tr:nth-child(even) td{background:#f8fafc}
.sg-line{stroke-dasharray:var(--L);animation:sgGrow 1.4s cubic-bezier(.3,.7,.2,1) both}
.sg-tabs{display:flex;gap:6px;flex-wrap:wrap}.sg-tabs button{font:inherit;font-weight:900;font-size:13px;border-radius:999px;padding:6px 14px;border:1.5px solid #cbd5e1;background:#fff;color:${NV};cursor:pointer}.sg-tabs button.on{background:${NV};color:#fff;border-color:${NV};box-shadow:inset 0 -3px 0 ${GD}}`;
const Wrap = ({ children }) => <div className="sg"><style>{CSS}</style>{children}</div>;

// ─ رسوم SVG
function Radar({ subs, pre, post, size = 260 }) {
  const c = size / 2, r = size / 2 - 38, n = subs.length; const ang = i => -Math.PI / 2 + i * 2 * Math.PI / n; const P = (i, v) => [c + r * (v / MAX) * Math.cos(ang(i)), c + r * (v / MAX) * Math.sin(ang(i))];
  const poly = o => subs.map((x, i) => P(i, o[x.k] ?? 0).join(",")).join(" ");
  return <svg viewBox={`-40 -6 ${size + 80} ${size + 12}`} style={{ width: "100%", maxWidth: size + 80, direction: "ltr" }}>
    {[.25, .5, .75, 1].map(f => <polygon key={f} points={subs.map((_, i) => P(i, MAX * f).join(",")).join(" ")} fill={f === 1 ? "#f8fafc" : "none"} stroke="#dbe3ee" />)}
    {subs.map((x, i) => { const [X, Y] = P(i, MAX * 1.22); return <g key={x.k}><line x1={c} y1={c} x2={P(i, MAX)[0]} y2={P(i, MAX)[1]} stroke="#e2e8f0" /><text x={X} y={Y + 4} fontSize="11" fontWeight="800" textAnchor="middle" fill={x.c}>{x.ic} {x.s}</text></g>; })}
    <polygon points={poly(pre)} fill="rgba(148,163,184,.25)" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
    {post && <polygon points={poly(post)} fill="rgba(201,162,39,.28)" stroke={GD} strokeWidth="2.6" style={{ animation: "sgPop .8s .3s both", transformOrigin: "center" }} />}
    {post && subs.map((x, i) => post[x.k] != null && <circle key={x.k} cx={P(i, post[x.k])[0]} cy={P(i, post[x.k])[1]} r="4.5" fill={x.c} stroke="#fff" strokeWidth="1.5" />)}
  </svg>;
}
function Dumbbell({ subs, pre, post, cls }) {
  const W = 520, row = 52, H = subs.length * row + 30, x0 = 120, x1 = W - 20; const X = v => x0 + (x1 - x0) * v / MAX;
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", direction: "ltr" }}>
    {[0, 5, 10, 15, 20].map(v => <g key={v}><line x1={X(v)} y1="6" x2={X(v)} y2={H - 22} stroke="#eef2f7" /><text x={X(v)} y={H - 6} fontSize="10" textAnchor="middle" fill="#94a3b8">{ar(v)}</text></g>)}
    {subs.map((x, i) => { const y = 24 + i * row, a = pre[x.k], b = post ? post[x.k] : null, ca = cls && cls[x.k]; const up = b != null && a != null && b >= a; const L = a != null && b != null ? Math.abs(X(b) - X(a)) : 0;
      return <g key={x.k}><text x={x0 - 10} y={y + 4} fontSize="12.5" fontWeight="900" textAnchor="end" fill={x.c}>{x.s} {x.ic}</text>
        {ca != null && <g><line x1={X(ca)} y1={y - 15} x2={X(ca)} y2={y + 15} stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 2" /><text x={X(ca)} y={y - 18} fontSize="8.5" textAnchor="middle" fill="#94a3b8">متوسط الفصل</text></g>}
        {a != null && b != null && <line className="sg-line" style={{ "--L": L }} x1={X(a)} y1={y} x2={X(b)} y2={y} stroke={up ? "#16a34a" : "#dc2626"} strokeWidth="7" strokeLinecap="round" opacity=".85" />}
        {a != null && <g><circle cx={X(a)} cy={y} r="9" fill="#fff" stroke="#94a3b8" strokeWidth="2.5" /><text x={X(a)} y={y + 22} fontSize="10" textAnchor="middle" fill="#64748b" fontWeight="800">{fx(a)}</text></g>}
        {b != null && <g style={{ animation: "sgPop .6s .8s both", transformOrigin: `${X(b)}px ${y}px` }}><circle cx={X(b)} cy={y} r="11" fill={up ? "#16a34a" : "#dc2626"} /><text x={X(b)} y={y + 4} fontSize="10" textAnchor="middle" fill="#fff" fontWeight="900">{fx(b)}</text></g>}
      </g>; })}
  </svg>;
}

// ══════════ رحلة تحسن الطالب ══════════
export function DgGrowthStudent({ D, s, subs, cls }) {
  const has = subs.some(x => s.pre[x.k] != null && s.post[x.k] != null);
  const peers = D.S.filter(x => x.ck === s.ck);
  const totP = o => { const v = subs.map(x => o[x.k]).filter(v => v != null); return v.length ? v.reduce((a, b) => a + b, 0) / (v.length * MAX) * 100 : null; };
  const both = subs.filter(x => s.pre[x.k] != null && s.post[x.k] != null);
  const pPre = both.length ? mean(both.map(x => s.pre[x.k])) / MAX * 100 : totP(s.pre), pPost = both.length ? mean(both.map(x => s.post[x.k])) / MAX * 100 : null;
  const gain = pPre != null && pPost != null ? pPost - pPre : null;
  const ng = pPre != null && pPost != null && pPre < 100 ? (pPost - pPre) / (100 - pPre) : null; // المكسب المعياري (هيك)
  const rank = key => { const L = peers.map(x => ({ id: x.key, v: totP(x[key]) })).filter(x => x.v != null).sort((a, b) => b.v - a.v); const i = L.findIndex(x => x.id === s.key); return i < 0 ? null : { r: i + 1, n: L.length }; };
  const rPre = rank("pre"), rPost = has ? rank("post") : null;
  const cAvg = {}; subs.forEach(x => { const L = peers.map(p => (has ? p.post : p.pre)[x.k]).filter(v => v != null); cAvg[x.k] = mean(L); });
  const G = GROW(gain == null ? null : gain / 100 * MAX);
  const best = both.slice().sort((a, b) => (s.post[b.k] - s.pre[b.k]) - (s.post[a.k] - s.pre[a.k]))[0];
  const badges = []; if (has) { if (gain >= 25) badges.push(["🏆", "بطل التحسن"]); both.forEach(x => { if (s.post[x.k] - s.pre[x.k] >= 5) badges.push([x.ic, `قفزة في ${x.s}`]); if (s.post[x.k] >= 18) badges.push(["⭐", `إتقان ${x.s}`]); }); if (rPre && rPost && rPost.r < rPre.r) badges.push(["🔝", `تقدّم ${ar(rPre.r - rPost.r)} مراكز`]); if (both.every(x => s.post[x.k] >= s.pre[x.k])) badges.push(["💎", "تحسن في كل المواد"]); }
  return <Wrap>
    <div className="sg-hero"><div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontSize: 44 }}>{has ? (G ? G.ic : "📈") : "🧭"}</span><div style={{ flex: "1 1 220px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>رحلة التحسن • التشخيصي القبلي ← البعدي</div><b style={{ fontSize: 21 }}>{has ? (gain >= 0 ? "تقدّمت بجهدك — هذه رحلتك" : "تحتاج دفعة جديدة — والفرصة بين يديك") : "نتيجتك القبلية — بانتظار البعدي"}</b>
        {has && <div style={{ marginTop: 6 }}><span className="sg-chip" style={{ background: G.bg, color: G.c }}>{G.ic} {G.t}</span>{best && <span className="sg-chip" style={{ background: "rgba(255,255,255,.12)", color: "#fde68a", marginInlineStart: 6 }}>أكبر تحسن: {best.s}</span>}</div>}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 11.5, fontWeight: 800, opacity: .8 }}>القبلي</div><div style={{ fontSize: 28, fontWeight: 900, color: "#cbd5e1" }}>{pf(pPre)}٪</div></div>
        {has && <><div style={{ fontSize: 30, color: gain >= 0 ? "#4ade80" : "#f87171" }}>{gain >= 0 ? "⟵" : "⟵"}</div><div style={{ textAlign: "center" }}><div style={{ fontSize: 11.5, fontWeight: 800, opacity: .8 }}>البعدي</div><div style={{ fontSize: 34, fontWeight: 900, color: "#fde68a" }}>{pf(pPost)}٪</div></div></>}</div></div>
      {has && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8, marginTop: 14 }}>{[[(gain >= 0 ? "+" : "") + pf(gain) + "٪", "مقدار التحسن"], [ng == null ? "—" : pf(ng * 100) + "٪", "المكسب المعياري"], [rPre ? `${ar(rPre.r)} ← ${rPost ? ar(rPost.r) : "—"}` : "—", `ترتيبك في الفصل (من ${ar(rPre ? rPre.n : 0)})`], [ar(both.filter(x => s.post[x.k] > s.pre[x.k]).length) + " / " + ar(both.length), "مواد تحسنت"]].map(([v, l]) => <div key={l} style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(201,162,39,.4)", borderRadius: 14, padding: "8px 4px", textAlign: "center" }}><div dir="ltr" style={{ fontSize: 19, fontWeight: 900, color: "#fde68a", unicodeBidi: "isolate" }}>{v}</div><div style={{ fontSize: 11, fontWeight: 800, opacity: .9 }}>{l}</div></div>)}</div>}
    </div>
    <div className="sg-g2">
      <div className="sg-card"><div className="sg-h">🎯 من أين بدأت وإلى أين وصلت <small>الدائرة الرمادية: القبلي • الملونة: البعدي • الخط المتقطع: متوسط فصلك</small></div><Dumbbell subs={subs} pre={s.pre} post={has ? s.post : null} cls={cAvg} /></div>
      <div className="sg-card" style={{ textAlign: "center" }}><div className="sg-h">🕸️ بصمة مستواك في المواد <small>المضلع الذهبي: البعدي</small></div><Radar subs={subs} pre={s.pre} post={has ? s.post : null} />
        <div style={{ display: "flex", gap: 12, justifyContent: "center", fontSize: 12, fontWeight: 800 }}><span><i style={{ display: "inline-block", width: 14, height: 3, background: "#94a3b8", verticalAlign: "middle" }} /> القبلي</span>{has && <span><i style={{ display: "inline-block", width: 14, height: 3, background: GD, verticalAlign: "middle" }} /> البعدي</span>}</div></div></div>
    {has && <div className="sg-card"><div className="sg-h">📋 التفاصيل مادةً مادة</div><table className="sg-tb"><thead><tr><th>المادة</th><th>القبلي /٢٠</th><th>البعدي /٢٠</th><th>الفرق</th><th>متوسط الفصل</th><th>الحكم</th></tr></thead><tbody>{subs.map(x => { const a = s.pre[x.k], b = s.post[x.k], d = a != null && b != null ? b - a : null; const g = GROW(d); return <tr key={x.k}><td style={{ fontWeight: 900, color: x.c }}>{x.ic} {x.l}</td><td>{fx(a)}</td><td style={{ fontWeight: 900 }}>{fx(b)}</td><td style={{ fontWeight: 900, color: d == null ? "#94a3b8" : d >= 0 ? "#15803d" : "#b91c1c" }}>{d == null ? "—" : (d > 0 ? "▲ +" : d < 0 ? "▼ " : "") + fx(Math.abs(d))}</td><td>{fx(cAvg[x.k])}</td><td>{g ? <span className="sg-chip" style={{ background: g.bg, color: g.c }}>{g.ic} {g.t}</span> : "—"}</td></tr>; })}</tbody></table></div>}
    {badges.length > 0 && <div className="sg-card" style={{ background: GDL, borderColor: GD }}><div className="sg-h">🏅 أوسمتك</div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{badges.map(([i, t], k) => <span key={k} className="sg-chip" style={{ background: "#fff", color: NV, border: `1.5px solid ${GD}`, fontSize: 13.5, padding: "5px 14px", animation: `sgPop .5s ${k * .08}s both` }}>{i} {t}</span>)}</div></div>}
  </Wrap>;
}

// ══════════ نمو الفصل (المعلم والإدارة) ══════════
function Slope({ L, w = 380, h = 300 }) {
  const y = v => 18 + (h - 40) * (1 - v / MAX), xa = 70, xb = w - 70;
  return <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", maxWidth: w, direction: "ltr" }}>
    {[0, 5, 10, 15, 20].map(v => <g key={v}><line x1={xa} y1={y(v)} x2={xb} y2={y(v)} stroke="#f1f5f9" /><text x={xa - 30} y={y(v) + 4} fontSize="10" fill="#94a3b8">{ar(v)}</text></g>)}
    <line x1={xa} y1="12" x2={xa} y2={h - 20} stroke="#cbd5e1" strokeWidth="2" /><line x1={xb} y1="12" x2={xb} y2={h - 20} stroke="#cbd5e1" strokeWidth="2" />
    <text x={xa} y={h - 4} fontSize="11.5" fontWeight="900" textAnchor="middle" fill="#64748b">القبلي</text><text x={xb} y={h - 4} fontSize="11.5" fontWeight="900" textAnchor="middle" fill={GD}>البعدي</text>
    {L.map((s, i) => { const d = s.b - s.a; const c = d >= 2 ? "#16a34a" : d <= -2 ? "#dc2626" : "#94a3b8"; return <g key={i}><line x1={xa} y1={y(s.a)} x2={xb} y2={y(s.b)} stroke={c} strokeWidth={Math.abs(d) >= 5 ? 2.6 : 1.4} opacity=".7"><title>{s.n}: {s.a} ← {s.b}</title></line><circle cx={xa} cy={y(s.a)} r="3" fill="#94a3b8" /><circle cx={xb} cy={y(s.b)} r="3.5" fill={c} /></g>; })}
    {L.length > 0 && (() => { const ma = mean(L.map(x => x.a)), mb = mean(L.map(x => x.b)); return <g><line x1={xa} y1={y(ma)} x2={xb} y2={y(mb)} stroke={NV} strokeWidth="5" strokeLinecap="round" /><circle cx={xa} cy={y(ma)} r="7" fill={NV} /><circle cx={xb} cy={y(mb)} r="8" fill={GD} stroke={NV} strokeWidth="2" /><text x={xb + 12} y={y(mb) + 4} fontSize="11" fontWeight="900" fill={NV}>{fx(mb)}</text><text x={xa - 12} y={y(ma) + 4} fontSize="11" fontWeight="900" fill={NV} textAnchor="end">{fx(ma)}</text></g>; })()}
  </svg>;
}
function Shift({ L }) {
  const bins = [0, 5, 10, 15, 20]; const cnt = k => bins.slice(0, 4).map((b, i) => L.filter(s => s[k] >= b && (i === 3 ? s[k] <= 20 : s[k] < bins[i + 1])).length); const A = cnt("a"), B = cnt("b"); const m = Math.max(1, ...A, ...B);
  const lb = ["٠–٥", "٥–١٠", "١٠–١٥", "١٥–٢٠"];
  return <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 170, padding: "0 6px" }}>{lb.map((l, i) => <div key={l} style={{ flex: 1, textAlign: "center" }}><div style={{ display: "flex", gap: 4, alignItems: "flex-end", justifyContent: "center", height: 130 }}>
    <div style={{ width: "40%" }}><b style={{ fontSize: 11, color: "#64748b" }}>{ar(A[i])}</b><div style={{ height: 110 * A[i] / m, minHeight: 2, background: "#cbd5e1", borderRadius: "7px 7px 0 0" }} /></div>
    <div style={{ width: "40%" }}><b style={{ fontSize: 11, color: NV }}>{ar(B[i])}</b><div style={{ height: 110 * B[i] / m, minHeight: 2, background: `linear-gradient(180deg,${GD},#a07d10)`, borderRadius: "7px 7px 0 0" }} /></div></div><small style={{ fontWeight: 800, color: "#475569" }}>{l}</small></div>)}</div>;
}
export function DgGrowthClass({ D, subs, api, fixCk, fixSk }) {
  const cks = [...new Set(D.S.map(s => s.ck).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const [ck, setCk] = useState(fixCk || ""); const [sk, setSk] = useState(fixSk || subs[0].k); const [srt, setSrt] = useState("g");
  const S = subs.find(x => x.k === sk);
  const L = useMemo(() => D.S.filter(s => (!ck || s.ck === ck) && s.pre[sk] != null && s.post[sk] != null).map(s => ({ n: s.n, ck: s.ck, a: s.pre[sk], b: s.post[sk] })), [D, ck, sk]);
  const g = L.map(x => x.b - x.a); const ma = mean(L.map(x => x.a)), mb = mean(L.map(x => x.b)); const mg = mean(g); const es = g.length > 1 && sd(g) ? mg / sd(g) : null;
  const up = L.filter(x => x.b - x.a >= 2).length, dn = L.filter(x => x.b - x.a <= -2).length;
  const esL = es == null ? "—" : Math.abs(es) >= .8 ? "أثر كبير" : Math.abs(es) >= .5 ? "أثر متوسط" : Math.abs(es) >= .2 ? "أثر صغير" : "أثر ضعيف";
  const mtx = cks.map(c => ({ c, v: subs.map(x => { const R = D.S.filter(s => s.ck === c && s.pre[x.k] != null && s.post[x.k] != null); return R.length ? mean(R.map(s => s.post[x.k] - s.pre[x.k])) : null; }) }));
  const rows = L.map(x => ({ ...x, d: x.b - x.a })).sort((p, q) => srt === "g" ? q.d - p.d : srt === "a" ? p.n.localeCompare(q.n, "ar") : q.b - p.b);
  return <Wrap>
    {!fixCk && <div className="sg-card" style={{ display: "grid", gap: 8 }}><div className="sg-tabs">{subs.map(x => <button key={x.k} className={sk === x.k ? "on" : ""} onClick={() => setSk(x.k)}>{x.ic} {x.s}</button>)}</div><div className="sg-tabs"><button className={!ck ? "on" : ""} onClick={() => setCk("")}>كل الفصول</button>{cks.map(c => <button key={c} className={ck === c ? "on" : ""} onClick={() => setCk(c)}>{api.className(c)}</button>)}</div></div>}
    <div className="sg-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>📈</span><div style={{ flex: "1 1 220px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>نمو الطلاب • القبلي ← البعدي</div><b style={{ fontSize: 20 }}>{S.ic} {S.l} — {ck ? api.className(ck) : "كل الفصول"}</b></div>
      <div style={{ textAlign: "center" }}><div dir="ltr" style={{ fontSize: 30, fontWeight: 900, color: mg >= 0 ? "#4ade80" : "#f87171" }}>{mg == null ? "—" : (mg >= 0 ? "+" : "") + pf(mg)}</div><div style={{ fontSize: 11.5, fontWeight: 800 }}>متوسط التحسن (من ٢٠)</div></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 8, marginTop: 12 }}>{[[ar(L.length), "طالباً لهم قبلي وبعدي"], [pf(ma), "متوسط القبلي"], [pf(mb), "متوسط البعدي"], [L.length ? pf(100 * up / L.length) + "٪" : "—", "تحسّنوا (+٢ فأكثر)"], [ar(dn), "تراجعوا (−٢ فأكثر)"], [es == null ? "—" : pf(es), `حجم الأثر: ${esL}`]].map(([v, l]) => <div key={l} style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(201,162,39,.4)", borderRadius: 14, padding: "8px 4px", textAlign: "center" }}><div dir="ltr" style={{ fontSize: 19, fontWeight: 900, color: "#fde68a", unicodeBidi: "isolate" }}>{v}</div><div style={{ fontSize: 10.5, fontWeight: 800, opacity: .9 }}>{l}</div></div>)}</div></div>
    {!L.length ? <div className="sg-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد درجات بعدية لهذه المادة بعد.</div> : <>
      <div className="sg-g2"><div className="sg-card" style={{ textAlign: "center" }}><div className="sg-h">〰️ مسار كل طالب <small>أخضر: تحسن • أحمر: تراجع • الخط الكحلي: متوسط الفصل</small></div><Slope L={L} /></div>
        <div className="sg-card"><div className="sg-h">📊 انتقال توزيع الدرجات <small>رمادي: القبلي • ذهبي: البعدي</small></div><Shift L={L} />
          <div style={{ display: "grid", gap: 6, marginTop: 10 }}>{[["🚀 قفزة نوعية (+٥)", L.filter(x => x.b - x.a >= 5).length, "#15803d"], ["📈 تحسن (+٢ إلى +٥)", L.filter(x => x.b - x.a >= 2 && x.b - x.a < 5).length, "#0d9488"], ["➖ مستقر", L.filter(x => Math.abs(x.b - x.a) < 2).length, "#64748b"], ["📉 تراجع", dn, "#b91c1c"]].map(([t, v, c]) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 800 }}><span style={{ width: 140 }}>{t}</span><div style={{ flex: 1, height: 10, background: "#eef2f7", borderRadius: 9, overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${100 * v / L.length}%`, background: c }} /></div><b style={{ color: c, width: 30 }}>{ar(v)}</b></div>)}</div></div></div>
      {!fixCk && !ck && mtx.length > 1 && <div className="sg-card" style={{ overflowX: "auto" }}><div className="sg-h">🔥 متوسط التحسن: الفصول × المواد</div><table className="sg-tb"><thead><tr><th>الفصل</th>{subs.map(x => <th key={x.k}>{x.ic} {x.s}</th>)}</tr></thead><tbody>{mtx.map(r => <tr key={r.c}><td style={{ fontWeight: 900, color: NV }}>{api.className(r.c)}</td>{r.v.map((v, i) => <td key={i} style={{ fontWeight: 900, background: v == null ? "#f8fafc" : v >= 2 ? "#dcfce7" : v > -2 ? "#f1f5f9" : "#fee2e2", color: v == null ? "#cbd5e1" : v >= 2 ? "#15803d" : v > -2 ? "#475569" : "#b91c1c" }}>{v == null ? "—" : (v > 0 ? "+" : "") + pf(v)}</td>)}</tr>)}</tbody></table></div>}
      <div className="sg-card" style={{ overflowX: "auto" }}><div className="sg-h" style={{ flexWrap: "wrap" }}>👥 الطلاب <span className="sg-tabs" style={{ marginInlineStart: "auto" }}>{[["g", "الأكثر تحسناً"], ["b", "الأعلى بعدياً"], ["a", "أبجدي"]].map(([k, l]) => <button key={k} className={srt === k ? "on" : ""} style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setSrt(k)}>{l}</button>)}</span></div>
        <table className="sg-tb" style={{ minWidth: 520 }}><thead><tr><th>م</th><th style={{ textAlign: "right" }}>الطالب</th>{!ck && <th>الفصل</th>}<th>القبلي</th><th>البعدي</th><th style={{ width: "26%" }}>التغير</th><th>الحكم</th></tr></thead><tbody>{rows.map((x, i) => { const G = GROW(x.d); return <tr key={i}><td style={{ color: "#94a3b8" }}>{ar(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 900 }}>{x.n}</td>{!ck && <td>{api.className(x.ck)}</td>}<td>{fx(x.a)}</td><td style={{ fontWeight: 900 }}>{fx(x.b)}</td>
          <td><div style={{ display: "flex", alignItems: "center", gap: 4, direction: "ltr" }}><div style={{ flex: 1, height: 10, position: "relative", background: "#f1f5f9", borderRadius: 9 }}><i style={{ position: "absolute", top: 0, bottom: 0, left: x.d >= 0 ? "50%" : `${50 + 50 * x.d / MAX}%`, width: `${50 * Math.abs(x.d) / MAX}%`, background: x.d >= 0 ? "#16a34a" : "#dc2626", borderRadius: 9 }} /><i style={{ position: "absolute", left: "50%", top: -2, bottom: -2, width: 1.5, background: "#94a3b8" }} /></div><b style={{ minWidth: 34, color: x.d >= 0 ? "#15803d" : "#b91c1c" }}>{(x.d > 0 ? "+" : "") + fx(x.d)}</b></div></td>
          <td><span className="sg-chip" style={{ background: G.bg, color: G.c }}>{G.ic} {G.t}</span></td></tr>; })}</tbody></table></div>
    </>}
  </Wrap>;
}

// ══════════ مؤشرات المواظبة في صفحة الطالب ══════════
// s: سجل الطالب من حساب الحضور (absD, absED, calDays, lateL, days, pres …)
const WD = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const dOf = dk => { const [y, m, d] = dk.split("-").map(Number); return new Date(y, m - 1, d); };
const wkKey = dk => { const d = dOf(dk); d.setDate(d.getDate() - d.getDay()); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export function AttInsights({ s, hijri, name, defy }) { const dfS = new Set(defy || []);
  const [view, setView] = useState("trend");
  if (!s || !s.days) return null;
  const absS = new Set(s.absD), excS = new Set(s.absED || []), lateM = Object.fromEntries((s.lateL || []).map(x => [x.dk, x]));
  const days = [...new Set([...(s.calDays || []), ...s.absD])].sort();
  const W = {}; days.forEach(dk => { const k = wkKey(dk); const o = W[k] = W[k] || { k, d: 0, a: 0, e: 0, l: 0, lm: 0 }; o.d++; if (absS.has(dk)) { if (excS.has(dk)) o.e++; else o.a++; } else if (lateM[dk]) { o.l++; o.lm += lateM[dk].mins || 0; } });
  const weeks = Object.values(W).sort((a, b) => a.k.localeCompare(b.k)).map(w => ({ ...w, rate: 100 * (w.d - w.a) / w.d, punct: (w.d - w.a - w.e) ? 100 * (w.d - w.a - w.e - w.l) / (w.d - w.a - w.e) : 100 }));
  const last = weeks.slice(-4), prev = weeks.slice(-8, -4);
  const sc = L => mean(L.map(w => (w.rate + w.punct) / 2)); const tNow = sc(last), tPrev = prev.length ? sc(prev) : null; const delta = tPrev == null ? null : tNow - tPrev;
  const trend = delta == null ? { t: "لا تكفي البيانات للمقارنة بعد", ic: "🧭", c: "#475569", bg: "#f1f5f9" } : delta >= 3 ? { t: "تحسّن في الالتزام خلال الأسابيع الأربعة الأخيرة", ic: "📈", c: "#15803d", bg: "#dcfce7" } : delta <= -3 ? { t: "تراجع في الالتزام خلال الأسابيع الأربعة الأخيرة", ic: "📉", c: "#b91c1c", bg: "#fee2e2" } : { t: "التزام مستقر مقارنة بالأسابيع السابقة", ic: "➖", c: "#0f766e", bg: "#ccfbf1" };
  const absU = s.absD.length - excS.size; const att = s.days ? 100 * (s.days - absU) / s.days : null;
  const wdA = WD.map((_, i) => s.absD.filter(dk => dOf(dk).getDay() === i).length); const wdL = WD.map((_, i) => (s.lateL || []).filter(x => dOf(x.dk).getDay() === i).length); const wdD = WD.map((_, i) => days.filter(dk => dOf(dk).getDay() === i).length);
  const topWd = wdA.indexOf(Math.max(...wdA)); const edge = (wdA[0] + wdA[4]) / Math.max(1, s.absD.length);
  const pattern = s.absD.length >= 3 && edge >= .6 ? `⚠️ ${pf(100 * edge)}٪ من غيابه يومي الأحد والخميس — نمط غياب مرتبط ببداية الأسبوع ونهايته` : s.absD.length >= 3 && wdA[topWd] >= s.absD.length * .4 ? `يتكرر غيابه أكثر يوم ${WD[topWd]}` : null;
  // مخطط الاتجاه الأسبوعي
  const ww = 620, hh = 220, pl = 34, pb = 34; const n = weeks.length; const X = i => pl + (ww - pl - 14) * (n > 1 ? i / (n - 1) : .5); const bw = Math.max(5, Math.min(22, (ww - pl) / Math.max(1, n) * .5)); const mxA = Math.max(5, ...weeks.map(w => w.d));
  const Y = v => 10 + (hh - pb - 10) * (1 - v / 100); const YB = v => (hh - pb) - (hh - pb - 10) * v / mxA;
  const ma = weeks.map((w, i) => mean(weeks.slice(Math.max(0, i - 2), i + 1).map(x => (x.rate + x.punct) / 2)));
  const path = ma.map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v)}`).join(" ");
  const cum = []; let c0 = 0; days.forEach(dk => { if (absS.has(dk) && !excS.has(dk)) c0++; cum.push({ dk, v: c0 }); });
  return <Wrap>
    <div className="sg-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>🗓️</span><div style={{ flex: "1 1 220px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>مؤشرات المواظبة والانضباط</div><b style={{ fontSize: 20 }}>{name || ""}</b><div style={{ marginTop: 6 }}><span className="sg-chip" style={{ background: trend.bg, color: trend.c }}>{trend.ic} {trend.t}</span></div></div>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 32, fontWeight: 900, color: "#fde68a" }}>{pf(att)}٪</div><div style={{ fontSize: 11.5, fontWeight: 800 }}>نسبة الحضور</div></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(100px,1fr))", gap: 8, marginTop: 12 }}>{[[ar(s.days), "يوماً دراسياً"], [ar(absU), "غياب بدون عذر"], [ar(excS.size), "غياب بعذر"], [ar((s.lateL || []).length), "مرة تأخر"], [ar(Math.round(s.lateAvg || 0)), "متوسط دقائق التأخر"], [delta == null ? "—" : (delta >= 0 ? "+" : "") + pf(delta), "تغير الالتزام (٤ أسابيع)"]].map(([v, l]) => <div key={l} style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(201,162,39,.4)", borderRadius: 14, padding: "8px 4px", textAlign: "center" }}><div dir="ltr" style={{ fontSize: 19, fontWeight: 900, color: "#fde68a", unicodeBidi: "isolate" }}>{v}</div><div style={{ fontSize: 10.5, fontWeight: 800, opacity: .9 }}>{l}</div></div>)}</div></div>
    <div className="sg-tabs">{[["trend", "📈 الاتجاه الأسبوعي"], ["cal", "🗓️ خريطة الحضور"], ["wd", "📅 أيام الأسبوع"], ["cum", "📊 تراكم الغياب"]].map(([k, l]) => <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{l}</button>)}</div>
    {view === "trend" && <div className="sg-card"><div className="sg-h">📈 الالتزام أسبوعاً بأسبوع <small>الأعمدة: أيام الغياب (أحمر) وبعذر (أصفر) والتأخر (برتقالي) • الخط الذهبي: مؤشر الالتزام (متوسط متحرك)</small></div>
      <svg viewBox={`0 0 ${ww} ${hh}`} style={{ width: "100%", direction: "ltr" }}>
        {[0, 25, 50, 75, 100].map(v => <g key={v}><line x1={pl} y1={Y(v)} x2={ww - 10} y2={Y(v)} stroke="#f1f5f9" /><text x={pl - 6} y={Y(v) + 3} fontSize="9" textAnchor="end" fill="#94a3b8">{ar(v)}٪</text></g>)}
        {weeks.map((w, i) => { let y0 = hh - pb; const seg = [[w.a, "#dc2626"], [w.e, "#eab308"], [w.l, "#f97316"]]; return <g key={w.k}>{seg.map(([v, c], j) => { if (!v) return null; const h = (hh - pb - 10) * v / mxA; y0 -= h; return <rect key={j} x={X(i) - bw / 2} y={y0} width={bw} height={h} rx="3" fill={c} opacity=".85" />; })}{(i % Math.ceil(n / 10) === 0 || i === n - 1) && <text x={X(i)} y={hh - 18} fontSize="8.5" textAnchor="middle" fill="#64748b">{hijri ? hijri(w.k).split(" ").slice(0, 2).join(" ") : w.k.slice(5)}</text>}</g>; })}
        <path d={path} fill="none" stroke={GD} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" className="sg-line" style={{ "--L": 3000 }} />
        {ma.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r="3" fill={NV} />)}
        <text x={ww / 2} y={hh - 3} fontSize="9.5" textAnchor="middle" fill="#475569" fontWeight="800">الأسابيع الدراسية (بداية كل أسبوع)</text>
      </svg></div>}
    {view === "cal" && <div className="sg-card" style={{ overflowX: "auto" }}><div className="sg-h">🗓️ خريطة الحضور اليومية <small>كل عمود أسبوع، وكل مربع يوم</small></div>
      <div style={{ display: "flex", gap: 3, direction: "rtl", minWidth: weeks.length * 19 + 70 }}><div style={{ display: "grid", gridTemplateRows: "repeat(5,16px)", gap: 3, marginLeft: 4 }}>{WD.map(d => <small key={d} style={{ fontSize: 9.5, fontWeight: 800, color: "#64748b", lineHeight: "16px", textAlign: "left" }}>{d}</small>)}</div>
        {weeks.map(w => <div key={w.k} style={{ display: "grid", gridTemplateRows: "repeat(5,16px)", gap: 3 }}>{WD.map((_, i) => { const d = dOf(w.k); d.setDate(d.getDate() + i); const dk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; const isD = days.includes(dk); const df = dfS.has(dk) && absS.has(dk) && !excS.has(dk); const c = !isD ? "#f1f5f9" : df ? "#111827" : absS.has(dk) ? (excS.has(dk) ? "#eab308" : "#dc2626") : lateM[dk] ? "#f97316" : "#22c55e";
          return <div key={i} title={isD ? `${hijri ? hijri(dk) : dk}: ${df ? "⛔ غياب رغم التنبيه" : absS.has(dk) ? (excS.has(dk) ? "غياب بعذر" : "غياب") : lateM[dk] ? `تأخر ${lateM[dk].mins || ""} د` : "حاضر"}` : ""} style={{ width: 16, height: 16, borderRadius: 4, background: c, opacity: isD ? 1 : .5, boxShadow: df ? "0 0 0 2px #dc2626" : undefined, display: "grid", placeItems: "center", fontSize: 10, lineHeight: 1, color: "#fde68a", fontWeight: 900 }}>{df ? "!" : null}</div>; })}</div>)}</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12, fontWeight: 800, marginTop: 8 }}>{[["#22c55e", "حاضر"], ["#f97316", "متأخر"], ["#eab308", "غياب بعذر"], ["#dc2626", "غياب"], ...(dfS.size ? [["#111827", "⛔ غياب رغم التنبيه"]] : []), ["#f1f5f9", "لا دراسة"]].map(([c, t]) => <span key={t}><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: c, verticalAlign: "middle", marginLeft: 4, border: "1px solid #e2e8f0" }} />{t}</span>)}</div></div>}
    {view === "wd" && <div className="sg-card"><div className="sg-h">📅 الغياب والتأخر حسب أيام الأسبوع</div>
      <div style={{ display: "grid", gap: 8 }}>{WD.map((d, i) => { const mx = Math.max(1, ...wdA, ...wdL); return <div key={d} style={{ display: "grid", gridTemplateColumns: "70px 1fr 90px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span>{d}</span><div style={{ display: "flex", gap: 2, height: 16 }}><i style={{ width: `${48 * wdA[i] / mx}%`, background: "#dc2626", borderRadius: 6, minWidth: wdA[i] ? 6 : 0 }} /><i style={{ width: `${48 * wdL[i] / mx}%`, background: "#f97316", borderRadius: 6, minWidth: wdL[i] ? 6 : 0 }} /></div><span style={{ fontSize: 12 }}>{ar(wdA[i])} غياب • {ar(wdL[i])} تأخر</span></div>; })}</div>
      {pattern && <div style={{ marginTop: 10, background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "8px 12px", fontWeight: 800, color: "#9a3412", fontSize: 13 }}>{pattern}</div>}</div>}
    {view === "cum" && <div className="sg-card"><div className="sg-h">📊 تراكم أيام الغياب بدون عذر <small>الخطوط المتقطعة: حدود التنبيه (٣) والاستدعاء (٥) والإنذار (١٠)</small></div>
      {(() => { const W2 = 620, H2 = 210, mxv = Math.max(11, c0 + 1); const Xc = i => 34 + (W2 - 48) * (cum.length > 1 ? i / (cum.length - 1) : .5), Yc = v => 10 + (H2 - 40) * (1 - v / mxv); const p = cum.map((x, i) => `${i ? "L" : "M"}${Xc(i)},${Yc(x.v)}`).join(" ");
        return <svg viewBox={`0 0 ${W2} ${H2}`} style={{ width: "100%", direction: "ltr" }}>{[[3, "#f97316", "تنبيه"], [5, "#dc2626", "استدعاء"], [10, "#7f1d1d", "إنذار"]].map(([v, c, t]) => <g key={v}><line x1="34" y1={Yc(v)} x2={W2 - 10} y2={Yc(v)} stroke={c} strokeDasharray="6 4" /><text x={W2 - 12} y={Yc(v) - 4} fontSize="10" textAnchor="end" fill={c} fontWeight="800">{t} ({ar(v)})</text></g>)}
          <path d={`${p} L${Xc(cum.length - 1)},${Yc(0)} L${Xc(0)},${Yc(0)} Z`} fill="rgba(220,38,38,.08)" /><path d={p} fill="none" stroke="#dc2626" strokeWidth="3" className="sg-line" style={{ "--L": 3000 }} />
          {[0, 5, 10].filter(v => v < mxv).map(v => <text key={v} x="28" y={Yc(v) + 3} fontSize="9" textAnchor="end" fill="#94a3b8">{ar(v)}</text>)}<text x={W2 / 2} y={H2 - 6} fontSize="9.5" textAnchor="middle" fill="#475569" fontWeight="800">من بداية العام حتى اليوم</text></svg>; })()}</div>}
  </Wrap>;
}
