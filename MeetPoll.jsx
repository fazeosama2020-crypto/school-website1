// ════════════════════════════════════════════════════════════════
// 🤝 مجلس أولياء الأمور — إعلان + استبيان حضور وتصويت على الموعد (رابط مباشر: #meet أو #meet=المعرف)
//   الإعداد: school-meet/{id}/cfg = { t, d, place, slots:[], rs:[], ag:[], open }  •  الحالي: school-meet-cur = id
//   الردود:  school-meet/{id}/r/{sid} = { n, ck, a:1|0, s, rs, note, gn, at }
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
const NODE = "school-meet", CUR = "school-meet-cur";
const NV = "#0b2545", GD = "#c9a227";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const obj = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const arr = v => Array.isArray(v) ? v.filter(x => x != null && x !== "") : Object.values(obj(v)).filter(x => x != null && x !== "");
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tmr = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };
export const MEET_DEF = () => ({ t: "مجلس أولياء الأمور", d: tmr(), place: "مقر المدرسة", open: 1,
  slots: ["بعد صلاة المغرب إلى صلاة العشاء", "من ٥:٠٠ إلى ٦:٠٠ مساءً", "من ٦:٠٠ إلى ٧:٠٠ مساءً", "من ٧:٠٠ إلى ٨:٠٠ مساءً"],
  rs: ["ارتباط بعمل", "ارتباطات أسرية", "ليس لدي وقت", "عدم الرغبة في الحضور", "سبب آخر"],
  ag: ["مستوى الطلاب والاستعداد للاختبارات المركزية", "المواظبة والانضباط والحضور", "الشراكة بين البيت والمدرسة", "الاستماع لمقترحات أولياء الأمور"] });
const SL_C = ["#0f766e", "#1d4ed8", "#7c3aed", "#c2410c", "#be123c", "#0369a1"];
const CSS = `.mp{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a}.mp *{box-sizing:border-box}
.mp-pg{min-height:100vh;background:radial-gradient(circle at 90% 0%,rgba(201,162,39,.25),transparent 40%),linear-gradient(170deg,#0b2545,#13315c 45%,#eef2f7 45.1%);padding:14px 12px 40px}
.mp-wrap{max-width:640px;margin:0 auto;display:grid;gap:14px}
.mp-hero{border-radius:26px;padding:18px;color:#fff;background:linear-gradient(150deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border:1.5px solid rgba(201,162,39,.55);box-shadow:0 26px 50px -26px rgba(0,0,0,.8);position:relative;overflow:hidden}
.mp-hero:after{content:"";position:absolute;width:220px;height:220px;border-radius:50%;left:-70px;bottom:-90px;background:radial-gradient(circle,rgba(201,162,39,.35),transparent 65%)}
.mp-logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:13px;color:#e2e8f0}.mp-logo img{height:44px;background:#fff;border-radius:10px;padding:3px}
.mp-kick{display:inline-block;background:${GD};color:${NV};font-weight:900;border-radius:999px;padding:4px 14px;font-size:13px;margin-top:14px}
.mp-h1{font-size:34px;font-weight:900;line-height:1.3;margin:8px 0 4px;color:#fff}.mp-h1 em{font-style:normal;color:#f5d77a}
.mp-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px;position:relative;z-index:1}
.mp-meta div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:9px 11px}.mp-meta small{display:block;font-size:11.5px;font-weight:800;color:#cbd5e1}.mp-meta b{font-size:15px;color:#fff}
.mp-card{background:#fff;border-radius:22px;padding:16px;box-shadow:0 14px 34px -22px rgba(11,37,69,.7);border:1px solid #e2e8f0;display:grid;gap:12px}
.mp-t{font-size:17px;font-weight:900;color:${NV};display:flex;align-items:center;gap:8px}.mp-t span{width:30px;height:30px;border-radius:10px;background:${NV};color:#f5d77a;display:grid;place-items:center;font-size:14px}
.mp-in{width:100%;border:2px solid #cbd5e1;border-radius:14px;padding:12px;font-family:inherit;font-size:18px;font-weight:900;outline:none;letter-spacing:1px;color:#0f172a;background:#fff}.mp-in:focus{border-color:${GD}}
.mp-btn{border:none;border-radius:14px;padding:12px 18px;font-family:inherit;font-weight:900;font-size:16px;cursor:pointer;background:linear-gradient(135deg,#fde68a,${GD});color:${NV}}.mp-btn:disabled{opacity:.5}
.mp-btn.sec{background:#fff;border:1.5px solid #cbd5e1;font-size:14px;padding:8px 12px}
.mp-stu{display:flex;gap:10px;align-items:center;background:#ecfdf5;border:1.5px solid #86efac;border-radius:16px;padding:10px 12px}.mp-stu .av{width:46px;height:46px;border-radius:14px;background:#15803d;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:900;flex:none}
.mp-yn{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mp-yn button{border-radius:20px;padding:16px 8px;font-family:inherit;cursor:pointer;border:2.5px solid #e2e8f0;background:#fff;display:grid;gap:4px;justify-items:center;transition:.15s}
.mp-yn button b{font-size:18px}.mp-yn button i{font-style:normal;font-size:36px;line-height:1}
.mp-yn .y.on{border-color:#16a34a;background:#f0fdf4;box-shadow:0 0 0 4px rgba(22,163,74,.15)}.mp-yn .n.on{border-color:#dc2626;background:#fef2f2;box-shadow:0 0 0 4px rgba(220,38,38,.12)}
.mp-sl{display:grid;gap:8px}.mp-sl button{position:relative;overflow:hidden;text-align:right;border:2px solid #e2e8f0;border-radius:16px;padding:12px 14px;background:#fff;font-family:inherit;cursor:pointer;display:flex;gap:10px;align-items:center;font-weight:900;font-size:15px;color:#1e293b}
.mp-sl button.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 8%,#fff)}.mp-sl .dot{width:22px;height:22px;border-radius:50%;border:2.5px solid var(--c);flex:none;display:grid;place-items:center}.mp-sl .on .dot:after{content:"";width:11px;height:11px;border-radius:50%;background:var(--c)}
.mp-sl .bar{position:absolute;inset:0 0 0 auto;background:color-mix(in srgb,var(--c) 10%,transparent);z-index:0}.mp-sl button>*{position:relative;z-index:1}
.mp-rs{display:flex;flex-wrap:wrap;gap:8px}.mp-rs button{border:2px solid #e2e8f0;border-radius:999px;padding:9px 14px;background:#fff;font-family:inherit;font-weight:800;font-size:14px;cursor:pointer;color:#334155}.mp-rs button.on{border-color:#dc2626;background:#fef2f2;color:#991b1b}
.mp-ok{text-align:center;display:grid;gap:8px;justify-items:center}.mp-ok .big{font-size:58px;line-height:1}
.mp-err{color:#b91c1c;font-weight:900}
.mp-ag li{font-weight:800;font-size:14px;line-height:2;color:#334155}
@keyframes mpIn{from{opacity:0;transform:translateY(10px)}}.mp-card{animation:mpIn .35s both}`;

export async function meetCurrent(api) { const id = (await api.maGet(CUR)) || "m1"; const c = await api.maGet(`${NODE}/${id}/cfg`); return { id, cfg: c && c.t ? { ...MEET_DEF(), ...c } : { ...MEET_DEF(), d: "2026-12-14" } }; }

function Hero({ api, cfg, small }) {
  const d = api.date(cfg.d);
  return <div className="mp-hero">
    <div className="mp-logo">{api.moeLogo && <img src={api.moeLogo} alt="" />}<div>وزارة التعليم<br />{api.school}</div></div>
    <span className="mp-kick">📣 دعوة رسمية لأولياء الأمور</span>
    <div className="mp-h1">🤝 <em>{cfg.t}</em></div>
    {!small && <div style={{ fontWeight: 700, color: "#dbe4f3", fontSize: 15, lineHeight: 1.9, position: "relative", zIndex: 1 }}>يسعدنا حضوركم ومشاركتكم؛ فشراكتكم أساس نجاح أبنائنا. شاركونا الرأي في الموعد الأنسب لكم.</div>}
    <div className="mp-meta"><div><small>📅 اليوم والتاريخ</small><b>{api.day(d)} {api.hijri(d)}</b></div><div><small>🕌 الموعد</small><b>{arr(cfg.slots).length > 1 ? "مساءً — يُحدَّد بتصويتكم" : arr(cfg.slots)[0]}</b></div><div><small>📍 المكان</small><b>{cfg.place}</b></div></div>
  </div>;
}

export function MeetPublic({ api, id: id0 }) {
  const [M, setM] = useState(null); const [nid, setNid] = useState(""); const [st, setSt] = useState(null); const [prev, setPrev] = useState(null);
  const [a, setA] = useState(null); const [s, setS] = useState(null); const [rs, setRs] = useState(""); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [done, setDone] = useState(false); const [R, setR] = useState({});
  useEffect(() => { (async () => { let id = id0; if (!id) id = (await api.maGet(CUR)) || "m1"; const c = await api.maGet(`${NODE}/${id}/cfg`); setM({ id, cfg: c && c.t ? { ...MEET_DEF(), ...c } : { ...MEET_DEF(), d: "2026-12-14" } }); api.maGet(`${NODE}/${id}/r`).then(v => setR(obj(v))).catch(() => {}); })(); }, []);
  if (!M) return <div className="mp mp-pg"><style>{CSS}</style><div className="mp-wrap"><div className="mp-card" style={{ textAlign: "center" }}>⏳</div></div></div>;
  const { cfg, id } = M; const slots = arr(cfg.slots), reasons = arr(cfg.rs);
  const vc = slots.map((_, i) => Object.values(R).filter(x => x && x.a === 1 && x.s === i).length); const vt = Math.max(1, vc.reduce((x, y) => x + y, 0));
  const find = async () => { setErr(""); const n = String(nid).replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/\D/g, ""); if (n.length !== 10) { setErr("أدخل رقم هوية الطالب كاملاً (١٠ أرقام)"); return; } setBusy(true); const x = await api.findNid(n).catch(() => null); setBusy(false); if (!x) { setErr("لم يُعثر على الطالب — تأكد من رقم الهوية أو تواصل مع المدرسة"); return; } const S = { sid: String(x.sid), name: x.name, ck: x.ck }; setSt(S); const p = await api.maGet(`${NODE}/${id}/r/${S.sid}`).catch(() => null); if (p && p.at) { setPrev(p); setA(p.a); setS(p.s ?? null); setRs(p.rs || ""); setNote(p.note || ""); } };
  const send = async () => { setErr(""); if (a == null) { setErr("اختر: هل ستحضر؟"); return; } if (a === 1 && s == null) { setErr("اختر الموعد المناسب لك"); return; } if (a === 0 && !rs) { setErr("اختر سبب عدم الحضور"); return; }
    setBusy(true); const v = { n: st.name, ck: st.ck, a, s: a === 1 ? s : null, rs: a === 0 ? rs : "", note: note.trim(), at: Date.now() }; const ok = await api.maPut(`${NODE}/${id}/r/${st.sid}`, v); setBusy(false); if (!ok) { setErr("تعذّر الإرسال — تحقق من الاتصال وأعد المحاولة"); return; } setR(o => ({ ...o, [st.sid]: v })); setDone(true); };
  return <div className="mp mp-pg"><style>{CSS}</style><div className="mp-wrap">
    <Hero api={api} cfg={cfg} />
    {arr(cfg.ag).length > 0 && !st && <div className="mp-card"><div className="mp-t"><span>📋</span>محاور اللقاء</div><ul className="mp-ag" style={{ margin: 0, paddingRight: 20 }}>{arr(cfg.ag).map(x => <li key={x}>{x}</li>)}</ul></div>}
    {!cfg.open && <div className="mp-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>🔒 أُغلق الاستبيان — شكراً لتفاعلكم</div>}
    {cfg.open && done && <div className="mp-card mp-ok"><div className="big">{a === 1 ? "🎉" : "🤍"}</div><b style={{ fontSize: 20, color: NV }}>{a === 1 ? "شكراً لكم — نسعد بلقائكم" : "شكراً لتفاعلكم"}</b><div style={{ fontWeight: 800, color: "#475569", lineHeight: 1.9 }}>{a === 1 ? <>سُجّل حضوركم لولي أمر الطالب <b>{st.name}</b><br />الموعد المختار: <b style={{ color: SL_C[s % 6] }}>{slots[s]}</b></> : <>سُجّل اعتذاركم ({rs}). نأمل أن نلقاكم في لقاء قادم، ويسعدنا تواصلكم مع المدرسة في أي وقت.</>}</div>
      <button className="mp-btn sec" onClick={() => setDone(false)}>✏️ تعديل الرد</button></div>}
    {cfg.open && !done && <div className="mp-card">
      <div className="mp-t"><span>١</span>بيانات الطالب</div>
      {!st ? <><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><input className="mp-in" style={{ flex: 1, minWidth: 200 }} inputMode="numeric" maxLength={10} value={nid} placeholder="رقم هوية الطالب (١٠ أرقام)" onChange={e => setNid(e.target.value)} onKeyDown={e => e.key === "Enter" && find()} /><button className="mp-btn" disabled={busy} onClick={find}>{busy ? "⏳" : "متابعة ←"}</button></div><small style={{ color: "#64748b", fontWeight: 700 }}>🔒 يُستخدم رقم الهوية للتعرّف على الطالب فقط ولا يُحفظ.</small></>
        : <div className="mp-stu"><span className="av">{String(st.name).trim()[0]}</span><div style={{ flex: 1 }}><b style={{ fontSize: 16, color: "#14532d" }}>{st.name}</b><div style={{ fontWeight: 800, color: "#166534", fontSize: 13 }}>{api.className(st.ck)}</div></div><button className="mp-btn sec" onClick={() => { setSt(null); setNid(""); setPrev(null); setA(null); setS(null); setRs(""); }}>تغيير</button></div>}
      {prev && <div style={{ background: "#eff6ff", borderRadius: 12, padding: "8px 10px", fontWeight: 800, fontSize: 13, color: "#1e40af" }}>ℹ️ لديكم رد سابق — يمكنكم تعديله ثم الإرسال</div>}
      {st && <>
        <div className="mp-t"><span>٢</span>هل ستحضرون المجلس؟</div>
        <div className="mp-yn"><button className={`y ${a === 1 ? "on" : ""}`} onClick={() => setA(1)}><i>✅</i><b style={{ color: "#15803d" }}>نعم، سأحضر</b></button><button className={`n ${a === 0 ? "on" : ""}`} onClick={() => setA(0)}><i>🙏</i><b style={{ color: "#b91c1c" }}>لا أستطيع</b></button></div>
        {a === 1 && <><div className="mp-t"><span>٣</span>صوّت للموعد الأنسب لك</div>
          <div className="mp-sl">{slots.map((x, i) => <button key={i} className={s === i ? "on" : ""} style={{ "--c": SL_C[i % 6] }} onClick={() => setS(i)}><span className="bar" style={{ width: `${vc[i] / vt * 100}%` }} /><span className="dot" /><span style={{ flex: 1 }}>🕐 {x}</span><small style={{ color: SL_C[i % 6], fontWeight: 900 }}>{ar(vc[i])} صوت</small></button>)}</div></>}
        {a === 0 && <><div className="mp-t"><span>٣</span>ما سبب عدم الحضور؟</div><div className="mp-rs">{reasons.map(x => <button key={x} className={rs === x ? "on" : ""} onClick={() => setRs(x)}>{x}</button>)}</div></>}
        {a != null && <textarea className="mp-in" rows={2} style={{ fontSize: 14, letterSpacing: 0, fontWeight: 700 }} value={note} onChange={e => setNote(e.target.value)} placeholder="ملاحظة أو مقترح للمدرسة (اختياري)" />}
        {a != null && <button className="mp-btn" style={{ fontSize: 18, padding: 14 }} disabled={busy} onClick={send}>{busy ? "⏳ جارٍ الإرسال…" : "📨 إرسال الرد"}</button>}
      </>}
      {err && <div className="mp-err">⚠️ {err}</div>}
    </div>}
    <div style={{ textAlign: "center", fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{api.school} • {api.principal ? `مدير المدرسة: ${api.principal}` : ""}</div>
  </div></div>;
}

// لوحة الإدارة: إعداد المجلس + الرابط + النتائج
export function MeetAdmin({ api }) {
  const [id, setId] = useState(null); const [cfg, setCfg] = useState(null); const [R, setR] = useState({}); const [ed, setEd] = useState(false); const [ck, setCk] = useState(""); const [msg, setMsg] = useState("");
  const load = async () => { const i = (await api.maGet(CUR)) || "m1"; setId(i); const c = await api.maGet(`${NODE}/${i}/cfg`); setCfg(c && c.t ? { ...MEET_DEF(), ...c } : MEET_DEF()); setR(obj(await api.maGet(`${NODE}/${i}/r`))); };
  useEffect(() => { load(); const iv = setInterval(async () => { if (document.hidden || !id) return; setR(obj(await api.maGet(`${NODE}/${id}/r`))); }, 15000); return () => clearInterval(iv); }, [id]);
  if (!cfg) return <div className="mp"><style>{CSS}</style><div className="mp-card" style={{ textAlign: "center" }}>⏳</div></div>;
  const slots = arr(cfg.slots), reasons = arr(cfg.rs); const L = Object.values(R).filter(x => x && x.at && (!ck || x.ck === ck)); const Y = L.filter(x => x.a === 1), N = L.filter(x => x.a === 0);
  const vc = slots.map((_, i) => Y.filter(x => x.s === i).length); const top = vc.indexOf(Math.max(...vc)); const rc = reasons.map(r => N.filter(x => x.rs === r).length);
  const link = api.origin + "#meet=" + id; const d = api.date(cfg.d);
  const share = `📣 *دعوة لحضور ${cfg.t}*\n${api.school}\n\n📅 ${api.day(d)} ${api.hijri(d)}\n📍 ${cfg.place}\n\nنأمل تأكيد حضوركم واختيار الموعد الأنسب لكم عبر الرابط:\n${link}\n\nشراكتكم سرّ نجاح أبنائنا 🤝`;
  const save = async (c, nw) => { let i = id; if (nw) { i = "m" + Date.now().toString(36); await api.maPut(CUR, i); setId(i); setR({}); } await api.maPut(`${NODE}/${i}/cfg`, c); setCfg(c); setEd(false); setMsg("✅ حُفظ"); setTimeout(() => setMsg(""), 2500); };
  const cks = [...new Set(Object.values(R).filter(Boolean).map(x => x.ck))].sort((a, b) => String(a).localeCompare(String(b), "en", { numeric: true }));
  const prt = () => api.print(`<html dir="rtl"><head><meta charset="utf-8"><style>body{font-family:Tajawal,Arial;padding:18px}table{width:100%;border-collapse:collapse;font-size:12px}th{background:${NV};color:#fff;padding:6px}td{border:1px solid #ccc;padding:5px;text-align:center}h2{color:${NV}}</style></head><body><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GD};padding-bottom:8px">${api.moeLogo ? `<img src="${api.moeLogo}" style="height:60px">` : ""}<b>${esc(api.school)}</b><div></div></div><h2>🤝 ${esc(cfg.t)} — ${esc(api.day(d))} ${esc(api.hijri(d))}</h2><p><b>الردود: ${ar(L.length)} • سيحضر: ${ar(Y.length)} • معتذر: ${ar(N.length)}</b></p><h3>التصويت على الموعد</h3><table><tr><th>الموعد</th><th>الأصوات</th></tr>${slots.map((x, i) => `<tr><td>${esc(x)}</td><td>${ar(vc[i])}</td></tr>`).join("")}</table><h3>أسباب الاعتذار</h3><table><tr><th>السبب</th><th>العدد</th></tr>${reasons.map((x, i) => `<tr><td>${esc(x)}</td><td>${ar(rc[i])}</td></tr>`).join("")}</table><h3>تفاصيل الردود</h3><table><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>الحضور</th><th>الموعد / السبب</th><th>ملاحظة</th></tr>${L.sort((a, b) => String(a.ck).localeCompare(String(b.ck), "en", { numeric: true })).map((x, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right">${esc(x.n)}</td><td>${esc(api.className(x.ck))}</td><td>${x.a ? "✔ سيحضر" : "✘ معتذر"}</td><td>${esc(x.a ? slots[x.s] : x.rs)}</td><td>${esc(x.note || "")}</td></tr>`).join("")}</table></body></html>`);
  const bar = (l, n, t, c, hot) => <div key={l} style={{ display: "grid", gap: 4 }}><div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 14 }}><span>{hot ? "🏆 " : ""}{l}</span><span style={{ color: c }}>{ar(n)}</span></div><div style={{ height: 12, borderRadius: 9, background: "#eef2f7", overflow: "hidden" }}><div style={{ width: `${t ? n / t * 100 : 0}%`, height: "100%", background: c, borderRadius: 9, transition: ".4s" }} /></div></div>;
  return <div className="mp" style={{ display: "grid", gap: 12, maxWidth: 980, margin: "0 auto" }}><style>{CSS}</style>
    <div className="mp-hero" style={{ background: `linear-gradient(135deg,${NV},#1e4b8f)` }}><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}><div style={{ flex: 1, minWidth: 220 }}><div className="mp-h1" style={{ fontSize: 26 }}>🤝 <em>{cfg.t}</em></div><div style={{ fontWeight: 800, color: "#dbe4f3" }}>{api.day(d)} {api.hijri(d)} • {cfg.place} • {cfg.open ? "🟢 الاستبيان مفتوح" : "🔒 مغلق"}</div></div>
      <button className="mp-btn" onClick={() => setEd(!ed)}>⚙️ الإعداد</button><button className="mp-btn sec" onClick={prt}>🖨️ طباعة النتائج</button></div></div>
    {msg && <div style={{ fontWeight: 900, color: "#15803d" }}>{msg}</div>}
    {ed && <MeetEdit cfg={cfg} onSave={save} onCancel={() => setEd(false)} />}
    <div className="mp-card"><div className="mp-t"><span>🔗</span>رابط الاستبيان لأولياء الأمور</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><input className="mp-in" readOnly value={link} style={{ flex: 1, minWidth: 220, fontSize: 14, direction: "ltr" }} onFocus={e => e.target.select()} />
        <button className="mp-btn" onClick={() => { try { navigator.clipboard.writeText(link); setMsg("✅ نُسخ الرابط"); setTimeout(() => setMsg(""), 2000); } catch {} }}>📋 نسخ</button>
        <a className="mp-btn" style={{ background: "#16a34a", color: "#fff", textDecoration: "none" }} href={"https://wa.me/?text=" + encodeURIComponent(share)} target="_blank" rel="noreferrer">واتساب</a>
        <a className="mp-btn sec" href={link} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>👁️ معاينة</a></div></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 10 }}>{[["📨", "الردود", L.length, NV], ["✅", "سيحضرون", Y.length, "#15803d"], ["🙏", "معتذرون", N.length, "#b91c1c"], ["🏆", "الموعد الأعلى", Y.length ? slots[top] : "—", "#7c3aed"]].map(([ic, l, v, c]) => <div key={l} className="mp-card" style={{ borderTop: `5px solid ${c}`, textAlign: "center", gap: 4, padding: 12 }}><small style={{ fontWeight: 800, color: "#475569" }}>{ic} {l}</small><b style={{ fontSize: typeof v === "number" ? 30 : 14, color: c, lineHeight: 1.4 }}>{typeof v === "number" ? ar(v) : v}</b></div>)}</div>
    {cks.length > 1 && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="mp-btn sec" style={!ck ? { background: NV, color: "#fff" } : null} onClick={() => setCk("")}>كل الفصول</button>{cks.map(c => <button key={c} className="mp-btn sec" style={ck === c ? { background: NV, color: "#fff" } : null} onClick={() => setCk(c)}>{api.className(c)}</button>)}</div>}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 12 }}>
      <div className="mp-card"><div className="mp-t"><span>🕐</span>التصويت على الموعد</div>{slots.map((x, i) => bar(x, vc[i], Y.length, SL_C[i % 6], Y.length && i === top))}</div>
      <div className="mp-card"><div className="mp-t"><span>🙏</span>أسباب الاعتذار</div>{reasons.map((x, i) => bar(x, rc[i], N.length, "#dc2626"))}</div></div>
    <div className="mp-card"><div className="mp-t"><span>👥</span>الردود ({ar(L.length)})</div>
      <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}><thead><tr>{["الطالب", "الفصل", "الحضور", "الموعد / السبب", "ملاحظة"].map(h => <th key={h} style={{ background: NV, color: "#fff", padding: 8 }}>{h}</th>)}</tr></thead>
        <tbody>{L.sort((a, b) => b.at - a.at).map((x, i) => <tr key={i} style={{ background: i % 2 ? "#f8fafc" : "#fff" }}><td style={{ padding: 7, fontWeight: 800 }}>{x.n}</td><td style={{ textAlign: "center" }}>{api.className(x.ck)}</td><td style={{ textAlign: "center", fontWeight: 900, color: x.a ? "#15803d" : "#b91c1c" }}>{x.a ? "✅ سيحضر" : "🙏 معتذر"}</td><td style={{ textAlign: "center", fontWeight: 700 }}>{x.a ? slots[x.s] : x.rs}</td><td style={{ fontSize: 12.5, color: "#475569" }}>{x.note}</td></tr>)}</tbody></table>
        {!L.length && <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 14 }}>لا توجد ردود بعد — أرسل الرابط لأولياء الأمور</div>}</div></div>
  </div>;
}

function MeetEdit({ cfg, onSave, onCancel }) {
  const [c, setC] = useState({ ...cfg }); const f = (k, v) => setC(o => ({ ...o, [k]: v }));
  const lines = k => arr(c[k]).join("\n"); const setL = (k, v) => f(k, v.split("\n"));
  const ta = { className: "mp-in", style: { fontSize: 14, letterSpacing: 0, fontWeight: 700 } };
  return <div className="mp-card"><div className="mp-t"><span>⚙️</span>إعداد المجلس والاستبيان</div>
    <label style={{ fontWeight: 900 }}>العنوان<input {...ta} value={c.t} onChange={e => f("t", e.target.value)} /></label>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><label style={{ fontWeight: 900 }}>التاريخ<input {...ta} type="date" value={c.d} onChange={e => f("d", e.target.value)} /></label><label style={{ fontWeight: 900 }}>المكان<input {...ta} value={c.place} onChange={e => f("place", e.target.value)} /></label></div>
    <label style={{ fontWeight: 900 }}>المواعيد المقترحة للتصويت (كل موعد في سطر)<textarea {...ta} rows={4} value={lines("slots")} onChange={e => setL("slots", e.target.value)} /></label>
    <label style={{ fontWeight: 900 }}>أسباب الاعتذار (كل سبب في سطر)<textarea {...ta} rows={4} value={lines("rs")} onChange={e => setL("rs", e.target.value)} /></label>
    <label style={{ fontWeight: 900 }}>محاور اللقاء (كل محور في سطر)<textarea {...ta} rows={3} value={lines("ag")} onChange={e => setL("ag", e.target.value)} /></label>
    <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 900 }}><input type="checkbox" checked={!!c.open} onChange={e => f("open", e.target.checked ? 1 : 0)} style={{ width: 20, height: 20 }} />الاستبيان مفتوح لاستقبال الردود</label>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="mp-btn" onClick={() => onSave({ ...c, slots: arr(c.slots), rs: arr(c.rs), ag: arr(c.ag) })}>💾 حفظ</button><button className="mp-btn sec" onClick={() => { if (window.confirm("إنشاء مجلس جديد برابط جديد؟ (تبقى نتائج السابق محفوظة)")) onSave({ ...c, slots: arr(c.slots), rs: arr(c.rs), ag: arr(c.ag) }, true); }}>➕ مجلس جديد</button><button className="mp-btn sec" onClick={onCancel}>إلغاء</button></div>
  </div>;
}
