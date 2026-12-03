// ══════════════════════════════════════════════════════════════════════════════
// 🚀 حلقة الأثر — تحويل بيانات الموقع إلى متابعة وقرار
//   ① حالاتي في خطط التدخل (للمعلم المسؤول): الطلاب، الإجراءات، إعادة القياس، الحالة — من مركز القيادة
//   ② ملخص الأسبوع لولي الأمر: الحضور والتأخر والدرجات والسلوك والقرآن + «اطّلعت»
//   ③ التقرير التنفيذي الأسبوعي للمدير: المؤشرات مقارنة بالأسبوع الماضي • الاستثناءات • مؤشر استخدام المعلمين • تفاعل أولياء الأمور
// قاعدة البيانات:
//   school-cmd-iv/{id}/log/{lid} = { t, ty, by, at }   • school-cmd-iv/{id}/pm/{sid} = درجة إعادة القياس ٪   • school-cmd-iv/{id}/st
//   school-wk-ack/{wkStart}/{ck}/{sid} = { at, n }        اطّلاع ولي الأمر على ملخص الأسبوع
// ══════════════════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const IV = "school-cmd-iv", ACK = "school-wk-ack", GSTU = "school-grades-stu", GR = "school-grades", QIX = "school-qrn-stu";
const NAVY = "#0b2545", GOLD = "#c9a227";
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v.filter(x => x != null) : v && typeof v === "object" ? Object.values(v).filter(x => x != null) : [];
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = n => String(n).padStart(2, "0");
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const kDate = k => { const [y, m, d] = String(k).split("-").map(Number); return new Date(y, m - 1, d, 12); };
const addD = (k, n) => { const d = kDate(k); d.setDate(d.getDate() + n); return dkey(d); };
const wkStart = (k = dkey(new Date())) => { const d = kDate(k); d.setDate(d.getDate() - d.getDay()); return dkey(d); };
const hij = k => { try { return kDate(k).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long" }); } catch { return k; } };
const dayN = k => { try { return kDate(k).toLocaleDateString("ar-SA", { weekday: "long" }); } catch { return ""; } };
const nrm = s => String(s || "").replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s*\(.*?\)\s*/g, " ").replace(/^(أ\.|ا\.|الأستاذ|الاستاذ)\s*/, "").trim();
const sameName = (a, b) => { const x = nrm(a).split(/\s+/).filter(w => w && w !== "بن"), y = nrm(b).split(/\s+/).filter(w => w && w !== "بن"); if (!x.length || !y.length) return false; if (x.join(" ") === y.join(" ")) return true; return x.length > 1 && y.length > 1 && x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
const ixKey = sid => String(sid).replace(/[.#$[\]/]/g, "");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pctS = (a, b) => b ? Math.round(a / b * 1000) / 10 : null;

const CSS = `.im{direction:rtl;font-family:Tajawal,system-ui,sans-serif;color:#0f172a;display:grid;gap:12px}.im *{box-sizing:border-box}
.im-hero{border-radius:22px;padding:16px 18px;color:#fff;background:radial-gradient(circle at 12% 0%,rgba(201,162,39,.4),transparent 45%),linear-gradient(135deg,#0b2545,#1e3a8a 60%,#0f766e);border-bottom:4px solid #c9a227}
.im-hero h2{margin:0;font-size:20px}.im-hero p{margin:4px 0 0;font-size:13px;font-weight:700;opacity:.9}
.im-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.im-btn{font:inherit;font-weight:800;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:7px 13px;cursor:pointer;white-space:nowrap}.im-btn.p{background:#0b2545;color:#fff;border-color:#0b2545}.im-btn.g{background:#c9a227;border-color:#c9a227}.im-btn.t{background:#0f766e;border-color:#0f766e;color:#fff}.im-btn.s{padding:4px 10px;font-size:12.5px}.im-btn:disabled{opacity:.5;cursor:not-allowed}.im-btn.on{background:#0b2545;color:#fff}
.im-inp{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:7px 10px;width:100%;background:#fff}
.im-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:800;white-space:nowrap}
.im-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.im-kpi{background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:10px 12px;border-top:4px solid var(--c)}.im-kpi b{font-size:24px;color:var(--c);display:block}.im-kpi small{font-size:12px;font-weight:800;color:#64748b}.im-kpi em{font-style:normal;font-size:12px;font-weight:900}
.im-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.7}
.im-t{width:100%;border-collapse:collapse;font-size:13px}.im-t th{background:#0b2545;color:#fff;padding:6px;font-weight:800;position:sticky;top:0}.im-t td{border-bottom:1px solid #e2e8f0;padding:6px;text-align:center}
.im-tabs{display:flex;gap:6px;flex-wrap:wrap}.im-tabs button{font:inherit;font-weight:900;font-size:13.5px;border-radius:999px;padding:7px 14px;border:1.5px solid #cbd5e1;background:#fff;color:#0b2545;cursor:pointer}.im-tabs button.on{background:#0b2545;color:#fff;border-color:#c9a227}
.im-bar{height:8px;border-radius:99px;background:#e5e7eb;overflow:hidden}.im-bar i{display:block;height:8px;border-radius:99px}`;
const Wrap = ({ children }) => <div className="im"><style>{CSS}</style>{children}</div>;
const Load = () => <Wrap><div className="im-card im-note" style={{ textAlign: "center" }}>⏳ جارٍ التحميل…</div></Wrap>;

// أسماء الطلاب من الكشوف
async function rosterMap(api) { const R = obj(await api.maGet(api.MA_ROSTER)); const M = {}; Object.entries(R).forEach(([ck, c]) => arr(obj(c).students).forEach(s => { if (s && s.id) M[s.id] = { ...s, ck }; })); return { R, M }; }

// ══════════════════════════════════════════ ① حالاتي في خطط التدخل ══════════════════════════════════════════
const IV_ST = { plan: ["مخطط", "#64748b", "#f1f5f9"], run: ["قيد التنفيذ", "#1d4ed8", "#dbeafe"], done: ["مكتمل", "#15803d", "#dcfce7"] };
const ACTS = [["📚", "حصة علاجية"], ["📝", "واجب/نشاط علاجي"], ["👤", "مقابلة فردية"], ["📞", "تواصل مع ولي الأمر"], ["🔁", "إعادة قياس"], ["💬", "ملاحظة"]];
export const myIvs = (all, name) => arr(all).filter(v => v && v.id && v.owner && sameName(v.owner, name));
export function CasesBanner({ api, me, onOpen }) {
  const [n, setN] = useState(0);
  useEffect(() => { api.maGet(IV).then(v => setN(myIvs(Object.entries(obj(v)).map(([id, x]) => ({ ...x, id })), me.name).filter(x => x.st !== "done").length)).catch(() => {}); }, []);
  if (!n) return null;
  return <button type="button" onClick={onOpen} style={{ width: "100%", border: "none", cursor: "pointer", fontFamily: "Tajawal,inherit", textAlign: "right", borderRadius: 16, padding: "11px 14px", margin: "0 0 10px", color: "#fff", background: "linear-gradient(135deg,#7f1d1d,#b91c1c 55%,#c9a227)", display: "flex", gap: 10, alignItems: "center", direction: "rtl" }}>
    <span style={{ fontSize: 26 }}>🛠️</span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 15 }}>أُسندت إليك {ar(n)} خطة تدخل لطلاب يحتاجون دعمك</b><small style={{ fontWeight: 700, opacity: .92 }}>سجّل إجراءاتك وأعد قياس الطلاب ليظهر الأثر للإدارة</small></span><b>←</b></button>;
}
export function TeacherCases({ api, me }) {
  const [L, setL] = useState(null); const [RM, setRM] = useState({}); const [open, setOpen] = useState(null); const [f, setF] = useState({}); const [msg, setMsg] = useState("");
  const load = async () => { const [v, r] = await Promise.all([api.maGet(IV), rosterMap(api)]); setRM(r.M); setL(myIvs(Object.entries(obj(v)).map(([id, x]) => ({ ...x, id })), me.name).sort((a, b) => (a.st === "done") - (b.st === "done") || String(a.due || "").localeCompare(String(b.due || "")))); };
  useEffect(() => { load().catch(() => setL([])); }, []);
  const say = m => { setMsg(m); setTimeout(() => setMsg(""), 2600); };
  if (!L) return <Load />;
  const setV = (id, o) => setL(X => X.map(x => x.id === id ? { ...x, ...o } : x));
  const addLog = async v => { const e = f[v.id] || {}; if (!(e.t || "").trim() && !e.ty) return; const id = uid(); const o = { t: (e.t || "").trim().slice(0, 400), ty: e.ty || "ملاحظة", by: me.name, at: Date.now() }; await api.maPut(`${IV}/${v.id}/log/${id}`, o); setV(v.id, { log: { ...obj(v.log), [id]: o }, st: v.st === "plan" ? "run" : v.st }); if (v.st === "plan") await api.maPut(`${IV}/${v.id}/st`, "run"); setF(x => ({ ...x, [v.id]: {} })); say("✅ سُجّل الإجراء — يظهر للإدارة في مركز القيادة"); };
  const setPm = async (v, sid, val) => { const n = val === "" ? null : Math.max(0, Math.min(100, +val)); await api.maPut(`${IV}/${v.id}/pm/${ixKey(sid)}`, n); setV(v.id, { pm: { ...obj(v.pm), [ixKey(sid)]: n } }); };
  const setSt = async (v, st) => { await api.maPut(`${IV}/${v.id}/st`, st); setV(v.id, { st }); say(st === "done" ? "✅ أُغلقت الخطة — شكرًا لك" : "✅ حُدّثت الحالة"); };
  const open0 = L.filter(x => x.st !== "done").length;
  return <Wrap>
    <div className="im-hero"><h2>🛠️ حالاتي في خطط التدخل</h2><p>خطط أنشأتها الإدارة من «مركز القيادة والإنذار المبكر» وأسندتها إليك • {ar(open0)} مفتوحة • {ar(L.length - open0)} مكتملة</p></div>
    {msg && <div className="im-card" style={{ background: "#ecfdf5", fontWeight: 800, color: "#065f46" }}>{msg}</div>}
    {!L.length && <div className="im-card im-note" style={{ textAlign: "center" }}>لا توجد خطط تدخل مسندة إليك حاليًا 👍</div>}
    {L.map(v => { const S = IV_ST[v.st || "plan"]; const sids = arr(v.sids); const logs = Object.values(obj(v.log)).sort((a, b) => b.at - a.at); const pm = obj(v.pm); const PM = sids.map(s => pm[ixKey(s)]).filter(x => x != null); const pmA = PM.length ? Math.round(PM.reduce((a, b) => a + b, 0) / PM.length) : null; const late = v.due && v.st !== "done" && v.due < dkey(new Date()); const o = open === v.id; const e = f[v.id] || {};
      return <div key={v.id} className="im-card" style={{ display: "grid", gap: 8, borderInlineStart: `5px solid ${S[1]}` }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", cursor: "pointer" }} onClick={() => setOpen(o ? null : v.id)}>
          <b style={{ fontSize: 15.5, flex: "1 1 200px" }}>{v.title || "خطة تدخل"}</b><span className="im-pill" style={{ background: S[2], color: S[1] }}>{S[0]}</span>
          <span className="im-pill" style={{ background: "#eef2ff", color: "#3730a3" }}>👥 {ar(sids.length)} طالب</span>
          {v.due && <span className="im-pill" style={{ background: late ? "#fee2e2" : "#f8fafc", color: late ? "#b91c1c" : "#475569" }}>📅 {late ? "متأخرة — " : ""}حتى {hij(v.due)}</span>}
          {v.pre != null && <span className="im-pill" style={{ background: "#fef3c7", color: "#92400e" }}>قبل: {ar(v.pre)}٪{pmA != null ? ` ← بعد: ${ar(pmA)}٪` : ""}</span>}<b>{o ? "▲" : "▼"}</b></div>
        {v.note && <div className="im-note">📌 {v.note}</div>}
        {o && <>
          <div style={{ display: "grid", gap: 5 }}><b style={{ color: NAVY, fontSize: 13.5 }}>👥 الطلاب وإعادة القياس (درجة الطالب ٪ بعد العلاج)</b>
            {sids.map(sid => { const s = RM[sid] || {}; const val = pm[ixKey(sid)]; return <div key={sid} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", border: "1px solid #e2e8f0", borderRadius: 12, padding: "6px 10px" }}><b style={{ flex: "1 1 160px" }}>{s.name || sid}</b><small className="im-note">{s.ck && api.maClassName ? api.maClassName(s.ck) : ""}</small><input className="im-inp" type="number" min="0" max="100" style={{ width: 90 }} defaultValue={val ?? ""} placeholder="٪" onBlur={ev => setPm(v, sid, ev.target.value)} />{val != null && v.pre != null && <span className="im-pill" style={{ background: val >= v.pre ? "#dcfce7" : "#fee2e2", color: val >= v.pre ? "#15803d" : "#b91c1c" }}>{val >= v.pre ? "▲" : "▼"} {ar(Math.abs(Math.round(val - v.pre)))}</span>}</div>; })}</div>
          <div style={{ display: "grid", gap: 6, background: "#f8fafc", borderRadius: 14, padding: 10 }}><b style={{ color: NAVY, fontSize: 13.5 }}>➕ تسجيل إجراء</b>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{ACTS.map(([ic, t]) => <button key={t} className={`im-btn s${e.ty === t ? " on" : ""}`} onClick={() => setF(x => ({ ...x, [v.id]: { ...e, ty: t } }))}>{ic} {t}</button>)}</div>
            <textarea className="im-inp" rows={2} value={e.t || ""} onChange={ev => setF(x => ({ ...x, [v.id]: { ...e, t: ev.target.value } }))} placeholder="ماذا نُفّذ؟ ومع من؟ وما النتيجة؟" />
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="im-btn p" onClick={() => addLog(v)}>💾 حفظ الإجراء</button><span style={{ flex: 1 }} />{v.st !== "run" && v.st !== "done" && <button className="im-btn s" onClick={() => setSt(v, "run")}>▶️ بدء التنفيذ</button>}{v.st !== "done" ? <button className="im-btn s t" onClick={() => setSt(v, "done")}>✅ إكمال الخطة</button> : <button className="im-btn s" onClick={() => setSt(v, "run")}>↩️ إعادة فتح</button>}</div></div>
          {logs.length > 0 && <div style={{ display: "grid", gap: 4 }}><b style={{ color: NAVY, fontSize: 13.5 }}>🗂️ سجل الإجراءات ({ar(logs.length)})</b>{logs.map((l, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, borderBottom: "1px dashed #e2e8f0", paddingBottom: 4 }}><b style={{ color: "#0f766e" }}>{l.ty}</b> — {l.t} <span style={{ color: "#94a3b8" }}>• {l.by} • {hij(dkey(new Date(l.at)))}</span></div>)}</div>}
        </>}</div>; })}
  </Wrap>;
}

// ══════════════════════════════════════════ ② ملخص الأسبوع لولي الأمر ══════════════════════════════════════════
async function stuWeek(api, me, w0) {
  const w1 = addD(w0, 4); const sid = me.sid; const ck = me.ck;
  const [A, Lt, B, G, Q, K] = await Promise.all([api.fbRange(api.MA_ATT, w0, w1).catch(() => ({})), api.fbRange(api.MA_LATE, w0, w1).catch(() => ({})), api.fbRange(api.BN_NODE, w0, w1).catch(() => ({})), api.maGet(`${GSTU}/${ck}/${ixKey(sid)}`).catch(() => null), api.maGet(`${QIX}/${sid}`).catch(() => null), api.maGet(`${ACK}/${w0}/${ck}/${ixKey(sid)}`).catch(() => null)]);
  const days = [0, 1, 2, 3, 4].map(i => addD(w0, i)).filter(k => k <= dkey(new Date())); const D = [];
  days.forEach(k => { const r = obj(obj(A[k])[ck]); const rec = !!(r.absent || r.total); const ab = arr(r.absent).some(a => a && (a.id === sid || (a.name && sameName(a.name, me.name)))); const lt = arr(Object.values(obj(Lt[k]))).some(x => x && (x.id === sid || (x.name && sameName(x.name, me.name)))); D.push({ k, rec, ab, lt }); });
  const beh = []; Object.values(obj(B)).forEach(day => Object.values(obj(day)).forEach(x => { if (x && (x.sid === sid || (x.name && sameName(x.name, me.name) && x.ck === ck))) beh.push(x); }));
  const grades = Object.values(obj(G)).filter(x => x && x.d >= w0 && x.d <= w1);
  const qr = Object.values(obj(Q)).filter(x => x && x.dk >= w0 && x.dk <= w1);
  return { w0, w1, D, beh, grades, qr, ack: K };
}
export function ParentWeekly({ api, me }) {
  const sid = me.sid; const [w0, setW0] = useState(wkStart()); const [W, setW] = useState(null); const [busy, setBusy] = useState(false);
  useEffect(() => { if (!sid || !me.ck) return; setW(null); stuWeek(api, me, w0).then(setW).catch(() => setW({ err: 1 })); }, [w0]);
  if (!sid || !me.ck) return null;
  if (!W) return <Load />;
  if (W.err) return <Wrap><div className="im-card im-note">تعذّر تحميل ملخص الأسبوع</div></Wrap>;
  const ab = W.D.filter(d => d.ab).length, lt = W.D.filter(d => d.lt).length, rec = W.D.filter(d => d.rec).length; const pos = W.beh.filter(x => x.pv || /إيجابي|تميز|متميز/.test(x.cat || "")).length; const neg = W.beh.length - pos;
  const gP = W.grades.map(x => typeof x.v === "number" && x.mx ? x.v / x.mx * 100 : null).filter(v => v != null); const gA = gP.length ? Math.round(gP.reduce((a, b) => a + b, 0) / gP.length) : null;
  const qT = W.qr.filter(x => x.k === "t").length, qM = W.qr.filter(x => x.k === "m").length;
  const score = (ab ? -2 * ab : 1) + (lt ? -lt : 0) + (neg ? -neg : 0) + (gA != null ? (gA >= 85 ? 2 : gA >= 65 ? 1 : -1) : 0) + (qT ? 1 : 0);
  const verdict = score >= 2 ? ["🌟 أسبوع متميز", "#15803d", "واصل هذا التميز — فخورون بك"] : score >= 0 ? ["👍 أسبوع جيد", "#1d4ed8", "أداء جيد، ونتطلع للأفضل"] : ["⚠️ أسبوع يحتاج متابعتكم", "#b91c1c", "نأمل التواصل مع المدرسة ومتابعة ما يلي"];
  const isCur = w0 === wkStart();
  const ackIt = async () => { setBusy(true); const o = { at: Date.now(), n: me.name || "" }; await api.maPut(`${ACK}/${w0}/${me.ck}/${ixKey(sid)}`, o); setW(x => ({ ...x, ack: o })); setBusy(false); };
  const Row = ({ ic, t, v, c, sub }) => <div style={{ display: "flex", gap: 10, alignItems: "center", borderBottom: "1px dashed #e2e8f0", padding: "7px 0" }}><span style={{ fontSize: 22 }}>{ic}</span><div style={{ flex: 1 }}><b style={{ fontSize: 14 }}>{t}</b>{sub && <div className="im-note" style={{ fontSize: 12 }}>{sub}</div>}</div><b style={{ color: c, fontSize: 15 }}>{v}</b></div>;
  return <Wrap>
    <div className="im-hero" style={{ background: `linear-gradient(135deg,${NAVY},#1e3a8a 60%,${verdict[1]})` }}><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ flex: 1 }}><h2>📬 ملخص الأسبوع — {me.name}</h2><p>من {dayN(W.w0)} {hij(W.w0)} إلى {dayN(W.w1)} {hij(W.w1)}</p></div>
      <div style={{ display: "flex", gap: 6 }}><button className="im-btn s" onClick={() => setW0(addD(w0, -7))}>→ السابق</button>{!isCur && <button className="im-btn s g" onClick={() => setW0(wkStart())}>هذا الأسبوع</button>}</div></div>
      <div style={{ marginTop: 8, fontSize: 18, fontWeight: 900 }}>{verdict[0]}</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .92 }}>{verdict[2]}</div></div>
    <div className="im-card">
      <Row ic="🗓️" t="الحضور" v={rec ? (ab ? `غاب ${ar(ab)} يوم` : "منتظم ✅") : "—"} c={ab ? "#b91c1c" : "#15803d"} sub={W.D.filter(d => d.ab).map(d => dayN(d.k)).join("، ") || (rec ? `حضر ${ar(rec)} أيام` : "لم يُرصد بعد")} />
      <Row ic="🌅" t="التأخر الصباحي" v={lt ? `${ar(lt)} مرة` : "لا يوجد ✅"} c={lt ? "#b45309" : "#15803d"} sub={W.D.filter(d => d.lt).map(d => dayN(d.k)).join("، ")} />
      <Row ic="📝" t="الدرجات المرصودة" v={gA != null ? `${ar(gA)}٪` : "—"} c={gA == null ? "#64748b" : gA >= 85 ? "#15803d" : gA >= 65 ? "#1d4ed8" : "#b91c1c"} sub={W.grades.map(x => `${x.s}: ${x.v === "غ" ? "غائب" : `${ar(x.v)}/${ar(x.mx)}`}`).join(" • ") || "لا توجد درجات هذا الأسبوع"} />
      <Row ic="🧭" t="السلوك" v={W.beh.length ? `${neg ? `${ar(neg)} ملاحظة` : ""}${pos ? ` • ${ar(pos)} إشادة` : ""}` : "ممتاز ✅"} c={neg ? "#b91c1c" : "#15803d"} sub={W.beh.map(x => x.cat || x.note).filter(Boolean).slice(0, 4).join("، ")} />
      <Row ic="📖" t="حلقة القرآن" v={qT + qM ? `تسميع ${ar(qT)} • مراجعة ${ar(qM)}` : "—"} c="#0f766e" sub={(() => { const n = W.qr.filter(x => x.k === "t" && +x.s).reduce((a, x) => a + Math.max(0, (+x.a2 || 0) - (+x.a1 || 0) + 1), 0); return n ? `سمّع ${ar(n)} آية هذا الأسبوع` : ""; })()} />
    </div>
    <div className="im-card" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", borderTop: `4px solid ${GOLD}` }}>
      {W.ack ? <b style={{ color: "#15803d" }}>✅ اطّلعتم على ملخص هذا الأسبوع — شكرًا لمتابعتكم</b> : <><span className="im-note" style={{ flex: 1 }}>اضغط «اطّلعت» ليعرف المعلمون والإدارة أنكم تابعتم أسبوع ابنكم.</span><button className="im-btn p" disabled={busy} onClick={ackIt}>{busy ? "⏳" : "✅ اطّلعت على ملخص الأسبوع"}</button></>}</div>
  </Wrap>;
}

// ══════════════════════════════════════════ ③ التقرير التنفيذي الأسبوعي ══════════════════════════════════════════
async function weekData(api, w0) {
  const w1 = addD(w0, 4); const [A, Lt, B, G] = await Promise.all([api.fbRange(api.MA_ATT, w0, w1).catch(() => ({})), api.fbRange(api.MA_LATE, w0, w1).catch(() => ({})), api.fbRange(api.BN_NODE, w0, w1).catch(() => ({})), api.maGet(GR).catch(() => ({}))]);
  const days = Object.keys(obj(A)).filter(k => k >= w0 && k <= w1).sort(); let ab = 0, tot = 0; const cls = {}; const stu = {}; const byA = {};
  days.forEach(k => Object.entries(obj(A[k])).forEach(([ck, r]) => { if (!r || typeof r !== "object") return; const L = arr(r.absent); ab += L.length; tot += +r.total || 0; const c = cls[ck] = cls[ck] || { ab: 0, tot: 0 }; c.ab += L.length; c.tot += +r.total || 0; L.forEach(a => { const id = (a && (a.id || a.name)) || "?"; const s = stu[id] = stu[id] || { n: a && a.name, ck, c: 0 }; s.c++; }); if (r.by) byA[r.by] = (byA[r.by] || 0) + 1; }));
  const lates = Object.entries(obj(Lt)).filter(([k]) => k >= w0 && k <= w1).reduce((a, [, v]) => a + arr(Object.values(obj(v))).filter(x => x && x.id).length, 0);
  const beh = []; Object.entries(obj(B)).forEach(([k, d]) => { if (k >= w0 && k <= w1) Object.values(obj(d)).forEach(x => x && beh.push(x)); });
  const grs = Object.values(obj(G)).filter(r => r && r.at && dkey(new Date(r.at)) >= w0 && dkey(new Date(r.at)) <= w1);
  return { w0, w1, days, ab, tot, cls, stu, byA, lates, beh, grs };
}
export function ExecWeek({ api }) {
  const [w0, setW0] = useState(wkStart()); const [T, setT] = useState(null); const [P, setP] = useState(null); const [X, setX] = useState(null); const [tab, setTab] = useState("kpi"); const [msg, setMsg] = useState("");
  useEffect(() => { setT(null); (async () => { const [cur, prev, iv, ack, ros, tt, prep] = await Promise.all([weekData(api, w0), weekData(api, addD(w0, -7)), api.maGet(IV), api.maGet(`${ACK}/${w0}`), api.maGet(api.MA_ROSTER), api.tt().catch(() => null), api.maGet(`school-prep/w/${w0}`).catch(() => null)]); setT(cur); setP(prev); setX({ iv: Object.entries(obj(iv)).map(([id, x]) => ({ ...x, id })), ack: obj(ack), ros: obj(ros), tt, prep: obj(prep) }); })().catch(() => setT({ err: 1 })); }, [w0]);
  if (!T || !X) return <Load />;
  if (T.err) return <Wrap><div className="im-card im-note">تعذّر تحميل البيانات</div></Wrap>;
  const name = ck => api.maClassName ? api.maClassName(ck) : ck;
  const rate = d => d.tot ? Math.round((1 - d.ab / d.tot) * 1000) / 10 : null;
  const dl = (a, b, good = "up") => { if (a == null || b == null) return null; const d = Math.round((a - b) * 10) / 10; if (!d) return <em style={{ color: "#64748b" }}>= كالأسبوع الماضي</em>; const ok = good === "up" ? d > 0 : d < 0; return <em style={{ color: ok ? "#15803d" : "#b91c1c" }}>{d > 0 ? "▲" : "▼"} {ar(Math.abs(d))} عن الأسبوع الماضي</em>; };
  const ivs = X.iv; const ivOpen = ivs.filter(v => v.st !== "done").length; const ivDone = ivs.filter(v => v.st === "done").length; const ivLate = ivs.filter(v => v.st !== "done" && v.due && v.due < dkey(new Date())).length; const ivNoAct = ivs.filter(v => v.st !== "done" && !Object.keys(obj(v.log)).length).length;
  const stuN = Object.values(X.ros).reduce((a, c) => a + arr(obj(c).students).length, 0); const ackN = Object.values(X.ack).reduce((a, c) => a + Object.keys(obj(c)).length, 0);
  // مؤشر استخدام المعلمين
  const teachers = ((X.tt && X.tt.T) || []).map(n => String(n || "").replace(/\s*\(.*?\)\s*/g, "").trim()).filter(Boolean);
  const prepR = obj(X.prep.R); const prepOf = n => { const e = Object.values(prepR).find(x => x && x.n && sameName(x.n, n)); return e && e.p != null ? +e.p : null; };
  const U = teachers.map(n => { const att = Object.entries(T.byA).filter(([b]) => sameName(b, n)).reduce((a, [, c]) => a + c, 0); const gr = T.grs.filter(r => sameName(r.teacher || r.by || "", n)).length; const bh = T.beh.filter(x => sameName(x.by || "", n)).length; const pr = prepOf(n);
    const sc = Math.round(((pr != null ? Math.min(100, pr) : 0) * .4) + Math.min(att, 5) / 5 * 25 + Math.min(gr, 2) / 2 * 20 + Math.min(bh, 3) / 3 * 15); return { n, att, gr, bh, pr, sc }; }).sort((a, b) => b.sc - a.sc);
  const clsL = Object.entries(T.cls).map(([ck, c]) => ({ ck, ...c, r: c.tot ? c.ab / c.tot : 0 })).sort((a, b) => b.r - a.r);
  const stu3 = Object.values(T.stu).filter(s => s.c >= 3).sort((a, b) => b.c - a.c);
  const notify = async () => { const cls = Object.keys(X.ros); if (!api.push) return; const r = await api.push({ to: { cls }, title: "📬 ملخص أسبوع ابنكم جاهز", body: "اطّلعوا على الحضور والدرجات والسلوك والقرآن لهذا الأسبوع، واضغطوا «اطّلعت»", url: "/#parent", tag: "wk-" + w0 }); setMsg(r && r.ok ? "✅ أُرسل الإشعار لأولياء الأمور المفعّلين" : "⚠️ تعذّر الإرسال — تأكد من تفعيل الإشعارات"); setTimeout(() => setMsg(""), 3500); };
  const print = () => { const k = (v, l) => `<div><b>${v}</b>${l}</div>`; api.print(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>التقرير التنفيذي الأسبوعي</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:11.5px}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:54px}h1{color:${NAVY};font-size:17px;margin:0;text-align:center}h2{background:${NAVY};color:#fff;font-size:12.5px;padding:4px 10px;border-radius:6px;margin:10px 0 5px}table{width:100%;border-collapse:collapse}th{background:#e2e8f0;color:${NAVY};padding:4px;border:1px solid #94a3b8}td{border:1px solid #94a3b8;padding:4px;text-align:center}.k{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}.k div{border:1.5px solid #cbd5e1;border-radius:8px;padding:6px;text-align:center}.k b{display:block;font-size:17px;color:${NAVY}}</style></head><body>
<div class="hd"><div style="font-weight:800;font-size:10.5px;line-height:1.6">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(api.school || "")}</div><div><h1>التقرير التنفيذي الأسبوعي</h1><div style="text-align:center;font-weight:800;color:${GOLD}">من ${hij(T.w0)} إلى ${hij(T.w1)}</div></div>${api.moeLogo ? `<img src="${api.moeLogo}">` : "<span></span>"}</div>
<div class="k">${k(rate(T) != null ? ar(rate(T)) + "٪" : "—", "نسبة حضور الطلاب")}${k(ar(T.ab), "حالة غياب")}${k(ar(T.lates), "حالة تأخر")}${k(ar(T.beh.length), "ملاحظة سلوكية")}${k(ar(T.grs.length), "اختبار مرصود")}${k(ar(ivOpen), "خطة تدخل مفتوحة")}${k(ar(ivDone), "خطة مكتملة")}${k(stuN ? ar(Math.round(ackN / stuN * 100)) + "٪" : "—", "اطّلاع أولياء الأمور")}</div>
<h2>الفصول الأعلى غيابًا</h2><table><tr><th>الفصل</th><th>الغياب</th><th>النسبة</th></tr>${clsL.slice(0, 8).map(c => `<tr><td>${esc(name(c.ck))}</td><td>${ar(c.ab)}</td><td>${ar(Math.round(c.r * 1000) / 10)}٪</td></tr>`).join("")}</table>
<h2>طلاب غابوا ٣ أيام فأكثر هذا الأسبوع</h2><table><tr><th>الطالب</th><th>الفصل</th><th>أيام الغياب</th></tr>${stu3.map(s => `<tr><td style="text-align:right">${esc(s.n || "")}</td><td>${esc(name(s.ck))}</td><td>${ar(s.c)}</td></tr>`).join("") || "<tr><td colspan=3>لا يوجد</td></tr>"}</table>
<h2>مؤشر استخدام المعلمين للموقع</h2><table><tr><th>المعلم</th><th>التحضير ٪</th><th>رصد الغياب</th><th>الدرجات</th><th>الملاحظات</th><th>المؤشر</th></tr>${U.map(u => `<tr><td style="text-align:right">${esc(u.n)}</td><td>${u.pr == null ? "—" : ar(u.pr)}</td><td>${ar(u.att)}</td><td>${ar(u.gr)}</td><td>${ar(u.bh)}</td><td><b>${ar(u.sc)}</b></td></tr>`).join("")}</table>
<div style="display:flex;justify-content:space-around;margin-top:20px;font-weight:800"><div>وكيل المدرسة<br><br>..........</div><div>مدير المدرسة<br><br>..........</div></div><script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); };
  return <Wrap>
    <div className="im-hero"><div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ flex: 1 }}><h2>📊 التقرير التنفيذي الأسبوعي</h2><p>من {dayN(T.w0)} {hij(T.w0)} إلى {dayN(T.w1)} {hij(T.w1)} • مقارنة بالأسبوع الماضي</p></div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><button className="im-btn s" onClick={() => setW0(addD(w0, -7))}>→ السابق</button>{w0 !== wkStart() && <button className="im-btn s g" onClick={() => setW0(wkStart())}>هذا الأسبوع</button>}<button className="im-btn s g" onClick={print}>🖨️ طباعة / PDF</button></div></div></div>
    {msg && <div className="im-card" style={{ fontWeight: 800 }}>{msg}</div>}
    <div className="im-tabs">{[["kpi", "🎯 مؤشرات الأسبوع"], ["ex", `🚨 الاستثناءات (${ar(stu3.length + ivLate + ivNoAct)})`], ["use", "👩‍🏫 استخدام المعلمين"], ["par", "📬 تفاعل أولياء الأمور"], ["iv", "🛠️ خطط التدخل"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
    {tab === "kpi" && <div className="im-kpis">
      {[[rate(T) != null ? ar(rate(T)) + "٪" : "—", "نسبة حضور الطلاب", "#15803d", dl(rate(T), rate(P))], [ar(T.ab), "حالة غياب", "#b91c1c", dl(T.ab, P.ab, "down")], [ar(T.lates), "حالة تأخر صباحي", "#b45309", dl(T.lates, P.lates, "down")], [ar(T.beh.length), "ملاحظة سلوكية", "#7c3aed", dl(T.beh.length, P.beh.length, "down")], [ar(T.grs.length), "اختبار رُصدت درجاته", "#1d4ed8", dl(T.grs.length, P.grs.length)], [ar(ivOpen), "خطة تدخل مفتوحة", "#c2410c", null], [ar(ivDone), "خطة تدخل مكتملة", "#0f766e", null], [stuN ? ar(Math.round(ackN / stuN * 100)) + "٪" : "—", "اطّلاع أولياء الأمور على الملخص", NAVY, null]].map(([v, l, c, d], i) => <div key={i} className="im-kpi" style={{ "--c": c }}><b>{v}</b><small>{l}</small><div>{d}</div></div>)}</div>}
    {tab === "ex" && <div style={{ display: "grid", gap: 10 }}>
      <div className="im-card"><b style={{ color: NAVY }}>👤 طلاب غابوا ٣ أيام فأكثر هذا الأسبوع ({ar(stu3.length)})</b><div style={{ display: "grid", gap: 4, marginTop: 6 }}>{stu3.map((s, i) => <div key={i} style={{ display: "flex", gap: 8, fontWeight: 800, fontSize: 13 }}><span style={{ flex: 1 }}>{s.n}</span><span className="im-note">{name(s.ck)}</span><span className="im-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>{ar(s.c)} أيام</span></div>)}{!stu3.length && <span className="im-note">لا يوجد ✅</span>}</div></div>
      <div className="im-card"><b style={{ color: NAVY }}>🏫 الفصول الأعلى غيابًا</b><div style={{ display: "grid", gap: 5, marginTop: 6 }}>{clsL.slice(0, 6).map(c => <div key={c.ck} style={{ display: "grid", gridTemplateColumns: "110px 1fr 70px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span>{name(c.ck)}</span><div className="im-bar"><i style={{ width: `${Math.min(100, c.r * 400)}%`, background: "#ef4444" }} /></div><span style={{ color: "#b91c1c" }}>{ar(Math.round(c.r * 1000) / 10)}٪</span></div>)}</div></div>
      <div className="im-card"><b style={{ color: NAVY }}>🛠️ خطط تدخل تحتاج انتباهك</b><div className="im-note" style={{ marginTop: 4 }}>{ar(ivLate)} خطة تجاوزت موعدها • {ar(ivNoAct)} خطة مفتوحة بلا أي إجراء مسجّل</div>{ivs.filter(v => v.st !== "done" && ((v.due && v.due < dkey(new Date())) || !Object.keys(obj(v.log)).length)).map(v => <div key={v.id} style={{ fontSize: 13, fontWeight: 800, borderBottom: "1px dashed #e2e8f0", padding: "5px 0" }}>{v.title} <span className="im-note">— {v.owner || "بلا مسؤول"}{v.due ? ` • حتى ${hij(v.due)}` : ""}</span></div>)}</div>
      <div className="im-card"><b style={{ color: NAVY }}>👩‍🏫 معلمون بلا نشاط مسجّل هذا الأسبوع</b><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{U.filter(u => !u.att && !u.gr && !u.bh).map(u => <span key={u.n} className="im-pill" style={{ background: "#fef3c7", color: "#92400e" }}>{u.n}</span>)}{!U.filter(u => !u.att && !u.gr && !u.bh).length && <span className="im-note">الجميع نشط ✅</span>}</div></div></div>}
    {tab === "use" && <div className="im-card" style={{ overflowX: "auto" }}><b style={{ color: NAVY }}>👩‍🏫 مؤشر استخدام المعلمين للموقع</b><div className="im-note">المؤشر من ١٠٠: التحضير ٤٠ (من ملف التحضير الأسبوعي إن رُفع) • رصد غياب الحصص ٢٥ • رصد الدرجات ٢٠ • الملاحظات السلوكية ١٥ — يكشف من يحتاج دعمًا في استخدام الموقع حتى تكتمل البيانات.</div>
      <table className="im-t" style={{ marginTop: 8, minWidth: 620 }}><thead><tr><th>المعلم</th><th>التحضير ٪</th><th>رصد الغياب</th><th>اختبارات مرصودة</th><th>ملاحظات سلوكية</th><th>المؤشر</th></tr></thead><tbody>{U.map(u => <tr key={u.n}><td style={{ textAlign: "right", fontWeight: 800 }}>{u.n}</td><td>{u.pr == null ? "—" : ar(u.pr)}</td><td>{ar(u.att)}</td><td>{ar(u.gr)}</td><td>{ar(u.bh)}</td><td><div style={{ display: "flex", gap: 6, alignItems: "center" }}><div className="im-bar" style={{ flex: 1 }}><i style={{ width: `${u.sc}%`, background: u.sc >= 70 ? "#16a34a" : u.sc >= 40 ? "#f59e0b" : "#ef4444" }} /></div><b>{ar(u.sc)}</b></div></td></tr>)}</tbody></table></div>}
    {tab === "par" && <div className="im-card" style={{ display: "grid", gap: 8 }}><div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: NAVY, flex: 1 }}>📬 اطّلاع أولياء الأمور على ملخص الأسبوع: {ar(ackN)} من {ar(stuN)} ({stuN ? ar(Math.round(ackN / stuN * 100)) : "٠"}٪)</b>{api.push && <button className="im-btn t" onClick={notify}>🔔 إشعار أولياء الأمور بالملخص</button>}</div>
      <div className="im-note">يظهر الملخص لولي الأمر في بوابته (تبويب «📬 ملخص الأسبوع»)، ويضغط «اطّلعت». أرسل الإشعار كل خميس بعد اعتماد الغياب.</div>
      {Object.entries(X.ros).map(([ck, c]) => { const n = arr(obj(c).students).length; const a = Object.keys(obj(X.ack[ck])).length; return n ? <div key={ck} style={{ display: "grid", gridTemplateColumns: "110px 1fr 80px", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 800 }}><span>{name(ck)}</span><div className="im-bar"><i style={{ width: `${a / n * 100}%`, background: "#0f766e" }} /></div><span>{ar(a)} / {ar(n)}</span></div> : null; })}</div>}
    {tab === "iv" && <div className="im-card" style={{ display: "grid", gap: 6 }}><b style={{ color: NAVY }}>🛠️ خطط التدخل وإجراءات المعلمين</b><div className="im-note">تُنشأ الخطط من «مركز القيادة والإنذار المبكر» وتُسند لمعلم؛ يسجّل المعلم إجراءاته وإعادة القياس من بطاقة «حالاتي في خطط التدخل».</div>
      {ivs.sort((a, b) => (a.st === "done") - (b.st === "done")).map(v => { const S = IV_ST[v.st || "plan"]; const lg = Object.values(obj(v.log)).sort((a, b) => b.at - a.at); const PM = Object.values(obj(v.pm)).filter(x => x != null); const pmA = PM.length ? Math.round(PM.reduce((a, b) => a + b, 0) / PM.length) : null;
        return <div key={v.id} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 10px", borderInlineStart: `4px solid ${S[1]}` }}><div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}><b style={{ flex: 1 }}>{v.title}</b><span className="im-pill" style={{ background: S[2], color: S[1] }}>{S[0]}</span><span className="im-pill" style={{ background: "#f1f5f9" }}>👤 {v.owner || "—"}</span>{v.pre != null && <span className="im-pill" style={{ background: "#fef3c7", color: "#92400e" }}>{ar(v.pre)}٪{pmA != null ? ` ← ${ar(pmA)}٪` : ""}</span>}</div>
          <div className="im-note">{lg.length ? `📝 ${ar(lg.length)} إجراء • آخرها: ${lg[0].ty} — ${lg[0].t}` : "لا إجراءات مسجّلة بعد"}</div></div>; })}{!ivs.length && <span className="im-note">لا توجد خطط بعد</span>}</div>}
  </Wrap>;
}
