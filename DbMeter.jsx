// 📊 استهلاك قاعدة البيانات (التحميل من Firebase) — من عدّاد داخل الموقع في كل جهاز
import React, { useEffect, useState } from "react";
const ar = n => String(n ?? "").replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const fmt = b => b >= 1e9 ? `${ar((b / 1e9).toFixed(2))} جيجا` : b >= 1e6 ? `${ar((b / 1e6).toFixed(1))} ميجا` : `${ar(Math.round(b / 1e3))} كيلو`;
const dko = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function DbMeter({ maGet }) {
  const [dk, setDk] = useState(dko(new Date())); const [D, setD] = useState(null);
  const load = async () => { setD(null); const v = await maGet(`school-dl-meter/${dk}`); setD(v && typeof v === "object" ? v : {}); };
  useEffect(() => { load(); }, [dk]);
  const C = Object.values(D || {}).filter(x => x && x.m); const M = {}; C.forEach(c => Object.entries(c.m).forEach(([k, v]) => { M[k] = (M[k] || 0) + (+v || 0); }));
  const L = Object.entries(M).sort((a, b) => b[1] - a[1]); const tot = L.reduce((a, [, v]) => a + v, 0); const mx = Math.max(1, ...L.map(x => x[1]));
  const pg = {}; C.forEach(c => { const t = Object.values(c.m).reduce((a, v) => a + (+v || 0), 0); pg[c.pg || "/"] = (pg[c.pg || "/"] || 0) + t; });
  const box = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 14, marginBottom: 12 };
  return <div dir="rtl" style={{ fontFamily: "Tajawal,'Noto Kufi Arabic',Tahoma,sans-serif", maxWidth: 1000, margin: "0 auto" }}>
    <div style={{ ...box, background: "linear-gradient(135deg,#0b2d4a,#13466f)", color: "#fff", boxShadow: "inset 0 -5px 0 #c9a227" }}><h2 style={{ margin: 0 }}>📊 استهلاك قاعدة البيانات (التحميل)</h2>
      <p style={{ margin: "6px 0 0", color: "#cbd5e1", fontWeight: 700, fontSize: 13 }}>الحد المجاني في Firebase: ١٠ جيجا في الشهر (≈ ٣٣٠ ميجا يومياً). يُحسب من الأجهزة التي فتحت الموقع بعد هذا التحديث، ويُرفع كل ٥ دقائق.</p>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}><input type="date" value={dk} onChange={e => setDk(e.target.value)} style={{ borderRadius: 10, border: 0, padding: "6px 10px", fontFamily: "inherit", fontWeight: 800, color: "#0b2d4a", background: "#fff" }} /><button onClick={load} style={{ borderRadius: 10, border: 0, padding: "7px 12px", fontFamily: "inherit", fontWeight: 900, background: "#c9a227", color: "#0b2d4a", cursor: "pointer" }}>🔄 تحديث</button>
        <b style={{ fontSize: 22, marginInlineStart: 10, color: tot > 330e6 ? "#fca5a5" : "#86efac" }}>{fmt(tot)}</b><span style={{ color: "#cbd5e1", fontWeight: 800 }}>اليوم • {ar(C.length)} جهازاً</span></div></div>
    {!D ? <div style={box}>⏳</div> : !L.length ? <div style={box}>لا توجد قياسات لهذا اليوم بعد — تظهر بعد دقائق من فتح الموقع بالنسخة الجديدة.</div> : <>
      <div style={box}><h3 style={{ margin: "0 0 10px", color: "#0b2d4a" }}>🗂️ أكثر الأقسام تحميلاً</h3>{L.slice(0, 30).map(([k, v]) => <div key={k} style={{ display: "grid", gridTemplateColumns: "minmax(140px,260px) 1fr 110px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800, marginBottom: 5 }}><code style={{ direction: "ltr", textAlign: "right", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{k}</code><div style={{ height: 14, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${v / mx * 100}%`, background: v / tot > .2 ? "#dc2626" : v / tot > .05 ? "#f59e0b" : "#0b2d4a" }} /></div><span style={{ textAlign: "left" }}>{fmt(v)} <small style={{ color: "#94a3b8" }}>{ar(Math.round(v / tot * 100))}٪</small></span></div>)}</div>
      <div style={box}><h3 style={{ margin: "0 0 10px", color: "#0b2d4a" }}>📄 حسب آخر صفحة مفتوحة في كل جهاز</h3>{Object.entries(pg).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([k, v]) => <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 800, padding: "4px 0", borderBottom: "1px solid #f1f5f9" }}><code style={{ direction: "ltr" }}>{k}</code><span>{fmt(v)}</span></div>)}</div></>}
  </div>;
}
