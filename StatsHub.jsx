import React, { useState, useEffect, useMemo } from "react";

// ═══ 🔎 مركز البحث والإحصاء — كل ما يخص إحصاءات المدرسة والطلاب والمعلمين في مكان واحد ═══
// • المعلمون: من سجلات «حضوري» المرفوعة (نفس محرك الحساب المعتمد في الموقع hdAgg/hdDay) — تتحدث فور رفع الملف
// • الطلاب: من سجل غياب الطلاب والتأخر الصباحي (نفس مصادر الموقع) — لا يُحذف أو يُعدَّل أي شيء، القراءة فقط
const AD = "٠١٢٣٤٥٦٧٨٩";
const ar = v => String(v == null ? "" : v).replace(/\d/g, d => AD[d]);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dur = m => { m = Math.round(+m || 0); if (!m) return "٠ د"; const h = Math.floor(m / 60), r = m % 60; return h ? `${ar(h)} س${r ? ` ${ar(r)} د` : ""}` : `${ar(r)} د`; };
const pctC = p => p == null ? "#64748b" : p >= 95 ? "#15803d" : p >= 85 ? "#0f766e" : p >= 70 ? "#b45309" : "#b91c1c";
const norm = s => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ًٌٍَُِّْـ]/g, "").replace(/\s+/g, " ").trim();
const dig = s => String(s || "").replace(/[٠-٩]/g, d => AD.indexOf(d));
const PAL = ["#0f766e", "#2563eb", "#c9a227", "#dc2626", "#7c3aed", "#ea580c", "#64748b"];

const CSS = `.sh{font-family:'Cairo','Tajawal',sans-serif;color:#0f172a;direction:rtl}.sh *{box-sizing:border-box}
.sh-hero{border-radius:26px;padding:18px 20px;color:#fff;background:radial-gradient(circle at 10% 15%,rgba(56,189,248,.28),transparent 45%),radial-gradient(circle at 90% 90%,rgba(230,198,90,.25),transparent 40%),linear-gradient(135deg,#0b2545,#13315c 55%,#1d4e89);box-shadow:0 24px 44px -28px #0b2545}
.sh-hero h2{margin:0;font-size:22px;font-weight:900}.sh-hero p{margin:3px 0 0;font-size:13px;font-weight:700;opacity:.85}
.sh-live{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.13);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:800}.sh-live i{width:8px;height:8px;border-radius:50%;background:#4ade80;animation:shp 1.6s infinite}@keyframes shp{0%{box-shadow:0 0 0 0 rgba(74,222,128,.7)}70%{box-shadow:0 0 0 8px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}
.sh-srch{position:relative;margin-top:12px}.sh-srch input{width:100%;font-family:inherit;font-size:15px;font-weight:800;border:0;border-radius:16px;padding:13px 16px;color:#0f172a;box-shadow:0 10px 24px -14px #000}.sh-drop{position:absolute;top:100%;left:0;right:0;z-index:30;background:#fff;color:#0f172a;border-radius:16px;margin-top:6px;box-shadow:0 24px 44px -18px rgba(2,6,23,.45);max-height:360px;overflow:auto;border:1px solid #e2e8f0}
.sh-dr{display:flex;align-items:center;gap:10px;padding:9px 14px;cursor:pointer;border-bottom:1px solid #f1f5f9;font-weight:800;font-size:14px}.sh-dr:hover{background:#f8fafc}.sh-dr small{font-weight:700;color:#64748b;font-size:12px}
.sh-bar{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-top:12px}.sh-c{font-family:inherit;font-weight:800;font-size:13px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:6px 14px;cursor:pointer}.sh-c.on{background:#fde68a;border-color:#fde68a;color:#0b2545}
.sh-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 10px}.sh-t{font-family:inherit;font-weight:900;font-size:14px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:14px;padding:9px 16px;cursor:pointer}.sh-t.on{background:#0b2545;color:#fde68a;border-color:#0b2545;box-shadow:0 10px 20px -14px #0b2545}
.sh-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:12px}.sh-k>div{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 12px 26px -24px #0b2545;position:relative;overflow:hidden}.sh-k>div:before{content:"";position:absolute;inset-inline-start:0;top:0;bottom:0;width:4px;background:var(--c,#0b2545)}.sh-k b{display:block;font-size:24px;font-weight:900;color:var(--c,#0b2545);line-height:1.3}.sh-k small{font-size:12px;font-weight:800;color:#64748b}.sh-k em{display:block;font-style:normal;font-size:11.5px;font-weight:700;color:#94a3b8;margin-top:2px}
.sh-card{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:14px 16px;margin-bottom:12px;box-shadow:0 14px 30px -28px #0b2545}.sh-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px;font-size:16px;font-weight:900;color:#0b2545}.sh-h small{font-size:12px;font-weight:700;color:#64748b}
.sh-g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:12px}
.sh-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}.sh-tb th{position:sticky;top:0;background:#0b2545;color:#fde68a;font-weight:900;padding:8px 6px;cursor:pointer;white-space:nowrap}.sh-tb th:first-child{border-radius:0 10px 0 0}.sh-tb th:last-child{border-radius:10px 0 0 0}.sh-tb td{padding:7px 6px;border-bottom:1px solid #f1f5f9;font-weight:700;text-align:center}.sh-tb td:nth-child(2){text-align:right}.sh-tb tr:hover td{background:#f8fafc;cursor:pointer}
.sh-btn{font-family:inherit;font-weight:900;font-size:13px;border:0;border-radius:12px;padding:8px 14px;cursor:pointer;background:linear-gradient(135deg,#c9a227,#e6c65a);color:#0b2545}.sh-btn.sec{background:#fff;border:1.5px solid #cbd5e1}.sh-btn.nv{background:#0b2545;color:#fde68a}
.sh-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}.sh-tool{display:flex;gap:10px;align-items:center;text-align:right;font-family:inherit;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:12px;cursor:pointer;transition:.15s}.sh-tool:hover{transform:translateY(-2px);box-shadow:0 14px 24px -18px #0b2545;border-color:#c9a227}.sh-tool span{font-size:26px}.sh-tool b{font-size:14px;font-weight:900;color:#0b2545}
.sh-pop{position:fixed;inset:0;z-index:90;background:rgba(2,6,23,.55);display:flex;align-items:flex-start;justify-content:center;padding:4vh 10px;overflow:auto}.sh-pop>div{background:#f8fafc;border-radius:24px;max-width:860px;width:100%;padding:16px;box-shadow:0 30px 60px -20px #000}
.sh-dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:5px;vertical-align:middle}.sh-note{font-size:12px;font-weight:700;color:#64748b;line-height:1.8}
.sh-cov{display:flex;flex-wrap:wrap;gap:3px}.sh-cov i{width:14px;height:14px;border-radius:4px;display:inline-block}`;

// ── الرسوم (SVG) ──
function Donut({ data, size = 170, label, sub }) {
  const tot = data.reduce((s, d) => s + d.v, 0); const R = size / 2 - 12, C = 2 * Math.PI * R; let off = 0;
  return <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#f1f5f9" strokeWidth="22" />
      {tot > 0 && data.filter(d => d.v).map((d, i) => { const len = d.v / tot * C; const el = <circle key={i} cx={size / 2} cy={size / 2} r={R} fill="none" stroke={d.c} strokeWidth="22" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-off} transform={`rotate(-90 ${size / 2} ${size / 2})`}><title>{`${d.l}: ${d.v}`}</title></circle>; off += len; return el; })}
      <text x={size / 2} y={size / 2 - 2} textAnchor="middle" fontSize="26" fontWeight="900" fill="#0b2545" fontFamily="Cairo">{label != null ? label : ar(tot)}</text><text x={size / 2} y={size / 2 + 20} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#64748b" fontFamily="Cairo">{sub || "الإجمالي"}</text></svg>
    <div style={{ display: "grid", gap: 5, minWidth: 150 }}>{data.map((d, i) => <div key={i} style={{ fontSize: 13, fontWeight: 800, display: "flex", alignItems: "center", gap: 6 }}><span className="sh-dot" style={{ background: d.c }} />{d.l}<b style={{ marginInlineStart: "auto", color: "#0b2545" }}>{ar(d.v)}</b><small style={{ color: "#94a3b8", width: 38, textAlign: "left" }}>{tot ? ar(Math.round(d.v * 100 / tot)) + "٪" : ""}</small></div>)}</div></div>;
}
function HBars({ items, fmt = ar, color = "#2563eb", max: mx, onPick }) {
  const max = mx || Math.max(1, ...items.map(x => x.v));
  return <div style={{ display: "grid", gap: 6 }}>{items.map((x, i) => <div key={i} onClick={onPick ? () => onPick(x) : undefined} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 800, cursor: onPick ? "pointer" : "default" }}>
    <span style={{ width: 160, flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={x.l}>{x.l}</span>
    <span style={{ flex: 1, height: 14, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: Math.max(2, x.v * 100 / max) + "%", background: x.c || color, borderRadius: 999, transition: "width .4s" }} /></span>
    <b style={{ width: 70, textAlign: "left", color: "#0b2545" }}>{fmt(x.v)}</b></div>)}</div>;
}
function Cols({ days, series, h = 190, lab }) {
  if (!days.length) return <div className="sh-note">لا توجد بيانات في الفترة</div>;
  const n = days.length, rot = !lab && n > 12, W = Math.max(900, n * 26 + 40), max = Math.max(1, ...days.flatMap(d => series.map(s => +d[s.k] || 0))); const step = (W - 40) / n; const bw = Math.max(5, Math.min(34, step / series.length - 4)); const B = rot ? 46 : 30;
  return <div style={{ overflowX: "auto" }}><svg viewBox={`0 -14 ${W} ${h + B + 14}`} width="100%" style={{ display: "block", direction: "ltr", minWidth: 560 }}>
    {[0, .25, .5, .75, 1].map((g, i) => <g key={i}><line x1="34" x2={W} y1={10 + h * (1 - g)} y2={10 + h * (1 - g)} stroke="#eef2f7" /><text x="30" y={14 + h * (1 - g)} fontSize="11" textAnchor="end" fill="#94a3b8" fontFamily="Cairo">{ar(Math.round(max * g))}</text></g>)}
    {days.map((d, i) => { const cx = 40 + i * step + step / 2, x0 = cx - series.length * (bw + 3) / 2; const t = lab ? lab(d) : d.k.slice(5).replace("-", "/");
      return <g key={d.k}>{series.map((s, j) => { const v = +d[s.k] || 0, bh = v / max * h; return <g key={j}><rect x={x0 + j * (bw + 3)} y={10 + h - bh} width={bw} height={Math.max(v ? 2 : 0, bh)} rx="3" fill={s.c}><title>{`${t} — ${s.l}: ${v}`}</title></rect>{lab && v > 0 && <text x={x0 + j * (bw + 3) + bw / 2} y={6 + h - bh} fontSize="11" textAnchor="middle" fill="#0b2545" fontWeight="800" fontFamily="Cairo">{ar(v)}</text>}</g>; })}
      {(n <= 31 || i % Math.ceil(n / 31) === 0) && (rot ? <text x={cx} y={h + 26} fontSize="10" textAnchor="middle" fill="#64748b" fontFamily="Cairo" transform={`rotate(-45 ${cx} ${h + 26})`}>{t}</text> : <text x={cx} y={h + 28} fontSize="12" fontWeight="800" textAnchor="middle" fill="#334155" fontFamily="Cairo">{t}</text>)}</g>; })}
  </svg><div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12.5, fontWeight: 800 }}>{series.map(s => <span key={s.k}><span className="sh-dot" style={{ background: s.c }} />{s.l}</span>)}</div></div>;
}

export function StatsHub({ api, go }) {
  const [rng, setRng] = useState(() => { try { return localStorage.getItem("sh_rng") || "term"; } catch { return "term"; } });
  const [cf, setCf] = useState(""); const [ct, setCt] = useState("");
  const [R, setR] = useState(null); const [at, setAt] = useState(0); const [tab, setTab] = useState("ov");
  const [q, setQ] = useState(""); const [pick, setPick] = useState(null); const [srt, setSrt] = useState(["late", -1]); const [lv, setLv] = useState(-1);
  const range = useMemo(() => { const t = api.maWorkDay(); const d = api.maDate(t); const k = x => api.maKey(x);
    if (rng === "today") return [t, t]; if (rng === "week") { const s = new Date(d); s.setDate(d.getDate() - d.getDay()); return [k(s), t]; } if (rng === "month") { const s = new Date(d); s.setDate(d.getDate() - 29); return [k(s), t]; }
    if (rng === "custom" && cf && ct) return [cf <= ct ? cf : ct, cf <= ct ? ct : cf]; const y = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; return [`${y}-08-01`, t]; }, [rng, cf, ct]);
  const load = async () => {
    const [f, t] = range;
    const [ros, att, late, hd, ht, hc] = await Promise.all([api.maGet(api.MA_ROSTER), api.fbRange(api.MA_ATT, f, t), api.fbRange(api.MA_LATE, f, t), api.maGet(api.HD_NODE), api.maGet(api.HD_T), api.maGet(api.HD_CFG)]);
    const O = api.ptObj, cfg = O(hc);
    // ── الطلاب ──
    const S = {}, byDay = {};
    Object.entries(O(ros)).forEach(([ck, r]) => api.maArr(r && r.students).forEach(s => { if (s && s.id && s.name) S[s.id] = { id: String(s.id), name: s.name, ck, nh: s.nh || "", newIn: api.rosNewIn(s, f), a: 0, ad: [], l: 0, lm: 0, ld: [] }; }));
    const day = k => byDay[k] || (byDay[k] = { k, sa: 0, sl: 0, slm: 0, tl: 0, te: 0, ta: 0 });
    Object.entries(O(att)).forEach(([dk, dd]) => { if (api.maOff(dk) || dk < f || dk > t) return; const seen = new Set(); Object.values(O(dd)).forEach(r => api.maArr(r && r.absent).forEach(x => { if (!x || !x.id || seen.has(x.id)) return; seen.add(x.id); const s = S[x.id]; if (s) { s.a++; s.ad.push(dk); } day(dk).sa++; })); });
    Object.entries(O(late)).forEach(([dk, dd]) => { if (api.maOff(dk) || dk < f || dk > t) return; api.ptVals(dd).forEach(x => { if (!x || !x.id) return; const s = S[x.id]; const m = +x.mins || 0; if (s) { s.l++; s.lm += m; s.ld.push({ dk, m, time: x.time || "", rs: x.reason || "" }); } const D = day(dk); D.sl++; D.slm += m; }); });
    // ── المعلمون (حضوري) ──
    const names = O(ht), all = O(hd), up = api.attHdUp(all); const T = [];
    Object.entries(all).forEach(([hk, recs]) => { const nm = O(names[hk]).n; if (!nm) return; const g = api.hdAgg(recs, cfg, f, t); if (!g.L.length) return;
      g.L.forEach(x => { const D = day(x.k); if (x.kind === "work") { D.tl += x.late || 0; D.te += x.early || 0; } if (x.kind === "abs") D.ta++; });
      const leave = g.L.filter(x => x.kind === "leave").length;
      T.push({ hk, name: nm, days: g.days, avg: g.avg, late: g.late, lateDays: g.lateDays, early: g.early, earlyDays: g.earlyDays, abs: g.abs, perm: g.perm, leave, onTime: g.onTime, work: g.work, lost: g.lost, L: g.L }); });
    const upD = [...up].filter(k => k >= f && k <= t && !api.maOff(k)).sort();
    setR({ f, t, S: Object.values(S), T, days: Object.values(byDay).sort((a, b) => a.k.localeCompare(b.k)), upD, last: upD[upD.length - 1] || "" }); setAt(Date.now());
  };
  useEffect(() => { setR(null); load().catch(() => setR(r => r || { S: [], T: [], days: [], upD: [], f: range[0], t: range[1] })); const iv = setInterval(() => { if (!document.hidden) load().catch(() => {}); }, 60000); return () => clearInterval(iv); }, [range[0], range[1]]);
  const goR = r => { setRng(r); try { localStorage.setItem("sh_rng", r); } catch {} };

  // ── المجاميع ──
  const S = R ? R.S.filter(s => !s.newIn && (lv < 0 || +String(s.ck)[0] - 1 === lv)) : [], T = R ? R.T : [];
  const st = { n: S.length, a: S.reduce((x, s) => x + s.a, 0), l: S.reduce((x, s) => x + s.l, 0), lm: S.reduce((x, s) => x + s.lm, 0), perf: S.filter(s => !s.a && !s.l).length, aStu: S.filter(s => s.a).length, lStu: S.filter(s => s.l).length };
  const tt = { n: T.length, late: T.reduce((x, s) => x + s.late, 0), early: T.reduce((x, s) => x + s.early, 0), abs: T.reduce((x, s) => x + s.abs, 0), perm: T.reduce((x, s) => x + s.perm, 0), leave: T.reduce((x, s) => x + s.leave, 0), lateDays: T.reduce((x, s) => x + s.lateDays, 0), earlyDays: T.reduce((x, s) => x + s.earlyDays, 0), onTime: T.reduce((x, s) => x + s.onTime, 0) };
  const tAvgs = T.filter(x => x.avg != null); tt.avg = tAvgs.length ? Math.round(tAvgs.reduce((x, s) => x + s.avg, 0) / tAvgs.length) : null;
  const schoolDays = R ? R.days.filter(d => d.sa || d.sl).length : 0;
  const stuRate = st.n && schoolDays ? Math.max(0, 100 - st.a * 100 / (st.n * schoolDays)) : null;
  const byCls = {}; S.forEach(s => { const c = byCls[s.ck] || (byCls[s.ck] = { ck: s.ck, n: 0, a: 0, l: 0, lm: 0, perf: 0 }); c.n++; c.a += s.a; c.l += s.l; c.lm += s.lm; if (!s.a && !s.l) c.perf++; });
  const cls = Object.values(byCls).sort((a, b) => a.ck.localeCompare(b.ck));
  const lbl = { today: "اليوم", week: "هذا الأسبوع", month: "آخر ٣٠ يوماً", term: "منذ بداية العام", custom: "فترة مخصصة" }[rng];

  // ── البحث ──
  const hits = useMemo(() => { const s = norm(q), d = dig(q).replace(/\D/g, ""); if (!R || (s.length < 2 && d.length < 3)) return [];
    const out = []; R.S.forEach(x => { if ((s.length >= 2 && norm(x.name).includes(s)) || (d.length >= 3 && (String(x.id).includes(d) || String(x.nh || "").includes(d)))) out.push({ t: "s", x }); });
    R.T.forEach(x => { if (s.length >= 2 && norm(x.name).includes(s)) out.push({ t: "t", x }); });
    (api.tools || []).forEach(x => { if (s.length >= 2 && norm(x.label).includes(s)) out.push({ t: "p", x }); });
    return out.slice(0, 40); }, [q, R]);

  const sortT = [...T].sort((a, b) => { const [k, d] = srt; const va = a[k] == null ? -1 : a[k], vb = b[k] == null ? -1 : b[k]; return typeof va === "string" ? d * va.localeCompare(vb, "ar") : d * (va - vb); });
  const TH = ({ k, l }) => <th onClick={() => setSrt([k, srt[0] === k ? -srt[1] : -1])}>{l}{srt[0] === k ? (srt[1] < 0 ? " ▼" : " ▲") : ""}</th>;

  const printRep = () => { const tb = sortT.map((x, i) => `<tr><td>${i + 1}</td><td style="text-align:right">${esc(x.name)}</td><td>${x.days}</td><td style="color:${pctC(x.avg)}">${x.avg == null ? "—" : x.avg + "٪"}</td><td>${x.late}</td><td>${x.lateDays}</td><td>${x.early}</td><td>${x.earlyDays}</td><td>${x.abs}</td><td>${x.perm}</td><td>${x.leave}</td></tr>`).join("");
    const cb = cls.map(c => `<tr><td style="text-align:right">${esc(api.maClassName(c.ck))}</td><td>${c.n}</td><td>${c.a}</td><td>${c.l}</td><td>${c.lm}</td><td>${c.perf}</td></tr>`).join("");
    api.print(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير الإحصاء الشامل — ${lbl}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}body{font-family:Cairo,sans-serif;margin:0;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}.top{display:flex;align-items:center;gap:12px;border-bottom:3px solid #c9a227;padding-bottom:6px;margin-bottom:8px}.top img{height:54px}.top h1{margin:0;font-size:18px;color:#0b2545}.top p{margin:0;font-size:12px;font-weight:700;color:#475569}h2{font-size:14px;color:#0b2545;margin:10px 0 5px}.k{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.k div{border:1px solid #e2e8f0;border-radius:8px;padding:5px 8px;font-size:11px;font-weight:800;color:#475569}.k b{display:block;font-size:16px;color:#0b2545}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#0b2545;color:#fde68a;padding:4px}td{border:1px solid #e2e8f0;padding:3px 5px;text-align:center;font-weight:700}.n{font-size:10.5px;color:#64748b;font-weight:700;margin-top:6px}</style></head><body>
<div class="top">${api.moeLogo ? `<img src="${api.moeLogo}" onerror="this.style.display='none'">` : ""}<div><h1>📊 تقرير الإحصاء الشامل للانضباط</h1><p>${esc(api.school || "")} • الفترة: ${lbl} (${R.f} ← ${R.t})</p></div></div>
<h2>👨‍🏫 انضباط المعلمين (من ملفات حضوري — ${R.upD.length} يوم مرفوع)</h2><div class="k"><div><b>${tt.avg == null ? "—" : tt.avg + "٪"}</b>متوسط الانضباط</div><div><b>${dur(tt.late)}</b>دقائق التأخر (${tt.late} د)</div><div><b>${dur(tt.early)}</b>الخروج المبكر (${tt.early} د)</div><div><b>${tt.abs}</b>أيام الغياب</div></div>
<table><tr><th>م</th><th>المعلم</th><th>أيام</th><th>الانضباط</th><th>تأخر (د)</th><th>أيام تأخر</th><th>خروج مبكر (د)</th><th>أيامه</th><th>غياب</th><th>استئذان</th><th>إجازة</th></tr>${tb}</table>
<h2>🎓 انضباط الطلاب</h2><div class="k"><div><b>${st.n}</b>طالباً</div><div><b>${st.a}</b>يوم غياب</div><div><b>${st.l}</b>حالة تأخر (${st.lm} د)</div><div><b>${st.perf}</b>بلا غياب ولا تأخر</div></div>
<table><tr><th>الفصل</th><th>الطلاب</th><th>أيام الغياب</th><th>حالات التأخر</th><th>دقائق التأخر</th><th>المميزون</th></tr>${cb}</table>
<p class="n">المصدر: ملفات «حضوري» المرفوعة وسجلات غياب الطلاب والتأخر الصباحي في الموقع — طُبع ${new Date().toLocaleString("ar-SA")}</p>
<div style="display:flex;justify-content:space-between;margin-top:14px;font-weight:800;font-size:12px"><span>وكيل المدرسة: ....................</span><span>مدير المدرسة: ${esc(api.principal || "")} ....................</span></div></body></html>`); };

  const KPI = ({ c, v, l, e }) => <div style={{ "--c": c }}><b>{v}</b><small>{l}</small>{e && <em>{e}</em>}</div>;
  const tKinds = [{ l: "حضور منضبط", v: tt.onTime, c: "#0f766e" }, { l: "حضور مع تأخر", v: tt.lateDays, c: "#c9a227" }, { l: "غياب", v: tt.abs, c: "#dc2626" }, { l: "استئذان/مهمة", v: tt.perm, c: "#2563eb" }, { l: "إجازة", v: tt.leave, c: "#7c3aed" }];
  const sDist = [{ l: "بلا غياب ولا تأخر", v: st.perf, c: "#0f766e" }, { l: "غياب ١–٢ يوم", v: S.filter(s => s.a >= 1 && s.a <= 2).length, c: "#2563eb" }, { l: "غياب ٣–٥ أيام", v: S.filter(s => s.a >= 3 && s.a <= 5).length, c: "#c9a227" }, { l: "غياب ٦–٩ أيام", v: S.filter(s => s.a >= 6 && s.a <= 9).length, c: "#ea580c" }, { l: "غياب ١٠ أيام فأكثر", v: S.filter(s => s.a >= 10).length, c: "#dc2626" }, { l: "تأخر فقط", v: S.filter(s => !s.a && s.l).length, c: "#94a3b8" }];

  return <div className="sh" dir="rtl"><style>{CSS}</style>
    <div className="sh-hero">
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}><div style={{ flex: 1 }}><h2>🔎 مركز البحث والإحصاء</h2><p>إحصاء دقيق ومباشر للمعلمين والطلاب — يتحدث تلقائياً فور رفع ملف «حضوري» أو تسجيل الغياب والتأخر</p></div>
        <span className="sh-live"><i />مباشر{at ? ` • ${new Date(at).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}` : ""}</span></div>
      <div className="sh-srch"><input value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 ابحث عن طالب (بالاسم أو الهوية) أو معلم أو صفحة…" />
        {hits.length > 0 && <div className="sh-drop">{hits.map((h, i) => h.t === "p" ? <div key={i} className="sh-dr" onClick={() => { setQ(""); go && go(h.x.id); }}><span>{h.x.icon}</span>{h.x.label}<small style={{ marginInlineStart: "auto" }}>صفحة</small></div>
          : <div key={i} className="sh-dr" onClick={() => { setPick(h); setQ(""); }}><span>{h.t === "s" ? "🎓" : "👨‍🏫"}</span><div>{h.x.name}<br /><small>{h.t === "s" ? `${api.maClassName(h.x.ck)} • غياب ${ar(h.x.a)} • تأخر ${ar(h.x.l)}` : `انضباط ${h.x.avg == null ? "—" : ar(h.x.avg) + "٪"} • تأخر ${dur(h.x.late)} • غياب ${ar(h.x.abs)}`}</small></div><small style={{ marginInlineStart: "auto" }}>{h.t === "s" ? "طالب" : "معلم"}</small></div>)}</div>}
        {q.trim().length >= 2 && R && !hits.length && <div className="sh-drop"><div className="sh-dr" style={{ cursor: "default", color: "#64748b" }}>لا توجد نتائج</div></div>}</div>
      <div className="sh-bar">{[["today", "اليوم"], ["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", "منذ بداية العام"], ["custom", "📅 مخصص"]].map(([k, l]) => <button key={k} className={`sh-c ${rng === k ? "on" : ""}`} onClick={() => goR(k)}>{l}</button>)}
        {rng === "custom" && <><input type="date" value={cf} onChange={e => setCf(e.target.value)} style={{ borderRadius: 10, border: 0, padding: "5px 8px", fontFamily: "inherit" }} /><span>←</span><input type="date" value={ct} onChange={e => setCt(e.target.value)} style={{ borderRadius: 10, border: 0, padding: "5px 8px", fontFamily: "inherit" }} /></>}
        <span style={{ marginInlineStart: "auto", fontSize: 12, fontWeight: 800, opacity: .85 }}>{R ? `${R.f} ← ${R.t}` : ""}</span></div>
    </div>

    <div className="sh-tabs">{[["ov", "🏫 نظرة عامة"], ["tch", "👨‍🏫 انضباط المعلمين (حضوري)"], ["stu", "🎓 الطلاب"], ["tools", "🧭 كل صفحات البحث والإحصاء"]].map(([k, l]) => <button key={k} className={`sh-t ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}
      <button className="sh-btn" style={{ marginInlineStart: "auto" }} disabled={!R} onClick={printRep}>🖨️ تقرير شامل</button>{go && <button className="sh-btn nv" onClick={() => go("hdisc")}>📥 رفع ملف حضوري</button>}</div>

    {!R ? <div className="sh-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>⏳ جارٍ قراءة كل السجلات وحساب الإحصاءات…</div> : <>
    {tab === "ov" && <>
      <div className="sh-k">
        <KPI c={pctC(tt.avg)} v={tt.avg == null ? "—" : ar(tt.avg) + "٪"} l="متوسط انضباط المعلمين" e={`${ar(tt.n)} معلماً • ${ar(R.upD.length)} يوم مرفوع`} />
        <KPI c="#c9a227" v={dur(tt.late)} l="مجموع دقائق تأخر المعلمين" e={`${ar(tt.late)} دقيقة • ${ar(tt.lateDays)} حالة`} />
        <KPI c="#ea580c" v={dur(tt.early)} l="الخروج المبكر للمعلمين" e={`${ar(tt.early)} دقيقة • ${ar(tt.earlyDays)} حالة`} />
        <KPI c="#dc2626" v={ar(tt.abs)} l="أيام غياب المعلمين" e={`استئذان ${ar(tt.perm)} • إجازة ${ar(tt.leave)}`} />
        <KPI c="#2563eb" v={stuRate == null ? "—" : ar(stuRate.toFixed(1)) + "٪"} l="نسبة حضور الطلاب" e={`${ar(st.a)} يوم غياب لـ ${ar(st.aStu)} طالب`} />
        <KPI c="#7c3aed" v={ar(st.l)} l="حالات تأخر الطلاب" e={`${dur(st.lm)} • ${ar(st.lStu)} طالب`} />
        <KPI c="#0f766e" v={ar(st.perf)} l="طلاب بلا غياب ولا تأخر" e={st.n ? `${ar(Math.round(st.perf * 100 / st.n))}٪ من ${ar(st.n)}` : ""} />
      </div>
      <div className="sh-card"><h3 className="sh-h">📈 الانضباط يوماً بيوم <small>أعمدة لكل يوم دراسي في الفترة</small></h3>
        <Cols days={R.days} series={[{ k: "tl", l: "دقائق تأخر المعلمين", c: "#c9a227" }, { k: "te", l: "دقائق الخروج المبكر", c: "#ea580c" }, { k: "sa", l: "غياب الطلاب", c: "#2563eb" }, { k: "sl", l: "تأخر الطلاب", c: "#7c3aed" }]} /></div>
      <div className="sh-g2">
        <div className="sh-card"><h3 className="sh-h">👨‍🏫 أيام المعلمين حسب الحالة</h3><Donut data={tKinds} sub="يوم عمل" /></div>
        <div className="sh-card"><h3 className="sh-h">🎓 توزيع الطلاب حسب الغياب</h3><Donut data={sDist} sub="طالب" /></div>
      </div>
      <div className="sh-card"><h3 className="sh-h">🗓️ أيام «حضوري» المرفوعة في الفترة <small>{ar(R.upD.length)} يوماً{R.last ? ` • آخر رفع: ${R.last}` : ""}</small></h3>
        <div className="sh-cov">{R.days.concat(R.upD.filter(k => !R.days.some(d => d.k === k)).map(k => ({ k }))).sort((a, b) => a.k.localeCompare(b.k)).map(d => <i key={d.k} title={d.k} style={{ background: R.upD.includes(d.k) ? "#0f766e" : "#fecaca" }} />)}</div>
        <div className="sh-note" style={{ marginTop: 6 }}><span className="sh-dot" style={{ background: "#0f766e" }} />يوم رُفع له ملف حضوري <span className="sh-dot" style={{ background: "#fecaca", marginInlineStart: 10 }} />يوم دراسي فيه سجلات طلاب ولم يُرفع له حضوري — إحصاء المعلمين لا يشمله حتى يُرفع</div></div>
    </>}

    {tab === "tch" && <>
      <div className="sh-g2">
        <div className="sh-card"><h3 className="sh-h">⏰ الأكثر تأخراً <small>بالدقائق</small></h3><HBars items={[...T].sort((a, b) => b.late - a.late).filter(x => x.late).slice(0, 12).map(x => ({ l: x.name, v: x.late, x }))} fmt={dur} color="#c9a227" onPick={i => setPick({ t: "t", x: i.x })} /></div>
        <div className="sh-card"><h3 className="sh-h">🚪 الخروج المبكر <small>بالدقائق</small></h3><HBars items={[...T].sort((a, b) => b.early - a.early).filter(x => x.early).slice(0, 12).map(x => ({ l: x.name, v: x.early, x }))} fmt={dur} color="#ea580c" onPick={i => setPick({ t: "t", x: i.x })} /></div>
      </div>
      <div className="sh-card"><h3 className="sh-h">🏅 نسبة الانضباط لكل معلم</h3><HBars items={[...T].filter(x => x.avg != null).sort((a, b) => b.avg - a.avg).map(x => ({ l: x.name, v: x.avg, c: pctC(x.avg), x }))} fmt={v => ar(v) + "٪"} max={100} onPick={i => setPick({ t: "t", x: i.x })} /></div>
      <div className="sh-card"><h3 className="sh-h">📋 الجدول التفصيلي <small>اضغط عنوان العمود للترتيب • اضغط المعلم لتفاصيله يوماً بيوم</small></h3>
        {!T.length ? <div className="sh-note">لا توجد سجلات «حضوري» في هذه الفترة — ارفع الملف من «📥 رفع ملف حضوري».</div> :
        <div style={{ overflow: "auto", maxHeight: 560 }}><table className="sh-tb"><thead><tr><th>م</th><TH k="name" l="المعلم" /><TH k="days" l="أيام" /><TH k="avg" l="الانضباط" /><TH k="late" l="تأخر (د)" /><TH k="lateDays" l="أيام تأخر" /><TH k="early" l="خروج مبكر (د)" /><TH k="earlyDays" l="أيامه" /><TH k="abs" l="غياب" /><TH k="perm" l="استئذان" /><TH k="leave" l="إجازة" /></tr></thead>
          <tbody>{sortT.map((x, i) => <tr key={x.hk} onClick={() => setPick({ t: "t", x })}><td>{ar(i + 1)}</td><td>{x.name}</td><td>{ar(x.days)}</td><td style={{ color: pctC(x.avg), fontWeight: 900 }}>{x.avg == null ? "—" : ar(x.avg) + "٪"}</td><td>{ar(x.late)}</td><td>{ar(x.lateDays)}</td><td>{ar(x.early)}</td><td>{ar(x.earlyDays)}</td><td style={{ color: x.abs ? "#dc2626" : "" }}>{ar(x.abs)}</td><td>{ar(x.perm)}</td><td>{ar(x.leave)}</td></tr>)}
            <tr style={{ background: "#fef3c7" }}><td></td><td><b>الإجمالي</b></td><td></td><td><b>{tt.avg == null ? "—" : ar(tt.avg) + "٪"}</b></td><td><b>{ar(tt.late)}</b></td><td><b>{ar(tt.lateDays)}</b></td><td><b>{ar(tt.early)}</b></td><td><b>{ar(tt.earlyDays)}</b></td><td><b>{ar(tt.abs)}</b></td><td><b>{ar(tt.perm)}</b></td><td><b>{ar(tt.leave)}</b></td></tr></tbody></table></div>}
        <div className="sh-note" style={{ marginTop: 8 }}>الحساب بنفس معادلة «سجل الانضباط اليومي (حضوري)» المعتمدة في الموقع: بداية الدوام ونهايته والسماح من إعدادات حضوري، مع احتساب تعديلات المدير والدوام عن بعد والاستئذان.</div></div>
    </>}

    {tab === "stu" && <>
      <div className="sh-card" style={{ display: "flex", gap: 7, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: "#0b2545" }}>الصف:</b>{[-1, 0, 1, 2].map(k => <button key={k} className={`sh-t ${lv === k ? "on" : ""}`} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setLv(k)}>{k < 0 ? "الكل" : (api.MA_LV && api.MA_LV[k] ? api.MA_LV[k].n : `الصف ${k + 1}`)}</button>)}
        {go && <><button className="sh-btn sec" style={{ marginInlineStart: "auto" }} onClick={() => go("perfect")}>💎 المميزون</button><button className="sh-btn sec" onClick={() => go("absref")}>🧭 الإحالة للموجه</button></>}</div>
      <div className="sh-k"><KPI c="#0b2545" v={ar(st.n)} l="عدد الطلاب" /><KPI c="#2563eb" v={ar(st.a)} l="أيام الغياب" e={`${ar(st.aStu)} طالب غاب يوماً على الأقل`} /><KPI c="#7c3aed" v={ar(st.l)} l="حالات التأخر" e={`${ar(st.lm)} دقيقة • ${dur(st.lm)}`} /><KPI c="#0f766e" v={ar(st.perf)} l="بلا غياب ولا تأخر" /></div>
      <div className="sh-card"><h3 className="sh-h">🏫 الفصول: الغياب والتأخر</h3><Cols lab={d => d.lb} h={170} days={cls.map(c => ({ k: c.ck, lb: api.maClassName(c.ck), sa: c.a, sl: c.l, pf: c.perf }))} series={[{ k: "sa", l: "أيام الغياب", c: "#2563eb" }, { k: "sl", l: "حالات التأخر", c: "#7c3aed" }, { k: "pf", l: "المميزون", c: "#0f766e" }]} /></div>
      <div className="sh-g2">
        <div className="sh-card"><h3 className="sh-h">🎒 الأكثر غياباً</h3><HBars items={[...S].sort((a, b) => b.a - a.a).filter(x => x.a).slice(0, 15).map(x => ({ l: `${x.name} — ${api.maClassName(x.ck)}`, v: x.a, x }))} fmt={v => ar(v) + " يوم"} color="#2563eb" onPick={i => setPick({ t: "s", x: i.x })} /></div>
        <div className="sh-card"><h3 className="sh-h">⏰ الأكثر تأخراً</h3><HBars items={[...S].sort((a, b) => b.lm - a.lm || b.l - a.l).filter(x => x.l).slice(0, 15).map(x => ({ l: `${x.name} — ${api.maClassName(x.ck)}`, v: x.lm, x }))} fmt={dur} color="#7c3aed" onPick={i => setPick({ t: "s", x: i.x })} /></div>
      </div>
      <div className="sh-card"><h3 className="sh-h">📋 جدول الفصول</h3><div style={{ overflow: "auto" }}><table className="sh-tb"><thead><tr><th>م</th><th>الفصل</th><th>الطلاب</th><th>أيام الغياب</th><th>متوسط/طالب</th><th>حالات التأخر</th><th>دقائق التأخر</th><th>المميزون</th></tr></thead><tbody>
        {cls.map((c, i) => <tr key={c.ck}><td>{ar(i + 1)}</td><td>{api.maClassName(c.ck)}</td><td>{ar(c.n)}</td><td>{ar(c.a)}</td><td>{ar((c.a / Math.max(1, c.n)).toFixed(1))}</td><td>{ar(c.l)}</td><td>{ar(c.lm)}</td><td style={{ color: "#0f766e", fontWeight: 900 }}>{ar(c.perf)}</td></tr>)}</tbody></table></div></div>
    </>}

    {tab === "tools" && <div className="sh-card"><h3 className="sh-h">🧭 كل صفحات البحث والإحصاء والتقارير</h3>
      <div className="sh-tools">{(api.tools || []).map(x => <button key={x.id} className="sh-tool" onClick={() => go && go(x.id)}><span>{x.icon}</span><b>{x.label}</b></button>)}</div></div>}
    </>}

    {pick && <div className="sh-pop" onClick={() => setPick(null)}><div onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}><span style={{ fontSize: 34 }}>{pick.t === "s" ? "🎓" : "👨‍🏫"}</span><div style={{ flex: 1 }}><b style={{ fontSize: 18, color: "#0b2545" }}>{pick.x.name}</b><div className="sh-note">{pick.t === "s" ? `${api.maClassName(pick.x.ck)}${pick.x.nh ? " • الهوية مرتبطة" : ""}` : "سجل حضوري"} • {lbl}</div></div><button className="sh-btn sec" onClick={() => setPick(null)}>✕</button></div>
      {pick.t === "s" ? <>
        <div className="sh-k"><KPI c="#2563eb" v={ar(pick.x.a)} l="أيام الغياب" /><KPI c="#7c3aed" v={ar(pick.x.l)} l="مرات التأخر" /><KPI c="#c9a227" v={dur(pick.x.lm)} l="مجموع دقائق التأخر" /></div>
        {pick.x.ad.length > 0 && <div className="sh-card"><h3 className="sh-h">🎒 أيام الغياب</h3><div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{pick.x.ad.sort().map(d => <span key={d} style={{ background: "#eff6ff", color: "#1d4ed8", borderRadius: 999, padding: "3px 10px", fontSize: 12.5, fontWeight: 800 }}>{d}</span>)}</div></div>}
        {pick.x.ld.length > 0 && <div className="sh-card"><h3 className="sh-h">⏰ سجل التأخر</h3><table className="sh-tb"><thead><tr><th>م</th><th>اليوم</th><th>الوقت</th><th>الدقائق</th><th>السبب</th></tr></thead><tbody>{pick.x.ld.sort((a, b) => a.dk.localeCompare(b.dk)).map((r, i) => <tr key={i}><td>{ar(i + 1)}</td><td>{r.dk}</td><td>{r.time}</td><td>{ar(r.m)}</td><td>{r.rs}</td></tr>)}</tbody></table></div>}
        {!pick.x.a && !pick.x.l && <div className="sh-card" style={{ textAlign: "center", fontWeight: 900, color: "#0f766e" }}>💎 طالب منضبط: بلا غياب ولا تأخر في هذه الفترة</div>}
        {go && <button className="sh-btn nv" onClick={() => go("stusearch")}>🔍 ملف الطالب الكامل (البحث بالهوية)</button>}
      </> : <>
        <div className="sh-k"><KPI c={pctC(pick.x.avg)} v={pick.x.avg == null ? "—" : ar(pick.x.avg) + "٪"} l="نسبة الانضباط" e={`${ar(pick.x.days)} يوم محسوب`} /><KPI c="#c9a227" v={dur(pick.x.late)} l="التأخر" e={`${ar(pick.x.late)} د • ${ar(pick.x.lateDays)} يوم`} /><KPI c="#ea580c" v={dur(pick.x.early)} l="الخروج المبكر" e={`${ar(pick.x.early)} د • ${ar(pick.x.earlyDays)} يوم`} /><KPI c="#dc2626" v={ar(pick.x.abs)} l="الغياب" e={`استئذان ${ar(pick.x.perm)} • إجازة ${ar(pick.x.leave)}`} /></div>
        <div className="sh-card"><h3 className="sh-h">🗓️ يوماً بيوم</h3><div style={{ overflow: "auto", maxHeight: 380 }}><table className="sh-tb"><thead><tr><th>م</th><th>اليوم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>تأخر (د)</th><th>خروج مبكر (د)</th><th>النسبة</th></tr></thead><tbody>
          {[...pick.x.L].sort((a, b) => b.k.localeCompare(a.k)).map((r, i) => { const K = { work: "حاضر", abs: "غائب", perm: "مستأذن", leave: "إجازة" }[r.kind] || r.kind; const hm = m => m == null ? "—" : `${ar(Math.floor(m / 60))}:${ar(String(m % 60).padStart(2, "0"))}`;
            return <tr key={r.k}><td>{ar(i + 1)}</td><td>{r.k}{r.rm ? " 🏠" : ""}</td><td style={{ color: r.kind === "abs" ? "#dc2626" : r.kind === "work" ? (r.late ? "#b45309" : "#0f766e") : "#2563eb", fontWeight: 900 }}>{r.task ? "مهمة/استئذان" : K}</td><td>{hm(r.a)}</td><td>{hm(r.d)}</td><td>{ar(r.late || 0)}</td><td>{ar(r.early || 0)}</td><td style={{ color: pctC(r.pct) }}>{r.pct == null ? "—" : ar(r.pct) + "٪"}</td></tr>; })}</tbody></table></div></div>
        {go && <button className="sh-btn nv" onClick={() => go("tchreport")}>👨‍🏫 تقرير المعلم الشامل</button>}
      </>}
    </div></div>}
  </div>;
}
