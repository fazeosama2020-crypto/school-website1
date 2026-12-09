// ════════════════════════════════════════════════════════════════
// 👔 متابعة الالتزام بالزي المدرسي — متابعة صباحية أثناء الطابور
//   الزي الرسمي: الثوب السعودي مع الغترة أو الشماغ
//   البيانات: school-uniform/{YYYY-MM-DD}/{ck} = { by, at, v:{ sid:{ c, n } } }  (تُخزَّن المخالفات فقط؛ غير المذكور = ملتزم)
//   يظهر لولي الأمر في بوابة الطالب وولي الأمر
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
const NODE = "school-uniform";
const NV = "#0b2545", NV2 = "#13315c", GD = "#c9a227", GDL = "#fdf8e6";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// رموز الحالة
export const UC = {
  ok: { ic: "✓", t: "ملتزم", d: "ثوب + غترة أو شماغ", c: "#15803d", b: "#dcfce7" },
  ng: { ic: "🧣", t: "بدون غترة أو شماغ", d: "حضر بالثوب دون غطاء الرأس", c: "#b45309", b: "#fef3c7" },
  nt: { ic: "👕", t: "بدون ثوب", d: "لبس غير رسمي بدل الثوب", c: "#b91c1c", b: "#fee2e2" },
  nn: { ic: "⛔", t: "مخالف كلياً", d: "بدون ثوب ولا غترة أو شماغ", c: "#7f1d1d", b: "#fecaca" },
  ex: { ic: "📋", t: "معذور", d: "عذر مقبول (طبي أو نشاط)", c: "#475569", b: "#e2e8f0" },
};
const CYCLE = ["ok", "ng", "nt", "nn", "ex"];
const VIOL = ["ng", "nt", "nn"];
const NOTES = ["شماغ أو غترة غير مناسبة", "ثوب ملوّن أو غير رسمي", "لبس رياضي", "بنطال وقميص", "حذاء غير مناسب"];
const RANGES = [["d", "اليوم"], ["w", "هذا الأسبوع"], ["m", "آخر ٣٠ يوماً"], ["y", "منذ بداية الفصل"]];
const pct = (a, b) => (b ? Math.round(1000 * a / b) / 10 : null);
const pctC = p => (p == null ? "#64748b" : p >= 95 ? "#15803d" : p >= 85 ? "#b45309" : "#b91c1c");

const CSS = `.uf{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#1e293b;display:grid;gap:12px}.uf *{box-sizing:border-box}
@keyframes ufUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes ufSh{0%{left:-40%}100%{left:130%}}@keyframes ufPop{0%{transform:scale(.92)}60%{transform:scale(1.04)}100%{transform:scale(1)}}
.uf-hero{position:relative;overflow:hidden;border-radius:22px;padding:16px 18px;color:#fff;background:linear-gradient(125deg,#071a33,${NV} 45%,${NV2});border-bottom:5px solid ${GD};box-shadow:0 16px 34px -22px rgba(11,37,69,.9)}
.uf-hero:after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.1),transparent);animation:ufSh 7s infinite}.uf-hero>*{position:relative;z-index:1}
.uf-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:14px;box-shadow:0 4px 16px rgba(15,23,42,.05);animation:ufUp .4s both}
.uf-btn{font:inherit;font-weight:900;font-size:13.5px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:${NV};padding:8px 14px;cursor:pointer}.uf-btn.p{background:${NV};border-color:${NV};color:#fff}.uf-btn.g{background:${GD};border-color:${GD};color:#fff}.uf-btn:disabled{opacity:.5}
.uf-tabs{display:flex;gap:6px;flex-wrap:wrap}.uf-tabs button{font:inherit;font-weight:900;font-size:14px;border-radius:999px;padding:7px 16px;border:1.5px solid #cbd5e1;background:#fff;color:${NV};cursor:pointer}.uf-tabs button.on{background:${NV};color:#fff;border-color:${NV};box-shadow:inset 0 -3px 0 ${GD}}
.uf-cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:7px}.uf-cls button{font:inherit;border-radius:14px;padding:8px 6px;border:1.5px solid #e2e8f0;background:#fff;cursor:pointer;display:grid;gap:2px;text-align:center}.uf-cls button b{font-size:14.5px;color:${NV}}.uf-cls button small{font-size:11px;font-weight:800}
.uf-cls button.on{border-color:${NV};background:#eef4ff;box-shadow:0 0 0 2px ${NV} inset}.uf-cls button.done{border-color:#86efac;background:#f0fdf4}
.uf-stu{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}.uf-s{font:inherit;text-align:right;display:flex;align-items:center;gap:9px;border-radius:14px;padding:9px 10px;border:1.5px solid;cursor:pointer;background:#fff;transition:background .2s,border-color .2s}.uf-s.pop{animation:ufPop .25s}
.uf-s .ic{flex:none;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-size:17px;font-weight:900;color:#fff}.uf-s b{display:block;font-size:13.5px;line-height:1.5}.uf-s small{font-size:11.5px;font-weight:800}
.uf-leg{display:flex;gap:6px;flex-wrap:wrap}.uf-leg span{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900}
.uf-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.uf-kpi{border-radius:16px;padding:10px;text-align:center;background:#fff;border:1px solid #e2e8f0;border-top:4px solid var(--c)}.uf-kpi b{display:block;font-size:24px;font-weight:900;color:var(--c)}.uf-kpi small{font-size:12px;font-weight:800;color:#475569}
.uf-t{width:100%;border-collapse:collapse;font-size:13px}.uf-t th{background:${NV};color:#fff;padding:8px 6px;border-bottom:3px solid ${GD};font-weight:800}.uf-t td{padding:7px 6px;border-bottom:1px solid #eef2f7;text-align:center}.uf-t tr:nth-child(even) td{background:#f8fafc}
.uf-bar{height:9px;background:#e2e8f0;border-radius:9px;overflow:hidden}.uf-bar i{display:block;height:100%;border-radius:9px;transition:width .8s}
.uf-sticky{position:sticky;bottom:8px;z-index:4;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:rgba(255,255,255,.96);backdrop-filter:blur(6px);border:1.5px solid ${NV};border-radius:16px;padding:8px 12px;box-shadow:0 10px 24px -14px rgba(11,37,69,.8)}
.uf-inp{font:inherit;font-size:14px;font-weight:700;border:1.5px solid #e2e8f0;border-radius:11px;padding:7px 10px}
@media(max-width:600px){.uf-stu{grid-template-columns:1fr}.uf-hero{padding:14px}}`;
const Wrap = ({ children }) => <div className="uf"><style>{CSS}</style>{children}</div>;
const Rule = () => <div style={{ display: "flex", alignItems: "center", gap: 10, background: GDL, border: `1.5px solid ${GD}`, borderRadius: 14, padding: "8px 12px" }}><span style={{ fontSize: 26 }}>👔</span><div><b style={{ color: NV }}>الزي المدرسي الرسمي:</b> <span style={{ fontWeight: 800 }}>الثوب السعودي مع الغترة أو الشماغ</span><div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>الالتزام بالزي من قواعد السلوك والمواظبة، ويُتابَع يومياً أثناء الطابور الصباحي</div></div></div>;

const rangeOf = (api, k) => { const now = new Date(), K = d => api.key(d), td = K(now); if (k === "d") return [td, td]; if (k === "w") { const s = new Date(now); s.setDate(s.getDate() - s.getDay()); return [K(s), td]; } if (k === "m") { const s = new Date(now); s.setDate(s.getDate() - 30); return [K(s), td]; } return [api.termStart || K(new Date(now.getFullYear() - (now.getMonth() < 7 ? 1 : 0), 7, 15)), td]; };
// تحليل السجلات لفترة
function analyze(D, R) {
  const stu = {}; const cls = {}; const codes = { ng: 0, nt: 0, nn: 0, ex: 0 }; let checks = 0, viol = 0; const days = new Set();
  Object.entries(R).forEach(([ck, L]) => L.forEach(s => { stu[s.sid] = { ...s, ck, chk: 0, v: [], ex: 0 }; }));
  Object.entries(obj(D)).forEach(([dk, byC]) => Object.entries(obj(byC)).forEach(([ck, rec]) => { if (!rec || !rec.at) return; days.add(dk); const L = R[ck] || []; const ab = new Set(Object.keys(obj(rec.ab))); const v = obj(rec.v); const C = cls[ck] = cls[ck] || { ck, chk: 0, viol: 0, days: 0 }; C.days++;
    L.forEach(s => { if (ab.has(s.sid)) return; const x = obj(v[s.sid]); const c = x.c || "ok"; const S = stu[s.sid]; if (c === "ex") { codes.ex++; if (S) S.ex++; return; } checks++; C.chk++; if (S) S.chk++; if (VIOL.includes(c)) { viol++; C.viol++; codes[c]++; if (S) S.v.push({ dk, c, n: x.n || "" }); } }); }));
  const list = Object.values(stu).map(s => ({ ...s, pc: s.chk ? pct(s.chk - s.v.length, s.chk) : null }));
  return { checks, viol, ok: checks - viol, pc: pct(checks - viol, checks), codes, days: days.size, cls: Object.values(cls).map(c => ({ ...c, pc: pct(c.chk - c.viol, c.chk) })), list, rep: list.filter(s => s.v.length >= 3).sort((a, b) => b.v.length - a.v.length), anyV: list.filter(s => s.v.length).sort((a, b) => b.v.length - a.v.length) };
}

// ══════════ صفحة المتابعة (الإدارة والمعلمون المناوبون) ══════════
export function UniformStaff({ api, me }) {
  const [tab, setTab] = useState("am"); const [R, setR] = useState(null); const [dk, setDk] = useState(api.key(new Date())); const [day, setDay] = useState({}); const [ck, setCk] = useState(""); const [cur, setCur] = useState({}); const [ab, setAb] = useState({}); const [pop, setPop] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [notify, setNotify] = useState(true); const [note, setNote] = useState(null);
  const [rk, setRk] = useState("w"); const [D, setD] = useState(null); const [sel, setSel] = useState(null);
  const cks = useMemo(() => (R ? Object.keys(R).filter(k => R[k].length).sort((a, b) => { const [g1, c1] = a.split("-").map(Number), [g2, c2] = b.split("-").map(Number); return g1 - g2 || c1 - c2; }) : []), [R]);
  useEffect(() => { api.roster().then(setR).catch(() => setR({})); }, []);
  const loadDay = async k => { const d = obj(await api.maGet(`${NODE}/${k}`)); setDay(d); return d; };
  useEffect(() => { loadDay(dk); setCk(""); }, [dk]);
  const openCls = async k => { setCk(k); const rec = obj(day[k]); setCur(Object.fromEntries(Object.entries(obj(rec.v)).map(([s, x]) => [s, obj(x)]))); let A = obj(rec.ab); if (!rec.at) { try { A = Object.fromEntries([...(await api.absent(dk, k))].map(s => [s, 1])); } catch { A = {}; } } setAb(A); setMsg(""); setTimeout(() => { const el = document.getElementById("uf-list"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); };
  const tap = sid => { if (ab[sid]) { setAb(a => { const n = { ...a }; delete n[sid]; return n; }); return; } const c = obj(cur[sid]).c || "ok"; const nx = CYCLE[(CYCLE.indexOf(c) + 1) % CYCLE.length]; setCur(o => { const n = { ...o }; if (nx === "ok") delete n[sid]; else n[sid] = { ...obj(o[sid]), c: nx }; return n; }); setPop(sid); setTimeout(() => setPop(""), 260); };
  const save = async () => { setBusy(true); const v = {}; Object.entries(cur).forEach(([s, x]) => { if (x.c && x.c !== "ok" && !ab[s]) v[s] = x.n ? { c: x.c, n: x.n } : { c: x.c }; }); const old = obj(obj(day[ck]).v); const rec = { by: me.name, at: Date.now(), v, ab };
    const ok = await api.maPut(`${NODE}/${dk}/${ck}`, rec); setBusy(false); if (ok === false) { setMsg("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; } setDay(d => ({ ...d, [ck]: rec }));
    let sent = 0; if (notify) { const L = R[ck] || []; Object.entries(v).forEach(([s, x]) => { if (!VIOL.includes(x.c) || obj(old[s]).c === x.c) return; const st = L.find(y => y.sid === s); try { api.push({ to: { uids: ["s_" + s] }, title: "👔 ملاحظة على الزي المدرسي", body: `${st ? st.name : ""}: ${UC[x.c].t}${x.n ? ` (${x.n})` : ""} — ${api.day(api.date(dk))} ${api.hijri(api.date(dk))}. الزي الرسمي: الثوب مع الغترة أو الشماغ`, url: "/#parent", urlS: "/#parent", tag: "uf-" + dk + s, by: me.name }); sent++; } catch {} }); }
    const nV = Object.values(v).filter(x => VIOL.includes(x.c)).length; setMsg(`✅ اعتُمدت متابعة ${api.className(ck)}: ${ar(nV)} مخالفة${sent ? ` • أُشعر ${ar(sent)} ولي أمر` : ""}`);
    const i = cks.indexOf(ck); const nx = cks.slice(i + 1).find(k => !obj(day[k]).at); if (nx) setTimeout(() => openCls(nx), 900); };
  // لوحة المتابعة
  const loadRange = async k => { setRk(k); setD(null); const [f, t] = rangeOf(api, k); try { setD(await api.range(f, t)); } catch { setD({}); } };
  useEffect(() => { if (tab !== "am") loadRange(rk); }, [tab]);
  const A = useMemo(() => (D && R ? analyze(D, R) : null), [D, R]);
  const doneN = cks.filter(k => obj(day[k]).at).length;
  const todayV = cks.reduce((s, k) => s + Object.values(obj(obj(day[k]).v)).filter(x => VIOL.includes(x.c)).length, 0);

  if (!R) return <Wrap><div className="uf-card" style={{ textAlign: "center" }}>⏳ جارٍ تحميل كشوف الفصول…</div></Wrap>;
  const hero = <div className="uf-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>👔</span><div style={{ flex: 1, minWidth: 200 }}><b style={{ fontSize: 20, display: "block" }}>متابعة الالتزام بالزي المدرسي</b><small style={{ fontWeight: 700, opacity: .9 }}>متابعة صباحية أثناء الطابور • الزي الرسمي: الثوب مع الغترة أو الشماغ • تظهر النتيجة لولي الأمر مباشرة</small></div>
    <div style={{ display: "flex", gap: 8 }}>{[["فصلاً تمت متابعته", `${ar(doneN)}/${ar(cks.length)}`], ["مخالفة اليوم", ar(todayV)]].map(([l, v]) => <div key={l} style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(201,162,39,.5)", borderRadius: 14, padding: "5px 12px", textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 900, color: "#fde68a" }}>{v}</div><div style={{ fontSize: 11, fontWeight: 800 }}>{l}</div></div>)}</div></div></div>;
  const tabs = <div className="uf-tabs">{[["am", "☀️ متابعة الطابور"], ["dash", "📊 لوحة المتابعة"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => { setTab(k); setSel(null); }}>{l}</button>)}</div>;

  if (tab === "am") { const L = (R[ck] || []).slice().sort((a, b) => a.name.localeCompare(b.name, "ar")); const nV = L.filter(s => !ab[s.sid] && VIOL.includes(obj(cur[s.sid]).c)).length, nAb = L.filter(s => ab[s.sid]).length;
    return <Wrap>{hero}{tabs}<Rule />
      <div className="uf-card" style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NV }}>📅 التاريخ:</b><input type="date" className="uf-inp" value={dk} max={api.key(new Date())} onChange={e => e.target.value && setDk(e.target.value)} /><span style={{ fontWeight: 800, color: "#475569" }}>{api.day(api.date(dk))} {api.hijri(api.date(dk))}</span><span style={{ marginInlineStart: "auto", fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>اختر الفصل، ثم اضغط على الطالب المخالف لتغيير حالته</span></div>
        <div className="uf-cls">{cks.map(k => { const r = obj(day[k]); const v = Object.values(obj(r.v)).filter(x => VIOL.includes(x.c)).length; return <button key={k} className={(ck === k ? "on " : "") + (r.at ? "done" : "")} onClick={() => openCls(k)}><b>{api.className(k)}</b><small style={{ color: r.at ? (v ? "#b45309" : "#15803d") : "#94a3b8" }}>{r.at ? (v ? `${ar(v)} مخالفة` : "✓ ملتزمون") : `${ar(R[k].length)} طالباً`}</small></button>; })}</div>
      </div>
      {ck && <div id="uf-list" className="uf-card" style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NV, fontSize: 17 }}>🏫 {api.className(ck)}</b>{obj(day[ck]).at && <span style={{ fontSize: 12, fontWeight: 800, color: "#15803d" }}>✓ رُصد بواسطة {day[ck].by} — {new Date(day[ck].at).toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" })}</span>}
          <span style={{ flex: 1 }} /><button className="uf-btn" onClick={() => setCur({})}>✓ الكل ملتزم</button></div>
        <div className="uf-leg">{CYCLE.map(k => <span key={k} style={{ background: UC[k].b, color: UC[k].c }}>{UC[k].ic} {UC[k].t}</span>)}<span style={{ background: "#f1f5f9", color: "#94a3b8" }}>🚫 غائب (لا يُحتسب)</span></div>
        <div className="uf-stu">{L.map(s => { const isAb = !!ab[s.sid]; const c = obj(cur[s.sid]).c || "ok"; const U = UC[c]; const nt = obj(cur[s.sid]).n;
          return <div key={s.sid} style={{ display: "grid", gap: 4 }}><button className={"uf-s" + (pop === s.sid ? " pop" : "")} onClick={() => tap(s.sid)} style={isAb ? { borderColor: "#e2e8f0", background: "#f8fafc", opacity: .65 } : { borderColor: c === "ok" ? "#bbf7d0" : U.c, background: c === "ok" ? "#fff" : U.b }}>
            <span className="ic" style={{ background: isAb ? "#cbd5e1" : U.c }}>{isAb ? "🚫" : U.ic}</span><span style={{ flex: 1, minWidth: 0 }}><b>{s.name}</b><small style={{ color: isAb ? "#94a3b8" : U.c }}>{isAb ? "غائب — اضغط إن كان حاضراً" : U.t}{nt ? ` • ${nt}` : ""}</small></span></button>
            {!isAb && c !== "ok" && c !== "ex" && (note === s.sid ? <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{NOTES.map(x => <button key={x} className="uf-btn" style={{ fontSize: 11, padding: "2px 8px" }} onClick={() => { setCur(o => ({ ...o, [s.sid]: { ...obj(o[s.sid]), n: x } })); setNote(null); }}>{x}</button>)}<button className="uf-btn" style={{ fontSize: 11, padding: "2px 8px" }} onClick={() => setNote(null)}>✕</button></div>
              : <button onClick={() => setNote(s.sid)} style={{ all: "unset", cursor: "pointer", fontSize: 11.5, fontWeight: 800, color: "#64748b", paddingInlineStart: 6 }}>＋ ملاحظة على المخالفة</button>)}</div>; })}</div>
        <div className="uf-sticky"><b style={{ color: NV }}>{ar(L.length - nAb - nV)} ملتزم • <span style={{ color: "#b91c1c" }}>{ar(nV)} مخالف</span> • <span style={{ color: "#94a3b8" }}>{ar(nAb)} غائب</span></b><label style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5, fontWeight: 800, color: "#475569" }}><input type="checkbox" checked={notify} onChange={e => setNotify(e.target.checked)} />إشعار ولي الأمر بالمخالفة</label><span style={{ flex: 1, fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>{msg}</span><button className="uf-btn p" disabled={busy} onClick={save}>{busy ? "⏳" : "✅ اعتماد متابعة الفصل"}</button></div>
      </div>}
    </Wrap>; }

  // ═ لوحة المتابعة
  if (sel) { const s = A && A.list.find(x => x.sid === sel); return <Wrap>{hero}{tabs}{s && <div className="uf-card"><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><button className="uf-btn" onClick={() => setSel(null)}>→ رجوع</button><b style={{ color: NV, fontSize: 17, flex: 1 }}>{s.name} — {api.className(s.ck)}</b><span style={{ fontWeight: 900, color: pctC(s.pc) }}>الالتزام {s.pc == null ? "—" : ar(s.pc) + "٪"}</span></div>
    <table className="uf-t" style={{ marginTop: 10 }}><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>المخالفة</th><th>ملاحظة</th></tr></thead><tbody>{s.v.sort((a, b) => b.dk.localeCompare(a.dk)).map((x, i) => <tr key={i}><td>{ar(i + 1)}</td><td>{api.day(api.date(x.dk))} {api.hijri(api.date(x.dk))}</td><td style={{ color: UC[x.c].c, fontWeight: 900 }}>{UC[x.c].ic} {UC[x.c].t}</td><td>{x.n || "—"}</td></tr>)}</tbody></table>
    <div style={{ marginTop: 8, fontSize: 13, fontWeight: 800, color: "#475569" }}>أيام المتابعة: {ar(s.chk)} • المخالفات: {ar(s.v.length)} • أيام العذر: {ar(s.ex)}</div></div>}</Wrap>; }
  return <Wrap>{hero}{tabs}
    <div className="uf-card" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ color: NV }}>📅 الفترة:</b>{RANGES.map(([k, l]) => <button key={k} className={"uf-btn" + (rk === k ? " p" : "")} style={{ padding: "5px 12px" }} onClick={() => loadRange(k)}>{l}</button>)}<span style={{ flex: 1 }} />{A && <button className="uf-btn g" onClick={() => api.print(reportHTML(api, A, RANGES.find(x => x[0] === rk)[1], rangeOf(api, rk)))}>🖨️ طباعة تقرير الزي المدرسي</button>}</div>
    {!A ? <div className="uf-card" style={{ textAlign: "center" }}>⏳ جارٍ التحليل…</div> : !A.days ? <div className="uf-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد متابعات في هذه الفترة بعد — ابدأ من «☀️ متابعة الطابور».</div> : <>
      <div className="uf-kpis">{[[A.pc == null ? "—" : ar(A.pc) + "٪", "نسبة الالتزام", pctC(A.pc)], [ar(A.days), "يوم متابعة", NV], [ar(A.viol), "مخالفة", "#b91c1c"], [ar(A.codes.ng), "بدون غترة أو شماغ", UC.ng.c], [ar(A.codes.nt + A.codes.nn), "بدون ثوب", UC.nt.c], [ar(A.rep.length), "متكرر (٣ فأكثر)", "#7f1d1d"]].map(([v, l, c]) => <div key={l} className="uf-kpi" style={{ "--c": c }}><b>{v}</b><small>{l}</small></div>)}</div>
      <div className="uf-card" style={{ padding: 0, overflow: "auto" }}><div style={{ padding: "10px 12px", fontWeight: 900, color: NV }}>🏫 الالتزام حسب الفصول</div><table className="uf-t" style={{ minWidth: 520 }}><thead><tr><th>الفصل</th><th>أيام المتابعة</th><th>المخالفات</th><th style={{ width: "38%" }}>نسبة الالتزام</th></tr></thead><tbody>{A.cls.sort((a, b) => (a.pc ?? 101) - (b.pc ?? 101)).map(c => <tr key={c.ck}><td style={{ fontWeight: 900, color: NV }}>{api.className(c.ck)}</td><td>{ar(c.days)}</td><td style={{ color: c.viol ? "#b91c1c" : "#15803d", fontWeight: 900 }}>{ar(c.viol)}</td><td><div style={{ display: "flex", gap: 6, alignItems: "center" }}><div className="uf-bar" style={{ flex: 1 }}><i style={{ width: (c.pc || 0) + "%", background: pctC(c.pc) }} /></div><b style={{ color: pctC(c.pc), minWidth: 44 }}>{c.pc == null ? "—" : ar(c.pc) + "٪"}</b></div></td></tr>)}</tbody></table></div>
      <div className="uf-card" style={{ padding: 0, overflow: "auto" }}><div style={{ padding: "10px 12px", fontWeight: 900, color: NV }}>⚠️ الطلاب المخالفون ({ar(A.anyV.length)}) — اضغط لعرض السجل</div>{A.anyV.length ? <table className="uf-t" style={{ minWidth: 560 }}><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>المخالفات</th><th>آخر مخالفة</th><th>الإجراء المقترح</th></tr></thead><tbody>{A.anyV.map((s, i) => { const last = s.v.slice().sort((a, b) => b.dk.localeCompare(a.dk))[0]; return <tr key={s.sid} style={{ cursor: "pointer" }} onClick={() => setSel(s.sid)}><td>{ar(i + 1)}</td><td style={{ textAlign: "right", fontWeight: 900, color: NV }}>{s.name}</td><td>{api.className(s.ck)}</td><td style={{ fontWeight: 900, color: s.v.length >= 3 ? "#7f1d1d" : "#b45309" }}>{ar(s.v.length)}</td><td style={{ fontSize: 12 }}>{api.hijri(api.date(last.dk))} • {UC[last.c].t}</td><td style={{ fontSize: 12, fontWeight: 800 }}>{s.v.length >= 5 ? "استدعاء ولي الأمر وتعهد" : s.v.length >= 3 ? "إشعار ولي الأمر وتنبيه كتابي" : "تنبيه شفهي"}</td></tr>; })}</tbody></table> : <div style={{ padding: 16, textAlign: "center", fontWeight: 800, color: "#15803d" }}>🌟 لا توجد مخالفات في هذه الفترة</div>}</div>
    </>}
  </Wrap>;
}

function reportHTML(api, A, lbl, [f, t]) {
  const rows = A.anyV.map((s, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right;font-weight:800">${esc(s.name)}</td><td>${esc(api.className(s.ck))}</td><td>${ar(s.v.filter(x => x.c === "ng").length)}</td><td>${ar(s.v.filter(x => x.c !== "ng").length)}</td><td style="font-weight:900">${ar(s.v.length)}</td><td>${s.v.length >= 5 ? "استدعاء ولي الأمر وتعهد" : s.v.length >= 3 ? "إشعار ولي الأمر وتنبيه كتابي" : "تنبيه شفهي"}</td></tr>`).join("");
  const cls = A.cls.map(c => `<tr><td style="font-weight:800">${esc(api.className(c.ck))}</td><td>${ar(c.days)}</td><td>${ar(c.chk)}</td><td>${ar(c.viol)}</td><td style="font-weight:900;color:${pctC(c.pc)}">${c.pc == null ? "—" : ar(c.pc) + "٪"}</td></tr>`).join("");
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير الالتزام بالزي المدرسي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Tajawal,Arial;font-size:12px;color:#1e293b;margin:0}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid ${NV};padding-bottom:6px;font-weight:800;color:${NV};line-height:1.8}.hd img{height:58px}.hd .l{text-align:left}
h1{background:linear-gradient(110deg,${NV2},${NV});color:#fff;border-radius:10px;padding:9px;text-align:center;font-size:18px;margin:10px 0 4px;border-bottom:4px solid ${GD}}.sub{text-align:center;font-weight:800;color:#475569;margin-bottom:8px}
.k{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}.k div{border:1.3px solid ${GD};background:${GDL};border-radius:9px;padding:6px;text-align:center;font-weight:800}.k b{display:block;font-size:18px;color:${NV}}
h3{color:${NV};border-right:5px solid ${GD};padding-right:8px;margin:12px 0 6px}table{width:100%;border-collapse:collapse}th{background:${NV};color:#fff;padding:6px;border-bottom:2px solid ${GD}}td{border:1px solid #dbe3ee;padding:5px;text-align:center}tr:nth-child(even) td{background:#f8fafc}
.rule{border:1.3px dashed ${GD};border-radius:9px;padding:6px 10px;font-weight:800;margin-bottom:8px;background:#fffdf5}.sg{display:flex;justify-content:space-around;margin-top:30px;font-weight:800}</style></head><body>
<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>إدارة التعليم بمحافظة جدة<br>${esc(api.school)}</div><div>${api.moeLogo ? `<img src="${api.moeLogo}">` : ""}</div><div class="l">الفترة: ${esc(lbl)}<br>من ${esc(api.hijri(api.date(f)))}<br>إلى ${esc(api.hijri(api.date(t)))}</div></div>
<h1>👔 تقرير متابعة الالتزام بالزي المدرسي</h1><div class="sub">متابعة صباحية أثناء الطابور</div>
<div class="rule">الزي المدرسي الرسمي: الثوب السعودي مع الغترة أو الشماغ — وفق قواعد السلوك والمواظبة.</div>
<div class="k"><div><b>${A.pc == null ? "—" : ar(A.pc) + "٪"}</b>نسبة الالتزام</div><div><b>${ar(A.days)}</b>يوم متابعة</div><div><b>${ar(A.viol)}</b>مخالفة</div><div><b>${ar(A.codes.ng)}</b>بدون غترة/شماغ</div><div><b>${ar(A.codes.nt + A.codes.nn)}</b>بدون ثوب</div></div>
<h3>الالتزام حسب الفصول</h3><table><tr><th>الفصل</th><th>أيام المتابعة</th><th>مرات الرصد</th><th>المخالفات</th><th>نسبة الالتزام</th></tr>${cls}</table>
<h3>الطلاب المخالفون والإجراء المقترح</h3>${rows ? `<table><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>بدون غترة/شماغ</th><th>بدون ثوب</th><th>الإجمالي</th><th>الإجراء</th></tr>${rows}</table>` : `<div style="text-align:center;font-weight:800;color:#15803d;padding:10px">لا توجد مخالفات في هذه الفترة</div>`}
<div class="sg"><span>وكيل شؤون الطلاب ..............</span><span>الموجه الطلابي ..............</span><span>مدير المدرسة ..............</span></div><script>setTimeout(()=>print(),800)<\/script></body></html>`;
}

// ══════════ بوابة ولي الأمر ══════════
export function UniformGuardian({ api, me }) {
  const [D, setD] = useState(null);
  useEffect(() => { const t = new Date(), f = new Date(); f.setDate(f.getDate() - 150); api.range(api.key(f), api.key(t)).then(setD).catch(() => setD({})); }, []);
  if (!D) return <Wrap><div className="uf-card" style={{ textAlign: "center" }}>⏳</div></Wrap>;
  const rows = []; Object.entries(obj(D)).forEach(([dk, byC]) => { const rec = obj(obj(byC)[me.ck]); if (!rec.at) return; if (obj(rec.ab)[me.sid]) return; const x = obj(obj(rec.v)[me.sid]); rows.push({ dk, c: x.c || "ok", n: x.n || "" }); });
  rows.sort((a, b) => b.dk.localeCompare(a.dk)); const chk = rows.filter(r => r.c !== "ex"); const v = chk.filter(r => VIOL.includes(r.c)); const p = pct(chk.length - v.length, chk.length); const td = api.key(new Date()); const today = rows.find(r => r.dk === td);
  return <Wrap>
    <div className="uf-hero"><div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 40 }}>👔</span><div style={{ flex: 1, minWidth: 180 }}><b style={{ fontSize: 19, display: "block" }}>الالتزام بالزي المدرسي</b><small style={{ fontWeight: 700, opacity: .9 }}>متابعة يومية أثناء الطابور الصباحي — {me.name}</small></div><div style={{ textAlign: "center", background: "rgba(255,255,255,.1)", border: "1px solid rgba(201,162,39,.5)", borderRadius: 16, padding: "6px 14px" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#fde68a" }}>{p == null ? "—" : ar(p) + "٪"}</div><div style={{ fontSize: 11.5, fontWeight: 800 }}>نسبة الالتزام</div></div></div></div>
    <Rule />
    {today && <div className="uf-card" style={{ display: "flex", gap: 10, alignItems: "center", background: UC[today.c].b, borderColor: UC[today.c].c }}><span style={{ width: 44, height: 44, borderRadius: 14, background: UC[today.c].c, color: "#fff", display: "grid", placeItems: "center", fontSize: 22, fontWeight: 900 }}>{UC[today.c].ic}</span><div><b style={{ color: UC[today.c].c, fontSize: 16 }}>اليوم: {UC[today.c].t}</b><div style={{ fontWeight: 700, fontSize: 13 }}>{today.c === "ok" ? "شكراً لحرصكم على حضور ابنكم بالزي الرسمي 🌟" : `${UC[today.c].d}${today.n ? ` — ${today.n}` : ""}. نأمل التعاون في الالتزام بالزي الرسمي.`}</div></div></div>}
    <div className="uf-kpis">{[[ar(chk.length), "يوم متابعة", NV], [ar(chk.length - v.length), "ملتزم", "#15803d"], [ar(v.length), "مخالفة", "#b91c1c"]].map(([x, l, c]) => <div key={l} className="uf-kpi" style={{ "--c": c }}><b>{x}</b><small>{l}</small></div>)}</div>
    <div className="uf-card" style={{ padding: 0, overflow: "auto" }}><div style={{ padding: "10px 12px", fontWeight: 900, color: NV }}>📅 سجل المتابعة</div>{rows.length ? <table className="uf-t"><thead><tr><th>اليوم والتاريخ</th><th>الحالة</th></tr></thead><tbody>{rows.slice(0, 60).map(r => <tr key={r.dk}><td>{api.day(api.date(r.dk))} {api.hijri(api.date(r.dk))}</td><td style={{ color: UC[r.c].c, fontWeight: 900 }}>{UC[r.c].ic} {UC[r.c].t}{r.n ? <small style={{ display: "block", fontWeight: 700, color: "#64748b" }}>{r.n}</small> : null}</td></tr>)}</tbody></table> : <div style={{ padding: 16, textAlign: "center", fontWeight: 800, color: "#64748b" }}>لم تُسجَّل متابعة للزي بعد.</div>}</div>
  </Wrap>;
}
export async function uniformTodayViol(api, me) { try { const rec = obj(await api.maGet(`${NODE}/${api.key(new Date())}/${me.ck}`)); return VIOL.includes(obj(obj(rec.v)[me.sid]).c); } catch { return false; } }
