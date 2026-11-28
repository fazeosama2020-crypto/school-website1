// ══════════════════════════════════════════════════════════════════
// 🛡️ الاحتياط اليومي: تنبيه المعلم • توقيعه بالاستلام • ملاحظاته وملاحظات الإدارة • علامة على أيقونة التطبيق
// school-sbsign/{يوم}/{ti}/{p} = {k:"fix"|"sub", r, ck, sig, at, note, adm, admBy, admAt, rem}
// المصدر: الاحتياط الثابت في الجدول (RS) + الانتظار المسند لغياب معلم (school-ttlog sub)
// ══════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";

const NODE = "school-sbsign", LOG = "school-ttlog";
const NAVY = "#0b2545", GOLD = "#c9a227";
const DN = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const DEF_T = [["07:30", "08:15"], ["08:15", "09:00"], ["09:00", "09:45"], ["10:05", "10:45"], ["10:45", "11:25"], ["11:25", "12:05"], ["12:05", "12:45"]];
const ar = n => String(n ?? "").replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const obj = v => (v && typeof v === "object" ? v : {});
const arr = v => Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
const clean = n => String(n || "").replace(/\s*\(.*?\)\s*/g, "").trim();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const toMin = t => { const m = String(t || "").match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
const fmt = t => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mm = m % 60; return ar(`${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")}`); };
const cls = ck => { const [g, c] = String(ck || "").split("-"); return g && c ? `${ar(c)}/${ar(g)}` : ""; };
const when = ms => { try { return new Date(ms).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; } };
const nm = n => String(n || "").replace("الإثنين", "الاثنين");

async function loadDay(api, dk) {
  const [a, c, l, s] = await Promise.all([api.maGet(api.TT_NODE), api.maGet(api.TT_CFG), api.maGet(`${LOG}/${dk}`), api.maGet(`${NODE}/${dk}`)]);
  const T = api.ttFresh(a); const times = (c && Array.isArray(c.times) && c.times.length ? c.times : DEF_T).slice(0, T.P || 7);
  const dn = DN[new Date(dk + "T12:00:00").getDay()]; const di = T.D.findIndex(x => nm(x) === dn);
  return { T, times, di, dn, log: obj(l), sg: obj(s) };
}
// قائمة احتياط اليوم: [{ti, p, k, r, ck}]
function dayList(S) {
  const { T, di, log, times } = S; if (di < 0) return [];
  const out = []; const R = (T.RS && T.RS[T.D[di]]) || (T.R && T.R[T.D[di]]) || [];
  const subs = Object.entries(log).filter(([k, v]) => v && v.st === "sub" && v.sub != null && v.sub !== "" && +k.split("_")[0] === di).map(([k, v]) => { const [, p, ck] = k.split("_"); return { ti: +v.sub, p: +p, k: "sub", ck }; });
  subs.forEach(x => out.push(x));
  for (let p = 0; p < times.length; p++) arr(R[p]).forEach((ti, r) => { if (ti === null || ti === "" || ti === undefined) return; ti = +ti; if (ti < 0 || out.some(x => x.ti === ti && x.p === p)) return; out.push({ ti, p, k: "fix", r: r + 1 }); });
  return out.sort((a, b) => a.p - b.p || (a.k === "sub" ? -1 : 1));
}
const lesOf = (S, ti) => { const { T, di } = S; if (di < 0) return []; const L = []; Object.entries(T.C || {}).forEach(([ck, G]) => (G[di] || []).forEach((c, p) => { if (c && c[1] === ti) { const g = S.log[`${di}_${p}_${ck}`]; if (!(g && (g.st === "sub" || g.st === "absent"))) L.push({ p, ck, s: (T.SA && T.SA[c[0]]) || T.S[c[0]] || "" }); } })); return L.sort((a, b) => a.p - b.p); };
const label = x => x.k === "sub" ? `انتظار — فصل ${cls(x.ck)}` : `احتياط ${ar(x.r)}`;
const setBadge = n => { try { if (navigator.setAppBadge) { n > 0 ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } } catch {} };

const CSS = `.sb{direction:rtl;font-family:Tajawal,system-ui,sans-serif;display:grid;gap:12px;color:#0f172a}.sb *{box-sizing:border-box}
.sb-hero{border-radius:22px;padding:15px 17px;color:#fff;background:radial-gradient(circle at 12% 10%,rgba(201,162,39,.42),transparent 40%),linear-gradient(135deg,#0b2545,#1e3a8a);border-bottom:4px solid #c9a227}
.sb-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:12px 14px;box-shadow:0 2px 10px rgba(15,23,42,.04)}
.sb-it{border:1.5px solid #e2e8f0;border-radius:16px;padding:10px 12px;display:grid;gap:7px;background:#fff}.sb-it.ok{border-color:#86efac;background:#f0fdf4}.sb-it.now{border-color:#c9a227;box-shadow:0 0 0 3px #fef3c7}
.sb-btn{font:inherit;font-weight:800;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:7px 13px;cursor:pointer}.sb-btn.p{background:#0b2545;color:#fff;border-color:#0b2545}.sb-btn.g{background:#c9a227;border-color:#c9a227}.sb-btn.s{padding:4px 10px;font-size:12.5px}.sb-btn:disabled{opacity:.5}
.sb-inp{font:inherit;border:1px solid #cbd5e1;border-radius:10px;padding:7px 10px;width:100%}
.sb-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:800;white-space:nowrap}
.sb-note{font-size:12.5px;color:#64748b;font-weight:700;line-height:1.7}
.sb-t{width:100%;border-collapse:collapse;font-size:13px}.sb-t th{background:#0b2545;color:#fff;padding:6px;font-weight:800}.sb-t td{border-bottom:1px solid #e2e8f0;padding:7px 6px;vertical-align:middle}`;

// ══════════ المعلم: احتياطي اليوم والتوقيع ══════════
export function SbTeacher({ api, me }) {
  const dk = dayKey(); const [S, setS] = useState(null); const [ti, setTi] = useState(-1); const [sign, setSign] = useState(null); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false); const [now, setNow] = useState(new Date());
  const load = async () => { const s = await loadDay(api, dk); setS(s); setTi(api.sttFindMe(s.T, me.name)); };
  useEffect(() => { load(); const iv = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(iv); }, []);
  const mine = useMemo(() => (S && ti >= 0 ? dayList(S).filter(x => x.ti === ti) : []), [S, ti]);
  const rec = p => obj(obj(obj(S && S.sg)[ti])[p]);
  useEffect(() => { if (S && ti >= 0) setBadge(mine.filter(x => !rec(x.p).at).length); }, [S, ti, mine.length]);
  if (!S) return <div className="sb"><style>{CSS}</style><div className="sb-card sb-note" style={{ textAlign: "center" }}>⏳</div></div>;
  if (ti < 0) return <div className="sb"><style>{CSS}</style><div className="sb-card sb-note">لم يُعثر على اسمك في الجدول المدرسي. راجع الإدارة لمطابقة الاسم.</div></div>;
  const nowM = now.getHours() * 60 + now.getMinutes(); const les = lesOf(S, ti);
  const save = async (x, sig) => { setBusy(true); const v = { ...rec(x.p), k: x.k, r: x.r || null, ck: x.ck || null, sig, at: Date.now(), note: note.trim() }; await api.maPut(`${NODE}/${dk}/${ti}/${x.p}`, v); setS(s => ({ ...s, sg: { ...s.sg, [ti]: { ...obj(s.sg[ti]), [x.p]: v } } })); setSign(null); setNote(""); setBusy(false); };
  const next = [...les.map(l => ({ ...l, t: "les" })), ...mine.map(m => ({ ...m, t: "sb" }))].filter(x => S.times[x.p] && toMin(S.times[x.p][1]) > nowM).sort((a, b) => a.p - b.p)[0];
  return <div className="sb"><style>{CSS}</style>
    <div className="sb-hero"><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🛡️ {S.dn} — احتياطي وحصصي اليوم</div><b style={{ fontSize: 20 }}>أ/ {clean(S.T.T[ti])}</b>
      <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{ar(les.length)} حصص • {ar(mine.length)} احتياط/انتظار • {ar(mine.filter(x => rec(x.p).at).length)} موقّع</div>
      {next && <div style={{ marginTop: 8, background: "rgba(255,255,255,.12)", borderRadius: 14, padding: "8px 10px", fontWeight: 800 }}>⏭️ التالي: الحصة {ORD[next.p]} ({fmt(S.times[next.p][0])}) — {next.t === "les" ? `${next.s} فصل ${cls(next.ck)}` : label(next)}{toMin(S.times[next.p][0]) > nowM ? ` • بعد ${ar(toMin(S.times[next.p][0]) - nowM)} دقيقة` : " • الآن"}</div>}</div>
    {S.di < 0 ? <div className="sb-card sb-note">لا دوام اليوم.</div> : !mine.length ? <div className="sb-card sb-note" style={{ textAlign: "center" }}>✅ لا يوجد احتياط أو انتظار مسند إليك اليوم.</div> :
      <div className="sb-card" style={{ display: "grid", gap: 8 }}><b style={{ color: NAVY }}>🛡️ الاحتياط والانتظار اليوم</b>
        {mine.map(x => { const r = rec(x.p), t = S.times[x.p] || ["", ""], cur = nowM >= toMin(t[0]) && nowM < toMin(t[1]);
          return <div key={x.p} className={`sb-it${r.at ? " ok" : ""}${cur ? " now" : ""}`}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><b style={{ fontSize: 15, color: x.k === "sub" ? "#c2410c" : NAVY }}>الحصة {ORD[x.p]} — {label(x)}</b><div className="sb-note">{fmt(t[0])} – {fmt(t[1])}{x.k === "sub" ? " • مسندة لغياب معلم" : ""}</div></div>
              {r.at ? <span className="sb-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✍️ وقّعت {when(r.at)}</span> : <button className="sb-btn g" onClick={() => { setSign(x); setNote(""); }}>✍️ توقيع الاستلام</button>}</div>
            {r.note && <div className="sb-note">📝 ملاحظتي: {r.note}</div>}
            {r.adm && <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, padding: "6px 9px", fontSize: 13, fontWeight: 700 }}>💬 الإدارة: {r.adm}</div>}
            {sign && sign.p === x.p && <div style={{ display: "grid", gap: 6 }}><input className="sb-inp" value={note} onChange={e => setNote(e.target.value)} placeholder="ملاحظة (اختياري): مثل دخلت متأخرًا ٥ دقائق لظرف…" />
              {api.SigPad ? <api.SigPad busy={busy} onSave={d => save(x, d)} onCancel={() => setSign(null)} /> : <button className="sb-btn p" disabled={busy} onClick={() => save(x, "ok")}>تأكيد الاستلام</button>}</div>}
          </div>; })}</div>}
    {les.length > 0 && <div className="sb-card"><b style={{ color: NAVY }}>📚 حصصي اليوم</b><div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>{les.map(l => <span key={l.p + l.ck} className="sb-pill" style={{ background: "#eef2ff", color: "#3730a3", padding: "5px 10px" }}>{ORD[l.p]} • {l.s} {cls(l.ck)}</span>)}</div>
      <div className="sb-note" style={{ marginTop: 6 }}>🔔 يصلك تنبيه على الجوال قبل كل حصة واحتياط بخمس دقائق إن فعّلت الإشعارات.</div></div>}
  </div>;
}

// ══════════ شريط في البوابة + علامة على أيقونة التطبيق ══════════
export function SbBanner({ api, me, onOpen }) {
  const [x, setX] = useState(null);
  useEffect(() => { (async () => { const S = await loadDay(api, dayKey()); const ti = api.sttFindMe(S.T, me.name); if (ti < 0 || S.di < 0) { setBadge(0); return; } const L = dayList(S).filter(z => z.ti === ti); const un = L.filter(z => !obj(obj(S.sg[ti])[z.p]).at); const adm = L.filter(z => obj(obj(S.sg[ti])[z.p]).adm).length; setBadge(un.length); setX({ n: L.length, un: un.length, adm, first: un[0] }); })().catch(() => {}); }, []);
  if (!x || !x.n) return null;
  return <button type="button" onClick={onOpen} style={{ width: "100%", border: "none", cursor: "pointer", fontFamily: "Tajawal,inherit", textAlign: "right", borderRadius: 16, padding: "11px 14px", margin: "0 0 10px", color: "#fff", background: x.un ? "linear-gradient(135deg,#7c2d12,#c2410c 60%,#c9a227)" : "linear-gradient(135deg,#14532d,#15803d)", display: "flex", gap: 10, alignItems: "center", direction: "rtl" }}>
    <span style={{ fontSize: 26 }}>🛡️</span><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 15 }}>{x.un ? `لديك ${ar(x.n)} احتياط/انتظار اليوم — ${ar(x.un)} بانتظار توقيعك` : `احتياطك اليوم (${ar(x.n)}) موقّع ✓`}</b><small style={{ fontWeight: 700, opacity: .92 }}>{x.first ? `أقربها: الحصة ${ORD[x.first.p]} — ${label(x.first)}` : ""}{x.adm ? ` • 💬 ${ar(x.adm)} ملاحظة من الإدارة` : ""}</small></span><b>←</b></button>;
}

// ══════════ الإدارة: متابعة التوقيعات والملاحظات والتذكير ══════════
export function SbAdmin({ api, by }) {
  const [dk, setDk] = useState(dayKey()); const [S, setS] = useState(null); const [msg, setMsg] = useState(""); const [ed, setEd] = useState({});
  const load = async () => setS(await loadDay(api, dk));
  useEffect(() => { setS(null); load(); }, [dk]);
  if (!S) return <div className="sb"><style>{CSS}</style><div className="sb-card sb-note" style={{ textAlign: "center" }}>⏳</div></div>;
  const L = dayList(S); const rec = x => obj(obj(S.sg[x.ti])[x.p]); const signed = L.filter(x => rec(x).at).length;
  const saveAdm = async x => { const t = String(ed[x.ti + "_" + x.p] ?? "").trim(); const v = { ...rec(x), k: x.k, r: x.r || null, ck: x.ck || null, adm: t, admBy: by, admAt: Date.now() }; await api.maPut(`${NODE}/${dk}/${x.ti}/${x.p}`, v); setS(s => ({ ...s, sg: { ...s.sg, [x.ti]: { ...obj(s.sg[x.ti]), [x.p]: v } } })); if (t && api.push) api.push({ to: { ti: [x.ti] }, title: "💬 ملاحظة الإدارة على احتياطك", body: `الحصة ${ORD[x.p]}: ${t}`, url: "/#teacher:sbsign", by }); setMsg("✅ حُفظت الملاحظة"); setTimeout(() => setMsg(""), 2000); };
  const remind = async x => { if (!api.push) return; const r = await api.push({ to: { ti: [x.ti] }, title: `🛡️ ${label(x)} — الحصة ${ORD[x.p]}`, body: `${S.times[x.p] ? "تبدأ " + fmt(S.times[x.p][0]) + " • " : ""}نأمل التوجه للفصل وتوقيع الاستلام`, url: "/#teacher:sbsign", by, urgent: 1 }); const v = { ...rec(x), rem: Date.now() }; await api.maPut(`${NODE}/${dk}/${x.ti}/${x.p}`, v); setS(s => ({ ...s, sg: { ...s.sg, [x.ti]: { ...obj(s.sg[x.ti]), [x.p]: v } } })); setMsg(r && r.sent ? `🔔 وصل التنبيه إلى ${ar(r.sent)} جهاز` : "⚠️ المعلم لم يفعّل الإشعارات على جواله"); setTimeout(() => setMsg(""), 3500); };
  const printDay = () => { const w = window.open("", "_blank"); if (!w) return; const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف توقيع الاحتياط</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A4;margin:10mm}body{font-family:Tajawal,Arial;font-size:12px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GOLD};padding-bottom:6px}.hd img{height:52px}h1{text-align:center;color:${NAVY};font-size:18px;margin:8px 0}table{width:100%;border-collapse:collapse}th{background:${NAVY};color:#fff;padding:5px}td{border:1px solid #94a3b8;padding:4px;text-align:center;vertical-align:middle}td.r{text-align:right}img.s{height:34px}</style></head><body>
      <div class="hd"><div><b>${esc(api.school || "")}</b><br>${esc(S.dn)} ${esc(dk)}</div>${api.logo ? `<img src="${api.logo}">` : ""}</div><h1>كشف توقيع الاحتياط والانتظار اليومي</h1>
      <table><tr><th>م</th><th>الحصة</th><th>النوع</th><th class="r">المعلم</th><th>وقت التوقيع</th><th>التوقيع</th><th class="r">ملاحظة المعلم</th><th class="r">ملاحظة الإدارة</th></tr>${L.map((x, i) => { const r = rec(x); return `<tr><td>${ar(i + 1)}</td><td>${ORD[x.p]}</td><td>${esc(label(x))}</td><td class="r">${esc(clean(S.T.T[x.ti]))}</td><td>${r.at ? when(r.at) : "—"}</td><td>${r.sig && String(r.sig).startsWith("data:") ? `<img class="s" src="${r.sig}">` : r.at ? "✓" : ""}</td><td class="r">${esc(r.note || "")}</td><td class="r">${esc(r.adm || "")}</td></tr>`; }).join("")}</table>
      <div style="margin-top:16px;display:flex;justify-content:space-between;font-weight:800"><span>وكيل الشؤون التعليمية: ............</span><span>مدير المدرسة: ............</span></div><script>setTimeout(()=>print(),700)<\/script></body></html>`); w.document.close(); };
  return <div className="sb"><style>{CSS}</style>
    <div className="sb-hero"><div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🛡️ توقيع الاحتياط اليومي</div><b style={{ fontSize: 20 }}>{S.dn} — {ar(signed)} من {ar(L.length)} موقّع</b></div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}><input type="date" className="sb-inp" style={{ width: 150 }} value={dk} onChange={e => e.target.value && setDk(e.target.value)} /><button className="sb-btn g" disabled={!L.length} onClick={printDay}>🖨️ الكشف</button></div></div>
      <div style={{ height: 8, borderRadius: 9, background: "rgba(255,255,255,.2)", marginTop: 10, overflow: "hidden", display: "flex", direction: "rtl" }}><i style={{ width: (L.length ? signed / L.length * 100 : 0) + "%", background: GOLD }} /></div></div>
    {msg && <div className="sb-card" style={{ background: "#ecfdf5", fontWeight: 800, color: "#065f46" }}>{msg}</div>}
    {!L.length ? <div className="sb-card sb-note" style={{ textAlign: "center" }}>{S.di < 0 ? "لا دوام في هذا اليوم." : "لا يوجد احتياط في الجدول لهذا اليوم."}</div> :
      <div className="sb-card" style={{ overflowX: "auto" }}><table className="sb-t" style={{ minWidth: 760 }}><thead><tr><th>الحصة</th><th>النوع</th><th style={{ textAlign: "right" }}>المعلم</th><th>التوقيع</th><th style={{ textAlign: "right" }}>ملاحظة المعلم</th><th style={{ textAlign: "right", width: "26%" }}>ملاحظة الإدارة</th><th></th></tr></thead>
        <tbody>{L.map(x => { const r = rec(x), k = x.ti + "_" + x.p; return <tr key={k} style={{ background: r.at ? "#f0fdf4" : "#fff" }}>
          <td style={{ textAlign: "center", fontWeight: 800 }}>{ORD[x.p]}<div className="sb-note">{S.times[x.p] ? fmt(S.times[x.p][0]) : ""}</div></td>
          <td><span className="sb-pill" style={x.k === "sub" ? { background: "#ffedd5", color: "#c2410c" } : { background: "#e0e7ff", color: "#3730a3" }}>{label(x)}</span></td>
          <td style={{ fontWeight: 800 }}>{clean(S.T.T[x.ti])}</td>
          <td style={{ textAlign: "center" }}>{r.at ? <>{String(r.sig || "").startsWith("data:") ? <img src={r.sig} alt="" style={{ height: 30, display: "block", margin: "0 auto" }} /> : "✓"}<div className="sb-note">{when(r.at)}</div></> : <span className="sb-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>لم يوقّع</span>}</td>
          <td className="sb-note">{r.note || "—"}</td>
          <td><div style={{ display: "flex", gap: 4 }}><input className="sb-inp" style={{ padding: "5px 8px" }} value={ed[k] ?? r.adm ?? ""} onChange={e => setEd({ ...ed, [k]: e.target.value })} placeholder="دخل متأخرًا / لم يدخل / ممتاز…" /><button className="sb-btn s p" onClick={() => saveAdm(x)}>حفظ</button></div></td>
          <td>{!r.at && <button className="sb-btn s" onClick={() => remind(x)}>🔔 ذكّره{r.rem ? ` (${when(r.rem)})` : ""}</button>}</td></tr>; })}</tbody></table></div>}
    <div className="sb-note">يصل للمعلم تنبيه آلي على الجوال قبل كل حصة واحتياط بخمس دقائق تقريبًا. وتظهر علامة على أيقونة الموقع المثبّت بعدد الاحتياط غير الموقّع.</div>
  </div>;
}
