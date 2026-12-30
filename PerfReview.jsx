// 📊 المراجعة النصف سنوية للأداء الوظيفي للمعلمين — ١٤٤٨هـ
// المعلم يقيّم نفسه في ١١ عنصراً (١–٥) ← المدير يراجع ويقيّم ويكتب ملاحظاته ← يشاركها مع المعلم
// بجانب كل معلم معطياته الفعلية في الموقع: الانضباط، والتحضير، ونتائج طلابه في الفترات، ورصد الدرجات
// البيانات: school-perf-1448/{k} = { n, self:{d1:{r,note,ev,at}}, selfDone, selfAt, mgr:{d1:{r,note}}, mgrNote, mgrAt, mgrBy, pub }
import React, { useEffect, useMemo, useState } from "react";

export const PR_YEAR = "١٤٤٨";
const NODE = "school-perf-1448";
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(Boolean) : Object.values(obj(v)).filter(Boolean);
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const nrm = s => String(s || "").replace(/\s*\(.*?\)\s*/g, " ").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/عبد\s+/g, "عبد").replace(/\s+/g, " ").trim();
const tok = s => nrm(s).split(" ").filter(w => w && !["بن", "ابن"].includes(w));
export const sameN = (a, b) => { const x = tok(a), y = tok(b); if (!x.length || !y.length) return false; if (x.join("") === y.join("")) return true; return x.length >= 2 && y.length >= 2 && x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
export const keyOf = n => tok(n).join("_").replace(/[.#$[\]/]/g, "") || "x";
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const r1 = v => v == null || !isFinite(v) ? "—" : ar(Math.round(v * 10) / 10);
const toR = v => v == null ? null : v >= 90 ? 5 : v >= 80 ? 4 : v >= 70 ? 3 : v >= 60 ? 2 : 1; // تحويل نسبة إلى تقدير ١–٥
const LV = s => s == null ? { l: "—", c: "#94a3b8", bg: "#f1f5f9" } : s >= 90 ? { l: "ممتاز", c: "#15803d", bg: "#dcfce7" } : s >= 80 ? { l: "جيد جداً", c: "#0e7490", bg: "#cffafe" } : s >= 70 ? { l: "جيد", c: "#2563eb", bg: "#dbeafe" } : s >= 60 ? { l: "مرضٍ", c: "#b45309", bg: "#fef3c7" } : { l: "غير مرضٍ", c: "#b91c1c", bg: "#fee2e2" };
export const pdoc = (api, title, body) => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${esc(title)}</title><style>@page{size:A4;margin:12mm}body{font-family:"Tajawal","Segoe UI",Tahoma,sans-serif;color:#0f172a;margin:0}.pg{page-break-after:always}.pg:last-child{page-break-after:auto}
.hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #c9a227;padding-bottom:8px;margin-bottom:12px}.hd .r{font-size:11.5px;font-weight:800;line-height:1.7;color:#0b2545}.hd img{height:62px}
h2{margin:6px 0 10px}h3{color:#0b2545;border-inline-start:5px solid #c9a227;padding-inline-start:8px;font-size:14px}.ttl{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fde68a;border-radius:12px;padding:10px;text-align:center;font-weight:900;font-size:16px}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:8px}th{background:#0b2545;color:#fff;padding:6px 4px}td{border:1px solid #cbd5e1;padding:5px 4px;text-align:center}td.r{text-align:right}tr:nth-child(even) td{background:#f8fafc}</style></head><body>${body}<script>setTimeout(()=>print(),600)<\/script></body></html>`;
export const phd = (api, t) => `<div class="hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.region || "الإدارة العامة للتعليم بمحافظة جدة")}<br>${esc(api.school || "")}</div>${api.logo ? `<img src="${esc(api.logo)}">` : ""}<div class="r" style="text-align:left">العام الدراسي ${PR_YEAR}هـ<br>الفصل الدراسي الأول</div></div><div class="ttl">${esc(t)}</div>`;
const totalOf = (D, part) => { let s = 0, w = 0, n = 0; D.forEach(d => { const r = obj(obj(part)[d.id]).r; if (r > 0) { s += d.weight * r / 5; w += d.weight; n++; } }); return { n, score: w ? Math.round(s / w * 1000) / 10 : null, full: w === 100 ? Math.round(s * 10) / 10 : null }; };

const CSS = `.prv{direction:rtl;font-family:inherit;color:#0f172a;display:grid;gap:14px;max-width:1180px;margin:0 auto}.prv *{box-sizing:border-box}
.prv-hero{position:relative;overflow:hidden;border-radius:26px;padding:20px 22px;color:#fff;background:radial-gradient(120% 160% at 100% 0%,#1d4ed8 0%,#1e3a8a 38%,#0b2545 80%);box-shadow:0 24px 48px -28px rgba(11,37,69,.9)}
.prv-hero:before{content:"";position:absolute;width:340px;height:340px;border-radius:50%;left:-110px;top:-170px;background:radial-gradient(circle,rgba(201,162,39,.38),transparent 65%)}.prv-hero>*{position:relative;z-index:1}
.prv-t{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.prv-t .ic{width:56px;height:56px;border-radius:18px;display:grid;place-items:center;font-size:28px;background:linear-gradient(135deg,#c9a227,#f5d77a)}
.prv-t h1{margin:0;font-size:21px;font-weight:900;line-height:1.45}.prv-t p{margin:2px 0 0;font-size:12.5px;color:#cbd5e1;font-weight:700}
.prv-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:14px}.prv-k div{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:9px;text-align:center}.prv-k b{display:block;font-size:22px;font-weight:900}.prv-k small{font-size:11.5px;color:#cbd5e1;font-weight:800}
.prv-fb{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:#fff;border:1px solid #e8edf5;border-radius:18px;padding:9px}
.prv-in{border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 12px;font-family:inherit;font-size:14px;font-weight:700;background:#f8fafc;color:#0f172a;min-height:40px}
.prv-ch{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:6px 12px;font-weight:900;font-size:12.5px;color:#475569}.prv-ch.on{background:#0b2545;border-color:#0b2545;color:#fde68a}
.prv-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.prv-c{min-width:0;width:100%;font-family:inherit;text-align:right;cursor:pointer;background:#fff;border:1px solid #e8edf5;border-radius:22px;padding:14px;display:grid;gap:10px;box-shadow:0 12px 28px -26px #0f172a;transition:transform .18s,box-shadow .18s;position:relative;overflow:hidden}
.prv-c:hover{transform:translateY(-3px);box-shadow:0 22px 36px -24px rgba(11,37,69,.55)}.prv-c:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:var(--ac)}
.prv-av{width:44px;height:44px;border-radius:15px;display:grid;place-items:center;color:#fff;font-weight:900;font-size:18px;flex:none}
.prv-pr{display:grid;grid-template-columns:62px minmax(0,1fr) 40px;gap:6px;align-items:center;font-size:11.5px;font-weight:800;color:#64748b}.prv-pr .b{height:9px;border-radius:99px;background:#eef2f7;overflow:hidden}.prv-pr .b i{display:block;height:100%;border-radius:99px}
.prv-tag{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:900;white-space:nowrap}
.prv-btn{font-family:inherit;cursor:pointer;border:0;border-radius:13px;padding:9px 16px;font-weight:900;font-size:13.5px;display:inline-flex;gap:6px;align-items:center}.prv-btn:disabled{opacity:.5;cursor:default}
.prv-btn.p{background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fde68a}.prv-btn.g{background:linear-gradient(135deg,#c9a227,#a16207);color:#fff}.prv-btn.ok{background:linear-gradient(135deg,#16a34a,#15803d);color:#fff}.prv-btn.l{background:#f1f5f9;color:#0f172a}.prv-btn.r{background:#fee2e2;color:#b91c1c}
.prv-sec{background:#fff;border:1px solid #e8edf5;border-radius:22px;padding:16px;box-shadow:0 12px 28px -26px #0f172a;display:grid;gap:12px}
.prv-h{display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:900;color:#0b2545}.prv-h small{color:#94a3b8;font-weight:800;font-size:12px}
.prv-dt{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.prv-d{border-radius:18px;padding:12px;border:1.5px solid var(--c);background:linear-gradient(135deg,#fff,var(--bg))}
.prv-d .hd{display:flex;align-items:center;gap:8px;font-weight:900;color:var(--c)}.prv-d .v{font-size:28px;font-weight:900;color:var(--c);line-height:1.1;margin-top:6px}.prv-d ul{margin:6px 0 0;padding-inline-start:18px;font-size:12px;font-weight:700;color:#334155;line-height:1.9}
.prv-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1.35fr);gap:12px;align-items:start;border:1px solid #eef2f7;border-radius:18px;padding:12px;background:#fff;border-inline-start:5px solid var(--c)}
@media(max-width:820px){.prv-row{grid-template-columns:1fr}}
.prv-rb{display:flex;gap:4px;flex-wrap:wrap}.prv-rb button{font-family:inherit;cursor:pointer;width:38px;height:38px;border-radius:12px;border:1.5px solid #e2e8f0;background:#fff;font-weight:900;font-size:15px;color:#475569}.prv-rb button.on{color:#fff;border-color:transparent}
.prv-ta{width:100%;border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 10px;font-family:inherit;font-size:13px;font-weight:600;background:#f8fafc;min-height:42px;resize:vertical}
.prv-ring{flex:none}`;
const Ring = ({ p, c, size = 64, sw = 8, t }) => { const R = (size - sw) / 2, C = 2 * Math.PI * R, v = Math.max(0, Math.min(100, p || 0)); return <svg className="prv-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#eef2f7" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * v / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} /><text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fontSize={size * .23} fontWeight="900" fill={c}>{t}</text></svg>; };
const AVC = ["#1e3a8a", "#0e7490", "#7c3aed", "#be185d", "#15803d", "#c2410c", "#0369a1", "#a16207"];
const Av = ({ n }) => { const t = String(n || "؟").trim(); const h = [...t].reduce((a, c) => a + c.charCodeAt(0), 0); return <span className="prv-av" style={{ background: `linear-gradient(135deg,${AVC[h % 8]},${AVC[(h + 3) % 8]})` }}>{t[0]}</span>; };

// ── معطيات المعلم الفعلية في الموقع (الانضباط + التحضير + نتائج الطلاب + رصد الدرجات) ──
export async function loadFacts(api) {
  const out = { hd: [], disc: [], prep: [], per: [], gb: [] };
  const jobs = [
    (async () => { try { out.hd = arr(await api.hd()); } catch {} })(),
    (async () => { try { const L = await api.disc(); out.disc = arr(L); } catch {} })(),
    (async () => { try { const D = obj(await api.maGet(api.PR_NODE)); const W = arr(D.w).filter(w => w.from).sort((a, b) => a.from.localeCompare(b.from)); const C = api.prCompute(W, { days: [0, 1, 2, 3, 4], sys: D.sys }); out.prep = arr(C.rows); } catch {} })(),
    (async () => { try { out.per = await api.perStats(); } catch {} })(),
    (async () => { try { const G = arr(await api.maGet("school-grades")); const by = {}; G.forEach(r => { if (!r.teacher) return; const mx = +r.max || 1; const P = Object.values(obj(r.marks)).filter(v => typeof v === "number").map(v => v / mx * 100); if (!P.length) return; const k = keyOf(r.teacher); (by[k] = by[k] || { n: r.teacher, recs: 0, P: [] }); by[k].recs++; by[k].P.push(...P); }); out.gb = Object.values(by).map(x => ({ n: x.n, recs: x.recs, a: x.P.reduce((a, b) => a + b, 0) / x.P.length })); } catch {} })()];
  await Promise.all(jobs); return out;
}
export function factsOf(F, name, id) {
  const fd = L => L.find(x => sameN(x.n, name));
  const sid = String(id || ""); const hs = (F.hd || []).filter(x => sameN(x.n, name)); const h = (sid && (F.hd || []).find(x => x.n4 && x.n4.length >= 3 && sid.endsWith(x.n4) && (hs.includes(x) || !hs.length))) || (hs.length === 1 ? hs[0] : null);
  const d = fd(F.disc), p = fd(F.prep), s = fd(F.per), g = fd(F.gb);
  const dp = [h ? h.avg : null, d && d.asm ? d.asm.pct : null, d ? d.clsPct : null].filter(v => v != null); const dsc = h && h.avg != null ? h.avg : dp.length ? dp.reduce((a, b) => a + b, 0) / dp.length : null;
  return { h, d, p, s, g, dsc, sug: { d1: dp.length ? toR(dp.reduce((a, b) => a + b, 0) / dp.length) : null, d6: p && p.mean != null ? toR(p.mean) : null, d5: s && s.b != null ? Math.max(1, Math.min(5, toR(s.b) + (s.d != null && s.d >= 3 ? 1 : s.d != null && s.d <= -3 ? -1 : 0))) : null, d10: g ? (g.recs >= 6 ? 5 : g.recs >= 4 ? 4 : g.recs >= 2 ? 3 : 2) : null } };
}
const mins = m => !m ? "٠" : m >= 60 ? `${ar(Math.floor(m / 60))} س${m % 60 ? ` و${ar(m % 60)} د` : ""}` : `${ar(m)} د`;
const dt = k => { try { return new Date(k + "T12:00:00").toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long" }); } catch { return k; } };
function Facts({ f, me }) {
  const { h, d, p, s, g } = f;
  return <div className="prv-dt">
    <div className="prv-d" style={{ "--c": "#0e7490", "--bg": "#ecfeff" }}><div className="hd">⏰ الانضباط والدوام {h ? <small style={{ fontSize: 11, color: "#64748b" }}>(حضوري)</small> : null}</div>{h || d ? <><div className="v">{f.dsc == null ? "—" : r1(f.dsc) + "٪"}</div><ul>
      {h && <li>{ar(h.days)} يوم دوام مرصود{h.f ? ` (${dt(h.f)} – ${dt(h.t)})` : ""}</li>}
      {h && <li>حضر في الوقت: {ar(h.onTime)} يوماً • تأخر: {ar(h.lateDays)} أيام ({mins(h.late)})</li>}
      {h && <li>غياب: {ar(h.abs)} • استئذان: {ar(h.perm)} • انصراف مبكر: {ar(h.earlyDays || 0)}</li>}
      {d && d.asm && d.asm.pct != null && <li>الطابور الصباحي: {ar(d.asm.pct)}٪</li>}{d && d.clsPct != null && <li>متابعة الحصص: {ar(d.clsPct)}٪</li>}</ul></> : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>لا تتوفر بيانات</div>}</div>
    <div className="prv-d" style={{ "--c": "#7c3aed", "--bg": "#f5f3ff" }}><div className="hd">📝 التحضير الأسبوعي</div>{p ? <><div className="v">{p.mean == null ? "—" : r1(p.mean) + "٪"}</div><ul><li>متوسط إنجاز التحضير في منصة مدرستي</li>{p.l3 != null && <li>آخر ٣ أسابيع: {r1(p.l3)}٪</li>}</ul></> : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>لا تتوفر بيانات</div>}</div>
    <div className="prv-d" style={{ "--c": "#15803d", "--bg": "#f0fdf4" }}><div className="hd">🎓 نتائج طلابه (الفترات)</div>{s ? <><div className="v">{r1(s.b)}٪ <small style={{ fontSize: 14, color: s.d == null ? "#64748b" : s.d >= 0 ? "#15803d" : "#b91c1c" }}>{s.d == null ? "" : `${s.d >= 0 ? "▲" : "▼"} ${r1(Math.abs(s.d))}`}</small></div><ul><li>{ar(s.cards)} فصل × مادة • {ar(s.N)} طالباً</li>{s.a != null && <li>الفترة السابقة: {r1(s.a)}٪</li>}</ul></> : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>لا تتوفر بيانات</div>}</div>
    <div className="prv-d" style={{ "--c": "#c2410c", "--bg": "#fff7ed" }}><div className="hd">📊 رصد الدرجات في الموقع</div>{g ? <><div className="v">{r1(g.a)}٪</div><ul><li>{ar(g.recs)} اختبارات مرصودة</li><li>متوسط درجات طلابه فيها</li></ul></> : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>{me ? "لم ترصد اختبارات بعد" : "لم يرصد اختبارات بعد"}</div>}</div>
  </div>;
}

// ── صفحة الإدارة ──
export function PerfReviewAdmin({ api, by = "الإدارة" }) {
  const D = api.DOM, RT = api.RT;
  const [T, setT] = useState(null), [R, setR] = useState({}), [F, setF] = useState(null), [q, setQ] = useState(""), [fl, setFl] = useState("all"), [sel, setSel] = useState(null), [old, setOld] = useState(0), [msg, setMsg] = useState("");
  const toast = m => { setMsg(m); setTimeout(() => setMsg(""), 3200); };
  const load = async () => { const [t, r, o] = await Promise.all([api.maGet("school-perf-teachers"), api.maGet(NODE), api.maGet("school-perf-results")]); setT(arr(t).filter(x => x.name)); setR(obj(r)); setOld(arr(o).length); };
  useEffect(() => { load(); loadFacts(api).then(setF); }, []);
  const recOf = n => { const k = keyOf(n); if (R[k]) return { k, ...R[k] }; const e = Object.entries(R).find(([, v]) => v && sameN(v.n, n)); return e ? { k: e[0], ...e[1] } : { k, n }; };
  const rows = useMemo(() => (T || []).map(t => { const r = recOf(t.name); const S = totalOf(D, r.self), M = totalOf(D, r.mgr); const st = S.n === 0 ? "none" : S.n < D.length ? "part" : r.selfDone ? "done" : "part"; return { t, r, S, M, st, rev: M.n === D.length }; }), [T, R]);
  if (!T) return <div style={{ textAlign: "center", padding: 40, color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ التحميل…</div>;
  const cnt = { done: rows.filter(x => x.st === "done").length, part: rows.filter(x => x.st === "part").length, none: rows.filter(x => x.st === "none").length, rev: rows.filter(x => x.rev).length, wait: rows.filter(x => x.st === "done" && !x.rev).length };
  const avgM = (() => { const L = rows.filter(x => x.rev && x.M.full != null).map(x => x.M.full); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : null; })();
  const vis = rows.filter(x => (!q || nrm(x.t.name).includes(nrm(q))) && (fl === "all" || (fl === "wait" ? x.st === "done" && !x.rev : fl === "rev" ? x.rev : x.st === fl)));
  if (sel) return <Detail api={api} by={by} row={rows.find(x => x.t.name === sel) || rows[0]} F={F} onBack={() => { setSel(null); load(); }} />;
  const link = (() => { try { return location.origin + "/#teacher:perfrev"; } catch { return ""; } })();
  const wa = `السلام عليكم ورحمة الله\nالزملاء الكرام، نأمل إكمال *التقييم الذاتي للمراجعة النصف سنوية للأداء الوظيفي ${PR_YEAR}هـ* (١١ عنصراً) عبر الرابط — الدخول برقم الهوية:\n${link}\nوستظهر لكم ملاحظات الإدارة بعد المراجعة.`;
  return <div className="prv"><style>{CSS}</style>
    {msg && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#0b2545", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800, zIndex: 999 }}>{msg}</div>}
    <div className="prv-hero"><div className="prv-t"><span className="ic">📊</span><div style={{ flex: "1 1 260px" }}><h1>المراجعة النصف سنوية للأداء الوظيفي للمعلمين — {PR_YEAR}هـ</h1><p>المعلم يقيّم نفسه في {ar(D.length)} عنصراً ← تراجعها الإدارة بمعطيات الموقع الفعلية ← تُشارك الملاحظات مع المعلم</p></div>
      <button className="prv-btn l" onClick={() => api.print(pdoc(api, "سجل المراجعة النصف سنوية", `<section class="pg">${phd(api, `سجل المراجعة النصف سنوية للأداء الوظيفي للمعلمين ${PR_YEAR}هـ`)}<table><thead><tr><th>م</th><th>المعلم</th><th>التقييم الذاتي</th><th>العناصر المكتملة</th><th>تقييم الإدارة /١٠٠</th><th>التقدير</th><th>الانضباط</th><th>التحضير</th><th>نتائج الطلاب</th></tr></thead><tbody>${rows.map((x, i) => { const f = F ? factsOf(F, x.t.name, x.t.id) : {}; return `<tr><td>${ar(i + 1)}</td><td class="r"><b>${esc(x.t.name)}</b></td><td>${r1(x.S.full)}</td><td>${ar(x.S.n)}/${ar(D.length)}</td><td><b>${x.rev ? r1(x.M.full) : "—"}</b></td><td>${x.rev ? LV(x.M.full).l : "—"}</td><td>${f.dsc != null ? r1(f.dsc) + "٪" : "—"}</td><td>${f.p && f.p.mean != null ? r1(f.p.mean) + "٪" : "—"}</td><td>${f.s ? r1(f.s.b) + "٪" : "—"}</td></tr>`; }).join("")}</tbody></table><div style="display:flex;justify-content:space-between;margin-top:26px;font-weight:800;color:#0b2545;line-height:2"><div>وكيل الشؤون التعليمية<br>التوقيع: ................</div><div>مدير المدرسة<br>${esc(api.principal || "")}<br>التوقيع: ................</div></div></section>`))}>🖨️ طباعة السجل</button>
      <button className="prv-btn g" onClick={() => { try { navigator.clipboard.writeText(wa); toast("📋 نُسخت رسالة المعلمين"); } catch { prompt("انسخ:", wa); } }}>🔗 نسخ رسالة المعلمين</button></div>
      <div className="prv-k"><div><b>{ar(rows.length)}</b><small>معلماً</small></div><div><b style={{ color: "#86efac" }}>{ar(cnt.done)}</b><small>أكملوا التقييم الذاتي</small></div><div><b style={{ color: "#fde68a" }}>{ar(cnt.part)}</b><small>قيد الإكمال</small></div><div><b style={{ color: "#fca5a5" }}>{ar(cnt.none)}</b><small>لم يبدؤوا</small></div><div><b style={{ color: "#7dd3fc" }}>{ar(cnt.rev)}</b><small>راجعتهم الإدارة</small></div><div><b style={{ color: "#fde68a" }}>{avgM == null ? "—" : r1(avgM)}</b><small>متوسط تقييم الإدارة /١٠٠</small></div></div></div>
    <div className="prv-fb"><input className="prv-in" style={{ flex: "1 1 200px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 بحث باسم المعلم" />
      {[["all", "الكل", rows.length], ["wait", "⏳ بانتظار مراجعتي", cnt.wait], ["done", "✅ أكملوا", cnt.done], ["part", "✏️ قيد الإكمال", cnt.part], ["none", "⛔ لم يبدؤوا", cnt.none], ["rev", "🏁 تمت المراجعة", cnt.rev]].map(([k, l, n]) => <button key={k} className={`prv-ch ${fl === k ? "on" : ""}`} onClick={() => setFl(k)}>{l} ({ar(n)})</button>)}</div>
    {!F && <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 800, textAlign: "center" }}>⏳ جارٍ جمع معطيات الانضباط والتحضير ونتائج الطلاب…</div>}
    <div className="prv-g">{vis.map(x => { const sp = x.S.n / D.length * 100, mp = x.M.n / D.length * 100; const lv = LV(x.M.full); const ac = x.rev ? lv.c : x.st === "done" ? "#2563eb" : x.st === "part" ? "#d97706" : "#94a3b8"; const f = F ? factsOf(F, x.t.name, x.t.id) : null;
      return <button key={x.t.name} className="prv-c" style={{ "--ac": ac }} onClick={() => setSel(x.t.name)}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Av n={x.t.name} /><div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 15, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.t.name}</b>
          <span className="prv-tag" style={{ background: x.st === "done" ? "#dcfce7" : x.st === "part" ? "#fef3c7" : "#f1f5f9", color: x.st === "done" ? "#15803d" : x.st === "part" ? "#92400e" : "#64748b" }}>{x.st === "done" ? "✅ أكمل التقييم الذاتي" : x.st === "part" ? `✏️ أكمل ${ar(x.S.n)} من ${ar(D.length)}` : "⛔ لم يبدأ"}</span></div>
          <Ring p={x.rev ? x.M.full : sp} c={ac} t={x.rev ? r1(x.M.full) : `${ar(x.S.n)}/${ar(D.length)}`} /></div>
        <div className="prv-pr"><span>ذاتي</span><div className="b"><i style={{ width: `${sp}%`, background: "#2563eb" }} /></div><span>{ar(x.S.n)}/{ar(D.length)}</span><span>الإدارة</span><div className="b"><i style={{ width: `${mp}%`, background: "#c9a227" }} /></div><span>{ar(x.M.n)}/{ar(D.length)}</span></div>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{x.S.full != null && <span className="prv-tag" style={{ background: "#eef2ff", color: "#1e3a8a" }}>ذاتي {r1(x.S.full)}</span>}{x.rev && <span className="prv-tag" style={{ background: lv.bg, color: lv.c }}>الإدارة {r1(x.M.full)} • {lv.l}</span>}{x.r.pub ? <span className="prv-tag" style={{ background: "#ecfdf5", color: "#15803d" }}>👁 مُشارَك مع المعلم</span> : null}
          {f && f.dsc != null && <span className="prv-tag" style={{ background: "#ecfeff", color: "#0e7490" }}>⏰ {r1(f.dsc)}٪</span>}{f && f.p && f.p.mean != null && <span className="prv-tag" style={{ background: "#f5f3ff", color: "#7c3aed" }}>📝 {r1(f.p.mean)}٪</span>}{f && f.s && <span className="prv-tag" style={{ background: "#f0fdf4", color: "#15803d" }}>🎓 {r1(f.s.b)}٪</span>}</div>
      </button>; })}</div>
    {old > 0 && <div className="prv-sec" style={{ background: "#fffbeb", borderColor: "#fde68a" }}><div className="prv-h">🗄️ سجلات قديمة من المدرسة السابقة (١٤٤٧) <small>{ar(old)} سجلاً — لا تظهر في المراجعة الحالية</small></div>
      <div><button className="prv-btn r" onClick={async () => { if (!confirm(`حذف ${ar(old)} سجلاً قديماً من المدرسة السابقة نهائياً؟ لا يمكن التراجع.`)) return; const ok = await api.maPut("school-perf-results", []); if (ok === false) return toast("⚠️ تعذّر الحذف"); setOld(0); toast("🗑️ حُذفت السجلات القديمة"); }}>🗑️ حذف السجلات القديمة نهائياً</button></div></div>}
  </div>;
}

function Detail({ api, by, row, F, onBack }) {
  const D = api.DOM, RT = api.RT; const n = row.t.name; const k = row.r.k;
  const [M, setM] = useState(() => ({ ...obj(row.r.mgr) })), [note, setNote] = useState(row.r.mgrNote || ""), [pub, setPub] = useState(!!row.r.pub), [busy, setBusy] = useState(false), [done, setDone] = useState("");
  const self = obj(row.r.self); const f = F ? factsOf(F, n, row.t.id) : { sug: {} };
  const set = (id, p) => setM(m => ({ ...m, [id]: { ...obj(m[id]), ...p } }));
  const S = totalOf(D, self), T = totalOf(D, M); const lv = LV(T.full);
  const save = async sh => { setBusy(true); const v = { n, mgr: M, mgrNote: note.trim(), mgrAt: Date.now(), mgrBy: by, pub: sh ? 1 : 0 }; const ok = await api.fbPatch(Object.fromEntries(Object.entries(v).map(([a, b]) => [`${NODE}/${k}/${a}`, b]))); setBusy(false); if (ok === false) { alert("⚠️ تعذّر الحفظ"); return; } setPub(!!sh); setDone(sh ? "✅ حُفظ وشُورك مع المعلم — يراه في حسابه" : "💾 حُفظ (غير مُشارَك بعد)"); setTimeout(() => setDone(""), 3500); };
  const useSug = () => { const o = { ...M }; Object.entries(f.sug || {}).forEach(([id, r]) => { if (r && !obj(o[id]).r) o[id] = { ...obj(o[id]), r, auto: 1 }; }); setM(o); };
  const print = () => { const rr = id => { const x = RT.find(r => r.value === id); return x ? `${x.value} — ${x.fullLabel}` : "—"; };
    const h = `<section class="pg">${phd(api, `المراجعة النصف سنوية للأداء الوظيفي للمعلمين ${PR_YEAR}هـ`)}<h2 style="text-align:center;color:#0b2545">${esc(n)}</h2>
      <table><thead><tr><th>م</th><th>العنصر</th><th>الوزن</th><th>تقييم المعلم الذاتي</th><th>تقييم الإدارة</th><th>ملاحظة الإدارة</th></tr></thead><tbody>${D.map((d, i) => `<tr><td>${ar(i + 1)}</td><td class="r"><b>${esc(d.title)}</b></td><td>${ar(d.weight)}٪</td><td>${rr(obj(self[d.id]).r)}</td><td><b>${rr(obj(M[d.id]).r)}</b></td><td class="r" style="font-size:10px">${esc(obj(M[d.id]).note || "")}</td></tr>`).join("")}
      <tr style="background:#eef2ff"><td colspan="3"><b>المجموع من ١٠٠</b></td><td><b>${r1(S.full)}</b></td><td><b>${r1(T.full)}</b></td><td><b>${lv.l}</b></td></tr></tbody></table>
      ${note ? `<h3>ملاحظات الإدارة العامة</h3><p style="line-height:2;font-size:12px">${esc(note)}</p>` : ""}
      <h3>معطيات الأداء من الموقع</h3><p style="font-size:11.5px;line-height:2">الانضباط (حضوري): ${f.dsc != null ? r1(f.dsc) + "٪" : "—"}${f.h ? ` — ${ar(f.h.days)} يوماً، تأخر ${ar(f.h.lateDays)} أيام (${mins(f.h.late)})، غياب ${ar(f.h.abs)}، استئذان ${ar(f.h.perm)}` : ""} • التحضير: ${f.p && f.p.mean != null ? r1(f.p.mean) + "٪" : "—"} • نتائج الطلاب: ${f.s ? r1(f.s.b) + "٪" + (f.s.d != null ? ` (${f.s.d >= 0 ? "+" : ""}${r1(f.s.d)})` : "") : "—"} • رصد الدرجات: ${f.g ? ar(f.g.recs) + " اختبارات" : "—"}</p>
      <div style="display:flex;justify-content:space-between;margin-top:22px;font-weight:800;color:#0b2545;line-height:2"><div>المعلم<br>${esc(n)}<br>التوقيع: ................</div><div>مدير المدرسة<br>${esc(api.principal || by)}<br>التوقيع: ................</div></div></section>`;
    api.print(pdoc(api, `المراجعة النصف سنوية — ${n}`, h)); };
  return <div className="prv"><style>{CSS}</style>
    <div><button className="prv-btn l" onClick={onBack}>→ قائمة المعلمين</button></div>
    <div className="prv-hero"><div className="prv-t"><Av n={n} /><div style={{ flex: "1 1 240px" }}><h1>{n}</h1><p>المراجعة النصف سنوية للأداء الوظيفي — {PR_YEAR}هـ{row.r.selfAt ? ` • آخر تقييم ذاتي ${new Date(row.r.selfAt).toLocaleDateString("ar-SA-u-ca-islamic-umalqura")}` : ""}</p></div>
      <div style={{ display: "flex", gap: 10 }}><div style={{ textAlign: "center" }}><Ring p={S.full} c="#93c5fd" size={78} t={S.full == null ? `${ar(S.n)}/${ar(D.length)}` : r1(S.full)} /><div style={{ fontSize: 11, fontWeight: 800 }}>التقييم الذاتي</div></div><div style={{ textAlign: "center" }}><Ring p={T.full} c="#fde68a" size={78} t={T.full == null ? `${ar(T.n)}/${ar(D.length)}` : r1(T.full)} /><div style={{ fontSize: 11, fontWeight: 800 }}>تقييم الإدارة</div></div></div></div></div>
    <div className="prv-sec"><div className="prv-h">📌 معطيات الأداء الفعلية من الموقع <small>للاستئناس عند التقييم</small><span style={{ flex: 1 }} />{Object.values(f.sug || {}).some(Boolean) && <button className="prv-btn l" onClick={useSug}>✨ تعبئة المقترح من البيانات (للفارغ فقط)</button>}</div>{F ? <Facts f={f} /> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>⏳ جارٍ الجمع…</div>}</div>
    <div className="prv-sec"><div className="prv-h">🧭 العناصر ({ar(D.length)}) <small>ذاتي {ar(S.n)}/{ar(D.length)} • الإدارة {ar(T.n)}/{ar(D.length)}</small></div>
      {D.map((d, i) => { const s = obj(self[d.id]), m = obj(M[d.id]); const sr = RT.find(r => r.value === s.r); const sg = f.sug && f.sug[d.id];
        return <div key={d.id} className="prv-row" style={{ "--c": d.color }}>
          <div><b style={{ color: d.color, fontSize: 14.5 }}>{ar(i + 1)}. {d.icon} {d.title}</b> <span className="prv-tag" style={{ background: d.bg, color: d.color }}>{ar(d.weight)}٪</span><ul style={{ margin: "6px 0 0", paddingInlineStart: 18, fontSize: 12, color: "#475569", lineHeight: 1.8, fontWeight: 600 }}>{(d.details || []).map((t, j) => <li key={j}>{t}</li>)}</ul></div>
          <div style={{ background: "#f8fafc", borderRadius: 14, padding: 10 }}><div style={{ fontSize: 11.5, fontWeight: 900, color: "#1e3a8a" }}>👤 تقييم المعلم الذاتي</div>{sr ? <div style={{ marginTop: 6 }}><span className="prv-tag" style={{ background: sr.bg, color: sr.color, fontSize: 13 }}>{sr.value} — {sr.fullLabel}</span></div> : <div style={{ color: "#94a3b8", fontWeight: 800, marginTop: 6 }}>لم يُقيّم بعد</div>}
            {s.note && <div style={{ fontSize: 12, marginTop: 6, fontWeight: 600, color: "#334155" }}>💬 {s.note}</div>}{s.ev && <div style={{ fontSize: 12, marginTop: 4 }}>📎 {/^https?:/.test(s.ev) ? <a href={s.ev} target="_blank" rel="noreferrer">فتح الشاهد</a> : s.ev}</div>}</div>
          <div><div style={{ fontSize: 11.5, fontWeight: 900, color: "#a16207", display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>🏫 تقييم الإدارة{sg ? <span className="prv-tag" style={{ background: "#fffbeb", color: "#92400e" }}>مقترح من البيانات: {ar(sg)}</span> : null}</div>
            <div className="prv-rb" style={{ marginTop: 6 }}>{[...RT].reverse().map(r => <button key={r.value} type="button" title={r.fullLabel} className={m.r === r.value ? "on" : ""} style={m.r === r.value ? { background: r.color } : null} onClick={() => set(d.id, { r: m.r === r.value ? 0 : r.value, auto: 0 })}>{r.value}</button>)}</div>
            <textarea className="prv-ta" style={{ marginTop: 6 }} rows={2} value={m.note || ""} onChange={e => set(d.id, { note: e.target.value })} placeholder="ملاحظة الإدارة على هذا العنصر (تظهر للمعلم عند المشاركة)" /></div>
        </div>; })}</div>
    <div className="prv-sec"><div className="prv-h">📝 ملاحظات الإدارة العامة وتوصياتها</div><textarea className="prv-ta" rows={4} value={note} onChange={e => setNote(e.target.value)} placeholder="نقاط القوة، وفرص التحسين، والتوصيات للفصل الدراسي القادم…" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><button className="prv-btn p" disabled={busy} onClick={() => save(false)}>💾 حفظ دون مشاركة</button><button className="prv-btn ok" disabled={busy} onClick={() => save(true)}>👁 حفظ ومشاركة مع المعلم</button><button className="prv-btn g" onClick={print}>🖨️ طباعة المراجعة</button>
        <span style={{ fontWeight: 900, color: lv.c }}>المجموع: {T.full == null ? `${ar(T.n)} من ${ar(D.length)} عناصر` : `${r1(T.full)} / ١٠٠ • ${lv.l}`}</span>{pub && <span className="prv-tag" style={{ background: "#ecfdf5", color: "#15803d" }}>👁 مُشارَك</span>}{done && <b style={{ color: "#15803d" }}>{done}</b>}</div></div>
  </div>;
}

// ── واجهة المعلم ──
export function PerfReviewMine({ api, me = {} }) {
  const D = api.DOM, RT = api.RT; const k = keyOf(me.name);
  const [r, setR] = useState(null), [F, setF] = useState(null), [busy, setBusy] = useState(""), [open, setOpen] = useState(0);
  const load = async () => { let v = obj(await api.maGet(`${NODE}/${k}`)); if (!v.n) { const all = obj(await api.maGet(NODE)); const e = Object.entries(all).find(([, x]) => x && sameN(x.n, me.name)); if (e) v = e[1]; } setR({ n: me.name, ...v }); };
  const [tid, setTid] = useState(me.id || "");
  useEffect(() => { load(); loadFacts(api).then(setF); if (!me.id) api.maGet("school-perf-teachers").then(L => { const t = arr(L).find(x => nrm(x.name) === nrm(me.name)) || arr(L).find(x => sameN(x.name, me.name)); if (t && t.id) setTid(String(t.id)); }).catch(() => {}); }, [k]);
  if (!r) return <div style={{ textAlign: "center", padding: 30, color: "#94a3b8", fontWeight: 800 }}>⏳</div>;
  const self = obj(r.self); const S = totalOf(D, self); const M = totalOf(D, r.mgr); const mg = obj(r.mgr); const f = F ? factsOf(F, me.name, tid) : null;
  const put = async (id, p) => { const v = { ...obj(self[id]), ...p, at: Date.now() }; setR(x => ({ ...x, self: { ...obj(x.self), [id]: v } })); setBusy(id); const ok = await api.fbPatch({ [`${NODE}/${k}/self/${id}`]: v, [`${NODE}/${k}/n`]: me.name, [`${NODE}/${k}/selfAt`]: Date.now() }); setBusy(""); if (ok === false) alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); };
  const submit = async () => { if (S.n < D.length) return alert(`أكمل تقييم جميع العناصر أولاً (${S.n} من ${D.length})`); const ok = await api.fbPatch({ [`${NODE}/${k}/selfDone`]: 1, [`${NODE}/${k}/selfAt`]: Date.now(), [`${NODE}/${k}/n`]: me.name }); if (ok !== false) { setR(x => ({ ...x, selfDone: 1 })); alert("✅ أُرسل تقييمك الذاتي للإدارة"); } };
  return <div className="prv"><style>{CSS}</style>
    <div className="prv-hero"><div className="prv-t"><span className="ic">📊</span><div style={{ flex: "1 1 240px" }}><h1>المراجعة النصف سنوية للأداء الوظيفي — {PR_YEAR}هـ</h1><p>{me.name} • قيّم نفسك في كل عنصر بأمانة، وأضف ملاحظتك وشاهدك — ثم أرسل التقييم للإدارة</p></div>
      <div style={{ display: "flex", gap: 10 }}><div style={{ textAlign: "center" }}><Ring p={S.n / D.length * 100} c="#93c5fd" size={78} t={`${ar(S.n)}/${ar(D.length)}`} /><div style={{ fontSize: 11, fontWeight: 800 }}>المكتمل</div></div>{r.pub ? <div style={{ textAlign: "center" }}><Ring p={M.full} c="#fde68a" size={78} t={r1(M.full)} /><div style={{ fontSize: 11, fontWeight: 800 }}>تقييم الإدارة</div></div> : null}</div></div>
      <div className="prv-k"><div><b style={{ color: "#86efac" }}>{ar(S.n)}</b><small>عناصر أكملتها</small></div><div><b style={{ color: "#fca5a5" }}>{ar(D.length - S.n)}</b><small>عناصر باقية</small></div><div><b>{S.full == null ? "—" : r1(S.full)}</b><small>تقييمك الذاتي /١٠٠</small></div><div><b style={{ color: r.selfDone ? "#86efac" : "#fde68a" }}>{r.selfDone ? "✅" : "⏳"}</b><small>{r.selfDone ? "أُرسل للإدارة" : "لم يُرسل بعد"}</small></div></div></div>
    <div className="prv-sec"><div className="prv-h">📌 معطياتك في الموقع <small>هذه البيانات تراها الإدارة عند المراجعة</small></div>{f ? <Facts f={f} me /> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</div>}</div>
    {r.pub && r.mgrNote ? <div className="prv-sec" style={{ background: "linear-gradient(135deg,#fffbeb,#fff)", borderColor: "#fde68a" }}><div className="prv-h">🏫 ملاحظات الإدارة <small>{r.mgrBy || ""}</small></div><div style={{ fontSize: 14, lineHeight: 2, fontWeight: 600, whiteSpace: "pre-wrap" }}>{r.mgrNote}</div></div> : null}
    <div className="prv-sec"><div className="prv-h">🧭 عناصر التقييم</div>
      {D.map((d, i) => { const s = obj(self[d.id]); const m = obj(mg[d.id]); const mr = RT.find(x => x.value === m.r); const isOpen = open === i;
        return <div key={d.id} className="prv-row" style={{ "--c": d.color, gridTemplateColumns: "1fr" }}>
          <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}><b style={{ color: d.color, fontSize: 15, flex: 1 }}>{ar(i + 1)}. {d.icon} {d.title} <span className="prv-tag" style={{ background: d.bg, color: d.color }}>{ar(d.weight)}٪</span></b>{s.r ? <span className="prv-tag" style={{ background: "#dcfce7", color: "#15803d" }}>✅ {ar(s.r)}</span> : <span className="prv-tag" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ باقٍ</span>}{busy === d.id && <small>💾</small>}<span>{isOpen ? "▲" : "▼"}</span></button>
          {isOpen && <div style={{ display: "grid", gap: 8 }}><ul style={{ margin: 0, paddingInlineStart: 18, fontSize: 12.5, color: "#475569", lineHeight: 1.9, fontWeight: 600 }}>{(d.details || []).map((t, j) => <li key={j}>{t}</li>)}</ul>
            <div className="prv-rb">{[...RT].reverse().map(x => <button key={x.value} type="button" className={s.r === x.value ? "on" : ""} style={s.r === x.value ? { background: x.color, width: "auto", padding: "0 12px" } : { width: "auto", padding: "0 12px" }} onClick={() => put(d.id, { r: x.value })}>{x.value} • {x.fullLabel}</button>)}</div>
            <textarea className="prv-ta" rows={2} defaultValue={s.note || ""} onBlur={e => e.target.value !== (s.note || "") && put(d.id, { note: e.target.value })} placeholder="ملاحظتك: ما قمت به في هذا العنصر" />
            <input className="prv-in" defaultValue={s.ev || ""} onBlur={e => e.target.value !== (s.ev || "") && put(d.id, { ev: e.target.value.trim() })} placeholder="📎 شاهد: رابط أو وصف مختصر (اختياري)" />
            <div style={{ display: "flex", gap: 6 }}>{i < D.length - 1 && <button className="prv-btn l" onClick={() => setOpen(i + 1)}>العنصر التالي ←</button>}</div></div>}
          {r.pub && (mr || m.note) ? <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "8px 10px", fontSize: 12.5, fontWeight: 700 }}>🏫 تقييم الإدارة: {mr ? <span className="prv-tag" style={{ background: mr.bg, color: mr.color }}>{mr.value} — {mr.fullLabel}</span> : "—"}{m.note ? <div style={{ marginTop: 4 }}>💬 {m.note}</div> : null}</div> : null}
        </div>; })}
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><button className="prv-btn ok" disabled={!!r.selfDone && S.n === D.length && false} onClick={submit}>{r.selfDone ? "🔁 إعادة إرسال التقييم" : "📤 إرسال التقييم للإدارة"}</button><span style={{ fontWeight: 800, color: "#64748b", fontSize: 13 }}>يمكنك التعديل حتى تراجع الإدارة تقييمك</span></div></div>
  </div>;
}
