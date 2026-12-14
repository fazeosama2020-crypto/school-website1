// ════════════════════════════════════════════════════════════════
// 🗂️ سجل ملاحظات المعلمين — مرجع واحد لكل ملاحظات الجدول (يومي • أسبوعي • شهري • بين تاريخين)
//   المصدر: سجل الحصص school-ttlog (تأخر الدخول، الخروج المبكر، الغياب عن الحصة، الانتظار، ملاحظات الأداء، الإشادات)
//   بحث باسم المعلم • تصفية بالنوع • تعديل وحذف الملاحظة • ملف المعلم • تقارير مطبوعة
// ════════════════════════════════════════════════════════════════
import React, { useEffect, useMemo, useState } from "react";
const NV = "#0b2545", GD = "#c9a227";
const AD = "٠١٢٣٤٥٦٧٨٩"; const ar = n => String(n ?? "").replace(/\d/g, d => AD[d]);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ORD = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const rawTxt = t => String(t || "").split(" • 🕒")[0];
const isSys = e => e.k === "note" && e.r && (e.r.st === "perm" || (e.r.st === "sub" && e.r.pm) || rawTxt(e.txt) !== String(e.r.note || "").trim());
const KS = ["late", "early", "absent", "so", "neg", "note", "pos"];
const CSS = `.tn{direction:rtl;font-family:Tajawal,Cairo,system-ui,sans-serif;color:#0f172a;max-width:1180px;margin:0 auto;display:grid;gap:12px}.tn *{box-sizing:border-box}
.tn-hero{border-radius:24px;padding:16px 18px;color:#fff;background:radial-gradient(circle at 90% 0%,rgba(201,162,39,.35),transparent 40%),linear-gradient(135deg,${NV},#1e4b8f);box-shadow:0 18px 36px -22px rgba(11,37,69,.9);display:grid;gap:12px}
.tn-hero h1{margin:0;font-size:24px;color:#fff}.tn-hero h1 em{font-style:normal;color:#f5d77a}
.tn-seg{display:flex;gap:4px;background:rgba(255,255,255,.12);border-radius:14px;padding:4px;flex-wrap:wrap}.tn-seg button{border:none;border-radius:11px;padding:8px 14px;font-family:inherit;font-weight:900;font-size:14px;cursor:pointer;background:transparent;color:#e2e8f0}.tn-seg button.on{background:#fff;color:${NV}}
.tn-card{background:#fff;border-radius:18px;padding:12px;border:1px solid #e2e8f0;box-shadow:0 10px 24px -20px rgba(11,37,69,.7)}
.tn-in{border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 12px;font-family:inherit;font-size:15px;font-weight:800;outline:none;background:#fff;color:#0f172a}.tn-in:focus{border-color:${GD}}
.tn-btn{border:none;border-radius:12px;padding:9px 14px;font-family:inherit;font-weight:900;font-size:14px;cursor:pointer;background:linear-gradient(135deg,#fde68a,${GD});color:${NV};white-space:nowrap}.tn-btn.sec{background:#fff;border:1.5px solid #cbd5e1}.tn-btn.nv{background:${NV};color:#fff}.tn-btn.red{background:#fee2e2;color:#991b1b;border:1.5px solid #fca5a5}
.tn-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:8px}.tn-kp button{all:unset;cursor:pointer;background:#fff;border-radius:16px;padding:10px;text-align:center;border:1.5px solid #e2e8f0;border-top:5px solid var(--c);display:grid;gap:2px}.tn-kp button.on{box-shadow:0 0 0 3px var(--c) inset}
.tn-kp b{font-size:26px;color:var(--c);line-height:1.2}.tn-kp span{font-size:12.5px;font-weight:800;color:#475569}.tn-kp small{font-size:11px;color:#94a3b8;font-weight:700}
.tn-tg{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
.tn-t{all:unset;cursor:pointer;background:#fff;border-radius:18px;border:1.5px solid #e2e8f0;padding:12px;display:grid;gap:8px;box-shadow:0 8px 20px -18px rgba(0,0,0,.5);transition:.15s}.tn-t:hover{transform:translateY(-2px);border-color:${GD}}
.tn-av{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-weight:900;font-size:18px;color:#fff;flex:none}
.tn-ch{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 9px;font-size:12px;font-weight:900;white-space:nowrap}
.tn-row{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:start;padding:10px;border-radius:14px;border:1px solid #eef2f7;background:#fff}.tn-row+.tn-row{margin-top:6px}.tn-row:hover{border-color:#cbd5e1}
.tn-ic{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px;flex:none}
.tn-meta{font-size:12.5px;font-weight:800;color:#64748b;display:flex;gap:8px;flex-wrap:wrap}
.tn-ov{position:fixed;inset:0;z-index:9500;background:rgba(8,20,40,.6);display:flex;align-items:center;justify-content:center;padding:10px}
.tn-md{background:#fff;border-radius:22px;width:min(760px,100%);max-height:94vh;overflow:auto;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
.tn-mh{background:linear-gradient(135deg,${NV},#1e4b8f);color:#fff;padding:14px 16px;display:flex;gap:10px;align-items:center;position:sticky;top:0;z-index:1}
.tn-day{font-weight:900;color:${NV};font-size:14px;margin:10px 2px 6px;display:flex;align-items:center;gap:8px}.tn-day:after{content:"";flex:1;height:1px;background:#e2e8f0}
.tn-bar{height:8px;border-radius:9px;background:#eef2f7;overflow:hidden}.tn-bar i{display:block;height:100%;border-radius:9px}
@keyframes tnIn{from{opacity:0;transform:translateY(6px)}}.tn-card,.tn-t{animation:tnIn .3s both}`;
const AVC = ["#1e4b8f", "#0f766e", "#7c3aed", "#b45309", "#be123c", "#0369a1", "#4d7c0f"];

export function TchNotesPage({ api }) {
  const E = api.PNX_EV; const today = api.key(new Date());
  const [mode, setMode] = useState("week"); const [day, setDay] = useState(today); const [f2, setF2] = useState(today); const [t2, setT2] = useState(today);
  const [X, setX] = useState(null); const [busy, setBusy] = useState(false); const [q, setQ] = useState(""); const [ks, setKs] = useState(""); const [view, setView] = useState("tch"); const [sel, setSel] = useState(null); const [ed, setEd] = useState(null); const [tick, setTick] = useState(0);
  const rng = useMemo(() => { const d = api.date(day); if (mode === "day") return [day, day]; if (mode === "week") { const s = new Date(d); s.setDate(d.getDate() - d.getDay()); const e = new Date(s); e.setDate(s.getDate() + 4); return [api.key(s), api.key(e)]; } if (mode === "month") { const s = new Date(d.getFullYear(), d.getMonth(), 1), e = new Date(d.getFullYear(), d.getMonth() + 1, 0); return [api.key(s), api.key(e)]; } if (mode === "all") return ["2000-01-01", today]; return [f2 <= t2 ? f2 : t2, f2 <= t2 ? t2 : f2]; }, [mode, day, f2, t2]);
  useEffect(() => { let on = true; setBusy(true); api.pnxLoad(rng[0], rng[1], { noRos: true }).then(D => { if (on) { setX(api.pnxCompute(D)); setBusy(false); } }).catch(() => { if (on) { setX(null); setBusy(false); } }); return () => { on = false; }; }, [rng[0], rng[1], tick]);
  const live = api.usePnxLive(() => setTick(t => t + 1), rng[1] >= today);
  const shift = n => { const d = api.date(day); if (mode === "day") d.setDate(d.getDate() + n); else if (mode === "week") d.setDate(d.getDate() + 7 * n); else d.setMonth(d.getMonth() + n); setDay(api.key(d)); };
  const lbl = mode === "all" ? "كل الملاحظات منذ بداية الرصد" : mode === "day" ? `${api.day(api.date(day))} ${api.hijri(api.date(day))}` : rng[0] === rng[1] ? api.hijri(api.date(rng[0])) : `من ${api.hijri(api.date(rng[0]))} إلى ${api.hijri(api.date(rng[1]))}`;
  const T = X ? X.tch : []; const qq = q.trim();
  const evOf = t => t.ev.filter(e => !ks || e.k === ks || (ks === "neg" && e.k === "note"));
  const TL = T.filter(t => (!qq || t.name.includes(qq)) && evOf(t).length).map(t => ({ ...t, fev: evOf(t) }));
  const FEED = TL.flatMap(t => t.fev.map(e => ({ ...e, who: t.name, tch: t }))).sort((a, b) => b.dk.localeCompare(a.dk) || a.p - b.p);
  const K = {}; KS.forEach(k => { K[k] = T.filter(t => !qq || t.name.includes(qq)).reduce((a, t) => a + t.ev.filter(e => e.k === k).length, 0); }); K.neg += K.note;
  const lateMin = T.filter(t => !qq || t.name.includes(qq)).reduce((a, t) => a + t.lateMin, 0);
  const selT = sel != null ? T.find(t => t.ti === sel) : null;

  const rowPath = r => `${api.TT_LOG}/${r.dk}/${r.d}_${r.p}_${r.ck}`;
  const clean = r => { const o = { ...r }; ["dk", "d", "p", "ck"].forEach(k => delete o[k]); return o; };
  const saveEdit = async (e, F, del) => { const r = clean(e.r); let v = { ...r };
    if (["late", "early", "absent"].includes(e.k)) { if (del) { v.st = "ok"; delete v.mins; delete v.out; delete v.rsn; delete v.tm; } else { v.st = F.k; if (F.k === "late") { v.mins = +F.m || 0; delete v.out; } else if (F.k === "early") { v.out = +F.m || 0; delete v.mins; } else { delete v.mins; delete v.out; } v.rsn = F.rsn || ""; } }
    else if (e.k === "so") { if (del) v.so = "ok"; }
    else if (isSys(e)) { if (del) { v.st = "ok"; delete v.pm; delete v.sub; } }
    else if (e.k === "neg" || e.k === "pos") { const L = (v.notes || []).slice(); const i = L.indexOf(rawTxt(e.txt)); if (i >= 0) { if (del) L.splice(i, 1); else L[i] = F.txt; } v.notes = L; }
    else if (e.k === "note") { if (del) { delete v.note; if (v.st === "note") v.st = "ok"; } else v.note = F.txt; }
    v.ed = { by: api.by || "الإدارة", at: Date.now() };
    const ok = await api.maPut(rowPath(e.r), v); if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; } setEd(null); setTick(t => t + 1); };

  const evLine = (e, showWho) => { const c = E[e.k] || E.note; return <div key={e.dk + e.p + e.k + e.txt} className="tn-row">
    <span className="tn-ic" style={{ background: c.bg }}>{c.ic}</span>
    <div style={{ display: "grid", gap: 3 }}>{showWho && <b style={{ color: NV, fontSize: 15 }}>{e.who}</b>}<b style={{ color: c.c, fontSize: 14 }}>{c.l}</b><div style={{ fontWeight: 800, fontSize: 14, color: "#1e293b", lineHeight: 1.7 }}>{e.txt}</div>
      <div className="tn-meta"><span>📅 {api.day(api.date(e.dk))} {api.hijri(api.date(e.dk))}</span><span>🕐 الحصة {ORD[e.p] || ar(e.p + 1)}</span><span>🏫 {api.className(e.ck)}</span>{e.subj && <span>📘 {e.subj}</span>}{e.by && <span>✍️ {e.by}</span>}{e.k !== "pos" && <span style={{ color: e.ack ? "#15803d" : "#b45309" }}>{e.ack ? "👁️ اطّلع المعلم" : "⏳ لم يطّلع"}</span>}{e.r && e.r.ed && <span style={{ color: "#7c3aed" }}>✏️ عُدّلت</span>}</div></div>
    <button className="tn-btn sec" style={{ padding: "6px 10px", fontSize: 13 }} onClick={ev => { ev.stopPropagation(); setEd(e); }}>✏️ تعديل</button></div>; };
  const byDay = L => { const G = {}; L.forEach(e => { (G[e.dk] = G[e.dk] || []).push(e); }); return Object.entries(G).sort((a, b) => b[0].localeCompare(a[0])); };

  const report = (list, title) => { const rows = list.map((t, i) => `<tr><td>${ar(i + 1)}</td><td style="text-align:right">${esc(t.name)}</td>${["late", "early", "absent", "so"].map(k => `<td>${ar(t.ev.filter(e => e.k === k).length) || "—"}</td>`).join("")}<td>${ar(t.ev.filter(e => e.k === "neg" || e.k === "note").length)}</td><td>${ar(t.lateMin)}</td><td>${ar(t.ev.filter(e => e.k === "pos").length)}</td></tr>`).join("");
    const det = list.map(t => { const L = t.ev.filter(e => e.k !== "pos" || true).sort((a, b) => a.dk.localeCompare(b.dk) || a.p - b.p); return L.length ? `<h3>${esc(t.name)} — ${ar(L.length)} ملاحظة</h3><table><tr><th>التاريخ</th><th>الحصة</th><th>الفصل</th><th>النوع</th><th>التفاصيل</th><th>الراصد</th></tr>${L.map(e => `<tr><td>${esc(api.day(api.date(e.dk)))} ${esc(api.hijri(api.date(e.dk)))}</td><td>${esc(ORD[e.p] || e.p + 1)}</td><td>${esc(api.className(e.ck))}</td><td>${(E[e.k] || E.note).ic} ${esc((E[e.k] || E.note).l)}</td><td style="text-align:right">${esc(e.txt)}</td><td>${esc(e.by || "")}</td></tr>`).join("")}</table>` : ""; }).join("");
    api.print(`<html dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title><style>@page{size:A4;margin:12mm}body{font-family:Tajawal,Arial;color:#0f172a}h2{color:${NV};margin:8px 0}h3{color:${NV};margin:14px 0 4px;font-size:14px}table{width:100%;border-collapse:collapse;font-size:11px;margin-top:4px}th{background:${NV};color:#fff;padding:5px}td{border:1px solid #cbd5e1;padding:4px;text-align:center}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${GD};padding-bottom:6px}.k{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.k span{border:1px solid #cbd5e1;border-radius:8px;padding:4px 10px;font-weight:700;font-size:12px}.sg{display:flex;justify-content:space-around;margin-top:28px;font-weight:700}</style></head><body>
      <div class="hd">${api.moeLogo ? `<img src="${api.moeLogo}" style="height:58px">` : ""}<div style="text-align:center;font-weight:700;line-height:1.7">${esc(api.school)}<br>سجل ملاحظات المعلمين</div><div style="font-size:11px">${esc(lbl)}</div></div>
      <h2>🗂️ ${esc(title)}</h2><div class="k"><span>⏰ تأخر عن الحصص: ${ar(K.late)} (${ar(lateMin)} دقيقة)</span><span>🚪 خروج مبكر: ${ar(K.early)}</span><span>❌ غياب عن الحصة: ${ar(K.absent)}</span><span>🔄 الانتظار: ${ar(K.so)}</span><span>📘 ملاحظات الأداء: ${ar(K.neg)}</span><span>⭐ إشادات: ${ar(K.pos)}</span></div>
      <table><tr><th>م</th><th>المعلم</th><th>تأخر</th><th>خروج مبكر</th><th>غياب حصة</th><th>انتظار</th><th>ملاحظات أداء</th><th>دقائق التأخر</th><th>إشادات</th></tr>${rows}</table>${det}
      <div class="sg"><div>وكيل الشؤون التعليمية<br><br>..................</div><div>مدير المدرسة<br>${esc(api.principal || "")}<br>..................</div></div></body></html>`); };

  return <div className="tn"><style>{CSS}</style>
    <div className="tn-hero">
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ flex: 1, minWidth: 240 }}><h1>🗂️ <em>سجل ملاحظات المعلمين</em></h1><div style={{ fontWeight: 700, color: "#dbe4f3", fontSize: 13.5 }}>مرجع واحد لكل ملاحظات الجدول: التأخر عن الحصص، الخروج المبكر، الغياب عن الحصة، الانتظار، ملاحظات الأداء والإشادات</div></div>
        <span className="tn-ch" style={{ background: live ? "#dcfce7" : "rgba(255,255,255,.15)", color: live ? "#166534" : "#e2e8f0" }}>{live ? "🟢 تحديث لحظي" : busy ? "⏳ تحميل…" : "⚪ محدّث"}</span></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <div className="tn-seg">{[["day", "يومي"], ["week", "أسبوعي"], ["month", "شهري"], ["all", "كل السجل"], ["rng", "بين تاريخين"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{l}</button>)}</div>
        {mode === "all" ? null : mode !== "rng" ? <div style={{ display: "flex", gap: 6, alignItems: "center" }}><button className="tn-btn sec" style={{ padding: "7px 11px" }} onClick={() => shift(-1)}>→</button><input type="date" className="tn-in" value={day} onChange={e => e.target.value && setDay(e.target.value)} style={{ padding: "6px 10px" }} /><button className="tn-btn sec" style={{ padding: "7px 11px" }} onClick={() => shift(1)}>←</button>{day !== today && <button className="tn-btn sec" style={{ padding: "7px 11px" }} onClick={() => setDay(today)}>اليوم</button>}</div>
          : <div style={{ display: "flex", gap: 6, alignItems: "center", color: "#fff", fontWeight: 800 }}>من <input type="date" className="tn-in" value={f2} onChange={e => setF2(e.target.value)} style={{ padding: "6px 10px" }} /> إلى <input type="date" className="tn-in" value={t2} onChange={e => setT2(e.target.value)} style={{ padding: "6px 10px" }} /></div>}
        <b style={{ color: "#fde68a", fontSize: 14.5 }}>📅 {lbl}</b></div>
    </div>
    <div className="tn-kp">{[["", "📋", "كل الملاحظات", K.late + K.early + K.absent + K.so + K.neg, NV], ["late", "⏰", "تأخر عن الحصص", K.late, E.late.c, `${ar(lateMin)} دقيقة`], ["early", "🚪", "خروج مبكر", K.early, E.early.c], ["absent", "❌", "غياب عن الحصة", K.absent, E.absent.c], ["so", "🔄", "حصص الانتظار", K.so, E.so.c], ["neg", "📘", "ملاحظات الأداء", K.neg, E.neg.c], ["pos", "⭐", "إشادات", K.pos, E.pos.c]].map(([k, ic, l, n, c, sub]) => <button key={l} className={ks === k ? "on" : ""} style={{ "--c": c }} onClick={() => setKs(k)}><span>{ic} {l}</span><b>{ar(n)}</b>{sub ? <small>{sub}</small> : null}</button>)}</div>
    <div className="tn-card" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <input className="tn-in" style={{ flex: 1, minWidth: 200 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 ابحث باسم المعلم…" />
      <div className="tn-seg" style={{ background: "#eef2f7" }}>{[["tch", "👤 حسب المعلم"], ["log", "🕐 السجل الزمني"]].map(([k, l]) => <button key={k} className={view === k ? "on" : ""} style={view === k ? { background: NV, color: "#fff" } : { color: NV }} onClick={() => setView(k)}>{l}</button>)}</div>
      <button className="tn-btn" onClick={() => report(TL.length ? TL.map(t => ({ ...t, ev: t.fev })) : [], `تقرير ${mode === "day" ? "يومي" : mode === "week" ? "أسبوعي" : mode === "month" ? "شهري" : ""} — ملاحظات المعلمين${qq ? ` (${qq})` : ""}`)}>🖨️ طباعة التقرير</button></div>
    {!X && busy && <div className="tn-card" style={{ textAlign: "center", fontWeight: 800, color: "#94a3b8" }}>⏳ جارٍ التحميل…</div>}
    {X && !TL.length && <div className="tn-card" style={{ textAlign: "center", padding: 26, fontWeight: 900, color: "#15803d", fontSize: 16 }}>🌟 لا توجد ملاحظات {qq ? `للمعلم «${qq}» ` : ""}في هذه الفترة</div>}
    {X && view === "tch" && TL.length > 0 && <div className="tn-tg">{TL.map((t, i) => { const iss = t.fev.filter(e => e.k !== "pos"); const mx = Math.max(1, ...TL.map(x => x.fev.length)); return <button key={t.ti} className="tn-t" onClick={() => setSel(t.ti)}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}><span className="tn-av" style={{ background: AVC[i % AVC.length] }}>{t.name.trim()[0]}</span><div style={{ flex: 1 }}><b style={{ color: NV, fontSize: 15.5 }}>{t.name}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{ar(iss.length)} ملاحظة{t.lateMin ? ` • ${ar(t.lateMin)} دقيقة تأخر` : ""}</div></div><b style={{ fontSize: 22, color: iss.length >= 5 ? "#dc2626" : iss.length >= 2 ? "#d97706" : "#15803d" }}>{ar(t.fev.length)}</b></div>
      <div className="tn-bar"><i style={{ width: `${t.fev.length / mx * 100}%`, background: iss.length >= 5 ? "#dc2626" : iss.length >= 2 ? "#f59e0b" : "#22c55e" }} /></div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{KS.map(k => { const n = t.fev.filter(e => e.k === k).length; return n ? <span key={k} className="tn-ch" style={{ background: E[k].bg, color: E[k].c }}>{E[k].ic} {E[k].l.replace("عن دخول الحصة", "").replace("قبل نهاية الحصة", "مبكر")} {ar(n)}</span> : null; })}</div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.7 }}>🕐 آخرها: {t.fev[0] && `${api.day(api.date(t.fev[0].dk))} — الحصة ${ORD[t.fev[0].p] || ""} — ${t.fev[0].txt.slice(0, 50)}`}</div>
    </button>; })}</div>}
    {X && view === "log" && TL.length > 0 && <div className="tn-card">{byDay(FEED).map(([dk, L]) => <div key={dk}><div className="tn-day">📅 {api.day(api.date(dk))} {api.hijri(api.date(dk))} <span className="tn-ch" style={{ background: "#eef2f7", color: NV }}>{ar(L.length)}</span></div>{L.map(e => evLine(e, true))}</div>)}</div>}
    {selT && <div className="tn-ov" onClick={() => setSel(null)}><div className="tn-md" onClick={e => e.stopPropagation()}>
      <div className="tn-mh"><span className="tn-av" style={{ background: GD, color: NV }}>{selT.name.trim()[0]}</span><div style={{ flex: 1 }}><b style={{ fontSize: 17, color: "#fff" }}>{selT.name}</b><div style={{ fontSize: 12.5, color: "#cbd5e1", fontWeight: 700 }}>ملف ملاحظات المعلم • {lbl}</div></div><button className="tn-btn" onClick={() => report([selT], `ملاحظات المعلم ${selT.name}`)}>🖨️ تقرير المعلم</button><button className="tn-btn sec" onClick={() => setSel(null)}>✕</button></div>
      <div style={{ padding: 14, display: "grid", gap: 10 }}>
        <div className="tn-kp">{[["late", "تأخر", selT.late, `${ar(selT.lateMin)} د`], ["early", "خروج مبكر", selT.early, `${ar(selT.earlyMin)} د`], ["absent", "غياب حصة", selT.absent], ["so", "انتظار", selT.so], ["neg", "أداء", selT.neg], ["pos", "إشادات", selT.ev.filter(e => e.k === "pos").length]].map(([k, l, n, sub]) => <button key={k} style={{ "--c": E[k].c, cursor: "default" }}><span>{E[k].ic} {l}</span><b>{ar(n)}</b>{sub ? <small>{sub}</small> : null}</button>)}</div>
        {byDay(selT.ev.filter(e => !ks || e.k === ks || (ks === "neg" && e.k === "note"))).map(([dk, L]) => <div key={dk}><div className="tn-day">📅 {api.day(api.date(dk))} {api.hijri(api.date(dk))}</div>{L.map(e => evLine({ ...e, who: selT.name }, false))}</div>)}
      </div></div></div>}
    {ed && <EditNote e={ed} E={E} onClose={() => setEd(null)} onSave={(F, del) => saveEdit(ed, F, del)} api={api} />}
  </div>;
}

function EditNote({ e, E, onClose, onSave, api }) {
  const tm = ["late", "early", "absent"].includes(e.k); const [k, setK] = useState(e.k); const [m, setM] = useState(e.m || (e.r && (e.r.mins || e.r.out)) || ""); const [rsn, setRsn] = useState((e.r && e.r.rsn) || ""); const [txt, setTxt] = useState(rawTxt(e.txt)); const [busy, setBusy] = useState(false);
  const go = async del => { if (del && !window.confirm("حذف هذه الملاحظة نهائياً من سجل المعلم؟")) return; setBusy(true); await onSave({ k, m, rsn, txt }, del); setBusy(false); };
  return <div className="tn-ov" onClick={onClose}><div className="tn-md" style={{ width: "min(520px,100%)" }} onClick={ev => ev.stopPropagation()}>
    <div className="tn-mh"><span style={{ fontSize: 24 }}>✏️</span><div style={{ flex: 1 }}><b style={{ color: "#fff", fontSize: 16 }}>تعديل ملاحظة</b><div style={{ fontSize: 12.5, color: "#cbd5e1", fontWeight: 700 }}>{e.who} • {api.day(api.date(e.dk))} • الحصة {ORD[e.p] || ""} • {api.className(e.ck)}</div></div><button className="tn-btn sec" onClick={onClose}>✕</button></div>
    <div style={{ padding: 14, display: "grid", gap: 10 }}>
      {tm ? <>
        <label style={{ fontWeight: 900 }}>نوع الملاحظة</label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["late", "early", "absent"].map(x => <button key={x} className="tn-btn sec" style={k === x ? { background: E[x].bg, color: E[x].c, borderColor: E[x].c } : null} onClick={() => setK(x)}>{E[x].ic} {E[x].l}</button>)}</div>
        {k !== "absent" && <label style={{ fontWeight: 900 }}>{k === "late" ? "دقائق التأخر" : "دقائق الخروج قبل النهاية"}<input className="tn-in" style={{ width: "100%", marginTop: 4 }} inputMode="numeric" value={m} onChange={ev => setM(ev.target.value.replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/\D/g, ""))} /></label>}
        <label style={{ fontWeight: 900 }}>السبب<input className="tn-in" style={{ width: "100%", marginTop: 4 }} value={rsn} onChange={ev => setRsn(ev.target.value)} placeholder="اختياري" /></label>
      </> : (e.k === "so" || isSys(e)) ? <div style={{ fontWeight: 800, color: "#475569", lineHeight: 1.8 }}>{e.txt}<br /><small>{e.k === "so" ? "ملاحظة حصة الانتظار" : "ملاحظة استئذان"} — يمكن حذفها فقط</small></div>
        : <label style={{ fontWeight: 900 }}>نص الملاحظة<textarea className="tn-in" rows={3} style={{ width: "100%", marginTop: 4 }} value={txt} onChange={ev => setTxt(ev.target.value)} /></label>}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{e.k !== "so" && !isSys(e) && <button className="tn-btn nv" disabled={busy} onClick={() => go(false)}>{busy ? "⏳" : "💾 حفظ التعديل"}</button>}<button className="tn-btn red" disabled={busy} onClick={() => go(true)}>🗑️ حذف الملاحظة</button><button className="tn-btn sec" onClick={onClose}>إلغاء</button></div>
      <small style={{ color: "#64748b", fontWeight: 700 }}>يُسجَّل التعديل باسم {api.by || "الإدارة"} ووقته.</small>
    </div></div></div>;
}
