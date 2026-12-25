// ══════════════════════════════════════════════════════════════════
// 📲 متابعة رصد الحضور في «مدرستي» — كل حصة
// • المعلم: يرى حصصه اليوم من الجدول (مع الانتظار)، يفتح مدرستي، ثم يضغط «✅ رصدت» بلمسة
// • الإدارة: لوحة يومية (معلم × حصة) + من لم يرصد + تذكير (إشعار/واتساب) + تقرير أسبوعي للطباعة
// التخزين: school-rasd/{YYYY-MM-DD}/{ck}_{p} = { t: المعلم، at، by: "t"|"a"، err?، off? }
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-rasd", CFG = "school-rasd-cfg";
export const MDR_URL = "https://schools.madrasati.sa";
const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []);
const nn = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const same = (a, b) => { const x = nn(a), y = nn(b); if (!x || !y) return false; if (x === y) return true; const p = x.split(" "), q = y.split(" "); return p[0] === q[0] && p[p.length - 1] === q[q.length - 1]; };
const toMin = t => { const [h, m] = String(t || "").split(":").map(Number); return isNaN(h) ? null : h * 60 + (m || 0); };
const hm = t => ar(String(t || "").replace(/^0/, ""));
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const dkOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addD = (dk, n) => { const d = new Date(dk + "T12:00:00"); d.setDate(d.getDate() + n); return dkOf(d); };
const PER = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const done = r => !!(r && r.at && !r.off);
// ═══ 📥 قراءة بيانات مدرستي (من إضافة «راصد مدرستي» أو لصق الجدول) ═══
const IMP = "school-rasd-imp";
const ORD = { "الاولى": 1, "الأولى": 1, "الثانيه": 2, "الثانية": 2, "الثالثه": 3, "الثالثة": 3, "الرابعه": 4, "الرابعة": 4, "الخامسه": 5, "الخامسة": 5, "السادسه": 6, "السادسة": 6, "السابعه": 7, "السابعة": 7, "الثامنه": 8, "الثامنة": 8 };
const enD = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const perOf = v => { const t = nn(enD(v)); const m = t.match(/(?:^|حصه|الحصه|ح)\s*(\d)(?!\d)/) || t.match(/^(\d)$/); if (m) return +m[1] - 1; for (const k in ORD) if (t.includes(nn(k))) return ORD[k] - 1; return null; };
const GR = { "الاول": 1, "الأول": 1, "الثاني": 2, "الثالث": 3 };
const ckOf = v => { const t = nn(enD(v)); let m = t.match(/(\d)\s*[\/\-–]\s*(\d{1,2})/); if (m) return `${m[1]}-${+m[2]}`; for (const k in GR) if (t.includes(nn(k)) && /متوسط/.test(t)) { const n = t.replace(/.*متوسط\S*/, "").match(/(\d{1,2})/) || t.match(/(\d{1,2})\s*$/); if (n) return `${GR[k]}-${+n[1]}`; } return null; };
const stVal = v => { const t = nn(v); if (!t) return null; if (/لم|غير|ناقص|✗|✘|×|^لا$|^0$|0%/.test(t)) return false; if (/تم|مرصود|مكتمل|رصد|نعم|✓|✔|مكتمله|100%/.test(t)) return true; const m = enD(t).match(/(\d+)\s*%/); if (m) return +m[1] >= 100; return null; };
export function parsePaste(txt) { return String(txt || "").split(/\r?\n/).map(l => l.split("\t").map(c => c.trim())).filter(r => r.some(Boolean)); }
function guessCols(rows, names) { const H = rows[0] || []; const n = Math.max(...rows.map(r => r.length)); const body = rows.slice(1, 60); const sc = (f) => Array.from({ length: n }, (_, c) => body.filter(r => f(r[c] || "")).length);
  const best = (arrS, hdr) => { let i = -1, v = 0; arrS.forEach((x, c) => { const h = nn(H[c] || ""); const s2 = x + (hdr && hdr.test(h) ? 5 : 0); if (s2 > v) { v = s2; i = c; } }); return v >= 2 ? i : -1; };
  return { t: best(sc(v => names.some(m => same(m, v))), /معلم|المعلم|الاسم/), c: best(sc(v => !!ckOf(v)), /فصل|الصف|الشعبه/), p: best(sc(v => perOf(v) != null && String(v).length < 14), /حصه|الحصه/), s: best(sc(v => stVal(v) != null), /حال|رصد|الحضور|الاكتمال|نسبه/) }; }


// حصص يوم معيّن: [{ck,p,si,ti,t,sub,abs,s,a,b}]
export async function rsDay(api, dk, T0) {
  const T = T0 || await api.tt(); const date = new Date(dk + "T12:00:00"); const di = api.dayIdx(T, date); if (di < 0 || !T || !T.C) return { T, di, slots: [], times: [] };
  const [times, log] = await Promise.all([api.times(dk), api.log(dk)]); const L = obj(log); const slots = [];
  Object.keys(T.C).forEach(ck => { const G = T.C[ck]; const row = (G && G[di]) || []; for (let p = 0; p < (T.P || row.length); p++) { const c = row[p]; if (!c) continue; const [si, ti] = c; if (ti == null || ti < 0) continue;
    const v = L[`${di}_${p}_${ck}`]; let t = api.clean(T.T[ti]), sub = false, abs = false; if (v && v.st === "sub" && v.sub != null) { t = api.clean(T.T[v.sub]); sub = true; } else if (v && v.st === "absent") abs = true;
    const tm = arr(times)[p] || []; slots.push({ ck, p, si, ti, t, sub, abs, s: (T.S && T.S[si]) || "", a: tm[0], b: tm[1] }); } });
  return { T, di, slots, times: arr(times) };
}
const stOf = (x, R, dk, grace) => { const r = R[`${x.ck}_${x.p}`]; if (done(r)) return r.err ? "err" : "ok"; if (x.abs) return "abs"; const today = dk === dkOf(new Date()); if (!today) return dk < dkOf(new Date()) ? "miss" : "soon";
  const n = nowMin(), a = toMin(x.a), b = toMin(x.b); if (a == null) return "soon"; if (n < a) return "soon"; if (n < (b == null ? a + 45 : b) + grace) return "now"; return "miss"; };
const ST = { ok: ["✔", "#15803d", "#dcfce7", "رُصد"], err: ["⚠️", "#b45309", "#fef3c7", "تعطّلت المنصة"], now: ["⏳", "#1d4ed8", "#dbeafe", "الآن"], miss: ["✘", "#b91c1c", "#fee2e2", "لم يُرصد"], soon: ["·", "#94a3b8", "#f8fafc", "قادمة"], abs: ["—", "#64748b", "#f1f5f9", "المعلم غائب"] };
const CSS = `.rs{direction:rtl;font-family:'Tajawal','Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif;color:#0f172a}.rs *{box-sizing:border-box}
.rs-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px;box-shadow:0 10px 26px -22px #0b2d4a}.rs-h{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-weight:900;font-size:15.5px;color:#0b2d4a;margin-bottom:8px}
.rs-hero{background:linear-gradient(135deg,#0b2d4a,#13466f 60%,#1d5a8a);color:#fff;border-radius:20px;padding:14px 16px;box-shadow:inset 0 -4px 0 #c9a227}.rs-hero h2{margin:0;font-size:19px;font-weight:900}.rs-hero p{margin:4px 0 0;font-size:13px;font-weight:700;color:#cbd5e1}
.rs-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:10px}.rs-kp>div{background:rgba(255,255,255,.1);border-radius:14px;padding:8px;text-align:center}.rs-kp b{display:block;font-size:22px;font-weight:900}.rs-kp small{font-size:11.5px;font-weight:800;color:#cbd5e1}
.rs-b{font-family:inherit;font-weight:900;font-size:13px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2d4a;padding:7px 12px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:5px}.rs-b.g{background:#0b2d4a;color:#fde68a;border-color:#0b2d4a}.rs-b.ok{background:#15803d;color:#fff;border-color:#15803d}.rs-b.w{background:#16a34a;color:#fff;border-color:#16a34a}.rs-b:disabled{opacity:.5;cursor:default}
.rs-in{font-family:inherit;font-weight:800;border:1.5px solid #e2e8f0;border-radius:12px;padding:6px 10px;background:#f8fafc}
.rs-grid{width:100%;border-collapse:separate;border-spacing:0;font-size:12.5px;min-width:640px}.rs-grid th{background:#0b2d4a;color:#fff;font-weight:900;padding:7px 4px;position:sticky;top:0}.rs-grid td{border-bottom:1px solid #eef2f7;border-left:1px solid #eef2f7;padding:3px;text-align:center}.rs-grid td.n{text-align:right;font-weight:900;white-space:nowrap;padding:4px 8px}
.rs-c{border-radius:9px;padding:4px 2px;font-weight:900;cursor:pointer;line-height:1.25;border:0;width:100%;font-family:inherit;font-size:11.5px}.rs-c small{display:block;font-size:10px;font-weight:800;opacity:.85}
.rs-row{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:center;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px;background:#fff}.rs-row .t{text-align:center;font-weight:900;color:#0b2d4a;font-size:13px;line-height:1.3}.rs-row .t small{display:block;color:#94a3b8;font-size:11px}
.rs-row.now{border-color:#2563eb;box-shadow:0 0 0 3px #bfdbfe;animation:rsP 1.6s infinite}@keyframes rsP{50%{box-shadow:0 0 0 6px #dbeafe}}.rs-row.ok{background:#f0fdf4;border-color:#bbf7d0}.rs-row.miss{background:#fef2f2;border-color:#fecaca}
.rs-pill{font-size:11.5px;font-weight:900;border-radius:99px;padding:2px 10px}
@media(max-width:560px){.rs-row{grid-template-columns:52px 1fr}.rs-row .x{grid-column:1/-1}}`;

// ════════ المعلم ════════
export function MdrRasdMine({ api, me }) {
  const dk = dkOf(new Date()); const [D, setD] = useState(null); const [R, setR] = useState({}); const [wk, setWk] = useState(null); const [, tick] = useState(0); const [grace, setGrace] = useState(10);
  const reload = async () => { const [d, r, c] = await Promise.all([rsDay(api, dk), api.maGet(`${NODE}/${dk}`), api.maGet(CFG)]); setD(d); setR(obj(r)); setGrace(+obj(c).grace || 10);
    // أسبوعي: آخر ٧ أيام
    const ks = Array.from({ length: 7 }, (_, i) => addD(dk, -i)); const rs = await Promise.all(ks.map(k => Promise.all([rsDay(api, k, d.T), api.maGet(`${NODE}/${k}`)]))); let tot = 0, ok = 0;
    rs.forEach(([x, rr], i) => { if (ks[i] === dk) return; x.slots.filter(s => same(s.t, me.name) && !s.abs).forEach(s => { tot++; if (done(obj(rr)[`${s.ck}_${s.p}`])) ok++; }); }); setWk({ tot, ok }); };
  useEffect(() => { reload(); const iv = setInterval(() => tick(t => t + 1), 30000); return () => clearInterval(iv); }, []);
  if (!D) return <div className="rs" style={{ textAlign: "center", padding: 30, fontWeight: 800, color: "#94a3b8" }}><style>{CSS}</style>⏳ جارٍ تحميل حصصك…</div>;
  const mine = D.slots.filter(s => same(s.t, me.name)).sort((a, b) => a.p - b.p);
  const mark = async (s, err, off) => { const k = `${s.ck}_${s.p}`; const v = off ? { t: s.t, off: 1, at: Date.now(), by: "t" } : { t: s.t, at: Date.now(), by: "t", ...(err ? { err: 1 } : {}) }; setR(r => ({ ...r, [k]: v })); await api.fbPatch({ [`${NODE}/${dk}/${k}`]: v }); };
  const okN = mine.filter(s => done(R[`${s.ck}_${s.p}`])).length; const missN = mine.filter(s => stOf(s, R, dk, grace) === "miss").length;
  return <div className="rs" style={{ display: "grid", gap: 10, maxWidth: 760, margin: "0 auto" }}><style>{CSS}</style>
    <div className="rs-hero"><h2>📲 رصد الحضور في منصة «مدرستي»</h2><p>سجّل حضور الطلاب وغيابهم في مدرستي في بداية كل حصة، ثم اضغط «✅ رصدت» هنا لتبقى متابعتك مكتملة.</p>
      <div className="rs-kp"><div><b>{ar(mine.length)}</b><small>حصصي اليوم</small></div><div><b style={{ color: "#86efac" }}>{ar(okN)}</b><small>رُصدت</small></div><div><b style={{ color: missN ? "#fca5a5" : "#fff" }}>{ar(missN)}</b><small>فاتني رصدها</small></div><div><b style={{ color: "#fde68a" }}>{wk && wk.tot ? `${ar(Math.round(wk.ok / wk.tot * 100))}٪` : "—"}</b><small>التزامي (٧ أيام)</small></div></div></div>
    <a className="rs-b g" href={MDR_URL} target="_blank" rel="noreferrer" style={{ justifyContent: "center", fontSize: 15, padding: "12px" }}>🔗 فتح منصة مدرستي للرصد</a>
    {D.di < 0 ? <div className="rs-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>🌙 لا يوجد دوام اليوم</div> : !mine.length ? <div className="rs-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد لك حصص في جدول اليوم</div>
      : mine.map(s => { const k = `${s.ck}_${s.p}`; const r = R[k]; const st = stOf(s, R, dk, grace);
        return <div key={k} className={`rs-row ${st}`}><div className="t">الحصة<br />{PER[s.p] || ar(s.p + 1)}<small>{s.a ? `${hm(s.a)} – ${hm(s.b)}` : ""}</small></div>
          <div style={{ minWidth: 0 }}><b style={{ fontSize: 15, color: "#0b2d4a" }}>{api.className(s.ck)}</b> <span style={{ color: "#64748b", fontWeight: 800, fontSize: 13 }}>• {s.s}</span>{s.sub && <span className="rs-pill" style={{ background: "#ede9fe", color: "#5b21b6", marginInlineStart: 6 }}>انتظار</span>}
            <div style={{ fontSize: 12.5, fontWeight: 800, color: ST[st][1], marginTop: 2 }}>{ST[st][0]} {st === "ok" ? `رُصدت الساعة ${ar(new Date(r.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }))}` : st === "now" ? "الحصة الآن — ارصد الحضور في مدرستي" : st === "miss" ? "انتهت الحصة ولم يُسجَّل الرصد — ارصد الآن" : ST[st][3]}</div></div>
          <div className="x" style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>{done(r) ? <button className="rs-b" onClick={() => mark(s, 0, 1)}>↩️ تراجع</button>
            : <><button className="rs-b ok" disabled={st === "soon"} onClick={() => mark(s)}>✅ رصدت</button><button className="rs-b" disabled={st === "soon"} title="المنصة لا تعمل" onClick={() => mark(s, 1)}>⚠️ تعطّلت</button></>}</div></div>; })}
    <div className="rs-card" style={{ fontSize: 13, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}><b style={{ color: "#0b2d4a" }}>📌 خطوات الرصد في مدرستي:</b> ادخل مدرستي ← المقرر/الفصل ← سجل الحضور والغياب للحصة ← حدّد الغائب والمتأخر ← حفظ. الرصد في <b>بداية الحصة</b>، وإذا تعطّلت المنصة اضغط «⚠️ تعطّلت» وأكمل الرصد فور عودتها.</div>
  </div>;
}



// تحويل صفوف جدول مدرستي إلى رصد الحصص
export function impBuild(D, dk, rows, map, names) { const P = {}; let ok = 0, no = 0; const miss = []; const tl = {};
  rows.slice(1).forEach(r => { const t = map.t >= 0 ? r[map.t] : ""; const ck = map.c >= 0 ? ckOf(r[map.c]) : null; const p = map.p >= 0 ? perOf(r[map.p]) : null; const v = map.s >= 0 ? stVal(r[map.s]) : true; if (v == null) return;
    if (p != null) { const s = D.slots.find(x => x.p === p && ((ck && x.ck === ck) || (!ck && t && same(x.t, t)))); if (!s) { miss.push(r.filter(Boolean).slice(0, 4).join(" | ")); return; } P[`${NODE}/${dk}/${s.ck}_${s.p}`] = v ? { t: s.t, at: Date.now(), by: "m" } : { t: s.t, off: 1, at: Date.now(), by: "m" }; v ? ok++ : no++; }
    else if (t) { const nm = names.find(x => same(x, t)) || t; const o = (tl[nm] = tl[nm] || { t: nm, ok: 0, tot: 0 }); o.tot++; if (v) o.ok++; } });
  Object.values(tl).forEach(o => { P[`${NODE}/${dk}/_m/${nn(o.t).replace(/[.#$\[\]\/ ]/g, "_")}`] = { ...o, at: Date.now() }; });
  return { P, ok, no, miss, tl: Object.values(tl) }; }
// تطبيق تلقائي لكل ما وصل من الإضافة ولم يُطبَّق (عند فتح لوحة الإدارة)
export async function impAuto(api, dk, D) { const v = obj(await api.maGet(`${IMP}/${dk}`)); const names = [...new Set(D.slots.map(s => s.t))]; let n = 0, ok = 0, no = 0; const P = {};
  for (const [id, x] of Object.entries(v)) { if (!x || x.applied) continue; const rows = arr(x.tables).flatMap(t => arr(t.rows).map(r => arr(r))); if (rows.length < 2) continue; const m = guessCols(rows, names);
    if (!((m.t >= 0 || m.c >= 0) && m.s >= 0)) continue; const r = impBuild(D, dk, rows, m, names); if (!Object.keys(r.P).length) continue; Object.assign(P, r.P); ok += r.ok; no += r.no; n++;
    P[`${IMP}/${dk}/${id}`] = { at: x.at, page: x.page, applied: Date.now(), rows: rows.length, auto: 1 }; }
  if (n) await api.fbPatch(P); return { n, ok, no }; }
function ImpTab({ api, dk, D, R, setR, flash }) {
  const [L, setL] = useState(null); const [sel, setSel] = useState(""); const [paste, setPaste] = useState(""); const [map, setMap] = useState(null); const [res, setRes] = useState(null);
  useEffect(() => { (async () => { const v = obj(await api.maGet(`${IMP}/${dk}`)); setL(Object.entries(v).map(([id, x]) => ({ id, ...obj(x) })).sort((a, b) => (b.at || 0) - (a.at || 0))); })(); }, [dk]);
  const names = useMemo(() => [...new Set((D ? D.slots : []).map(s => s.t))], [D]);
  const src = sel === "paste" ? [{ rows: parsePaste(paste) }] : sel ? arr(obj((L || []).find(x => x.id === sel.split(":")[0])).tables).filter((_, i) => sel.split(":")[1] === "*" || String(i) === sel.split(":")[1]) : [];
  const rows = src.flatMap(t => arr(t.rows).map(r => arr(r)));
  useEffect(() => { setMap(rows.length ? guessCols(rows, names) : null); setRes(null); }, [sel, paste.length, names.length]);
  const n = Math.max(0, ...rows.map(r => r.length)); const H = rows[0] || [];
  const apply = async () => { if (!map || (map.c < 0 && map.t < 0)) { flash("⚠️ حدّد عمود المعلم أو الفصل على الأقل"); return; } const { P, ok, no, miss, tl } = impBuild(D, dk, rows, map, names);
    if (!Object.keys(P).length) { flash("⚠️ لم أطابق أي صف — راجع اختيار الأعمدة"); setRes({ ok, no, miss }); return; }
    await api.fbPatch(P); const nR = { ...R }; Object.entries(P).forEach(([k, v]) => { const kk = k.split("/").pop(); if (!k.includes("/_m/")) nR[kk] = v; else nR._m = { ...obj(nR._m), [kk]: v }; }); setR(nR);
    if (sel && sel !== "paste") { const id = sel.split(":")[0]; const x = (L || []).find(z => z.id === id); await api.maPut(`${IMP}/${dk}/${id}`, { at: x && x.at, page: x && x.page, applied: Date.now(), rows: rows.length }); setL(l => l.map(z => z.id === id ? { ...z, applied: Date.now(), tables: [] } : z)); }
    setRes({ ok, no, miss, tl }); flash(`✅ طُبّقت بيانات مدرستي: ${ar(ok)} مرصودة • ${ar(no)} غير مرصودة${tl.length ? ` • ${ar(tl.length)} معلماً (إجمالي)` : ""}`); };
  const Sel = ({ k, l }) => <label style={{ fontWeight: 900, fontSize: 12.5 }}>{l}<select className="rs-in" style={{ display: "block", minWidth: 150 }} value={map ? map[k] : -1} onChange={e => setMap(m => ({ ...m, [k]: +e.target.value }))}><option value={-1}>— لا يوجد —</option>{Array.from({ length: n }, (_, c) => <option key={c} value={c}>{`عمود ${ar(c + 1)}${H[c] ? `: ${String(H[c]).slice(0, 24)}` : ""}`}</option>)}</select></label>;
  return <div className="rs-card" style={{ display: "grid", gap: 10 }}><div className="rs-h">📥 بيانات مدرستي — مطابقة الرصد الفعلي</div>
    <div style={{ fontSize: 13, fontWeight: 700, color: "#475569", lineHeight: 1.9 }}>طريقتان: (١) من حاسوبك افتح تقرير متابعة الرصد في مدرستي واضغط زر <b>«📤 موقع المدرسة»</b> من إضافة «راصد مدرستي» ← يظهر هنا تلقائياً. (٢) أو حدّد الجدول في مدرستي وانسخه (Ctrl+A ثم Ctrl+C) والصقه في المربع أدناه.</div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{L == null ? <span style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</span> : !L.length ? <span style={{ color: "#94a3b8", fontWeight: 800, fontSize: 12.5 }}>لا توجد بيانات مرسلة من الإضافة لهذا اليوم</span> : L.map(x => <React.Fragment key={x.id}>{arr(x.tables).length ? arr(x.tables).map((t, i) => <button key={i} className={`rs-b ${sel === `${x.id}:${i}` ? "g" : ""}`} onClick={() => setSel(`${x.id}:${i}`)}>📄 {String(x.page || "مدرستي").slice(0, 26)} — جدول {ar(i + 1)} ({ar(arr(t.rows).length)} صف) • {new Date(x.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</button>) : <span className="rs-pill" style={{ background: "#dcfce7", color: "#166534" }}>✔ طُبّق: {String(x.page || "").slice(0, 26)}</span>}</React.Fragment>)}
      <button className={`rs-b ${sel === "paste" ? "g" : ""}`} onClick={() => setSel("paste")}>📋 لصق جدول</button></div>
    {sel === "paste" && <textarea className="rs-in" rows={6} placeholder="الصق هنا الجدول المنسوخ من مدرستي…" value={paste} onChange={e => setPaste(e.target.value)} style={{ width: "100%", fontFamily: "inherit" }} />}
    {rows.length > 1 && map && <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><Sel k="t" l="عمود المعلم" /><Sel k="c" l="عمود الفصل" /><Sel k="p" l="عمود الحصة" /><Sel k="s" l="عمود حالة الرصد" /></div>
      <div style={{ overflowX: "auto" }}><table className="rs-grid" style={{ minWidth: 0 }}><thead><tr><th>المعلم</th><th>الفصل</th><th>الحصة</th><th>الحالة</th></tr></thead><tbody>{rows.slice(1, 7).map((r, i) => { const v = map.s >= 0 ? stVal(r[map.s]) : null; const ck = map.c >= 0 ? ckOf(r[map.c]) : null; const p = map.p >= 0 ? perOf(r[map.p]) : null;
        return <tr key={i}><td>{map.t >= 0 ? r[map.t] : "—"}</td><td>{ck ? api.className(ck) : map.c >= 0 ? <span style={{ color: "#b91c1c" }}>{r[map.c]} ؟</span> : "—"}</td><td>{p != null ? `ح${ar(p + 1)}` : map.p >= 0 ? <span style={{ color: "#b91c1c" }}>{r[map.p]} ؟</span> : "—"}</td><td style={{ color: v ? "#15803d" : v === false ? "#b91c1c" : "#94a3b8", fontWeight: 900 }}>{v ? "✔ مرصود" : v === false ? "✘ غير مرصود" : map.s >= 0 ? r[map.s] : "—"}</td></tr>; })}</tbody></table></div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><button className="rs-b g" onClick={apply}>✅ تطبيق على خريطة الرصد ({ar(rows.length - 1)} صفاً)</button><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>بيانات مدرستي تتقدّم على تأكيد المعلم، وتظهر في الخريطة بعلامة «مدرستي».</span></div></>}
    {res && <div style={{ fontSize: 13, fontWeight: 800 }}><span style={{ color: "#15803d" }}>✔ {ar(res.ok)} مرصودة</span> • <span style={{ color: "#b91c1c" }}>✘ {ar(res.no)} غير مرصودة</span>{res.miss.length > 0 && <details style={{ marginTop: 4 }}><summary style={{ cursor: "pointer", color: "#b45309" }}>⚠️ {ar(res.miss.length)} صفاً لم أطابقها مع الجدول</summary><div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.8 }}>{res.miss.slice(0, 30).map((m, i) => <div key={i}>• {m}</div>)}</div></details>}
      {res.tl && res.tl.length > 0 && <div style={{ marginTop: 6, display: "grid", gap: 4 }}>{res.tl.map(o => <div key={o.t}>{o.t}: <b style={{ color: o.ok === o.tot ? "#15803d" : "#b91c1c" }}>{ar(o.ok)}/{ar(o.tot)}</b></div>)}</div>}</div>}
  </div>;
}

// ════════ الإدارة ════════
export function MdrRasdAdmin({ api }) {
  const [dk, setDk] = useState(dkOf(new Date())); const [D, setD] = useState(null); const [R, setR] = useState({}); const [cfg, setCfg] = useState({ grace: 10 }); const [tab, setTab] = useState("day"); const [W, setW] = useState(null); const [msg, setMsg] = useState(""); const [, tick] = useState(0);
  const load = async k => { setD(null); const [d, c] = await Promise.all([rsDay(api, k), api.maGet(CFG)]); let a = { n: 0 }; if (d.di >= 0) { try { a = await impAuto(api, k, d); } catch {} } const r = await api.maGet(`${NODE}/${k}`); setD(d); setR(obj(r)); setCfg({ grace: 10, ...obj(c) }); if (a.n) flash(`📥 وصلت بيانات من مدرستي وطُبّقت تلقائياً: ${ar(a.ok)} حصة مرصودة • ${ar(a.no)} غير مرصودة`); };
  useEffect(() => { load(dk); }, [dk]); useEffect(() => { if (!D || D.di < 0 || dk !== dkOf(new Date())) return; const iv = setInterval(async () => { try { const a = await impAuto(api, dk, D); if (a.n) { setR(obj(await api.maGet(`${NODE}/${dk}`))); flash(`📥 وصلت بيانات جديدة من مدرستي: ${ar(a.ok)} مرصودة • ${ar(a.no)} غير مرصودة`); } } catch {} }, 90000); return () => clearInterval(iv); }, [D, dk]); useEffect(() => { const iv = setInterval(() => tick(t => t + 1), 30000); return () => clearInterval(iv); }, []);
  const flash = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const grace = +cfg.grace || 10;
  const byT = useMemo(() => { const m = {}; (D ? D.slots : []).forEach(s => { (m[s.t] = m[s.t] || []).push(s); }); return Object.entries(m).sort((a, b) => a[0].localeCompare(b[0], "ar")); }, [D]);
  const P = D ? Math.max(0, ...D.slots.map(s => s.p + 1)) : 0;
  const all = D ? D.slots.filter(s => !s.abs) : []; const due = all.filter(s => { const st = stOf(s, R, dk, grace); return st !== "soon" && st !== "now"; }); const okN = due.filter(s => done(R[`${s.ck}_${s.p}`])).length;
  const miss = all.filter(s => stOf(s, R, dk, grace) === "miss"); const missT = [...new Set(miss.map(s => s.t))];
  const pct = due.length ? Math.round(okN / due.length * 100) : 0; const full = byT.filter(([t, L]) => { const d = L.filter(s => !s.abs && !["soon", "now"].includes(stOf(s, R, dk, grace))); return d.length && d.every(s => done(R[`${s.ck}_${s.p}`])); }).length;
  const toggle = async s => { const k = `${s.ck}_${s.p}`; const v = done(R[k]) ? { t: s.t, off: 1, at: Date.now(), by: "a" } : { t: s.t, at: Date.now(), by: "a" }; setR(r => ({ ...r, [k]: v })); await api.fbPatch({ [`${NODE}/${dk}/${k}`]: v }); };
  const origin = (() => { try { return location.origin; } catch { return ""; } })(); const link = `${origin}/#teacher:rasd`;
  const remindTxt = t => { const L = miss.filter(s => s.t === t); return `السلام عليكم أ/ ${t}\nنأمل رصد حضور الطلاب وغيابهم في منصة مدرستي للحصص التالية اليوم:\n${L.map(s => `• الحصة ${PER[s.p] || s.p + 1} — ${api.className(s.ck)} (${s.s})`).join("\n")}\nثم تأكيد الرصد من الرابط: ${link}\nشاكرين تعاونكم — إدارة المدرسة`; };
  const pushAll = async () => { if (!missT.length) return; const r = await api.push({ to: { names: missT }, title: "📲 تذكير: رصد الحضور في مدرستي", body: "لديك حصص لم يُسجَّل رصد حضورها اليوم — نأمل الرصد في منصة مدرستي ثم التأكيد", url: "/#teacher:rasd", tag: "rasd-" + dk }); flash(r && r.ok ? `🔔 أُرسل التذكير إلى ${ar(missT.length)} معلماً` : "⚠️ تعذّر إرسال الإشعار — استعمل واتساب"); };
  const pushOne = async t => { const r = await api.push({ to: { names: [t] }, title: "📲 تذكير: رصد الحضور في مدرستي", body: remindTxt(t).split("\n").slice(1, 4).join(" "), url: "/#teacher:rasd", tag: "rasd-" + dk }); flash(r && r.ok ? `🔔 أُرسل التذكير إلى ${t}` : "⚠️ تعذّر الإشعار — استعمل واتساب"); };
  const loadWeek = async () => { setW("…"); const d0 = new Date(dk + "T12:00:00"); const back = d0.getDay(); const ks = Array.from({ length: 5 }, (_, i) => addD(dk, -back + i)).filter(k => k <= dkOf(new Date()));
    const T = D && D.T; const rs = await Promise.all(ks.map(k => Promise.all([rsDay(api, k, T), api.maGet(`${NODE}/${k}`)]))); const m = {};
    rs.forEach(([x, rr], i) => x.slots.filter(s => !s.abs).forEach(s => { const st = stOf(s, obj(rr), ks[i], grace); if (st === "soon" || st === "now") return; const o = (m[s.t] = m[s.t] || { t: s.t, tot: 0, ok: 0, err: 0, d: {} }); o.tot++; const r = obj(rr)[`${s.ck}_${s.p}`]; if (done(r)) { o.ok++; if (r.err) o.err++; } o.d[ks[i]] = o.d[ks[i]] || [0, 0]; o.d[ks[i]][0]++; if (done(r)) o.d[ks[i]][1]++; }));
    setW({ ks, L: Object.values(m).sort((a, b) => a.ok / a.tot - b.ok / b.tot || a.t.localeCompare(b.t, "ar")) }); };
  useEffect(() => { if (tab === "week" && D) loadWeek(); }, [tab, D]);
  const dayName = k => { try { return new Date(k + "T12:00:00").toLocaleDateString("ar-SA-u-ca-islamic-umalqura", { weekday: "long", day: "numeric", month: "long" }); } catch { return k; } };
  const printWeek = () => { if (!W || W === "…") return; const tot = W.L.reduce((a, x) => a + x.tot, 0), ok = W.L.reduce((a, x) => a + x.ok, 0);
    const h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير متابعة رصد الحضور في مدرستي</title><style>@page{size:A4;margin:12mm}body{font-family:Tajawal,'Segoe UI',Tahoma,sans-serif;direction:rtl;color:#0f172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #0b2d4a;padding-bottom:6px;margin-bottom:10px;font-weight:800;font-size:12.5px;color:#334155}.hd img{height:58px}.hd .l{text-align:left}h2{text-align:center;color:#0b2d4a;margin:6px 0}p.s{text-align:center;color:#64748b;font-weight:700;margin:0 0 10px}
      table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:#0b2d4a;color:#fff;padding:6px;font-weight:900}td{border:1px solid #d6dee8;padding:5px;text-align:center;font-weight:700}td.n{text-align:right;font-weight:900}.k{display:flex;gap:8px;justify-content:center;margin:8px 0 12px}.k span{border:1.5px solid #e2e8f0;border-radius:12px;padding:6px 14px;font-weight:900}
      .sg{display:flex;justify-content:space-between;margin-top:26px;font-weight:900}</style></head><body>
      <div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>الإدارة العامة للتعليم بمحافظة جدة<br>${api.school || ""}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">الفصل الدراسي الأول ١٤٤٨هـ</div></div>
      <h2>تقرير متابعة رصد حضور الطلاب في منصة «مدرستي»</h2><p class="s">الأسبوع: ${dayName(W.ks[0])} — ${dayName(W.ks[W.ks.length - 1])}</p>
      <div class="k"><span>الحصص المنقضية: ${ar(tot)}</span><span>المرصودة: ${ar(ok)}</span><span>نسبة الالتزام: ${ar(tot ? Math.round(ok / tot * 100) : 0)}٪</span></div>
      <table><thead><tr><th>م</th><th>المعلم</th>${W.ks.map(k => `<th>${dayName(k).split("،")[0]}</th>`).join("")}<th>المرصود / الحصص</th><th>النسبة</th></tr></thead><tbody>
      ${W.L.map((x, i) => `<tr><td>${ar(i + 1)}</td><td class="n">${x.t}</td>${W.ks.map(k => { const v = x.d[k]; return `<td>${v ? `${ar(v[1])}/${ar(v[0])}` : "—"}</td>`; }).join("")}<td>${ar(x.ok)} / ${ar(x.tot)}</td><td style="color:${x.ok / x.tot >= .95 ? "#15803d" : x.ok / x.tot >= .8 ? "#b45309" : "#b91c1c"};font-weight:900">${ar(Math.round(x.ok / x.tot * 100))}٪</td></tr>`).join("")}</tbody></table>
      <div class="sg"><span>وكيل الشؤون التعليمية: ................................</span><span>مدير المدرسة: ${api.principal || "................................"}</span></div></body></html>`; api.print(h); };
  if (!D) return <div className="rs" style={{ textAlign: "center", padding: 30, fontWeight: 800, color: "#94a3b8" }}><style>{CSS}</style>⏳ جارٍ تحميل الجدول ورصد اليوم…</div>;
  return <div className="rs" style={{ display: "grid", gap: 12 }}><style>{CSS}</style>
    <div className="rs-hero"><h2>📲 متابعة رصد الحضور في منصة «مدرستي»</h2><p>كل معلم يرصد حضور الطلاب وغيابهم في بداية كل حصة، ويؤكد الرصد بلمسة من رابطه — وتتابع الإدارة الاكتمال لحظياً من الجدول المدرسي.</p>
      <div className="rs-kp"><div><b>{ar(due.length)}</b><small>حصص انتهت/بدأت</small></div><div><b style={{ color: "#86efac" }}>{ar(okN)}</b><small>رُصدت</small></div><div><b style={{ color: "#fde68a" }}>{ar(pct)}٪</b><small>نسبة الاكتمال</small></div><div><b style={{ color: miss.length ? "#fca5a5" : "#fff" }}>{ar(miss.length)}</b><small>لم تُرصد ({ar(missT.length)} معلماً)</small></div><div><b>{ar(full)}</b><small>معلمون مكتملون</small></div></div></div>
    <div className="rs-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <input type="date" className="rs-in" value={dk} onChange={e => e.target.value && setDk(e.target.value)} /><button className="rs-b" onClick={() => setDk(dkOf(new Date()))}>اليوم</button><button className="rs-b" onClick={() => setDk(addD(dk, -1))}>→ السابق</button><button className="rs-b" onClick={() => setDk(addD(dk, 1))}>التالي ←</button>
      <span style={{ flex: 1 }} />{[["day", "📋 اليوم"], ["imp", "📥 بيانات مدرستي"], ["week", "📊 التقرير الأسبوعي"], ["link", "🔗 رابط المعلمين"]].map(([k, t]) => <button key={k} className={`rs-b ${tab === k ? "g" : ""}`} onClick={() => setTab(k)}>{t}</button>)}
      <a className="rs-b" href={MDR_URL} target="_blank" rel="noreferrer">🔗 مدرستي</a></div>
    {msg && <div className="rs-card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", fontWeight: 900, color: "#166534" }}>{msg}</div>}
    {D.di < 0 && <div className="rs-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>🌙 لا يوجد دوام في هذا اليوم حسب الجدول</div>}
    {tab === "day" && D.di >= 0 && <>
      {missT.length > 0 && <div className="rs-card" style={{ borderColor: "#fecaca" }}><div className="rs-h" style={{ color: "#b91c1c" }}>⚠️ لم يُرصد الحضور ({ar(miss.length)} حصة — {ar(missT.length)} معلماً)<span style={{ flex: 1 }} /><button className="rs-b g" onClick={pushAll}>🔔 تذكير الجميع بإشعار</button></div>
        <div style={{ display: "grid", gap: 6 }}>{missT.map(t => { const L = miss.filter(s => s.t === t); return <div key={t} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", background: "#fef2f2", borderRadius: 12, padding: "6px 10px" }}><b style={{ flex: "1 1 200px" }}>{t} <small style={{ color: "#991b1b", fontWeight: 800 }}>— {L.map(s => `ح${ar(s.p + 1)} ${api.className(s.ck)}`).join(" • ")}</small></b><button className="rs-b" onClick={() => pushOne(t)}>🔔 إشعار</button><a className="rs-b w" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(remindTxt(t))}`}>🟢 واتساب</a></div>; })}</div></div>}
      <div className="rs-card"><div className="rs-h">📋 خريطة الرصد — {dayName(dk)}<span style={{ flex: 1 }} /><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>اضغط أي خانة لتأكيد الرصد يدوياً بعد التحقق من مدرستي</span></div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>{Object.entries(ST).map(([k, [i, c, b, l]]) => <span key={k} className="rs-pill" style={{ background: b, color: c, border: `1px solid ${c}33` }}>{i} {l}</span>)}</div>
        <div style={{ overflowX: "auto" }}><table className="rs-grid"><thead><tr><th style={{ textAlign: "right" }}>المعلم</th>{Array.from({ length: P }, (_, p) => <th key={p}>ح{ar(p + 1)}<br /><small style={{ fontWeight: 700, opacity: .8 }}>{D.times[p] ? hm(D.times[p][0]) : ""}</small></th>)}<th>الاكتمال</th>{Object.keys(obj(R._m)).length > 0 && <th>مدرستي</th>}</tr></thead>
          <tbody>{byT.map(([t, L]) => { const d = L.filter(s => !s.abs && !["soon", "now"].includes(stOf(s, R, dk, grace))); const ok = d.filter(s => done(R[`${s.ck}_${s.p}`])).length;
            return <tr key={t}><td className="n">{t}</td>{Array.from({ length: P }, (_, p) => { const s = L.find(x => x.p === p); if (!s) return <td key={p} />; const st = stOf(s, R, dk, grace); const [i, c, b] = ST[st];
              return <td key={p}><button className="rs-c" style={{ background: b, color: c }} title={`${api.className(s.ck)} — ${s.s}`} onClick={() => toggle(s)}>{i} {api.className(s.ck)}<small>{st === "ok" || st === "err" ? new Date(R[`${s.ck}_${s.p}`].at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }).replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]) + (R[`${s.ck}_${s.p}`].by === "a" ? " إدارة" : R[`${s.ck}_${s.p}`].by === "m" ? " مدرستي" : "") : s.sub ? "انتظار" : ""}</small></button></td>; })}
              <td style={{ fontWeight: 900, color: !d.length ? "#94a3b8" : ok === d.length ? "#15803d" : "#b91c1c" }}>{d.length ? `${ar(ok)}/${ar(d.length)}` : "—"}</td>{Object.keys(obj(R._m)).length > 0 && (() => { const m = Object.values(obj(R._m)).find(x => same(x.t, t)); return <td style={{ fontWeight: 900, color: !m ? "#94a3b8" : m.ok === m.tot ? "#15803d" : "#b91c1c" }}>{m ? `${ar(m.ok)}/${ar(m.tot)}` : "—"}</td>; })()}</tr>; })}</tbody></table></div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8, fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>تُعدّ الحصة «لم تُرصد» بعد نهايتها بـ<input type="number" min="0" max="45" className="rs-in" style={{ width: 64 }} value={grace} onChange={async e => { const v = { ...cfg, grace: Math.max(0, Math.min(45, +e.target.value || 0)) }; setCfg(v); await api.maPut(CFG, v); }} />دقيقة.</div></div></>}
    {tab === "imp" && D.di >= 0 && <ImpTab api={api} dk={dk} D={D} R={R} setR={setR} flash={flash} />}
    {tab === "week" && <div className="rs-card"><div className="rs-h">📊 التزام المعلمين بالرصد — الأسبوع<span style={{ flex: 1 }} /><button className="rs-b g" disabled={!W || W === "…"} onClick={printWeek}>🖨️ طباعة التقرير / PDF</button></div>
      {!W || W === "…" ? <div style={{ fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ الحساب…</div> : <div style={{ display: "grid", gap: 5 }}>{W.L.map(x => { const p = Math.round(x.ok / x.tot * 100); const c = p >= 95 ? "#15803d" : p >= 80 ? "#b45309" : "#b91c1c";
        return <div key={x.t} style={{ display: "grid", gridTemplateColumns: "minmax(140px,1.2fr) 2fr 70px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.t}</span><div style={{ height: 14, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${p}%`, background: c, borderRadius: 99 }} /></div><b style={{ color: c, textAlign: "center" }}>{ar(p)}٪ <small style={{ color: "#94a3b8" }}>{ar(x.ok)}/{ar(x.tot)}</small></b></div>; })}</div>}</div>}
    {tab === "link" && <div className="rs-card"><div className="rs-h">🔗 رابط المعلمين المباشر</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><code style={{ direction: "ltr", background: "#f1f5f9", borderRadius: 10, padding: "7px 12px", fontWeight: 800 }}>{link}</code><button className="rs-b" onClick={() => { try { navigator.clipboard.writeText(link); flash("✅ نُسخ الرابط"); } catch {} }}>📋 نسخ</button>
        <a className="rs-b w" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`الزملاء الأفاضل، حرصاً على الالتزام برصد حضور الطلاب وغيابهم في منصة مدرستي في بداية كل حصة:\n١) ارصد الحضور في مدرستي: ${MDR_URL}\n٢) أكّد الرصد بلمسة من رابطك (يظهر جدولك اليوم تلقائياً):\n${link}\nشاكرين تعاونكم — إدارة المدرسة`)}`}>🟢 إرسال للمعلمين عبر واتساب</a></div>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#475569", marginTop: 10, lineHeight: 1.9 }}>يدخل المعلم برقم هويته فتظهر حصصه اليوم من الجدول (ومنها حصص الانتظار)، وفي كل حصة زر «✅ رصدت» وزر «⚠️ تعطّلت المنصة». وتظهر له أيضاً في بوابة المعلم أيقونة «📲 رصد مدرستي».</div></div>}
  </div>;
}
