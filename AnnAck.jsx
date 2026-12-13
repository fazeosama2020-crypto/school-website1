// ════════════════════════════════════════════════════════════════
// ✍️ الإقرار الإلكتروني على الإعلانات — يوقّع ولي الأمر في آخر الإعلان بعد إدخال هوية الطالب
//   الإعلان: ann.ack = 1 ، ann.ackTxt = نص الإقرار
//   التواقيع: school-ann-ack/{annId}/{sid} = { n, ck, gn, rel, sig, at }
//   يظهر للإدارة: من وقّع ومن لم يوقّع لكل فصل • ولولي الأمر: تنبيه في حسابه حتى يوقّع
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
export const ACK_NODE = "school-ann-ack";
export const ACK_DEF = "أقرّ أنا ولي أمر الطالب بأنني اطلعت على ما ورد في هذا الإعلان وفهمت مضمونه، وألتزم بمتابعة ابني وتنفيذ ما يتطلبه، وأتحمّل مسؤولية التقصير في ذلك.";
const NV = "#0b2545", GD = "#c9a227";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (api, at) => { try { const d = new Date(at); return `${api.hijri(d)} — ${d.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}`; } catch { return ""; } };
const RELS = ["الأب", "الأم", "الأخ", "ولي الأمر"];
const CSS = `.aak{direction:rtl;font-family:Tajawal,Cairo,inherit;color:#0f172a}.aak *{box-sizing:border-box}
.aak-box{border-radius:22px;overflow:hidden;border:2px solid ${GD};background:#fff;box-shadow:0 18px 36px -22px rgba(11,37,69,.8);margin:14px 0}
.aak-hd{background:linear-gradient(135deg,${NV},#1e4b8f);color:#fff;padding:14px 16px;display:flex;gap:12px;align-items:center}
.aak-hd .i{width:50px;height:50px;border-radius:15px;background:linear-gradient(135deg,#fde68a,${GD});display:grid;place-items:center;font-size:26px;flex:none}
.aak-bd{padding:14px 16px;display:grid;gap:12px}
.aak-txt{background:#fdf8e6;border:1.5px solid #ecd27a;border-radius:14px;padding:10px 12px;font-weight:800;line-height:2;font-size:14.5px;color:#1e293b}
.aak-in{width:100%;border:2px solid #cbd5e1;border-radius:13px;padding:11px 12px;font-family:inherit;font-size:17px;font-weight:800;outline:none;letter-spacing:1px;background:#fff;color:#0f172a}.aak-in:focus{border-color:${GD}}
.aak-btn{border:none;border-radius:13px;padding:11px 18px;font-family:inherit;font-weight:900;font-size:15px;cursor:pointer;background:linear-gradient(135deg,#fde68a,${GD});color:${NV}}
.aak-btn.sec{background:#fff;border:1.5px solid #cbd5e1;color:${NV}}.aak-btn:disabled{opacity:.55;cursor:default}
.aak-stu{display:flex;gap:10px;align-items:center;background:#ecfdf5;border:1.5px solid #86efac;border-radius:14px;padding:10px 12px}
.aak-stu .av{width:44px;height:44px;border-radius:13px;background:#15803d;color:#fff;display:grid;place-items:center;font-weight:900;font-size:19px;flex:none}
.aak-sig{border:2px dashed #94a3b8;border-radius:14px;min-height:96px;display:grid;place-items:center;cursor:pointer;background:#f8fafc;font-weight:900;color:#475569}
.aak-sig img{max-height:90px;max-width:100%}
.aak-ok{background:linear-gradient(135deg,#ecfdf5,#fff);border:2px solid #22c55e;border-radius:16px;padding:12px 14px;display:grid;gap:6px}
.aak-mgr{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-top:1.5px solid #e2e8f0;padding-top:10px;flex-wrap:wrap}
.aak-mgr b{color:${NV}}.aak-mgr img{height:62px}
.aak-err{color:#b91c1c;font-weight:900;font-size:14px}
.aak-ov{position:fixed;inset:0;z-index:9600;background:rgba(8,20,40,.6);display:flex;align-items:center;justify-content:center;padding:10px}
.aak-md{background:#fff;border-radius:22px;width:min(900px,100%);max-height:94vh;overflow:auto}
.aak-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.aak-kp div{border-radius:14px;padding:10px;text-align:center;background:#f8fafc;border:1px solid #e2e8f0;border-top:4px solid var(--c)}.aak-kp b{display:block;font-size:24px;color:var(--c)}.aak-kp span{font-weight:800;font-size:12px;color:#475569}
.aak-cl{border:1px solid #e2e8f0;border-radius:14px;padding:10px;display:grid;gap:6px}
.aak-bar{height:8px;border-radius:9px;background:#eef2f7;overflow:hidden}.aak-bar i{display:block;height:100%;background:linear-gradient(90deg,#16a34a,#22c55e)}
.aak-ch{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:800;margin:2px}
@keyframes aakP{0%,100%{box-shadow:0 0 0 0 rgba(201,162,39,.6)}50%{box-shadow:0 0 0 9px rgba(201,162,39,0)}}`;

function MgrSig({ api }) {
  const [s, setS] = useState(null); useEffect(() => { api.mgrSig().then(v => setS(v || "")).catch(() => setS("")); }, []);
  return <div className="aak-mgr"><div style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>{api.school}</div>
    <div style={{ textAlign: "center" }}><b>مدير المدرسة</b><div style={{ fontWeight: 800, fontSize: 14 }}>{api.principal}</div>{s ? <img src={s} alt="التوقيع" /> : <div style={{ height: 30 }} />}</div></div>;
}

// صندوق الإقرار في آخر الإعلان (me اختياري: من حساب ولي الأمر يُعرف الطالب مباشرة)
export function AnnAckBox({ api, ann, me }) {
  const [nid, setNid] = useState(""); const [st, setSt] = useState(me ? { sid: String(me.sid), name: me.name, ck: me.ck } : null);
  const [rec, setRec] = useState(undefined); const [gn, setGn] = useState(""); const [rel, setRel] = useState("الأب"); const [sig, setSig] = useState(""); const [ok, setOk] = useState(false);
  const [pad, setPad] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const P = api.SigPad;
  useEffect(() => { if (!st) { setRec(undefined); return; } setRec(undefined); api.maGet(`${ACK_NODE}/${ann.id}/${st.sid}`).then(v => setRec(v && v.at ? v : null)).catch(() => setRec(null)); }, [st && st.sid]);
  const find = async () => { setErr(""); const n = String(nid).replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/\D/g, ""); if (n.length !== 10) { setErr("أدخل رقم هوية الطالب كاملاً (١٠ أرقام)"); return; } setBusy(true); const s = await api.findNid(n).catch(() => null); setBusy(false); if (!s) { setErr("لم يُعثر على الطالب — تأكد من رقم الهوية أو راجع المدرسة"); return; } setSt({ sid: String(s.sid), name: s.name, ck: s.ck }); };
  const save = async () => { setErr(""); if (!gn.trim()) { setErr("اكتب اسم ولي الأمر"); return; } if (!ok) { setErr("ضع علامة الموافقة على الإقرار"); return; } if (!sig) { setErr("وقّع في خانة التوقيع"); return; }
    setBusy(true); const v = { n: st.name, ck: st.ck, gn: gn.trim(), rel, sig, at: Date.now() }; const r = await api.maPut(`${ACK_NODE}/${ann.id}/${st.sid}`, v); setBusy(false);
    if (!r) { setErr("تعذّر الحفظ — تحقق من الاتصال وأعد المحاولة"); return; } setRec(v); };
  return <div className="aak"><style>{CSS}</style><div className="aak-box" style={rec === null && st ? { animation: "aakP 1.8s infinite" } : null}>
    <div className="aak-hd"><span className="i">✍️</span><div style={{ flex: 1 }}><b style={{ fontSize: 18, color: "#fff" }}>إقرار ولي الأمر بالاطلاع</b><div style={{ fontSize: 13, fontWeight: 700, color: "#cbd5e1" }}>إقرار إلكتروني موثّق — يصل للمدرسة فور التوقيع</div></div></div>
    <div className="aak-bd">
      <div className="aak-txt">{ann.ackTxt || ACK_DEF}</div>
      {!st && <><label style={{ fontWeight: 900, color: NV }}>🪪 رقم هوية الطالب</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><input className="aak-in" style={{ flex: 1, minWidth: 200 }} inputMode="numeric" maxLength={10} value={nid} placeholder="١٠ أرقام" onChange={e => setNid(e.target.value)} onKeyDown={e => e.key === "Enter" && find()} /><button className="aak-btn" disabled={busy} onClick={find}>{busy ? "⏳" : "عرض الطالب"}</button></div></>}
      {st && <div className="aak-stu"><span className="av">{String(st.name || "؟").trim()[0]}</span><div style={{ flex: 1 }}><b style={{ fontSize: 16, color: "#14532d" }}>{st.name}</b><div style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>{st.ck ? api.className(st.ck) : ""}</div></div>{!me && rec !== undefined && !rec && <button className="aak-btn sec" style={{ padding: "6px 10px", fontSize: 13 }} onClick={() => { setSt(null); setNid(""); }}>تغيير</button>}</div>}
      {st && rec === undefined && <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>⏳</div>}
      {st && rec && <div className="aak-ok"><b style={{ color: "#15803d", fontSize: 17 }}>✅ تم توقيع الإقرار — شكراً لكم</b><div style={{ fontWeight: 800, fontSize: 13.5, color: "#334155" }}>الموقّع: {rec.gn} ({rec.rel}) • {fmt(api, rec.at)}</div>{rec.sig && <img src={rec.sig} alt="" style={{ maxHeight: 70, justifySelf: "start", background: "#fff", borderRadius: 8 }} />}</div>}
      {st && rec === null && <>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}><input className="aak-in" style={{ fontSize: 15, letterSpacing: 0 }} value={gn} onChange={e => setGn(e.target.value)} placeholder="اسم ولي الأمر" /><select className="aak-in" style={{ fontSize: 15, letterSpacing: 0, width: "auto" }} value={rel} onChange={e => setRel(e.target.value)}>{RELS.map(r => <option key={r}>{r}</option>)}</select></div>
        <div className="aak-sig" onClick={() => setPad(true)}>{sig ? <img src={sig} alt="" /> : <span>✍️ اضغط هنا للتوقيع</span>}</div>
        <label style={{ display: "flex", gap: 8, alignItems: "flex-start", fontWeight: 800, fontSize: 14, cursor: "pointer", lineHeight: 1.8 }}><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} style={{ width: 20, height: 20, marginTop: 4 }} />اطلعت على الإعلان والمرفق كاملاً، وأوافق على ما ورد في الإقرار.</label>
        <button className="aak-btn" style={{ fontSize: 17, padding: 13 }} disabled={busy} onClick={save}>{busy ? "⏳ جارٍ الإرسال…" : "✍️ توقيع وإرسال الإقرار"}</button></>}
      {err && <div className="aak-err">⚠️ {err}</div>}
      <MgrSig api={api} />
    </div></div>
    {pad && P && <P title="توقيع ولي الأمر" onCancel={() => setPad(false)} onDone={d => { setSig(d); setPad(false); }} />}
  </div>;
}

// لافتة في حساب ولي الأمر: الإعلانات التي تنتظر توقيعه
export function AnnAckGuardian({ api, me, anns, onOpen }) {
  const L = useMemo(() => (anns || []).filter(a => a && a.ack), [anns]); const [S, setS] = useState(null); const [open, setOpen] = useState(null);
  useEffect(() => { if (!L.length) return; Promise.all(L.map(a => api.maGet(`${ACK_NODE}/${a.id}/${me.sid}`).catch(() => null))).then(R => setS(Object.fromEntries(L.map((a, i) => [a.id, R[i] && R[i].at ? R[i] : null])))); }, [L.length, me.sid]);
  if (!L.length || !S) return null; const pend = L.filter(a => !S[a.id]); if (!pend.length) return null;
  return <div className="aak" style={{ margin: "10px 0" }}><style>{CSS}</style>
    <div style={{ borderRadius: 20, padding: "14px 16px", color: "#fff", background: "linear-gradient(120deg,#0b2545,#1e4b8f 60%,#a16207)", animation: "aakP 1.8s infinite", display: "grid", gap: 10 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}><span style={{ width: 54, height: 54, borderRadius: 16, background: "linear-gradient(135deg,#fde68a,#c9a227)", display: "grid", placeItems: "center", fontSize: 28, flex: "none" }}>✍️</span>
        <div style={{ flex: 1 }}><b style={{ fontSize: 19, color: "#fff" }}>مطلوب توقيعكم: {pend.length === 1 ? "إقرار واحد" : `${ar(pend.length)} إقرارات`}</b><div style={{ fontSize: 13, fontWeight: 700, color: "#dbeafe" }}>اطلعوا على الإعلان ثم وقّعوا الإقرار الإلكتروني في آخره</div></div></div>
      {pend.map(a => <div key={a.id} style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 14, padding: "8px 10px", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <b style={{ flex: 1, color: "#fff", fontSize: 15 }}>📢 {a.title}</b>
        {onOpen && <button className="aak-btn sec" style={{ padding: "7px 12px", fontSize: 13.5 }} onClick={() => onOpen(a)}>📄 اقرأ الإعلان</button>}
        <button className="aak-btn" style={{ padding: "7px 12px", fontSize: 13.5 }} onClick={() => setOpen(open === a.id ? null : a.id)}>{open === a.id ? "إخفاء" : "✍️ وقّع الآن"}</button>
        {open === a.id && <div style={{ width: "100%" }}><AnnAckBox api={api} ann={a} me={me} /></div>}</div>)}
    </div></div>;
}

// متابعة الإدارة: من وقّع ومن لم يوقّع
export function AnnAckAdmin({ api, ann, onClose }) {
  const [S, setS] = useState(null); const [R, setR] = useState(null); const [ck, setCk] = useState(""); const [view, setView] = useState(null);
  useEffect(() => { api.maGet(`${ACK_NODE}/${ann.id}`).then(v => setS(obj(v))).catch(() => setS({})); api.roster().then(setR).catch(() => setR([])); }, [ann.id]);
  if (!S || !R) return <div className="aak aak-ov"><style>{CSS}</style><div className="aak-md" style={{ padding: 30, textAlign: "center" }}>⏳</div></div>;
  const by = {}; R.forEach(x => { (by[x.ck] = by[x.ck] || []).push(x); }); const cks = Object.keys(by).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const signed = R.filter(x => S[String(x.sid)]); const pct = R.length ? Math.round(signed.length / R.length * 100) : 0;
  const prt = () => { const rows = cks.filter(c => !ck || c === ck).map(c => `<h3>${esc(api.className(c))} — وقّع ${ar(by[c].filter(x => S[x.sid]).length)} من ${ar(by[c].length)}</h3><table><tr><th>م</th><th>الطالب</th><th>الحالة</th><th>ولي الأمر</th><th>الوقت</th><th>التوقيع</th></tr>${by[c].map((x, i) => { const s = S[x.sid]; return `<tr><td>${ar(i + 1)}</td><td style="text-align:right">${esc(x.name)}</td><td>${s ? "✔ وقّع" : "✘ لم يوقّع"}</td><td>${s ? esc(s.gn + " (" + s.rel + ")") : ""}</td><td>${s ? esc(fmt(api, s.at)) : ""}</td><td>${s && s.sig ? `<img src="${s.sig}" style="height:30px">` : ""}</td></tr>`; }).join("")}</table>`).join("");
    api.print(`<html dir="rtl"><head><meta charset="utf-8"><style>body{font-family:Tajawal,Arial;padding:18px}h2{color:${NV}}h3{color:${NV};margin:14px 0 6px}table{width:100%;border-collapse:collapse;font-size:12px}th{background:${NV};color:#fff;padding:6px}td{border:1px solid #ccc;padding:5px;text-align:center}</style></head><body><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GD};padding-bottom:8px">${api.moeLogo ? `<img src="${api.moeLogo}" style="height:60px">` : ""}<div style="text-align:center;font-weight:700">${esc(api.school)}<br>سجل إقرارات أولياء الأمور</div><div></div></div><h2>📢 ${esc(ann.title)}</h2><p><b>وقّع ${ar(signed.length)} من ${ar(R.length)} (${ar(pct)}٪)</b></p>${rows}</body></html>`); };
  return <div className="aak aak-ov" onClick={onClose}><style>{CSS}</style><div className="aak-md" onClick={e => e.stopPropagation()}>
    <div className="aak-hd"><span className="i">📋</span><div style={{ flex: 1 }}><b style={{ fontSize: 17, color: "#fff" }}>إقرارات أولياء الأمور</b><div style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 700 }}>{ann.title}</div></div><button className="aak-btn sec" style={{ padding: "6px 12px" }} onClick={onClose}>✕</button></div>
    <div className="aak-bd">
      <div className="aak-kp"><div style={{ "--c": "#15803d" }}><b>{ar(signed.length)}</b><span>وقّع</span></div><div style={{ "--c": "#b91c1c" }}><b>{ar(R.length - signed.length)}</b><span>لم يوقّع</span></div><div style={{ "--c": NV }}><b>{ar(pct)}٪</b><span>نسبة التوقيع</span></div></div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><select className="aak-in" style={{ width: "auto", fontSize: 14, letterSpacing: 0, padding: "7px 10px" }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{cks.map(c => <option key={c} value={c}>{api.className(c)}</option>)}</select><button className="aak-btn" style={{ padding: "8px 14px", fontSize: 14 }} onClick={prt}>🖨️ طباعة السجل</button></div>
      {cks.filter(c => !ck || c === ck).map(c => { const L = by[c], n = L.filter(x => S[x.sid]).length; return <div key={c} className="aak-cl">
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}><b style={{ flex: 1, color: NV }}>{api.className(c)}</b><b style={{ color: "#15803d" }}>{ar(n)} / {ar(L.length)}</b></div><div className="aak-bar"><i style={{ width: `${L.length ? n / L.length * 100 : 0}%` }} /></div>
        <div>{L.map(x => { const s = S[x.sid]; return <span key={x.sid} className="aak-ch" style={{ background: s ? "#dcfce7" : "#fee2e2", color: s ? "#166534" : "#991b1b", cursor: s ? "pointer" : "default" }} onClick={() => s && setView({ x, s })}>{s ? "✔" : "✘"} {x.name}</span>; })}</div></div>; })}
    </div>
    {view && <div className="aak-ov" onClick={() => setView(null)}><div className="aak-md" style={{ width: "min(420px,100%)", padding: 16, display: "grid", gap: 8 }} onClick={e => e.stopPropagation()}><b style={{ color: NV, fontSize: 16 }}>{view.x.name}</b><div style={{ fontWeight: 800 }}>الموقّع: {view.s.gn} ({view.s.rel})</div><div style={{ fontWeight: 700, color: "#475569" }}>{fmt(api, view.s.at)}</div>{view.s.sig && <img src={view.s.sig} alt="" style={{ maxHeight: 110, border: "1px solid #e2e8f0", borderRadius: 10 }} />}<button className="aak-btn sec" onClick={() => setView(null)}>إغلاق</button></div></div>}
  </div></div>;
}

// زر بارز على بطاقة الإعلان في صفحة الإدارة: «📋 من وقّع» مع العدد
export function AnnAckCount({ api, ann }) {
  const [n, setN] = useState(null); const [op, setOp] = useState(false);
  useEffect(() => { const ld = () => api.maGet(`${ACK_NODE}/${ann.id}`).then(v => setN(Object.keys(obj(v)).length)).catch(() => setN(0)); ld(); const iv = setInterval(() => { if (!document.hidden) ld(); }, 20000); return () => clearInterval(iv); }, [ann.id]);
  return <><button type="button" onClick={() => setOp(true)} style={{ display: "inline-flex", alignItems: "center", gap: 6, border: `2px solid ${GD}`, background: "linear-gradient(135deg,#0b2545,#1e4b8f)", color: "#fff", borderRadius: 12, padding: "7px 14px", fontFamily: "inherit", fontWeight: 900, fontSize: 13.5, cursor: "pointer", margin: "6px 0" }}>📋 إقرارات أولياء الأمور — وقّع <b style={{ color: "#fde68a", fontSize: 15 }}>{n == null ? "…" : ar(n)}</b></button>{op && <AnnAckAdmin api={api} ann={ann} onClose={() => setOp(false)} />}</>;
}

// خيار الإقرار في محرر الإعلان
export function AnnAckPick({ api, ann, setAnn }) {
  const on = !!ann.ack; const [ls, setLs] = useState(false);
  return <div dir="rtl" className="aak" style={{ margin: "0 0 10px", borderRadius: 14, padding: "10px 12px", background: on ? "linear-gradient(135deg,#0b2545,#1e4b8f)" : "#f8fafc", color: on ? "#fff" : "#334155", border: on ? `2px solid ${GD}` : "1.5px solid #e2e8f0", display: "grid", gap: 8 }}><style>{CSS}</style>
    <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 900, fontSize: 13.5, cursor: "pointer" }}><input type="checkbox" checked={on} onChange={e => setAnn(p => ({ ...p, ack: e.target.checked ? 1 : 0, ackTxt: p.ackTxt || ACK_DEF }))} style={{ width: 18, height: 18 }} />✍️ طلب إقرار إلكتروني من ولي الأمر في آخر الإعلان</label>
    {on && <><small style={{ fontWeight: 700, lineHeight: 1.8, color: "#dbeafe" }}>يُدخل ولي الأمر هوية الطالب فيظهر اسمه، ثم يوقّع. ويظهر له تنبيه في حسابه حتى يوقّع، ويظهر توقيع المدير في آخر الإقرار.</small>
      <textarea value={ann.ackTxt || ACK_DEF} onChange={e => setAnn(p => ({ ...p, ackTxt: e.target.value }))} rows={3} style={{ borderRadius: 10, border: "none", padding: 8, fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: "#0f172a" }} />
      {ann.id && <button type="button" className="aak-btn" style={{ justifySelf: "start", padding: "7px 14px", fontSize: 13.5 }} onClick={() => setLs(true)}>📋 متابعة الإقرارات (من وقّع ومن لم يوقّع)</button>}</>}
    {ls && <AnnAckAdmin api={api} ann={ann} onClose={() => setLs(false)} />}
  </div>;
}
