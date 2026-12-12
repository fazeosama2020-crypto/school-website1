// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { ABSX, DB, DU_ACK, DU_AT, DU_CSS, DU_DAYS, DU_EV, DU_KIND, DU_LV, DU_OFF_MVER, DU_PG, DU_REP, DU_SIG, DU_TASKS, DU_TY, DU_VIOL, DuDayPanel, DuRegister, DuSigPad, EXR_CSS, FG_LEVELS, FG_TEACHERS_DEFAULT, GA_MODELS, GA_SUBJECTS, GD_ABS_SUMMON, GD_CSS, GD_LADDER, GD_LATE_WARN, GD_PENDING, GdIco, GdSummons, MA_ATT, MA_LATE, MA_LV, MA_ROSTER, MOE_LOGO, SCHOOL_LOGO, SC_DIMS, SC_NK, SD_CR, SP, STT_CSS, TP_CSS, TpViewer, absExcSet, asmHij, asmK, asmWeek, cvNorm, cx, duAckOk, duAk, duAkOf, duAst, duAutoAck, duD, duDue, duEq, duHM, duIsMe, duLoad, duMine, duMonSlot, duSigOf, duSlot, duSort, duStars, excAll, excDaysOf, fbRange, fgParseRows, fgUniqueNames, gdLvl, hdRemDay, inHdr, inOpen, inSig, loadXLSX, maAr, maArr, maClassName, maDate, maDay, maGet, maGreg, maHijri, maKey, maNormDay, maOff, maPut, mlFmtT, mlToMin, printWindow, ptEsc, ptObj, ptWhen, pushSend, readFileAsync, scLv, spxCompute, spxEvLv, spxLoad, spxRangeTxt, spxStudentHTML, sttCk, trPrintCss, wpPdfToImages } from "../App.jsx";

const DU_TAGS = ["سار الإشراف بانتظام ✅", "ازدحام في الموقع", "تأخر خروج الطلاب", "حادث بسيط عولج", "نقص في النظافة", "تعاون جيد من الطلاب", "يحتاج دعم مشرف إضافي"];

function DutyReportSheet({ s, me, dateK, cur, onClose, onSaved }) {
  const T = DU_TY[s.ty] || DU_TY.oth;
  const [ros, setRos] = useState(null); const [ck, setCk] = useState(""); const [q, setQ] = useState(""); const [busy, setBusy] = useState(false); const [step, setStep] = useState(0);
  const [f, setF] = useState(() => ({ st: maArr(cur && cur.st), tags: maArr(cur && cur.tags), note: (cur && cur.note) || "", ev: { ...((cur && cur.ev) || {}) }, star: (cur && cur.star) || 0 }));
  const [pick, setPick] = useState(null); const [lateL, setLateL] = useState(null);
  useEffect(() => { (async () => setRos(ptObj(await maGet(MA_ROSTER))))(); if (s.ty === "mon") (async () => setLateL(Object.values(ptObj(await maGet(`${MA_LATE}/${dateK}`))).filter(r => r && r.name).sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")))))(); }, []);
  const importLate = () => { const L = (lateL || []).filter(r => !f.st.some(y => (r.id && y.id === r.id) || y.name === r.name)); if (!L.length) return; setF(p => ({ ...p, st: [...p.st, ...L.map(r => ({ id: r.id || "", name: r.name, ck: r.ck || "", k: "l", v: "", note: `حضر ${mlFmtT(r.time)}${+r.mins ? ` • تأخر ${maAr(r.mins)} د` : ""}${r.reason ? ` • ${r.reason}` : ""}` }))] })); };
  const cks = ros ? Object.keys(ros).filter(k => maArr(ros[k] && ros[k].students).length).sort((a, b) => a.localeCompare(b, "en", { numeric: true })) : [];
  const allStu = ros ? cks.flatMap(k => maArr(ros[k].students).map(x => ({ ...x, ck: k }))) : [];
  const list = q ? allStu.filter(x => cvNorm(x.name).includes(cvNorm(q))).slice(0, 30) : ck ? maArr(ros[ck].students).map(x => ({ ...x, ck })) : [];
  const has = x => f.st.find(y => y.id === x.id && y.ck === x.ck);
  const addSt = (x, k) => { setF(p => ({ ...p, st: [...p.st.filter(y => !(y.id === x.id && y.ck === x.ck)), { id: x.id || "", name: x.name, ck: x.ck || "", k, v: k === "v" ? (pick && pick.v) || "" : "", note: "" }] })); setPick(null); setQ(""); };
  const updSt = (i, patch) => setF(p => ({ ...p, st: p.st.map((y, j) => j === i ? { ...y, ...patch } : y) }));
  const avg = (() => { const v = DU_EV.map((_, i) => +f.ev["c" + i] || 0).filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; })();
  const save = async () => {
    if (!f.star) { setStep(2); alert("اختر التقييم العام للإشراف (النجوم)"); return; }
    setBusy(true); const v = { sid: s.id, ty: s.ty, lbl: s.lbl || "", pl: s.pl || "", f: s.f || "", t: s.t || "", by: me.name, rid: me.rid || "", at: Date.now(), st: f.st, tags: f.tags, note: f.note.trim(), ev: f.ev, star: f.star, ...(cur && cur.adm ? { adm: cur.adm } : {}) };
    const ok = await maPut(`${DU_REP}/${dateK}/${s.id}_${duAk(me)}`, v); setBusy(false);
    if (ok) { onSaved(v); } else alert("⚠️ تعذّر الحفظ — تحقق من الاتصال");
  };
  const steps = [["👥", "الطلاب"], ["📝", "الملاحظات"], ["⭐", "التقييم"]];
  return (
    <div className="stt-sheet" onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl">
      <div style={{ padding: "14px 16px", color: "#fff", background: `linear-gradient(135deg,${T.c},#0f172a)` }}>
        <div style={{ width: 44, height: 5, borderRadius: 9, background: "rgba(255,255,255,.5)", margin: "-4px auto 10px" }} />
        <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{maDay(maDate(dateK))} • {asmHij(maDate(dateK))} • {s.f ? mlFmtT(s.f) : ""}{s.t ? " – " + mlFmtT(s.t) : ""}</div>
        <div style={{ fontSize: 19, fontWeight: 900 }}>{T.ic} تقرير {s.ty === "oth" && s.lbl ? s.lbl : T.l}</div>
        <div style={{ fontSize: 13, fontWeight: 800 }}>📍 {s.pl || "—"} • 👤 {me.name}</div>
      </div>
      <div className="stt-seg" style={{ margin: "10px 12px 0" }}>{steps.map(([ic, l], i) => <button key={i} className={step === i ? "on" : ""} onClick={() => setStep(i)}>{ic} {l}{i === 0 && f.st.length ? ` (${maAr(f.st.length)})` : i === 2 && f.star ? " ✓" : ""}</button>)}</div>
      <div className="p-3 grid gap-3">
        {step === 0 && <>
          {f.st.length > 0 && <div className="grid gap-2">{f.st.map((x, i) => { const K = DU_KIND[x.k] || DU_KIND.v; return <div key={i} style={{ border: `1.5px solid ${K.c}44`, background: K.bg + "88", borderRadius: 14, padding: "8px 10px" }}>
            <div className="flex items-center gap-2"><span className="du-tag" style={{ background: K.c, color: "#fff" }}>{K.ic} {K.l}</span><b style={{ flex: 1, minWidth: 0, fontSize: 13.5 }}>{x.name}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{x.ck ? sttCk(x.ck) : ""}</small><button className="ma-btn" style={{ padding: "2px 8px", color: "#b91c1c" }} onClick={() => setF(p => ({ ...p, st: p.st.filter((_, j) => j !== i) }))}>✕</button></div>
            {x.k === "v" && <div className="flex gap-1 flex-wrap mt-1">{DU_VIOL.map(v => <button key={v} className="stt-chip" style={{ padding: "4px 9px", fontSize: 11.5, ...(x.v === v ? { background: K.c, color: "#fff", borderColor: K.c } : {}) }} onClick={() => updSt(i, { v })}>{v}</button>)}</div>}
            <input className="ma-inp" style={{ marginTop: 6, height: 34, fontSize: 12.5 }} value={x.note || ""} onChange={e => updSt(i, { note: e.target.value })} placeholder={x.k === "l" ? "وقت الحضور / ملاحظة…" : "تفاصيل (اختياري)…"} />
          </div>; })}</div>}
          {s.ty === "mon" && <div className="flex gap-2 items-center flex-wrap" style={{ background: "#fff7ed", border: "1.5px dashed #fdba74", borderRadius: 14, padding: "8px 10px" }}><b style={{ fontSize: 13, color: "#9a3412", flex: "1 1 180px" }}>⏰ المتأخرون المسجلون صباح اليوم في «سجل التأخر الصباحي»: {lateL === null ? "⏳" : maAr(lateL.length)}</b>{lateL && lateL.length > 0 && <button className="ma-btn" style={{ background: "#c2410c", color: "#fff", border: "none" }} onClick={importLate}>⬇️ إضافتهم للتقرير</button>}</div>}
          <div style={{ fontSize: 13, fontWeight: 900, color: "#334155" }}>➕ إضافة طالب</div>
          <input className="ma-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث باسم الطالب في كل الفصول…" />
          {!q && <div className="stt-sc">{ros === null ? <span style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</span> : cks.map(k => <button key={k} className={`stt-chip ${ck === k ? "on" : ""}`} style={{ "--cc": MA_LV[+k[0] - 1]?.c }} onClick={() => setCk(ck === k ? "" : k)}>{maClassName(k)}</button>)}{ros && !cks.length && <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 800 }}>لا توجد كشوف طلاب — اكتب الاسم يدوياً بالبحث</span>}</div>}
          <div className="grid gap-1" style={{ maxHeight: "34vh", overflow: "auto" }}>
            {list.map(x => { const h = has(x); return <div key={x.ck + x.id} className="flex items-center gap-2" style={{ padding: "6px 8px", borderRadius: 12, background: h ? "#f1f5f9" : "#fff", border: "1px solid #eef2f7" }}>
              <span style={{ flex: 1, minWidth: 0, fontWeight: 800, fontSize: 13.5 }}>{x.name} <small style={{ color: "#94a3b8" }}>{sttCk(x.ck)}</small></span>
              {Object.entries(DU_KIND).map(([k, K]) => <button key={k} className="stt-chip" style={{ padding: "4px 9px", fontSize: 12, ...(h && h.k === k ? { background: K.c, color: "#fff", borderColor: K.c } : { color: K.c }) }} onClick={() => addSt(x, k)}>{K.ic} {K.l}</button>)}
            </div>; })}
            {q && !list.length && <div className="flex gap-2 items-center" style={{ padding: 6 }}><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>لم يُعثر — إضافة «{q}» يدوياً:</span>{Object.entries(DU_KIND).map(([k, K]) => <button key={k} className="stt-chip" style={{ color: K.c }} onClick={() => addSt({ id: "", name: q.trim(), ck: "" }, k)}>{K.ic} {K.l}</button>)}</div>}
          </div>
        </>}
        {step === 1 && <>
          <div style={{ fontSize: 13, fontWeight: 900 }}>🏷️ ملاحظات سريعة عن سير {T.l}</div>
          <div className="flex gap-1 flex-wrap">{DU_TAGS.map(t => <button key={t} className={`stt-chip ${f.tags.includes(t) ? "on" : ""}`} style={{ "--cc": "#0f766e" }} onClick={() => setF(p => ({ ...p, tags: p.tags.includes(t) ? p.tags.filter(x => x !== t) : [...p.tags, t] }))}>{t}</button>)}</div>
          <textarea className="ma-inp" style={{ minHeight: 120, height: "auto", padding: 10, lineHeight: 1.9 }} value={f.note} onChange={e => setF({ ...f, note: e.target.value })} placeholder="✍️ ملاحظات عامة عن سير الإشراف/المناوبة، المواقف، المقترحات…" />
        </>}
        {step === 2 && <>
          {DU_EV.map((e, i) => <div key={i} className="flex items-center gap-2 flex-wrap" style={{ padding: "6px 0", borderBottom: "1px solid #f1f5f9" }}><b style={{ flex: "1 1 160px", fontSize: 13.5 }}>{e}</b>{[3, 2, 1].map(v => <button key={v} className="stt-chip" style={{ padding: "5px 10px", fontSize: 12, ...(+f.ev["c" + i] === v ? { background: DU_LV[v].c, color: "#fff", borderColor: DU_LV[v].c } : { color: DU_LV[v].c }) }} onClick={() => setF(p => ({ ...p, ev: { ...p.ev, ["c" + i]: v } }))}>{DU_LV[v].l}</button>)}</div>)}
          <div style={{ textAlign: "center", padding: "8px 0" }}><div style={{ fontSize: 13.5, fontWeight: 900, marginBottom: 6 }}>⭐ التقييم العام للإشراف/المناوبة اليوم</div>{duStars(f.star, n => setF({ ...f, star: n }), 34)}{avg > 0 && !f.star && <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 4 }}>مقترح حسب البنود: {maAr(Math.round(avg / 3 * 5))} نجوم</div>}</div>
        </>}
        <div className="flex gap-2 justify-between">
          <button className="ma-btn" onClick={onClose}>إلغاء</button>
          <div className="flex gap-2">{step < 2 && <button className="ma-btn" onClick={() => setStep(step + 1)}>التالي ←</button>}<button className="ma-btn pri" disabled={busy} onClick={save}>{busy ? "⏳" : cur ? "💾 حفظ التعديل" : "💾 رفع التقرير"}</button></div>
        </div>
      </div>
    </div></div>);
}


function DutyReportsTab({ S, DD, by }) {
  const [dateK, setDateK] = useState(maKey(new Date())); const [day, setDay] = useState(null); const [rng, setRng] = useState(null); const [adm, setAdm] = useState(null); const [msg, setMsg] = useState("");
  const load = async () => setDay(ptObj(await maGet(`${DU_REP}/${dateK}`)));
  useEffect(() => { setDay(null); load(); }, [dateK]);
  useEffect(() => { (async () => { const t = new Date(); const f = new Date(t); f.setDate(t.getDate() - 29); setRng(ptObj(await fbRange(DU_REP, maKey(f), maKey(t)))); })(); }, []);
  const D = maDate(dateK); const wd = D.getDay();
  const due = duDue(DD, dateK);
  const reps = Object.entries(day || {}).map(([k, v]) => ({ k, ...v }));
  const repOf = (s, n) => reps.find(r => r.sid === s.id && cvNorm(r.by) === cvNorm(n)) || reps.find(r => r.sid === s.id && duEq(r.by, n));
  const allSt = reps.flatMap(r => maArr(r.st).map(x => ({ ...x, r })));
  const top = (() => { const m = {}; Object.values(rng || {}).forEach(d => Object.values(ptObj(d)).forEach(r => maArr(r && r.st).forEach(x => { if (x.k === "g") return; const k = x.name + "|" + (x.ck || ""); const o = m[k] = m[k] || { name: x.name, ck: x.ck, n: 0, v: 0, l: 0 }; o.n++; if (x.k === "v") o.v++; else o.l++; }))); return Object.values(m).sort((a, b) => b.n - a.n).slice(0, 12); })();
  const avgStar = reps.length ? reps.reduce((a, r) => a + (+r.star || 0), 0) / reps.length : 0;
  const saveAdm = async () => { const v = { star: adm.star, note: adm.note.trim(), by, at: Date.now() }; await maPut(`${DU_REP}/${dateK}/${adm.k}/adm`, v); setDay(d => ({ ...d, [adm.k]: { ...d[adm.k], adm: v } })); setAdm(null); setMsg("✅ حُفظ تقييم الإدارة"); setTimeout(() => setMsg(""), 2500); };
  const print = () => {
    const body = due.flatMap(s => maArr(s.tn).map(n => ({ s, n, r: repOf(s, n) }))).map(({ s, n, r }, i) => { const T = DU_TY[s.ty] || DU_TY.oth; return `<tr><td>${maAr(i + 1)}</td><td style="color:${T.c};font-weight:900">${T.ic} ${s.ty === "oth" && s.lbl ? ptEsc(s.lbl) : T.l}<br><small>${ptEsc(s.pl || "")}</small></td><td><b>${ptEsc(n)}</b></td><td>${r ? "⭐".repeat(+r.star || 0) : '<span style="color:#b91c1c">لم يُرفع</span>'}</td><td class="r">${r ? maArr(r.st).map(x => `${(DU_KIND[x.k] || DU_KIND.v).ic} ${ptEsc(x.name)}${x.ck ? " (" + sttCk(x.ck) + ")" : ""}${x.v ? " — " + ptEsc(x.v) : ""}${x.note ? " — " + ptEsc(x.note) : ""}`).join("<br>") || "—" : ""}</td><td class="r">${r ? [...maArr(r.tags), r.note].filter(Boolean).map(ptEsc).join(" • ") : ""}${r && r.adm ? `<br><b style="color:#0f766e">الإدارة: ${"⭐".repeat(r.adm.star || 0)} ${ptEsc(r.adm.note || "")}</b>` : ""}</td></tr>`; }).join("");
    inOpen(`<section class="pg">${inHdr("تقرير الإشراف اليومي والمناوبة", `${maDay(D)}<br>${asmHij(D)}<br>${maGreg(D)}`)}
      <div class="kp"><div><b>${maAr(due.reduce((a, s) => a + maArr(s.tn).length, 0))}</b>مكلّف</div><div><b>${maAr(reps.length)}</b>تقرير مرفوع</div><div><b style="color:#b91c1c">${maAr(allSt.filter(x => x.k === "v").length)}</b>مخالفة</div><div><b style="color:#c2410c">${maAr(allSt.filter(x => x.k === "l").length)}</b>متأخر</div></div>
      <table><thead><tr><th>م</th><th>المهمة</th><th>المكلّف</th><th>التقييم</th><th class="r">الطلاب</th><th class="r">الملاحظات</th></tr></thead><tbody>${body || `<tr><td colspan="6">لا توجد مهام</td></tr>`}</tbody></table>${inSig(by, "وكيل المدرسة")}</section>`, "تقرير المناوبة", `td{vertical-align:top;font-size:10px}.pg{border-color:#0f766e}th{background:#0c4a6e}`);
  };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 flex gap-2 flex-wrap items-center"><input type="date" className="ma-inp" style={{ width: 160 }} value={dateK} onChange={e => e.target.value && setDateK(e.target.value)} /><b style={{ fontSize: 13.5 }}>{maDay(D)} • {asmHij(D)}</b><button className="ma-btn gold" style={{ marginRight: "auto" }} disabled={!day} onClick={print}>🖨 تقرير اليوم</button></div>
      <div className="asm-kp" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 8 }}>{[["#0f766e", `${maAr(reps.length)} / ${maAr(due.reduce((a, s) => a + maArr(s.tn).length, 0))}`, "تقارير مرفوعة"], ["#d97706", avgStar ? maAr(avgStar.toFixed(1)) + " ⭐" : "—", "متوسط التقييم"], ["#b91c1c", maAr(allSt.filter(x => x.k === "v").length), "مخالفات"], ["#c2410c", maAr(allSt.filter(x => x.k === "l").length), "متأخرون"]].map(([c, v, l]) => <div key={l} className="ma-card" style={{ padding: "10px 4px", textAlign: "center", borderBottom: `4px solid ${c}` }}><b style={{ display: "block", fontSize: 20, color: c }}>{v}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{l}</small></div>)}</div>
      {day === null ? <div className="p-8 text-center text-gray-400 font-bold">⏳</div> : !due.length ? <div className="ma-card p-6 text-center font-bold" style={{ color: hdRemDay(dateK) ? "#3730a3" : "#94a3b8" }}>{hdRemDay(dateK) ? "🏠 دوام عن بعد — لا إشراف ولا مناوبة ولا تقارير في هذا اليوم" : "لا توجد مهام في هذا اليوم"}</div> :
        <div className="grid gap-2">{due.flatMap(s => maArr(s.tn).map(n => ({ s, n, r: repOf(s, n) }))).map(({ s, n, r }) => { const T = DU_TY[s.ty] || DU_TY.oth; return (
          <div key={s.id + n} className="ma-card" style={{ padding: 0, overflow: "hidden", borderRight: `5px solid ${T.c}` }}>
            <div className="flex items-center gap-2 flex-wrap" style={{ padding: "10px 12px", background: T.bg }}><b style={{ color: T.c }}>{T.ic} {s.ty === "oth" && s.lbl ? s.lbl : T.l}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>📍 {s.pl} • {s.f ? mlFmtT(s.f) : ""}</span><b style={{ marginRight: "auto" }}>👤 {n}</b>{r ? duStars(+r.star || 0, null, 15) : <span className="du-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>⏳ لم يُرفع التقرير</span>}</div>
            {r && <div style={{ padding: "8px 12px" }} className="grid gap-2">
              {maArr(r.st).length > 0 && <div>{maArr(r.st).map((x, i) => { const K = DU_KIND[x.k] || DU_KIND.v; return <span key={i} className="du-chip" style={{ background: K.bg, color: K.c }}>{K.ic} {x.name}{x.ck ? ` (${sttCk(x.ck)})` : ""}{x.v ? ` — ${x.v}` : ""}{x.note ? ` — ${x.note}` : ""}</span>; })}</div>}
              {(maArr(r.tags).length > 0 || r.note) && <div style={{ fontSize: 13, fontWeight: 700, color: "#334155" }}>{maArr(r.tags).map(t => <span key={t} className="du-chip">{t}</span>)}{r.note && <div style={{ marginTop: 4 }}>📝 {r.note}</div>}</div>}
              {r.ev && <div className="flex gap-1 flex-wrap">{DU_EV.map((e, i) => { const v = +(r.ev["c" + i]) || 0; return v ? <span key={i} className="du-chip" style={{ color: DU_LV[v].c }}>{e}: {DU_LV[v].l}</span> : null; })}</div>}
              <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>🕒 رُفع {ptWhen(r.at)}{r.adm ? <span style={{ color: "#0f766e" }}>• تقييم الإدارة: {"⭐".repeat(r.adm.star || 0)} {r.adm.note}</span> : null}<button className="ma-btn" style={{ marginRight: "auto", padding: "3px 10px", fontSize: 12 }} onClick={() => setAdm({ k: r.k, star: (r.adm && r.adm.star) || 0, note: (r.adm && r.adm.note) || "", n })}>🏅 تقييم الإدارة</button></div>
            </div>}
          </div>); })}</div>}
      {top.length > 0 && <div className="ma-card p-3"><b>🚩 الطلاب الأكثر تكراراً في تقارير المناوبة (آخر ٣٠ يوماً)</b><div className="grid gap-1 mt-2">{top.map((x, i) => <div key={i} className="flex items-center gap-2" style={{ fontSize: 13, fontWeight: 800, padding: "4px 6px", borderRadius: 10, background: i % 2 ? "#fff" : "#f8fafc" }}><span style={{ flex: 1 }}>{x.name} <small style={{ color: "#94a3b8" }}>{x.ck ? maClassName(x.ck) : ""}</small></span><span className="du-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>⚠️ {maAr(x.v)}</span><span className="du-chip" style={{ background: "#ffedd5", color: "#c2410c" }}>⏰ {maAr(x.l)}</span></div>)}</div></div>}
      {adm && <div className="stt-sheet" onClick={() => setAdm(null)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16 }}><b style={{ fontSize: 16 }}>🏅 تقييم الإدارة — {adm.n}</b><div style={{ textAlign: "center", margin: "10px 0" }}>{duStars(adm.star, n => setAdm({ ...adm, star: n }), 32)}</div><input className="ma-inp" value={adm.note} onChange={e => setAdm({ ...adm, note: e.target.value })} placeholder="ملاحظة للمعلم (تظهر له)…" /><div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setAdm(null)}>إلغاء</button><button className="ma-btn pri" disabled={!adm.star} onClick={saveAdm}>حفظ</button></div></div></div>}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>);
}


const DU_SW = "school-duty-sw";

const DU_NT = "school-duty-nt";

const dsLink = () => { try { return location.origin + location.pathname + "#dutysign"; } catch { return "#dutysign"; } };

function DutySignSheet({ me, admin, by }) {
  const [D, setD] = useState(null); const [dk, setDk] = useState(maKey(new Date())); const [sg, setSg] = useState({}); const [sw, setSw] = useState({}); const [nt, setNt] = useState({});
  const [pad, setPad] = useState(null); const [swF, setSwF] = useState(null); const [ntF, setNtF] = useState(null); const [msg, setMsg] = useState(""); const [akPad, setAkPad] = useState(false);
  const today = maKey(new Date()); const isToday = dk === today; const say = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  useEffect(() => { duLoad().then(setD).catch(() => setD({ S: {}, M: {}, H: {}, cfg: {} })); }, []);
  const [upd, setUpd] = useState(0); const [fl, setFl] = useState({}); const sgRef = useRef({}); const [W, setW] = useState({}); const wk0 = asmWeek(dk)[0];
  useEffect(() => { let on = true; const wk = asmWeek(dk); Promise.all(wk.map(k => Promise.all([maGet(`${DU_SIG}/${k}`), maGet(`${DU_SW}/${k}`), maGet(`${DU_NT}/${k}`)]))).then(R => { if (!on) return; const o = {}; wk.forEach((k, i) => { o[k] = { sg: ptObj(R[i][0]), sw: ptObj(R[i][1]), nt: ptObj(R[i][2]) }; }); setW(o); }).catch(() => {}); return () => { on = false; }; }, [wk0]);
  useEffect(() => { let on = true; const pull = async first => { const [a, b, c] = await Promise.all([maGet(`${DU_SIG}/${dk}`), maGet(`${DU_SW}/${dk}`), maGet(`${DU_NT}/${dk}`)]); if (!on) return; const A = ptObj(a);
      if (!first) { const nw = {}; Object.entries(A).forEach(([k, v]) => { if (v && !sgRef.current[k]) { const s0 = Object.values(ptObj(D && D.S)).find(x => x && x.id === v.sid); nw[`${v.sid}_${asmK(v.for || v.n)}`] = 1; } }); if (Object.keys(nw).length) { setFl(nw); setTimeout(() => on && setFl({}), 2000); } }
      sgRef.current = A; setSg(A); setSw(ptObj(b)); setNt(ptObj(c)); setUpd(Date.now()); };
    pull(true); const t = dk === maKey(new Date()) ? setInterval(() => { if (!document.hidden) pull(false); }, 20000) : null; return () => { on = false; t && clearInterval(t); }; }, [dk, D]);
  if (!D) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳</div>;
  const L = duDue(D, dk); const kOf = (s, n) => `${s.id}_${asmK(n)}`;
  const rows = L.flatMap(s => maArr(s.tn).map(n => { const k = kOf(s, n); const W = sw[k]; const sub = W && W.st === "ok" ? W.w : ""; return { s, n, k, W, sub, g: duSigOf(sg, s, n), gs: sub ? duSigOf(sg, s, sub) : null, N: nt[k] }; }));
  const names = [...new Set([...Object.values(ptObj(D.S)).flatMap(s => maArr(s && s.tn)), ...Object.values(ptObj(D.M))].filter(Boolean))].sort((a, b) => a.localeCompare(b, "ar"));
  const wk = asmWeek(dk); const W2 = { ...W, [dk]: { sg, sw, nt } };
  const mkRows = k => { const X = W2[k] || { sg: {}, sw: {}, nt: {} }; return duDue(D, k).flatMap(s => maArr(s.tn).map(n => { const kk = kOf(s, n); const Wv = ptObj(X.sw)[kk]; const sub = Wv && Wv.st === "ok" ? Wv.w : ""; return { s, n, k: kk, W: Wv, sub, g: duSigOf(X.sg, s, n), gs: sub ? duSigOf(X.sg, s, sub) : null, N: ptObj(X.nt)[kk] }; })); };
  const wkRows = wk.map(mkRows); const tNames = [...new Set(wkRows.flat().map(r => r.n))].sort((a, b) => a.localeCompare(b, "ar"));
  const wkAll = wkRows.flat().length; const wkDone = wkRows.flat().filter(r => r.g || r.gs).length;
  // نمط الأسبوع (بلا تواريخ) للتوقيع المسبق بالعلم: الإشراف حسب أيام الجدول + المناوبة حسب أيام الأسبوع الحالي
  const pat = [0, 1, 2, 3, 4].map(wd => { const L = Object.values(ptObj(D.S)).filter(s => s && duD(s.d).includes(wd)); const n = ptObj(D.M)[wk[wd]]; if (n) L.push(duMonSlot(wk[wd], n, D.cfg)); return L.sort(duSort); });
  const pNames = [...new Set(pat.flat().flatMap(s => maArr(s.tn)))].filter(Boolean).sort((a, b) => a.localeCompare(b, "ar"));
  const akOfN = t => Object.values(ptObj(D.ack)).find(a => a && a.sig && duEq(a.n, t)) || null;
  const akMine = me ? akOfN(me.name) : null; const akN = pNames.filter(t => akOfN(t)).length;
  const saveAk = async img => { const ak = duAkOf(me); const v = { ...ptObj(ptObj(D.ack)[ak]), n: me.name, sig: img, sAt: Date.now(), at: ptObj(ptObj(D.ack)[ak]).at || Date.now(), ver: ptObj(ptObj(D.ack)[ak]).ver || DU_OFF_MVER }; const ok = await maPut(`${DU_ACK}/${ak}`, v); if (ok) { setD(x => ({ ...x, ack: { ...x.ack, [ak]: v } })); setAkPad(false); say("✅ تم التوقيع بالعلم على أيام إشرافك ومناوبتك"); } else alert("⚠️ تعذّر حفظ التوقيع"); };
  const mine = r => me && (duEq(r.n, me.name) || (r.sub && duEq(r.sub, me.name)));
  const toMe = me ? rows.filter(r => r.W && r.W.st === "p" && duEq(r.W.w, me.name)) : [];
  const done = rows.filter(r => r.g || r.gs).length; const hol = ptObj(D.H)[dk] || (maDate(dk).getDay() > 4 ? "عطلة نهاية الأسبوع" : "");
  const shift = d => { const x = maDate(dk); x.setDate(x.getDate() + d); setDk(maKey(x)); };
  const saveSig = async img => { const r = pad; const who = r.sub && me && duEq(r.sub, me.name) ? r.sub : me.name; const k = kOf(r.s, who); const v = { sid: r.s.id, n: who, img, at: Date.now(), ty: r.s.ty, ...(who !== r.n ? { for: r.n } : {}) };
    const ok = await maPut(`${DU_SIG}/${dk}/${k}`, v); if (ok) { setSg(x => ({ ...x, [k]: v })); sgRef.current = { ...sgRef.current, [k]: v }; setPad(null); say("✅ تم توقيع الحضور"); } else alert("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); };
  const saveSw = async () => { const f = swF; if (!f.w) return alert("اختر الزميل"); const v = { sid: f.r.s.id, n: f.r.n, w: f.w, why: (f.why || "").trim().slice(0, 200), at: Date.now(), st: admin ? "ok" : "p", ...(admin ? { okBy: by || "الإدارة", okAt: Date.now() } : {}) };
    await maPut(`${DU_SW}/${dk}/${f.r.k}`, v); setSw(x => ({ ...x, [f.r.k]: v })); setSwF(null); say(admin ? "✅ اعتُمد التبديل" : "📨 أُرسل طلب التبديل للزميل والإدارة");
    try { pushSend({ to: { names: [f.w] }, title: "🔄 طلب تبديل إشراف", body: `أ. ${f.r.n} يطلب أن تحل محله في ${(DU_TY[f.r.s.ty] || DU_TY.oth).l} — ${maDay(maDate(dk))}`, url: "/#dutysign" }); } catch {} };
  const setSwSt = async (r, st) => { const v = { ...r.W, st, okBy: me ? me.name : by || "الإدارة", okAt: Date.now() }; await maPut(`${DU_SW}/${dk}/${r.k}`, v); setSw(x => ({ ...x, [r.k]: v })); say(st === "ok" ? "✅ تم قبول التبديل" : "تم الرفض"); };
  const delSw = async r => { await maPut(`${DU_SW}/${dk}/${r.k}`, null); setSw(x => { const y = { ...x }; delete y[r.k]; return y; }); };
  const saveNt = async () => { const f = ntF; const t = (f.t || "").trim(); const v = t ? { sid: f.r.s.id, n: me ? me.name : by || "الإدارة", t: t.slice(0, 400), at: Date.now() } : null; await maPut(`${DU_NT}/${dk}/${f.r.k}`, v); setNt(x => { const y = { ...x }; if (v) y[f.r.k] = v; else delete y[f.r.k]; return y; }); setNtF(null); say(v ? "✅ حُفظت الملاحظة" : "حُذفت الملاحظة"); };
  const print = () => { const g = t => ptEsc(t || ""); const hd = sub => `<div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${g(SP.name)}</div><div><img src="${MOE_LOGO}"></div><div class="hl">العام الدراسي ١٤٤٨هـ<br>${sub}</div></div>`;
    const sigOfCell = (r, t) => { const isSub = r.sub && duEq(r.sub, t); const sig = isSub ? r.gs : r.sub ? null : r.g; return { sig, isSub }; };
    const wkTbl = `<table class="wk"><thead><tr><th class="tn">المعلم</th>${wk.map(k => `<th>${g(maDay(maDate(k)))}<br><small>${g(asmHij(maDate(k)))}</small></th>`).join("")}<th class="cn">التوقيعات</th></tr></thead><tbody>${tNames.map(t => { let a = 0, b = 0; const cells = wk.map((k, i) => { const R = wkRows[i].filter(r => duEq(r.n, t) || (r.sub && duEq(r.sub, t))); if (!R.length) return `<td class="em">${ptObj(D.H)[k] ? "🌴" : ""}</td>`; return `<td>${R.map(r => { const T = DU_TY[r.s.ty] || DU_TY.oth; const { sig, isSub } = sigOfCell(r, t); const own = !(r.sub && duEq(r.n, t)); if (own) { a++; if (sig) b++; } return `<div class="cl" style="border-color:${T.c}"><b style="color:${T.c}">${T.ic} ${g(r.s.ty === "mon" ? "مناوب" : r.s.pl)}</b>${isSub ? `<small class="sb">بديل عن ${g(r.n)}</small>` : ""}${!own ? `<small class="sb">🔄 ${g(r.sub)}</small>` : sig ? `<img src="${sig.img}">` : `<span class="no"></span>`}</div>`; }).join("")}</td>`; }).join(""); return `<tr><td class="tn"><b>${g(t)}</b></td>${cells}<td class="cn">${maAr(b)}/${maAr(a)}</td></tr>`; }).join("")}</tbody></table>`;
    const dayPage = (k, R) => { const byTy = {}; R.forEach(r => (byTy[r.s.ty] = byTy[r.s.ty] || []).push(r)); let i = 0; const dn = R.filter(r => r.g || r.gs).length; const h = ptObj(D.H)[k];
      const body = Object.entries(byTy).map(([ty, X]) => { const T = DU_TY[ty] || DU_TY.oth; return `<tr class="gh"><td colspan="7" style="background:${T.c}">${T.ic} ${g(T.l)} — ${X[0].s.f ? g(mlFmtT(X[0].s.f)) : ""}${X[0].s.t ? " – " + g(mlFmtT(X[0].s.t)) : ""}</td></tr>` + X.map(r => { i++; const sig = r.gs || r.g; return `<tr><td class="c">${maAr(i)}</td><td><b>${g(r.n)}</b>${r.sub ? `<div class="sb">🔄 بديله: ${g(r.sub)}</div>` : ""}</td><td>${g(r.s.ty === "oth" && r.s.lbl ? r.s.lbl + " — " : "")}${g(r.s.pl)}</td><td class="c">${r.s.f ? g(mlFmtT(r.s.f)) : ""}</td><td class="c sg">${sig ? `<img src="${sig.img}">` : ""}</td><td class="c">${sig ? g(duHM(sig.at)) : ""}</td><td class="nt">${r.W && r.W.st !== "ok" ? `طلب تبديل مع ${g(r.W.w)} (${r.W.st === "p" ? "بانتظار" : "مرفوض"})<br>` : ""}${r.W && r.W.why ? g(r.W.why) + "<br>" : ""}${r.N ? g(r.N.t) : ""}</td></tr>`; }).join(""); }).join("");
      return `<section class="dp">${hd(`${g(maDay(maDate(k)))}<br>${g(asmHij(maDate(k)))}`)}<h1>تفصيل يوم ${g(maDay(maDate(k)))} — ${g(asmHij(maDate(k)))}</h1><div class="k"><span>المهام: ${maAr(R.length)}</span><span>وُقّع: ${maAr(dn)}</span><span>لم يوقّع: ${maAr(R.length - dn)}</span></div>
<table><thead><tr><th>م</th><th>المكلّف</th><th>المهمة والموقع</th><th>الوقت</th><th>التوقيع</th><th>وقت التوقيع</th><th>تبديل / ملاحظات</th></tr></thead><tbody>${body || `<tr><td colspan="7" class="c">${h ? "🌴 " + g(h) : "لا مهام"}</td></tr>`}</tbody></table><div class="ft"><div>وكيل الشؤون المدرسية<br>..................</div><div>مدير المدرسة<br>..................</div></div></section>`; };
    const akCell = L => L.length ? L.map(s => { const T = DU_TY[s.ty] || DU_TY.oth; return `<div class="cl" style="border-color:${T.c}"><b style="color:${T.c}">${T.ic} ${g(s.ty === "mon" ? "مناوبة" : s.pl)}</b><small style="margin-inline-start:auto;font-size:8px;color:#475569">${s.f ? g(mlFmtT(s.f)) : ""}</small></div>`; }).join("") : "";
    const akPage = `<section class="wp">${hd("كشف التوقيع المسبق بالعلم")}<h1>✍️ كشف التوقيع بالعلم على أيام الإشراف والمناوبة الأسبوعية</h1><div class="k"><span>يوقّع المعلم مرة واحدة بالعلم على أيام إشرافه ومناوبته وفق الجدول الأسبوعي المعتمد</span></div>
<table class="wk ak"><thead><tr><th style="width:7mm">م</th><th class="tn">المعلم</th>${["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"].map(d => `<th>${d}</th>`).join("")}<th style="width:34mm">التوقيع بالعلم</th></tr></thead><tbody>${pNames.map((t, i) => { const a = akOfN(t); return `<tr><td class="c">${maAr(i + 1)}</td><td class="tn"><b>${g(t)}</b></td>${pat.map(L => { const X = L.filter(s => maArr(s.tn).some(n => duEq(n, t))); return `<td class="${X.length ? "" : "em"}">${akCell(X)}</td>`; }).join("")}<td class="c">${a ? `<img src="${a.sig}" style="max-height:8mm;max-width:30mm">` : ""}</td></tr>`; }).join("")}</tbody></table>
<div class="ft"><div>وكيل الشؤون المدرسية<br>..................</div><div>مدير المدرسة<br>..................</div></div></section>`;
    const cv = `<section class="cv"><div class="cvb"></div><div class="cvi">
  <div class="cvt"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${g(SP.region || "الإدارة العامة للتعليم بمحافظة جدة")}</div><img src="${MOE_LOGO}"><div style="text-align:left">${g(SP.name)}<br>العام الدراسي ١٤٤٨هـ</div></div>
  <div class="cvm"><img class="lg" src="${SCHOOL_LOGO}"><div class="sh">🛡️</div><div class="t1">سجل الإشراف اليومي والمناوبة</div><div class="t2">كشف التوقيع الأسبوعي وتفصيل الأيام</div>
    <div class="rb"><span>بيئة مدرسية آمنة • انضباط • مسؤولية مشتركة</span></div>
    <div class="wkb">📅 الإشراف والمناوبة تكون بشكل أسبوعي وفق الجدول المعتمد<br>✍️ ويوقّع المعلم عليها مسبقاً بالعلم على أيام إشرافه ومناوبته</div>
    <div class="st3"><div><b>${maAr(tNames.length)}</b>معلماً</div><div><b>${maAr(wkAll)}</b>مهمة</div><div><b>${maAr(wkDone)}</b>توقيعاً</div></div></div>
  <div class="cvf"><div>وكيل الشؤون المدرسية<br><span>..................</span></div><div>مدير المدرسة<br><span>..................</span></div></div></div></section>
<section class="vg"><div class="hd2">${hd("سجل الإشراف والمناوبة")}</div>
  <div class="vb"><div class="vh">👁️ الرؤية</div><p>بيئة مدرسية آمنة ومنضبطة، يشعر فيها كل طالب بالرعاية والطمأنينة، ويتكامل فيها منسوبو المدرسة في حماية الطلاب وتعزيز السلوك الإيجابي.</p></div>
  <div class="vb"><div class="vh">✉️ الرسالة</div><p>تنظيم الإشراف اليومي والمناوبة بعدالة ووضوح، وتوثيق الحضور والتبديل والملاحظات أولاً بأول، بما يضمن تغطية كل مواقع المدرسة وأوقاتها دون فراغ.</p></div>
  <div class="vh" style="margin-top:4mm">🎯 الأهداف</div><div class="gl">${[["🛡️","سلامة الطلاب","الحفاظ على سلامة الطلاب وأمنهم في الساحات والممرات والمقصف وعند الدخول والانصراف."],["⏱️","الانضباط","ضبط أوقات الطابور والفسحة والصلاة والانصراف، والحد من التأخر والتجمعات والسلوكيات الخاطئة."],["🗺️","تغطية شاملة","توزيع المعلمين على مواقع الإشراف بحيث لا يبقى موقع أو وقت بلا مشرف."],["⚖️","العدالة","توزيع مهام الإشراف والمناوبة بعدالة بين المعلمين وفق جدول معتمد ومعلن."],["✍️","التوثيق","توثيق حضور المشرفين وتوقيعاتهم والتبديلات والملاحظات توثيقاً يومياً يُرجع إليه."],["🔄","الاستمرارية","معالجة الغياب والاستئذان بالتبديل المعتمد دون إخلال بتغطية المهام."],["🤝","المسؤولية المشتركة","تعزيز الشراكة بين المعلمين والإدارة في رعاية الطلاب وتوجيههم."],["📈","التحسين المستمر","الاستفادة من الملاحظات اليومية في تطوير خطة الإشراف ومعالجة مواطن الخلل."]].map(([i,t,d]) => `<div class="gi"><span>${i}</span><div><b>${t}</b><small>${d}</small></div></div>`).join("")}</div>
  <div class="vh" style="margin-top:4mm">📌 آلية العمل بالسجل</div><ol class="ml"><li>يوقّع المعلم مسبقاً بالعلم على أيام إشرافه ومناوبته الأسبوعية (كشف التوقيع بالعلم).</li><li>يحضر المعلم المكلّف إلى موقعه في الوقت المحدد ويوقّع بحضوره من الموقع (جدول التوقيع اليومي).</li><li>عند التعذر يُقدَّم طلب تبديل مع زميل، ويُعتمد قبل موعد المهمة.</li><li>تُدوَّن الملاحظات والحالات أولاً بأول، وتتابعها الإدارة.</li><li>يُطبع الكشف الأسبوعي وتفصيل الأيام ويُعتمد من وكيل الشؤون المدرسية ومدير المدرسة.</li></ol></section>`;
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل الإشراف والمناوبة</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:8mm}@page land{size:A4 landscape;margin:7mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:11px;color:#0f172a;margin:0}
.cv{page-break-after:always;height:279mm;position:relative;overflow:hidden;border-radius:4mm;background:linear-gradient(160deg,#0b2545 0%,#13315c 55%,#0f766e 100%);color:#fff}
.cvb{position:absolute;inset:0;background:radial-gradient(420px 300px at 85% 10%,rgba(201,162,39,.45),transparent 60%),radial-gradient(380px 280px at 10% 95%,rgba(20,184,166,.45),transparent 60%)}
.cv:before{content:"";position:absolute;inset:5mm;border:1.2mm solid #c9a227;border-radius:3mm}.cv:after{content:"";position:absolute;inset:7.5mm;border:.4mm solid rgba(201,162,39,.7);border-radius:2mm}
.cvi{position:relative;z-index:1;height:100%;display:flex;flex-direction:column;padding:14mm 14mm 12mm}
.cvt{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-weight:800;font-size:11.5px;line-height:1.8}.cvt img{height:20mm;background:#fff;border-radius:3mm;padding:2mm}
.cvm{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4mm}.cvm .lg{width:30mm;height:30mm;border-radius:50%;background:#fff;padding:2mm;box-shadow:0 0 0 2mm #c9a227}
.cvm .sh{font-size:70px;line-height:1;filter:drop-shadow(0 3mm 4mm rgba(0,0,0,.35))}.cvm .t1{font-size:36px;font-weight:900;text-shadow:0 1mm 3mm rgba(0,0,0,.3)}.cvm .t2{font-size:17px;font-weight:800;color:#fde68a}
.cvm .rb span{display:inline-block;background:#c9a227;color:#0b2545;font-weight:900;font-size:13px;padding:2mm 8mm;border-radius:999px}
.cvm .wkb{border:.5mm solid rgba(255,255,255,.5);border-radius:3mm;padding:3mm 8mm;font-weight:800;font-size:13px;line-height:1.9;background:rgba(255,255,255,.08)}
.st3{display:flex;gap:6mm}.st3 div{min-width:28mm;border-radius:3mm;background:rgba(255,255,255,.12);border-top:1mm solid #c9a227;padding:2mm;font-weight:800;font-size:11px}.st3 b{display:block;font-size:24px;color:#fde68a}
.cvf{display:flex;justify-content:space-around;font-weight:900;font-size:12px;text-align:center;line-height:2}.cvf span{color:#fde68a}
.vg{page-break-after:always}.vb{border:.5mm solid #cbd5e1;border-right:2mm solid #c9a227;border-radius:3mm;padding:3mm 4mm;margin-top:4mm;background:#f8fafc}.vb p{margin:1mm 0 0;font-size:13px;font-weight:700;line-height:2}
.vh{font-size:16px;font-weight:900;color:#0b2545}.gl{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:2mm}.gi{display:flex;gap:3mm;align-items:flex-start;border:.4mm solid #e2e8f0;border-radius:3mm;padding:2.5mm 3mm;border-top:1mm solid #0f766e}.gi span{font-size:22px}.gi b{display:block;color:#0b2545;font-size:12.5px}.gi small{font-size:10.5px;font-weight:700;color:#475569;line-height:1.8}
.ml{font-size:12px;font-weight:700;line-height:2.1;margin:1mm 0 0;padding-right:6mm}
.wp{page:land;page-break-after:always}.dp{page-break-after:always}.dp:last-child{page-break-after:auto}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #c9a227;padding-bottom:5px;font-weight:800;color:#0b2545;line-height:1.7}.hd img{height:56px}.hl{text-align:left}
h1{text-align:center;margin:6px 0 4px;font-size:17px;color:#fff;background:linear-gradient(90deg,#0b2545,#0f766e);border-bottom:3px solid #c9a227;border-radius:8px;padding:5px}
.k{display:flex;justify-content:center;gap:10px;margin-bottom:5px}.k span{border:1.5px solid #cbd5e1;border-radius:999px;padding:1px 12px;font-weight:800}
table{width:100%;border-collapse:collapse}th{background:#0b2545;color:#fff;padding:4px 3px;border:1px solid #0b2545;font-size:10.5px}td{border:1px solid #94a3b8;padding:3px 4px;vertical-align:middle}td.c{text-align:center}tr.gh td{color:#fff;font-weight:900;font-size:11px;padding:3px 8px}
td.sg{width:30mm;height:11mm}td.sg img{max-height:10mm;max-width:28mm}.sb{display:block;color:#0369a1;font-weight:800;font-size:9px}.nt{font-size:9.5px;color:#334155;width:36mm}
table.wk{table-layout:fixed;font-size:9px}.wp .hd img{height:42px}.wp .hd{line-height:1.45;font-size:10px}.wp h1{font-size:14px;padding:3px;margin:4px 0}.wp .ft{margin-top:6px}.wp .ft div{line-height:1.8}table.wk th small{font-weight:700;opacity:.85}table.wk td{vertical-align:middle;padding:1px 2px}table.wk th{padding:2px}table.wk td.tn{width:30mm;vertical-align:middle;background:#f8fafc}table.wk th.tn{width:30mm}table.wk .cn{width:14mm;text-align:center;font-weight:900;vertical-align:middle}table.ak td{height:9mm}table.wk td.em{background:repeating-linear-gradient(135deg,#f8fafc,#f8fafc 5px,#fff 5px,#fff 10px);text-align:center}
.cl{border-right:3px solid;border-radius:3px;background:#fff;padding:0 3px;margin:0;display:flex;align-items:center;gap:3px;min-height:5.4mm}.cl b{font-size:8.5px;white-space:nowrap;overflow:hidden}.cl img{height:5mm;max-width:18mm;margin-inline-start:auto}.cl .no{margin-inline-start:auto;width:14mm;height:4mm;border-bottom:1px dashed #cbd5e1}
.ft{display:flex;justify-content:space-around;margin-top:14px;font-weight:900;color:#0b2545}.ft div{text-align:center;line-height:2.3}</style></head><body>
${cv}${akPage}<section class="wp">${hd(`أسبوع ${g(asmHij(maDate(wk[0])))}<br>إلى ${g(asmHij(maDate(wk[4])))}`)}<h1>🛡️ كشف الإشراف والمناوبة الأسبوعي — توقيعات المعلمين</h1>${wkTbl}<div class="ft"><div>وكيل الشؤون المدرسية<br>..................</div><div>مدير المدرسة<br>..................</div></div></section>
${wk.map((k, i) => dayPage(k, wkRows[i])).join("")}<script>onload=()=>setTimeout(()=>print(),700)<\/script></body></html>`); };
  const share = `🛡️ كشف التوقيع اليومي للإشراف والمناوبة\nالزملاء الكرام: نأمل التوقيع بحضوركم في مهام الإشراف والمناوبة يومياً، أو طلب التبديل، أو إضافة ملاحظة عبر الرابط:\n${dsLink()}`;
  const DS_CSS = `.ds-wrap{border-radius:22px;overflow:hidden;border:1.5px solid #cbd5e1;background:#fff;box-shadow:0 18px 40px -30px rgba(11,37,69,.6)}
.ds-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 14px;color:#fff;background:radial-gradient(400px 160px at 100% -40%,rgba(201,162,39,.45),transparent 60%),linear-gradient(135deg,#0b2545,#0f766e);border-bottom:3px solid #c9a227}
.ds-head .nav button{font-family:inherit;font-weight:900;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;padding:4px 10px;cursor:pointer}
.ds-live{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:900;background:rgba(255,255,255,.14)}.ds-live i{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:dsPulse 1.6s infinite}
@keyframes dsPulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.7)}70%{box-shadow:0 0 0 9px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
.ds-kpi{display:flex;gap:6px;flex-wrap:wrap}.ds-kpi span{border-radius:999px;padding:3px 11px;font-size:12px;font-weight:900;background:rgba(255,255,255,.16)}
.ds-bar{height:6px;background:#e2e8f0}.ds-bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#c9a227);transition:width .6s}
.ds-tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
.ds-tbl thead th{position:sticky;top:0;z-index:1;background:#0b2545;color:#fff;font-weight:900;padding:8px 6px;border-bottom:2px solid #c9a227;white-space:nowrap}
.ds-tbl td{padding:7px 8px;border-bottom:1px solid #eef2f7;vertical-align:middle}
.ds-tbl tr.gh td{color:#fff;font-weight:900;padding:6px 10px;font-size:13px}
.ds-tbl tr.me td{background:#f0fdfa}.ds-tbl tr.ok td.sg{background:#f0fdf4}
.ds-tbl td.n{font-weight:900;font-size:14px;white-space:nowrap}.ds-tbl td.c{text-align:center;white-space:nowrap}
.ds-tbl td.sg{width:150px;text-align:center}.ds-sig{height:40px;max-width:140px;object-fit:contain;display:block;margin:0 auto;filter:contrast(1.2)}
.ds-st{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:900;white-space:nowrap}
.ds-act{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}.ds-act button{font-family:inherit;font-weight:900;font-size:12px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:4px 8px;cursor:pointer;white-space:nowrap}.ds-act button.p{background:#0b2545;color:#fff;border-color:#0b2545}
.ds-flash{animation:dsFlash 1.8s}@keyframes dsFlash{0%{background:#fef9c3}100%{background:transparent}}
@media(max-width:700px){.ds-tbl .hm{display:none}.ds-tbl td.sg{width:96px}.ds-sig{height:30px;max-width:90px}}`;
  const pct = rows.length ? Math.round(done / rows.length * 100) : 0;
  return <div className="grid gap-3"><style>{DU_CSS + STT_CSS + DS_CSS}</style>
    {msg && <div className="ma-card p-3" style={{ fontWeight: 800, color: "#065f46", background: "#ecfdf5" }}>{msg}</div>}
    {toMe.length > 0 && <div className="ma-card p-3 grid gap-2" style={{ border: "2px solid #0369a1", background: "#f0f9ff" }}><b style={{ color: "#075985" }}>🔔 طلبات تبديل موجهة إليك</b>{toMe.map(r => <div key={r.k} className="flex gap-2 items-center flex-wrap"><span style={{ flex: 1, fontWeight: 800 }}>أ. {r.n} يطلب أن تحل محله في {(DU_TY[r.s.ty] || DU_TY.oth).l} — 📍 {r.s.pl}{r.W.why ? ` • ${r.W.why}` : ""}</span><button className="ma-btn" style={{ background: "#15803d", color: "#fff", border: "none" }} onClick={() => setSwSt(r, "ok")}>✓ أوافق</button><button className="ma-btn" onClick={() => setSwSt(r, "no")}>✕ أعتذر</button></div>)}</div>}
    <div className="ds-wrap">
      <div className="ds-head"><div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{SP.name} • الإشراف والمناوبة أسبوعية ويُوقَّع عليها مسبقاً بالعلم</div><b style={{ fontSize: 18 }}>✍️ التوقيع المسبق بالعلم — أيام الإشراف والمناوبة</b></div><div className="ds-kpi"><span>✍️ وقّع بالعلم {maAr(akN)} / {maAr(pNames.length)}</span></div></div>
      {me && pNames.some(t => duEq(t, me.name)) && <div className="flex gap-2 items-center flex-wrap" style={{ padding: "10px 12px", background: akMine ? "#f0fdf4" : "#fffbeb", borderBottom: "1px solid #eef2f7" }}>{akMine ? <><b style={{ color: "#15803d" }}>✅ وقّعت بالعلم على أيام إشرافك ومناوبتك</b><img src={akMine.sig} alt="" style={{ height: 34, background: "#fff", borderRadius: 6 }} /><button className="ma-btn" onClick={() => setAkPad(true)}>إعادة التوقيع</button></> : <><b style={{ color: "#92400e", flex: 1 }}>📌 نأمل التوقيع بالعلم على أيام إشرافك ومناوبتك الموضحة في صفك بالجدول</b><button className="ma-btn pri" onClick={() => setAkPad(true)}>✍️ التوقيع بالعلم</button></>}</div>}
      <div style={{ overflowX: "auto" }}><table className="ds-tbl dw"><thead><tr><th style={{ minWidth: 130 }}>المعلم</th>{["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"].map(d => <th key={d} style={{ minWidth: 120 }}>{d}</th>)}<th>التوقيع بالعلم</th></tr></thead>
        <tbody>{pNames.map(t => { const a = akOfN(t); const meRow = me && duEq(t, me.name); return <tr key={t} className={meRow ? "me" : ""}><td className="n">{meRow ? "👤 " : ""}{t}</td>{pat.map((L, wd) => { const X = L.filter(s => maArr(s.tn).some(n => duEq(n, t))); return <td key={wd} style={{ padding: 4 }}>{X.length ? X.map(s => { const T = DU_TY[s.ty] || DU_TY.oth; return <div key={s.id} style={{ borderInlineStart: `4px solid ${T.c}`, borderRadius: 8, background: "#f8fafc", padding: "3px 6px", margin: "2px 0", fontSize: 12, fontWeight: 800, color: T.c }}>{T.ic} {s.ty === "mon" ? "مناوبة" : s.pl}{s.f ? <span style={{ color: "#64748b", fontWeight: 700 }}> • {mlFmtT(s.f)}</span> : null}</div>; }) : <span style={{ color: "#cbd5e1" }}>—</span>}</td>; })}<td className="c">{a ? <img src={a.sig} alt="" title={`وقّع ${duHM(a.sAt)}`} style={{ height: 30 }} /> : <span className="ds-st" style={{ background: "#fef3c7", color: "#92400e" }}>لم يوقّع</span>}</td></tr>; })}</tbody></table></div>
    </div>
    <div className="ds-wrap">
      <div className="ds-head"><div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{SP.name}</div><b style={{ fontSize: 18 }}>🛡️ كشف الإشراف والمناوبة الأسبوعي — كل المعلمين</b>
          <div className="nav flex gap-2 items-center flex-wrap" style={{ marginTop: 6 }}><button onClick={() => shift(-7)}>▶ الأسبوع السابق</button><b style={{ fontSize: 13.5 }}>{asmHij(maDate(wk[0]))} — {asmHij(maDate(wk[4]))}</b><button onClick={() => shift(7)}>الأسبوع التالي ◀</button></div></div>
        <div className="grid gap-2" style={{ justifyItems: "end" }}>{wk.includes(today) && <span className="ds-live"><i />مباشر • تحديث {upd ? duHM(upd) : "…"}</span>}<div className="ds-kpi"><span>👥 {maAr(tNames.length)} معلم</span><span>📋 {maAr(wkAll)} مهمة</span><span>✍️ وقّع {maAr(wkDone)}</span></div></div></div>
      <div style={{ overflowX: "auto" }}><table className="ds-tbl dw"><thead><tr><th style={{ minWidth: 130 }}>المعلم</th>{wk.map(k => <th key={k} onClick={() => setDk(k)} style={{ cursor: "pointer", background: k === dk ? "#0f766e" : undefined, minWidth: 120 }}>{maDay(maDate(k))}{k === today ? " •" : ""}<div style={{ fontSize: 10.5, fontWeight: 700, opacity: .85 }}>{asmHij(maDate(k))}</div></th>)}<th>التوقيعات</th></tr></thead>
        <tbody>{tNames.map(t => { let a = 0, b = 0; const meRow = me && duEq(t, me.name); const cells = wk.map((k, i) => { const R = wkRows[i].filter(r => duEq(r.n, t) || (r.sub && duEq(r.sub, t))); const past = k < today, td = k === today;
            if (!R.length) return <td key={k} style={{ background: ptObj(D.H)[k] ? "repeating-linear-gradient(135deg,#fffbeb,#fffbeb 6px,#fff 6px,#fff 12px)" : undefined, textAlign: "center", color: "#cbd5e1" }}>{ptObj(D.H)[k] ? "🌴" : "—"}</td>;
            return <td key={k} style={{ padding: 4, background: k === dk ? "#f8fffd" : undefined }}>{R.map(r => { const T = DU_TY[r.s.ty] || DU_TY.oth; const isSub = r.sub && duEq(r.sub, t); const own = !(r.sub && duEq(r.n, t)); const sig = isSub ? r.gs : own ? r.g : null; if (own) { a++; if (sig) b++; }
              const late = !sig && own && (past || (td && r.s.t && mlToMin(r.s.t) < new Date().getHours() * 60 + new Date().getMinutes()));
              return <div key={r.k} className={fl[r.k] ? "ds-flash" : ""} title={`${T.l} • ${r.s.pl || ""}`} style={{ borderInlineStart: `4px solid ${T.c}`, borderRadius: 8, background: sig ? "#f0fdf4" : late ? "#fef2f2" : "#f8fafc", padding: "3px 6px", margin: "2px 0", display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap", minHeight: 34 }}>
                <span style={{ fontSize: 11.5, fontWeight: 900, color: T.c }}>{T.ic} {r.s.ty === "mon" ? "مناوب" : r.s.pl}</span>
                {isSub && <span style={{ fontSize: 10.5, fontWeight: 900, color: "#0369a1" }}>بديل عن {r.n.split(" ")[0]}</span>}
                {!own ? <span style={{ fontSize: 10.5, fontWeight: 900, color: "#0369a1", marginInlineStart: "auto" }}>🔄 {r.sub.split(" ").slice(0, 2).join(" ")}</span> : sig ? <img src={sig.img} alt="" title={duHM(sig.at)} style={{ height: 26, maxWidth: 80, marginInlineStart: "auto", objectFit: "contain" }} /> : <span style={{ fontSize: 10.5, fontWeight: 800, color: late ? "#b91c1c" : "#94a3b8", marginInlineStart: "auto" }}>{late ? "لم يوقّع" : "—"}</span>}
              </div>; })}</td>; });
          return <tr key={t} className={meRow ? "me" : ""}><td className="n">{meRow ? "👤 " : ""}{t}</td>{cells}<td className="c" style={{ fontWeight: 900, color: b === a && a ? "#15803d" : "#0b2545" }}>{maAr(b)}/{maAr(a)}</td></tr>; })}</tbody></table></div>
      <div style={{ padding: "8px 12px", fontSize: 12, fontWeight: 700, color: "#64748b", background: "#f8fafc", borderTop: "1px solid #eef2f7" }}>🟩 وقّع • 🟥 مضى الوقت دون توقيع • 🔄 تبديل معتمد • اضغط على اليوم لعرض تفصيله بالأسفل</div>
    </div>
    <div className="flex gap-1 flex-wrap items-center"><b style={{ color: "#0b2545", fontSize: 15, marginInlineEnd: 6 }}>📅 تفصيلات الأيام:</b>{wk.map(k => <button key={k} className={`stt-chip ${k === dk ? "on" : ""}`} style={{ "--cc": "#0f766e" }} onClick={() => setDk(k)}>{maDay(maDate(k))}{k === today ? " •" : ""}</button>)}</div>
    <div className="ds-wrap">
      <div className="ds-head"><div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 12, fontWeight: 800, opacity: .85 }}>{SP.name}</div><b style={{ fontSize: 18 }}>📅 تفصيل يوم {maDay(maDate(dk))} — التوقيع والتبديل والملاحظات</b>
          <div className="nav flex gap-2 items-center flex-wrap" style={{ marginTop: 6 }}><button onClick={() => shift(-1)}>▶</button><b style={{ fontSize: 14 }}>{maDay(maDate(dk))} • {asmHij(maDate(dk))}{isToday ? " (اليوم)" : ""}</b><button onClick={() => shift(1)}>◀</button>{!isToday && <button onClick={() => setDk(today)}>اليوم</button>}</div></div>
        <div className="grid gap-2" style={{ justifyItems: "end" }}>{isToday && <span className="ds-live"><i />مباشر • تحديث {upd ? duHM(upd) : "…"}</span>}<div className="ds-kpi"><span>📋 {maAr(rows.length)} مهمة</span><span>✍️ وقّع {maAr(done)}</span><span>⏳ متبقٍ {maAr(rows.length - done)}</span><span>{maAr(pct)}٪</span></div></div></div>
      <div className="ds-bar"><i style={{ width: pct + "%" }} /></div>
      {hol && !rows.length ? <div className="p-8 text-center"><div style={{ fontSize: 40 }}>🌴</div><b>{hol}</b></div> : !rows.length ? <div className="p-8 text-center font-bold text-gray-400">لا مهام إشراف في هذا اليوم</div> :
      <div style={{ overflowX: "auto" }}><table className="ds-tbl"><thead><tr><th style={{ width: 34 }}>م</th><th>المعلم المكلّف</th><th>الموقع</th><th className="hm">الوقت</th><th>التوقيع</th><th className="hm">وقت التوقيع</th><th>الحالة / الملاحظات</th>{(me || admin) && <th>إجراء</th>}</tr></thead>
        <tbody>{(() => { let i = 0; return Object.entries(rows.reduce((m, r) => { (m[r.s.ty] = m[r.s.ty] || []).push(r); return m; }, {})).map(([ty, R]) => { const T = DU_TY[ty] || DU_TY.oth; return <React.Fragment key={ty}>
          <tr className="gh"><td colSpan={(me || admin) ? 8 : 7} style={{ background: `linear-gradient(90deg,${T.c},#0b2545)` }}>{T.ic} {T.l} <span style={{ opacity: .85, fontWeight: 800 }}>• {R[0].s.f ? mlFmtT(R[0].s.f) : ""}{R[0].s.t ? " – " + mlFmtT(R[0].s.t) : ""} • وقّع {maAr(R.filter(r => r.g || r.gs).length)} من {maAr(R.length)}</span></td></tr>
          {R.map(r => { i++; const sig = r.gs || r.g; const my = mine(r); const fresh = sig && fl[r.k]; return <tr key={r.k} className={`${my ? "me" : ""} ${sig ? "ok" : ""}`}>
            <td className="c" style={{ color: "#94a3b8", fontWeight: 900 }}>{maAr(i)}</td>
            <td className="n">{my ? "👤 " : ""}{r.n}{r.sub && <div style={{ fontSize: 12, fontWeight: 900, color: "#0369a1" }}>🔄 البديل: أ. {r.sub}</div>}</td>
            <td style={{ fontWeight: 700, color: "#334155" }}>{r.s.ty === "oth" && r.s.lbl ? <b>{r.s.lbl} — </b> : null}{r.s.pl || "—"}</td>
            <td className="c hm" style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{r.s.f ? mlFmtT(r.s.f) : "—"}</td>
            <td className={`sg ${fresh ? "ds-flash" : ""}`}>{sig ? <><img className="ds-sig" src={sig.img} alt="توقيع" />{sig.n !== r.n && <div style={{ fontSize: 10.5, fontWeight: 900, color: "#0369a1" }}>توقيع البديل</div>}</> : <span className="ds-st" style={{ background: "#f1f5f9", color: "#94a3b8" }}>لم يوقّع</span>}</td>
            <td className="c hm" style={{ fontWeight: 900, color: sig ? "#15803d" : "#cbd5e1" }}>{sig ? duHM(sig.at) : "—"}</td>
            <td style={{ fontSize: 12.5 }}>{sig ? <span className="ds-st" style={{ background: "#dcfce7", color: "#15803d" }}>✓ حاضر</span> : isToday && r.s.t && mlToMin(r.s.t) < new Date().getHours() * 60 + new Date().getMinutes() ? <span className="ds-st" style={{ background: "#fee2e2", color: "#b91c1c" }}>انتهى الوقت دون توقيع</span> : null}
              {r.W && r.W.st === "p" && <div style={{ fontWeight: 800, color: "#a16207" }}>⏳ طلب تبديل مع أ. {r.W.w}</div>}{r.W && r.W.st === "no" && <div style={{ fontWeight: 800, color: "#b91c1c" }}>✕ رُفض التبديل مع أ. {r.W.w}</div>}
              {r.N && <div style={{ fontWeight: 700, color: "#334155" }}>📝 {r.N.t}</div>}</td>
            {(me || admin) && <td><div className="ds-act">{((isToday && my) || admin) ? <>
              {me && isToday && my && !(r.sub && duEq(r.n, me.name)) && !duSigOf(sg, r.s, me.name) && <button className="p" onClick={() => setPad(r)}>✍️ توقيع</button>}
              {((my && duEq(r.n, me.name) && !r.sub) || admin) && <button onClick={() => setSwF({ r, w: r.W ? r.W.w : "", why: r.W ? r.W.why : "" })}>🔄 {admin ? "تبديل" : "طلب تبديل"}</button>}
              {admin && r.W && r.W.st === "p" && <><button style={{ background: "#15803d", color: "#fff", borderColor: "#15803d" }} onClick={() => setSwSt(r, "ok")}>اعتماد</button><button onClick={() => setSwSt(r, "no")}>رفض</button></>}
              {admin && r.W && <button onClick={() => delSw(r)}>إلغاء التبديل</button>}
              <button onClick={() => setNtF({ r, t: r.N ? r.N.t : "" })}>📝</button></> : null}</div></td>}
          </tr>; })}</React.Fragment>; }); })()}</tbody></table></div>}
      <div className="flex gap-2 flex-wrap items-center" style={{ padding: "10px 12px", borderTop: "1px solid #eef2f7", background: "#f8fafc" }}><button className="ma-btn gold" onClick={print}>🖨️ طباعة السجل: الغلاف + التوقيع بالعلم + الكشف الأسبوعي + تفصيل الأيام</button>
        {admin && <><button className="ma-btn" onClick={() => { try { navigator.clipboard.writeText(share); say("✅ نُسخت الرسالة مع الرابط"); } catch {} }}>🔗 نسخ رابط التوقيع</button><a className="ma-btn" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(share)}`} style={{ background: "#25d366", color: "#fff", border: "none" }}>🟢 واتساب</a></>}
        <span style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginInlineStart: "auto" }}>يتحدث الجدول تلقائياً كل ٢٠ ثانية</span></div>
    </div>
    {akPad && me && <DuSigPad title="✍️ التوقيع بالعلم على أيام الإشراف والمناوبة" sub={`أ. ${me.name} • أُقرّ بعلمي بأيام إشرافي ومناوبتي الأسبوعية وفق الجدول المعتمد`} onClose={() => setAkPad(false)} onSave={saveAk} />}
    {pad && <DuSigPad title={`توقيع الحضور: ${(DU_TY[pad.s.ty] || DU_TY.oth).l}`} sub={`${maDay(maDate(dk))} ${asmHij(maDate(dk))} • 📍 ${pad.s.pl || ""} • أ. ${me.name}`} onClose={() => setPad(null)} onSave={saveSig} />}
    {swF && <div onClick={() => setSwF(null)} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }}><div onClick={e => e.stopPropagation()} className="ma-card p-4 grid gap-2" style={{ width: "min(460px,100%)" }}>
      <b style={{ fontSize: 16 }}>🔄 {admin ? "تبديل" : "طلب تبديل"} — {(DU_TY[swF.r.s.ty] || DU_TY.oth).l}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>أ. {swF.r.n} • 📍 {swF.r.s.pl} • {maDay(maDate(dk))}</div>
      <select className="ma-inp" value={swF.w} onChange={e => setSwF({ ...swF, w: e.target.value })}><option value="">اختر الزميل البديل…</option>{names.filter(n => !duEq(n, swF.r.n)).map(n => <option key={n} value={n}>{n}</option>)}</select>
      <input className="ma-inp" value={swF.why || ""} onChange={e => setSwF({ ...swF, why: e.target.value })} placeholder="السبب (اختياري)" />
      <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>{admin ? "يُعتمد التبديل فوراً ويظهر البديل في الكشف." : "يصل الطلب للزميل في هذه الصفحة ليوافق، وتراه الإدارة لاعتماده."}</div>
      <div className="flex gap-2"><button className="ma-btn pri" onClick={saveSw}>{admin ? "اعتماد التبديل" : "إرسال الطلب"}</button><button className="ma-btn" onClick={() => setSwF(null)}>إلغاء</button></div></div></div>}
    {ntF && <div onClick={() => setNtF(null)} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,23,42,.55)", display: "grid", placeItems: "center", padding: 12 }}><div onClick={e => e.stopPropagation()} className="ma-card p-4 grid gap-2" style={{ width: "min(460px,100%)" }}>
      <b style={{ fontSize: 16 }}>📝 ملاحظة على {(DU_TY[ntF.r.s.ty] || DU_TY.oth).l} — 📍 {ntF.r.s.pl}</b>
      <textarea className="ma-inp" style={{ minHeight: 90, height: "auto", padding: 8 }} value={ntF.t} onChange={e => setNtF({ ...ntF, t: e.target.value })} placeholder="مثال: تأخر خروج الطلاب من الفصول، أو حادثة بسيطة تمت معالجتها…" />
      <div className="flex gap-2"><button className="ma-btn pri" onClick={saveNt}>حفظ</button><button className="ma-btn" onClick={() => setNtF(null)}>إلغاء</button></div></div></div>}
  </div>;
}


function DutyTeacherView({ me, tab0 }) {
  const [D, setD] = useState(null); const [pg, setPg] = useState(null); const [sel, setSel] = useState(null); const [tab, setTab] = useState(tab0 || "me"); const [now, setNow] = useState(new Date());
  const [rp, setRp] = useState({}); const [rs, setRs] = useState(null); const [a30, setA30] = useState({}); const [sg, setSg] = useState({}); const [sp, setSp] = useState(null);
  useEffect(() => { (async () => setSg(ptObj(await maGet(`${DU_SIG}/${maKey(new Date())}`))))(); }, []);
  useEffect(() => { (async () => { const t = new Date(); const f = new Date(t); f.setDate(t.getDate() - 29); setA30(ptObj(await fbRange(DU_AT, maKey(f), maKey(t)))); })(); }, []);
  useEffect(() => { duLoad().then(async d => { setD(d); const a = await duAutoAck(me, d); if (a) setD(x => ({ ...x, ack: { ...x.ack, [duAkOf(me)]: a } })); }); (async () => setRp(ptObj(await maGet(`${DU_REP}/${maKey(new Date())}`))))(); const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  useEffect(() => { if (tab === "file" && pg === null) (async () => setPg(maArr(await maGet(DU_PG)).filter(Boolean)))(); }, [tab]);
  if (!D) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳</div>;
  const wd = now.getDay(); const td = wd <= 4 ? wd : -1; const day = sel ?? (td >= 0 ? td : 0);
  const mine = duMine(D.S, me.name).sort(duSort); const wk = asmWeek(maKey(now));
  const mineD = i => { const L = mine.filter(s => duD(s.d).includes(i) && !ptObj(D.H)[wk[i]] && !hdRemDay(wk[i])); const n = hdRemDay(wk[i]) ? null : ptObj(D.M)[wk[i]]; if (n && duEq(n, me.name)) L.push(duMonSlot(wk[i], n, D.cfg)); return L.sort(duSort); };
  const myMon = Object.entries(ptObj(D.M)).filter(([, n]) => duEq(n, me.name)).map(([k]) => k).sort(); const upMon = myMon.filter(k => k >= maKey(now)); const ak = duAkOf(me); const acked = duAckOk(D.ack[ak]) ? D.ack[ak] : null;
  const nowM = now.getHours() * 60 + now.getMinutes();
  const todayL = td >= 0 ? mineD(td) : [];
  const next = todayL.find(s => mlToMin(s.t || s.f) > nowM);
  const live = todayL.find(s => mlToMin(s.f) <= nowM && nowM < mlToMin(s.t));
  const weekN = [0, 1, 2, 3, 4].reduce((a, i) => a + mineD(i).length, 0);
  const tdK = maKey(now);
  const myMarks = Object.entries(a30).flatMap(([dk, d]) => Object.values(ptObj(d)).filter(r => r && duAst(r.st) && duIsMe(r.n, me.name)).map(r => ({ ...r, dk }))).sort((x, y) => y.dk.localeCompare(x.dk));
  const subsToday = Object.values(ptObj(a30[tdK])).filter(r => r && duAst(r.st) && duIsMe(r.sub, me.name) && duSlot(D, r.sid)).map(r => ({ s: duSlot(D, r.sid), n: r.n }));
  const markOf = sid => Object.values(ptObj(a30[tdK])).find(r => r && r.sid === sid && duAst(r.st) && duIsMe(r.n, me.name));
  const ack = async () => { const v = { n: me.name, at: Date.now(), ver: DU_OFF_MVER }; setD(x => ({ ...x, ack: { ...x.ack, [ak]: v } })); await maPut(`${DU_ACK}/${ak}`, v); };
  const all = duDue(D, wk[day]);
  const Pass = ({ s, big, subFor }) => { const T = DU_TY[s.ty] || DU_TY.oth; const mk = td >= 0 && day === td && !subFor ? markOf(s.id) : null; const isLive = live && live.id === s.id; const left = mlToMin(s.f) - nowM; return (
    <div className="du-pass" style={big ? { boxShadow: `0 0 0 3px ${T.c}55, 0 24px 44px -30px rgba(15,23,42,.7)` } : null}>
      <div className="m"><div className="flex items-center gap-2 flex-wrap"><span className="du-tag" style={{ background: T.bg, color: T.c }}>{T.ic} {s.ty === "oth" && s.lbl ? s.lbl : T.l}</span>{subFor && <span className="du-tag" style={{ background: "#0369a1", color: "#fff" }}>🔄 بديلاً عن أ. {subFor}</span>}{mk && <span className="du-tag" style={{ background: duAst(mk.st).c, color: "#fff" }}>{duAst(mk.st).ic} {duAst(mk.st).l}{mk.sub ? ` • البديل: ${mk.sub}` : ""}</span>}{isLive && <span className="du-tag" style={{ background: "#dcfce7", color: "#15803d" }}>● الآن</span>}</div>
        <div style={{ fontSize: 17, fontWeight: 900, marginTop: 6 }}>📍 {s.pl || "—"}</div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", marginTop: 2 }}>{duD(s.d).length === 5 ? "يومياً" : duD(s.d).map(i => DU_DAYS[i]).join(" • ")}</div>
        {(() => { const dk0 = s.dk || wk[big ? td : day]; const team = dk0 ? duDue(D, dk0).flatMap(x => maArr(x.tn).map(n => ({ n, pl: x.ty === "mon" ? "⏱️ المناوب" : x.pl }))) : []; return team.length > 1 ? <div style={{ marginTop: 6, background: "#f8fafc", borderRadius: 12, padding: "4px 6px" }}><small style={{ fontWeight: 900, color: "#64748b" }}>👥 فريق {DU_DAYS[maDate(dk0).getDay()]}:</small> {team.map((x, i) => { const isMe = duEq(x.n, me.name); return <span key={i} className={`du-chip ${isMe ? "me" : ""}`}>{isMe ? "أنت" : x.n} <small style={{ opacity: .7 }}>• {x.pl}</small></span>; })}</div> : null; })()}
        {DU_TASKS[s.ty] && <details style={{ marginTop: 6 }}><summary style={{ cursor: "pointer", fontSize: 12.5, fontWeight: 900, color: T.c }}>📋 مهام {T.l} ({maAr(DU_TASKS[s.ty].length)})</summary><ol style={{ margin: "6px 0 0", paddingRight: 18, fontSize: 12.5, fontWeight: 700, color: "#334155", lineHeight: 1.9 }}>{DU_TASKS[s.ty].map((t, i) => <li key={i}>{t}</li>)}</ol></details>}
        {s.note && <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", marginTop: 4 }}>📝 {s.note}</div>}
        {td >= 0 && duD(s.d).includes(td) && (big || day === td) && (() => { const r = rp[`${s.id}_${duAk(me)}`]; const g = duSigOf(sg, s, me.name); return <div style={{ marginTop: 8 }} className="grid gap-1">
          <button type="button" className="ma-btn" style={{ whiteSpace: "normal", width: "100%", justifyContent: "center", padding: "8px 10px", ...(g ? { background: "#f0fdf4", borderColor: "#86efac", color: "#15803d" } : { background: "#0f172a", color: "#fff", border: "none" }) }} onClick={() => setSp(s)}>{g ? <>✍️ وقّعت الساعة {duHM(g.at)} <img src={g.img} alt="" style={{ height: 22, background: "#fff", borderRadius: 6, marginRight: 6 }} /></> : "✍️ التوقيع الإلكتروني على الحضور"}</button>
          <button type="button" className="ma-btn" style={{ whiteSpace: "normal", lineHeight: 1.5, width: "100%", justifyContent: "center", textAlign: "center", padding: "8px 10px", ...(r ? { background: "#f0fdf4", borderColor: "#86efac", color: "#15803d" } : { background: T.c, color: "#fff", border: "none" }) }} onClick={() => setRs(s)}>{r ? <>✅ رُفع {"⭐".repeat(+r.star || 0)}{maArr(r.st).length ? ` • ${maAr(maArr(r.st).length)} طالب` : ""} • ✏️ تعديل</> : "📝 كتابة تقرير المناوبة"}</button>
          {r && r.adm && <div style={{ fontSize: 12, fontWeight: 800, color: "#0f766e", background: "#f0fdfa", borderRadius: 10, padding: "4px 8px" }}>🏅 تقييم الإدارة: {"⭐".repeat(r.adm.star || 0)} {r.adm.note || ""}</div>}
        </div>; })()}
      </div>
      <div className="s" style={{ background: `linear-gradient(160deg,${T.c},#0f172a)` }}><small>من</small><b>{s.f ? mlFmtT(s.f).replace(/ [صم]$/, "") : "—"}</b><small>إلى {s.t ? mlFmtT(s.t) : "—"}</small>{big && !isLive && left > 0 && left < 600 && <small style={{ marginTop: 4, background: "rgba(255,255,255,.2)", borderRadius: 999, padding: "1px 8px" }}>بعد {left >= 60 ? `${maAr(Math.floor(left / 60))} س ` : ""}{maAr(left % 60)} د</small>}</div>
    </div>); };
  return (
    <div className="grid gap-3"><style>{DU_CSS + TP_CSS + STT_CSS}</style>
      <div className="du-hero"><div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{D.cfg.title || "جدول الإشراف اليومي والمناوبة"}</div>
        <div style={{ fontSize: 21, fontWeight: 900 }}>🛡️ مهامي — أ. {me.name}</div>
        <div className="flex gap-2 flex-wrap mt-2">{[["📅", `${maAr(weekN)} مهمة هذا الأسبوع`], ["⏱", todayL.length + subsToday.length ? `${maAr(todayL.length + subsToday.length)} مهمة اليوم` : td >= 0 ? "لا مهام اليوم" : "إجازة"]].map(([i, t]) => <span key={t} className="du-tag" style={{ background: "rgba(255,255,255,.16)", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}>{i} {t}</span>)}</div>
      </div></div>
      <div className="ma-tabs">{[["me", "🎫 مهامي"], ["sign", "✍️ جدول التوقيع اليومي"], ["reg", "📒 سجل المناوبة"], ["all", "🗓️ جدول المدرسة"], ["file", "📄 الملف الرسمي"]].map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === "me" && <>
        {subsToday.length > 0 && <div className="grid gap-2" style={{ border: "2px solid #0369a1", borderRadius: 22, padding: 10, background: "#f0f9ff" }}><b style={{ color: "#075985", fontSize: 14.5 }}>🔔 كُلّفت اليوم بديلاً في الإشراف والمناوبة</b>{subsToday.map(x => <Pass key={"sb" + x.s.id + x.n} s={x.s} subFor={x.n} big />)}</div>}
        {myMarks.length > 0 && <div className="ma-card p-3" style={{ borderColor: "#fecaca", background: "#fff7f7" }}><b style={{ color: "#991b1b", fontSize: 14 }}>⚑ ملاحظات الإدارة على حضورك للإشراف (آخر ٣٠ يوماً): {maAr(myMarks.length)}</b><div className="grid gap-1 mt-2">{myMarks.slice(0, 8).map((r, i) => { const A = duAst(r.st); const sl = duSlot(D, r.sid); const T = sl ? (DU_TY[sl.ty] || DU_TY.oth) : null; return <div key={i} className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, fontWeight: 800, background: "#fff", borderRadius: 10, padding: "5px 8px", borderRight: `4px solid ${A.c}` }}><span style={{ color: A.c }}>{A.ic} {A.d}</span><span style={{ color: "#475569" }}>{maDay(maDate(r.dk))} {asmHij(maDate(r.dk))}</span>{T && <span style={{ color: T.c }}>{T.ic} {T.l}</span>}{r.sub && <span style={{ color: "#0369a1" }}>🔄 غطّاها: {r.sub}</span>}{r.note && <span style={{ color: "#64748b" }}>• {r.note}</span>}</div>; })}</div></div>}
        {!mine.length && !myMon.length ? <div className="ma-card p-8 text-center"><div style={{ fontSize: 42 }}>🌿</div><b>لا توجد مهام إشراف أو مناوبة مسندة باسمك</b><div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, marginTop: 4 }}>اطّلع على جدول المدرسة كاملاً من التبويب المجاور</div></div> : <>
          {(live || next) && <div className="grid gap-2"><b style={{ fontSize: 14, color: "#0f766e" }}>{live ? "🟢 مهمتك الآن" : "⏭ مهمتك القادمة اليوم"}</b><Pass s={live || next} big /></div>}
          {myMon.length > 0 && <div className="ma-card p-3" style={{ borderColor: "#bfdbfe", background: "linear-gradient(90deg,#eff6ff,#fff)" }}><div className="flex items-center gap-2 flex-wrap"><b style={{ color: "#1e40af", fontSize: 14.5 }}>⏱️ مناوباتي اليومية</b><span className="du-tag" style={{ background: "#1e40af", color: "#fff" }}>{maAr(upMon.length)} متبقية من {maAr(myMon.length)}</span></div>{upMon.length ? <div className="flex gap-1 flex-wrap mt-2">{upMon.slice(0, 6).map((k, i) => <span key={k} className="du-chip" style={i === 0 ? { background: "#1e40af", color: "#fff" } : { background: "#fff", border: "1px solid #bfdbfe" }}>{i === 0 ? (k === maKey(now) ? "📍 اليوم" : "⏭ القادمة") + ": " : ""}{maDay(maDate(k))} {asmHij(maDate(k))}</span>)}</div> : <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b", marginTop: 4 }}>انتهت مناوباتك لهذا العام</div>}</div>}
          <div className="du-week">{DU_DAYS.map((n, i) => { const L = mineD(i); return <button key={i} className={`${day === i ? "on" : ""} ${i === td ? "td" : ""}`} onClick={() => setSel(i)}>{n}<div className="dots">{L.length ? L.map(s => <i key={s.id} title={(DU_TY[s.ty] || DU_TY.oth).l}>{(DU_TY[s.ty] || DU_TY.oth).ic}</i>) : <span style={{ color: "#cbd5e1" }}>—</span>}</div><small style={{ color: L.length ? "#0f766e" : "#94a3b8" }}>{L.length ? `${maAr(L.length)} مهمة` : "لا مهام"}</small></button>; })}</div>
          <div className="grid gap-2">{mineD(day).map(s => <Pass key={s.id} s={s} />)}{!mineD(day).length && <div className="ma-card p-5 text-center font-bold" style={{ color: "#94a3b8" }}>☕ لا مهام لك يوم {DU_DAYS[day]}</div>}</div>
        </>}
        <div className="ma-card p-3 flex items-center gap-2 flex-wrap" style={{ background: acked ? "#f0fdf4" : "#fffbeb", borderColor: acked ? "#86efac" : "#fde68a" }}>{acked ? <b style={{ color: "#15803d", fontSize: 13.5 }}>✍️ تم توقيعك بالعلم على سجل الإشراف والمناوبة{acked.auto ? " تلقائياً عند دخولك برقم الهوية" : ""} — {ptWhen(acked.at)}</b> : <><b style={{ flex: 1, fontSize: 13.5, color: "#92400e" }}>📌 نأمل تأكيد اطلاعك على مهامك</b><button className="ma-btn pri" onClick={ack}>✅ اطّلعت على مهامي</button></>}</div>
      </>}
      {tab === "sign" && <DutySignSheet me={me} />}
      {tab === "reg" && <DuRegister D={D} me={me} />}
      {tab === "all" && <div className="grid gap-2">
        <div className="flex gap-1 flex-wrap">{DU_DAYS.map((n, i) => <button key={i} className={`stt-chip ${day === i ? "on" : ""}`} style={{ "--cc": "#0f766e" }} onClick={() => setSel(i)}>{n}{i === td ? " •" : ""}</button>)}</div>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{maDay(maDate(wk[day]))} • {asmHij(maDate(wk[day]))}</div>
        <DuDayPanel D={D} dk={wk[day]} me={me} sig={day === td ? sg : {}} att={ptObj(a30[wk[day]])} />
      </div>}
      {sp && <DuSigPad title={`التوقيع على ${(DU_TY[sp.ty] || DU_TY.oth).l}`} sub={`${maDay(now)} ${asmHij(now)} • 📍 ${sp.pl || ""} • أ. ${me.name}`} onClose={() => setSp(null)} onSave={async img => { const t = maKey(new Date()); const k = `${sp.id}_${asmK(me.name)}`; const v = { sid: sp.id, n: me.name, img, at: Date.now(), ty: sp.ty }; const ok = await maPut(`${DU_SIG}/${t}/${k}`, v); if (ok) { setSg(x => ({ ...x, [k]: v })); setSp(null); } else alert("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); }} />}
      {rs && <DutyReportSheet s={rs} me={me} dateK={maKey(new Date())} cur={rp[`${rs.id}_${duAk(me)}`] || null} onClose={() => setRs(null)} onSaved={v => { setRp(x => ({ ...x, [`${rs.id}_${duAk(me)}`]: v })); setRs(null); }} />}
      {tab === "file" && (pg === null ? <div className="ma-card p-8 text-center text-gray-400 font-bold">⏳ جاري تحميل الملف…</div> : pg.length ? <div className="tp"><TpViewer pages={pg} th={["#0f766e", "#14b8a6", "#ccfbf1"]} title="الإشراف والمناوبة" /></div> : <div className="ma-card p-6 text-center font-bold" style={{ color: "#94a3b8" }}>لم يُرفع الملف الرسمي بعد</div>)}
    </div>);
}


const excAttKind = s => { s = String(s || ""); return /^data:image\//.test(s) ? "img" : /^data:application\/pdf/.test(s) ? "pdf" : /^https?:/.test(s) ? (/\.pdf(\?|$)/i.test(s) ? "pdf" : "img") : ""; };

function ExcAttView({ x, onClose }) {
  const [u, setU] = useState(""); const k = excAttKind(x.att);
  useEffect(() => { if (k !== "pdf" || !/^data:/.test(x.att)) { setU(x.att); return; } let url = ""; fetch(x.att).then(r => r.blob()).then(b => { url = URL.createObjectURL(b); setU(url); }).catch(() => setU(x.att)); return () => url && URL.revokeObjectURL(url); }, [x.key]);
  return <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 10 }} onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 18, width: "min(900px,100%)", maxHeight: "94vh", display: "grid", gridTemplateRows: "auto 1fr", overflow: "hidden" }}>
    <div className="flex items-center gap-2" style={{ padding: "8px 12px", borderBottom: "1px solid #e2e8f0" }}><b style={{ flex: 1 }}>📎 {x.name} — {maHijri(maDate(x.from))} • {x.type}</b>{u && <a className="ma-btn" href={u} target="_blank" rel="noreferrer" download={x.attN || (k === "pdf" ? "عذر.pdf" : "عذر.jpg")}>⬇ تنزيل</a>}<button className="ma-btn" onClick={onClose}>✕</button></div>
    <div style={{ overflow: "auto", background: "#f1f5f9", minHeight: 300 }}>{!u ? <div className="p-10 text-center">⏳</div> : k === "pdf" ? <iframe title="pdf" src={u} style={{ width: "100%", height: "80vh", border: 0 }} /> : <img alt="" src={u} style={{ display: "block", maxWidth: "100%", margin: "0 auto" }} />}</div></div></div>;
}

const EXW = "school-excw";

const exwLetter = (s, by) => `<section class="pg">${inHdr("تنبيه ولي أمر — تكرار أعذار الغياب", `${maDay(new Date())}<br>${maHijri(new Date())}`)}
  <div style="font-size:15px;line-height:2.2;margin-top:10px">المكرم ولي أمر الطالب / <b>${ptEsc(s.name)}</b> &nbsp; الصف: <b>${ptEsc(s.cls || "")}</b> &nbsp; وفقه الله<br>السلام عليكم ورحمة الله وبركاته، وبعد:<br>
  نحيطكم علماً بأنه رُصد لابنكم <b>${maAr(s.n)}</b> أعذار غياب خلال الفترة من ${maHijri(maDate(s.f))} إلى ${maHijri(maDate(s.t))}${s.ty ? ` — الأسباب: ${ptEsc(s.ty)}` : ""}${s.dup && s.dup.length ? `، منها أكثر من عذر لنفس اليوم (${s.dup.map(k => maHijri(maDate(k))).join("، ")})` : ""}.
  وحرصاً على انتظامه الدراسي وتحصيله، نأمل متابعته والحد من الغياب، علماً بأن تكرار الأعذار يستوجب تقديم ما يثبتها رسمياً، وأن استمرار ذلك يُحال للجنة التوجيه الطلابي وفق قواعد السلوك والمواظبة.</div>
  <div style="margin-top:18px;font-size:14px;line-height:2.2">اطلعت على ما ورد أعلاه وألتزم بمتابعة انتظام ابني.<br>اسم ولي الأمر: .................................... التوقيع: .................... التاريخ: ......../......../ ١٤٤هـ</div>
  ${inSig(by || "وكيل شؤون الطلاب", "الموجه الطلابي")}</section>`;

function ExcReport({ ros }) {
  const t0 = maKey(new Date()); const [f, setF] = useState(() => { const d = new Date(); d.setDate(d.getDate() - 30); return maKey(d); }); const [t, setT] = useState(t0);
  const [L, setL] = useState(null); const [AB, setAB] = useState(null); const [AX, setAX] = useState({}); const [q, setQ] = useState(""); const [stF, setStF] = useState(""); const [av, setAv] = useState(null);
  const [po, setPo] = useState({ list: true, day: true, rep: true, stu: true, wr: true, img: false, pdf: false }); const [busy, setBusy] = useState("");
  const [WR, setWR] = useState({}); const [wMode, setWMode] = useState("warn"); const [wSort, setWSort] = useState("n"); const [lim, setLim] = useState(() => { try { return +localStorage.getItem("exw-lim") || 3; } catch { return 3; } });
  useEffect(() => { excAll().then(setL).catch(() => setL([])); maGet(ABSX).then(v => setAX(ptObj(v))).catch(() => {}); maGet(EXW).then(v => setWR(ptObj(v))).catch(() => {}); }, []);
  const days = React.useMemo(() => { const o = []; const d = maDate(f), e = maDate(t); let n = 0; while (d <= e && n++ < 120) { const k = maKey(d); if (!maOff(k)) o.push(k); d.setDate(d.getDate() + 1); } return o; }, [f, t]);
  useEffect(() => { let alive = true; setAB(null); Promise.all(days.map(k => maGet(`${MA_ATT}/${k}`).then(v => [k, maNormDay(v)]).catch(() => [k, {}]))).then(r => alive && setAB(Object.fromEntries(r))); return () => { alive = false; }; }, [days.join()]);
  if (!L) return <div className="ma-card p-8 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ قراءة الأعذار من البوابتين…</div>;
  const inR = x => x.to >= f && x.from <= t; const R = L.filter(inR);
  const V = R.filter(x => (!stF || x.st === stF) && (!q || (x.name + x.cls + x.type).includes(q.trim())));
  // تكرار
  const byS = {}; R.forEach(x => { const k = x.sid ? "s" + x.sid : "n" + x.name; (byS[k] = byS[k] || { name: x.name, cls: x.cls, sid: x.sid, L: [] }).L.push(x); });
  const rep = Object.values(byS).map(s => { const dc = {}; s.L.forEach(x => excDaysOf(x.from, x.to).forEach(k => (dc[k] = (dc[k] || 0) + 1))); const dup = Object.entries(dc).filter(([, n]) => n > 1).map(([k]) => k); const ty = {}; s.L.forEach(x => (ty[x.type || "—"] = (ty[x.type || "—"] || 0) + 1)); return { ...s, n: s.L.length, dup, ty }; }).filter(s => s.n > 1 || s.dup.length).sort((a, b) => b.n - a.n || b.dup.length - a.dup.length);
  const ty = {}; R.forEach(x => (ty[x.type || "—"] = (ty[x.type || "—"] || 0) + 1));
  const wOf = s => Object.values(ptObj(WR[s.sid || ("n" + s.name)])).filter(w => w && w.at).sort((a, b) => b.at - a.at);
  rep.forEach(s => { s.warn = s.n >= lim || s.dup.length > 0; s.W = wOf(s); s.tyS = Object.entries(s.ty).map(([k, n]) => `${k} (${maAr(n)})`).join("، "); });
  const needW = rep.filter(s => s.warn); const WL = Object.entries(WR).flatMap(([k, o]) => Object.values(ptObj(o)).filter(w => w && w.at && w.at >= maDate(f).getTime() && w.at <= maDate(t).getTime() + 864e5).map(w => ({ k, ...w }))).sort((a, b) => b.at - a.at);
  const warn = async (s, pr) => { const k = s.sid || ("n" + s.name); const id = "w" + Date.now().toString(36); const v = { name: s.name, cls: s.cls, n: s.n, f, t, ty: s.tyS, dup: s.dup, at: Date.now(), by: "الإدارة" };
    const ok = await maPut(`${EXW}/${k}/${id}`, v); if (!ok) { alert("⚠️ تعذّر الحفظ"); return; } setWR(o => ({ ...o, [k]: { ...ptObj(o[k]), [id]: v } }));
    if (s.sid) pushSend({ to: { uids: ["s_" + s.sid] }, title: "⚠️ تنبيه: تكرار أعذار الغياب", body: `رُصد للطالب ${s.name} ${maAr(s.n)} أعذار غياب خلال الفترة — نأمل المتابعة والحد من الغياب.`, url: "/#parent", urlS: "/#parent", tag: "exw-" + k, urgent: 1, by: "الإدارة" });
    if (pr) inOpen(exwLetter({ ...s, f, t, ty: s.tyS }), "تنبيه ولي أمر", trPrintCss("#b91c1c")); };
  // مجمل الغياب
  const isE = (k, sid) => (ptObj(ptObj(AX[k])[sid]).s === "e");
  const D = AB ? days.map(k => { const ab = Object.entries(ptObj(AB[k])).flatMap(([ck, r]) => maArr(r.absent).filter(a => a && a.id).map(a => ({ ck, id: a.id, name: a.name }))); const e = ab.filter(a => isE(k, a.id)).length; const ex = R.filter(x => excDaysOf(x.from, x.to).includes(k)).length; return { k, n: ab.length, e, u: ab.length - e, ex, ab }; }).filter(x => x.n || x.ex) : [];
  const SA = {}; D.forEach(d => d.ab.forEach(a => { const s = SA[a.id] = SA[a.id] || { name: a.name, ck: a.ck, n: 0, e: 0, ex: 0 }; s.n++; if (isE(d.k, a.id)) s.e++; })); R.forEach(x => { if (x.sid && SA[x.sid]) SA[x.sid].ex++; });
  const SAL = Object.entries(SA).map(([id, s]) => ({ id, ...s })).sort((a, b) => (b.n - b.e) - (a.n - a.e) || b.n - a.n);
  const tot = { n: D.reduce((s, x) => s + x.n, 0), e: D.reduce((s, x) => s + x.e, 0) };
  const stL = s => s === "ok" ? ["✅ مقبول", "#dcfce7", "#15803d"] : s === "no" ? ["❌ مرفوض", "#fee2e2", "#b91c1c"] : ["⏳ قيد المراجعة", "#fef3c7", "#b45309"];
  const dtx = x => x.from === x.to ? maHijri(maDate(x.from)) : `${maHijri(maDate(x.from))} ← ${maHijri(maDate(x.to))}`;
  const print = async () => { setBusy("⏳ تجهيز التقرير…");
    try { const att = []; if (po.img || po.pdf) { const W = V.filter(x => x.att && ((po.img && excAttKind(x.att) === "img") || (po.pdf && excAttKind(x.att) === "pdf"))); let i = 0;
        for (const x of W) { i++; setBusy(`⏳ تجهيز المرفقات ${maAr(i)} / ${maAr(W.length)}…`); if (excAttKind(x.att) === "img") att.push({ x, imgs: [x.att] }); else { try { const b = /^data:/.test(x.att) ? await (await fetch(x.att)).blob() : x.att; att.push({ x, imgs: await wpPdfToImages(b, null, { max: 4, w: 900, q: .7 }) }); } catch { att.push({ x, imgs: [], err: 1 }); } } } }
      const per = f === t ? `يوم ${maDay(maDate(f))} ${maHijri(maDate(f))}` : `من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}`;
      const kp = `<div class="kp4" style="--n:6">${[["الأعذار", R.length, "#1e1b4b"], ["مقبولة", R.filter(x => x.st === "ok").length, "#15803d"], ["مرفوضة", R.filter(x => x.st === "no").length, "#b91c1c"], ["قيد المراجعة", R.filter(x => x.st === "new").length, "#b45309"], ["حالات الغياب", tot.n, "#0f172a"], ["غياب بعذر", tot.e, "#0f766e"]].map(([l, v, c]) => `<div style="border-color:${c};color:${c}"><b>${maAr(v)}</b>${l}</div>`).join("")}</div>`;
      const sec = (h, b) => `<h3 style="margin:14px 0 6px;font-size:15px;color:#1e1b4b">${h}</h3>${b}`;
      let body = kp + `<div style="font-size:12px;margin:6px 0">أسباب الأعذار: ${Object.entries(ty).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<b>${ptEsc(k)}</b> ${maAr(n)}`).join(" • ")}</div>`;
      if (po.day) body += sec("📅 مجمل الغياب حسب اليوم", `<table><thead><tr><th>اليوم</th><th>التاريخ</th><th>الغائبون</th><th>بعذر</th><th>بدون عذر</th><th>أعذار مرفوعة</th></tr></thead><tbody>${D.map(d => `<tr><td>${maDay(maDate(d.k))}</td><td>${maHijri(maDate(d.k))}</td><td><b>${maAr(d.n)}</b></td><td>${maAr(d.e)}</td><td>${maAr(d.u)}</td><td>${maAr(d.ex)}</td></tr>`).join("")}<tr style="font-weight:900;background:#f1f5f9"><td colspan="2">المجموع</td><td>${maAr(tot.n)}</td><td>${maAr(tot.e)}</td><td>${maAr(tot.n - tot.e)}</td><td>${maAr(D.reduce((s, x) => s + x.ex, 0))}</td></tr></tbody></table>`);
      if (po.stu) body += sec("👤 الطلاب الأكثر غياباً في الفترة", `<table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>أيام الغياب</th><th>بعذر</th><th>بدون عذر</th><th>أعذار مرفوعة</th></tr></thead><tbody>${SAL.slice(0, 40).map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.name)}</td><td>${maClassName(s.ck)}</td><td><b>${maAr(s.n)}</b></td><td>${maAr(s.e)}</td><td style="color:#b91c1c;font-weight:900">${maAr(s.n - s.e)}</td><td>${maAr(s.ex)}</td></tr>`).join("")}</tbody></table>`);
      if (po.rep) body += sec("🔁 الأعذار المتكررة", rep.length ? `<table><thead><tr><th class="r">الطالب</th><th>الفصل</th><th>عدد الأعذار</th><th>الأسباب</th><th>عذر مكرر لنفس اليوم</th></tr></thead><tbody>${rep.map(s => `<tr><td class="r">${ptEsc(s.name)}</td><td>${ptEsc(s.cls)}</td><td><b>${maAr(s.n)}</b></td><td>${Object.entries(s.ty).map(([k, n]) => `${ptEsc(k)} (${maAr(n)})`).join("، ")}</td><td>${s.dup.length ? s.dup.map(k => maHijri(maDate(k))).join("، ") : "—"}</td></tr>`).join("")}</tbody></table>` : "<p>لا توجد أعذار متكررة في الفترة.</p>");
      if (po.wr) body += sec(`⚠️ حصر الطلاب الذين تكررت أعذارهم (${maAr(lim)} أعذار فأكثر أو عذران لنفس اليوم)`, needW.length ? `<table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>عدد الأعذار</th><th>الأسباب</th><th>عذر لنفس اليوم</th><th>التحذير</th></tr></thead><tbody>${needW.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.name)}</td><td>${ptEsc(s.cls)}</td><td><b style="color:#b91c1c">${maAr(s.n)}</b></td><td>${ptEsc(s.tyS)}</td><td>${s.dup.length ? s.dup.map(k => maHijri(maDate(k))).join("، ") : "—"}</td><td>${s.W.length ? `✅ نُبّه ${maAr(s.W.length)} مرة — آخرها ${maHijri(new Date(s.W[0].at))}` : "⚠️ لم يُنبَّه بعد"}</td></tr>`).join("")}</tbody></table>` : "<p>لا يوجد طلاب تجاوزوا حد التكرار.</p>");
      if (po.list) body += sec("📝 تفاصيل الأعذار", `<table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>يوم الغياب</th><th>السبب</th><th class="r">نص العذر</th><th>مرفق</th><th>القرار</th><th class="r">رد الإدارة</th></tr></thead><tbody>${V.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(x.name)}</td><td>${ptEsc(x.cls)}</td><td>${dtx(x)}</td><td>${ptEsc(x.type)}</td><td class="r" style="font-size:11px">${ptEsc(String(x.text).slice(0, 140))}</td><td>${x.att ? (excAttKind(x.att) === "pdf" ? "PDF" : "صورة") : "—"}</td><td>${stL(x.st)[0]}</td><td class="r" style="font-size:11px">${ptEsc(x.reply)}</td></tr>`).join("")}</tbody></table>`);
      let attH = ""; att.forEach(({ x, imgs, err }) => { attH += `<section class="pg" style="page-break-before:always">${inHdr("مرفق عذر غياب", `${ptEsc(x.name)}<br>${ptEsc(x.cls)}`)}<div style="font-size:13px;margin:6px 0"><b>يوم الغياب:</b> ${dtx(x)} • <b>السبب:</b> ${ptEsc(x.type)} • <b>القرار:</b> ${stL(x.st)[0]}${x.reply ? ` • <b>رد الإدارة:</b> ${ptEsc(x.reply)}` : ""}</div>${err ? "<p>تعذّر قراءة ملف PDF</p>" : imgs.map(s => `<img src="${s}" style="display:block;max-width:100%;max-height:235mm;margin:6px auto;border:1px solid #ccc">`).join("")}</section>`; });
      inOpen(`<section class="pg">${inHdr("تقرير الأعذار والغياب", per)}${body}${inSig("وكيل شؤون الطلاب", "الموجه الطلابي")}</section>${attH}`, "تقرير الأعذار والغياب", trPrintCss("#1e1b4b"));
    } finally { setBusy(""); } };
  const nAtt = V.filter(x => x.att).length;
  return <div className="grid gap-3">
    <div className="ma-card p-3 grid gap-2">
      <div className="flex gap-2 items-center flex-wrap"><b>الفترة:</b><input type="date" className="ma-inp" style={{ width: 150 }} value={f} max={t} onChange={e => setF(e.target.value)} /><span>←</span><input type="date" className="ma-inp" style={{ width: 150 }} value={t} min={f} onChange={e => setT(e.target.value)} />
        {[["اليوم", 0], ["أسبوع", 7], ["شهر", 30], ["الفصل", 120]].map(([l, n]) => <button key={l} className="ma-btn" style={{ padding: "4px 10px", fontSize: 12.5 }} onClick={() => { const d = new Date(); d.setDate(d.getDate() - n); setF(maKey(d)); setT(t0); }}>{l}</button>)}</div>
      <div className="flex gap-2 items-center flex-wrap"><input className="ma-inp" style={{ flex: "1 1 180px" }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 اسم الطالب أو الفصل أو السبب" /><select className="ma-inp" style={{ width: 160 }} value={stF} onChange={e => setStF(e.target.value)}><option value="">كل الحالات</option><option value="new">قيد المراجعة</option><option value="ok">مقبولة</option><option value="no">مرفوضة</option></select></div>
    </div>
    <div className="ma-kpis" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8 }}>{[["📝 الأعذار", R.length, "#1e1b4b"], ["✅ مقبولة", R.filter(x => x.st === "ok").length, "#15803d"], ["❌ مرفوضة", R.filter(x => x.st === "no").length, "#b91c1c"], ["⏳ بانتظار القرار", R.filter(x => x.st === "new").length, "#b45309"], ["🔁 طلاب متكررون", rep.length, "#7c3aed"], ["⚠️ يستحقون تحذيراً", needW.length, "#b91c1c"], ["📨 تحذيرات صدرت", WL.length, "#9f1239"], ["🚫 حالات الغياب", AB ? tot.n : "…", "#0f172a"], ["🟢 منها بعذر", AB ? tot.e : "…", "#0f766e"]].map(([l, v, c]) => <div key={l} className="ma-card" style={{ padding: "10px 8px", textAlign: "center", borderBottom: `4px solid ${c}` }}><b style={{ display: "block", fontSize: 22, color: c }}>{typeof v === "number" ? maAr(v) : v}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{l}</small></div>)}</div>
    <div className="ma-card p-3 grid gap-2" style={{ border: "2px solid #c7d2fe" }}><b>🖨 طباعة التقرير — اختر المحتوى</b>
      <div className="flex gap-3 flex-wrap" style={{ fontWeight: 800, fontSize: 13.5 }}>{[["day", "📅 مجمل الغياب حسب اليوم"], ["stu", "👤 الأكثر غياباً"], ["wr", "⚠️ حصر المحذّرين"], ["rep", "🔁 المتكرر"], ["list", "📝 تفاصيل الأعذار"], ["img", "🖼 صور المرفقات"], ["pdf", "📄 ملفات PDF"]].map(([k, l]) => <label key={k} className="flex gap-1 items-center" style={{ cursor: "pointer" }}><input type="checkbox" checked={!!po[k]} onChange={e => setPo({ ...po, [k]: e.target.checked })} />{l}</label>)}</div>
      <div className="flex gap-2 items-center flex-wrap"><button className="ma-btn" disabled={!!busy || !AB} style={{ background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" }} onClick={print}>{busy || "🖨 طباعة التقرير"}</button><small style={{ color: "#64748b", fontWeight: 700 }}>تُطبع الأعذار الظاهرة حسب البحث والحالة • المرفقات: {maAr(nAtt)} (كل مرفق في صفحة، وPDF حتى ٤ صفحات)</small></div></div>
    <div className="ma-card p-3 grid gap-2"><b>🧾 أسباب الأعذار</b><div className="flex gap-1 flex-wrap">{Object.entries(ty).sort((a, b) => b[1] - a[1]).map(([k, n]) => <span key={k} className="ma-pill" style={{ background: "#eef2ff", color: "#3730a3", fontWeight: 900, borderRadius: 999, padding: "3px 10px", fontSize: 12.5 }}>{k}: {maAr(n)}</span>)}{!R.length && <span style={{ color: "#94a3b8", fontWeight: 700 }}>لا أعذار في الفترة</span>}</div></div>
    <style>{EXR_CSS}</style>
    {(() => { const rows = wMode === "all" ? rep : needW; const sorted = [...rows].sort((x, y) => wSort === "cls" ? String(x.cls).localeCompare(String(y.cls), "ar", { numeric: true }) || y.n - x.n : wSort === "name" ? x.name.localeCompare(y.name, "ar") : y.n - x.n || y.dup.length - x.dup.length);
      const printW = () => inOpen(`<section class="pg">${inHdr(wMode === "all" ? "حصر الطلاب المتكررة أعذارهم" : "حصر الطلاب المستحقين للتحذير لتكرار الأعذار", f === t ? maHijri(maDate(f)) : `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`)}<p style="font-size:12px">حد التحذير: ${maAr(lim)} أعذار فأكثر في الفترة، أو أكثر من عذر لنفس اليوم • العدد: ${maAr(sorted.length)}</p><table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>عدد الأعذار</th><th>الأسباب</th><th>عذر مكرر لنفس اليوم</th><th>حالة التحذير</th><th>ملاحظات</th></tr></thead><tbody>${sorted.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(s.name)}</b></td><td>${ptEsc(s.cls)}</td><td><b style="color:${s.warn ? "#b91c1c" : "#1e1b4b"}">${maAr(s.n)}</b></td><td style="font-size:11px">${ptEsc(s.tyS)}</td><td style="font-size:11px">${s.dup.length ? s.dup.map(k => maHijri(maDate(k))).join("<br>") : "—"}</td><td style="font-size:11px">${s.W.length ? `نُبّه ${maAr(s.W.length)} مرة<br>${maHijri(new Date(s.W[0].at))}` : s.warn ? "لم يُنبَّه" : "—"}</td><td style="width:90px"></td></tr>`).join("")}</tbody></table>${inSig("وكيل شؤون الطلاب", "الموجه الطلابي")}</section>`, "حصر تكرار الأعذار", trPrintCss("#b91c1c"));
      return <div className="ma-card p-3 grid gap-2" style={{ borderTop: "5px solid #b91c1c" }}>
      <div className="flex gap-2 items-center flex-wrap"><b style={{ color: "#b91c1c", fontSize: 15 }}>⚠️ حصر تكرار الأعذار والتحذير</b>
        <span className="flex gap-1">{[["warn", `يستحقون تحذيراً (${maAr(needW.length)})`], ["all", `كل المتكررين (${maAr(rep.length)})`]].map(([k, l]) => <button key={k} className="exr-b" style={wMode === k ? { background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" } : null} onClick={() => setWMode(k)}>{l}</button>)}</span>
        <select className="ma-inp" style={{ width: 150, padding: "3px 8px" }} value={wSort} onChange={e => setWSort(e.target.value)}><option value="n">الأكثر أعذاراً</option><option value="cls">حسب الفصل</option><option value="name">أبجدياً</option></select>
        <span style={{ fontSize: 12.5, fontWeight: 800 }}>حد التحذير: <input type="number" min="2" max="10" className="ma-inp" style={{ width: 60, padding: "2px 6px", display: "inline-block" }} value={lim} onChange={e => { const v = Math.max(2, Math.min(10, +e.target.value || 3)); setLim(v); try { localStorage.setItem("exw-lim", v); } catch {} }} /> أعذار</span>
        <button className="exr-b" style={{ marginRight: "auto", background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" }} onClick={printW} disabled={!sorted.length}>🖨 طباعة الجدول</button></div>
      {!sorted.length ? <div style={{ color: "#15803d", fontWeight: 800, fontSize: 13 }}>✅ لا يوجد طلاب في هذا الحصر للفترة المختارة</div> :
      <div className="exr-tw"><table className="exr-t"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>الأعذار</th><th>الأسباب</th><th>عذر لنفس اليوم</th><th>التحذير</th><th>إجراء</th></tr></thead><tbody>
        {sorted.map((s, i) => <tr key={s.sid || s.name}><td>{maAr(i + 1)}</td><td className="r"><b>{s.name}</b></td><td style={{ whiteSpace: "nowrap" }}>{s.cls}</td><td><span className="exr-p" style={{ background: s.warn ? "#fee2e2" : "#ede9fe", color: s.warn ? "#b91c1c" : "#5b21b6" }}>{maAr(s.n)}</span></td><td style={{ fontSize: 12, color: "#475569" }}>{s.tyS}</td>
          <td style={{ fontSize: 12 }}>{s.dup.length ? <span className="exr-p" style={{ background: "#fee2e2", color: "#b91c1c" }}>{s.dup.map(k => maHijri(maDate(k)).replace(/ هـ$/, "")).join("، ")}</span> : "—"}</td>
          <td>{s.W.length ? <><span className="exr-p" style={{ background: "#dcfce7", color: "#15803d" }}>✅ نُبّه {maAr(s.W.length)} مرة</span><div style={{ fontSize: 11, color: "#64748b" }}>{maHijri(new Date(s.W[0].at))}</div></> : s.warn ? <span className="exr-p" style={{ background: "#fef3c7", color: "#b45309" }}>لم يُنبَّه</span> : "—"}</td>
          <td style={{ whiteSpace: "nowrap" }}><button className="exr-b red" title="تسجيل التحذير + إشعار ولي الأمر + طباعة خطاب" onClick={() => warn(s, true)}>⚠️ تحذير وخطاب</button> <button className="exr-b" title="تسجيل التحذير وإشعار ولي الأمر دون طباعة" onClick={() => warn(s, false)}>📨 إشعار</button></td></tr>)}
      </tbody></table></div>}
      {WL.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>📨 صدر في الفترة {maAr(WL.length)} تحذيراً</div>}
    </div>; })()}
    {(() => { const printL = () => inOpen(`<section class="pg">${inHdr("سجل أعذار الغياب", f === t ? maHijri(maDate(f)) : `من ${maHijri(maDate(f))}<br>إلى ${maHijri(maDate(t))}`)}<table><thead><tr><th>م</th><th class="r">الطالب</th><th>الفصل</th><th>يوم الغياب</th><th>السبب</th><th class="r">نص العذر</th><th>مرفق</th><th>القرار</th><th class="r">رد الإدارة</th></tr></thead><tbody>${V.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(x.name)}</td><td>${ptEsc(x.cls)}</td><td style="font-size:11px">${dtx(x)}</td><td>${ptEsc(x.type)}</td><td class="r" style="font-size:11px">${ptEsc(String(x.text).slice(0, 140))}</td><td>${x.att ? (excAttKind(x.att) === "pdf" ? "PDF" : "صورة") : "—"}</td><td>${stL(x.st)[0]}</td><td class="r" style="font-size:11px">${ptEsc(x.reply)}</td></tr>`).join("")}</tbody></table>${inSig("وكيل شؤون الطلاب", "الموجه الطلابي")}</section>`, "سجل أعذار الغياب", trPrintCss("#1e1b4b"));
      return <div className="ma-card p-3 grid gap-2"><div className="flex gap-2 items-center flex-wrap"><b style={{ fontSize: 15 }}>📝 سجل الأعذار ({maAr(V.length)})</b><button className="exr-b" style={{ marginRight: "auto", background: "#1e1b4b", color: "#fff", borderColor: "#1e1b4b" }} disabled={!V.length} onClick={printL}>🖨 طباعة الجدول</button></div>
      {!V.length ? <div style={{ color: "#94a3b8", fontWeight: 700 }}>لا أعذار مطابقة</div> : <div className="exr-tw"><table className="exr-t"><thead><tr><th>م</th><th>الطالب</th><th>الفصل</th><th>يوم الغياب</th><th>السبب</th><th>نص العذر / رد الإدارة</th><th>مرفق</th><th>القرار</th><th>المصدر</th></tr></thead><tbody>
        {V.slice(0, 400).map((x, i) => { const S = stL(x.st); const k = excAttKind(x.att); return <tr key={x.key}><td>{maAr(i + 1)}</td><td className="r"><b>{x.name}</b></td><td style={{ whiteSpace: "nowrap" }}>{x.cls}</td><td style={{ fontSize: 12, whiteSpace: "nowrap" }}>{dtx(x).replace(/ هـ/g, "")}</td><td><span className="exr-p" style={{ background: "#eef2ff", color: "#3730a3" }}>{x.type || "—"}</span></td>
          <td className="r" style={{ fontSize: 12, maxWidth: 260 }}>{x.text ? <div style={{ color: "#334155" }}>{x.text}</div> : null}{x.reply ? <div style={{ color: "#0f766e" }}>💬 {x.reply}</div> : null}{!x.text && !x.reply ? "—" : null}</td>
          <td>{k ? <button className="exr-b" onClick={() => setAv(x)}>{k === "pdf" ? "📄 PDF" : "🖼 صورة"}</button> : "—"}</td><td><span className="exr-p" style={{ background: S[1], color: S[2] }}>{S[0]}</span></td><td style={{ fontSize: 11, color: "#94a3b8" }}>{x.src === "p" ? "بوابة ولي الأمر" : "رابط الأعذار"}</td></tr>; })}
      </tbody></table></div>}</div>; })()}
    {av && <ExcAttView x={av} onClose={() => setAv(null)} />}
  </div>;
}


const FG_PALETTE = ["#0d9488","#2563eb","#7c3aed","#db2777","#ea580c","#ca8a04","#16a34a","#0891b2","#dc2626","#4f46e5","#9333ea","#475569"];

const FG_GROUP_COLORS = ["#0d9488","#7c3aed","#ea580c","#2563eb","#db2777"];

const FG_SEMESTERS = ["الفترة الأولى","الفترة الثانية","الفترة الثالثة"];

const fgId = () => Math.random().toString(36).slice(2, 9);

const FG_SECTIONS = { "الصف الأول المتوسط": ["1","2","3","4","5","6","7","8"], "الصف الثاني المتوسط": ["1","2","3","4","5","6"], "الصف الثالث المتوسط": ["1","2","3","4","5","6"] };

const FG_FORMS = {
  final: { ic: "📝", t: "نموذج المواد ذات الاختبار النهائي", d: "٤٠ مهام أدائية ومشاركة + ٢٠ اختبارات قصيرة + ٤٠ اختبار نهائي", c: "#dc2626" },
  nofinal: { ic: "📘", t: "نموذج المواد بدون اختبار نهائي", d: "٤٠ مهام أدائية ومشاركة + ٦٠ تقويمات تحريرية وشفهية وعملية", c: "#2563eb" },
};

const fgFormOf = (key) => { const m = (typeof GA_MODELS !== "undefined" && GA_MODELS[key]) || null; return m && m.fe > 0 ? "final" : "nofinal"; };

function fgBuildColumns(modelKey, form) {
  const m = (typeof GA_MODELS !== "undefined" && GA_MODELS[modelKey]) || { parts: { "المهام الأدائية والمشاركة": 40 } };
  const f = form || fgFormOf(modelKey);
  const g1 = { id: fgId(), label: "المهام الأدائية والمشاركة", max: 40, color: FG_GROUP_COLORS[0] };
  const perf = [
    { label: "المشاركة والتفاعل الصفي", max: 10, entries: 5, groupId: g1.id, color: "#0d9488" },
    { label: "الواجبات", max: 10, entries: 5, groupId: g1.id, color: "#2563eb" },
    { label: "المهام الأدائية", max: 10, entries: 5, groupId: g1.id, color: "#7c3aed" },
    { label: "المشروع / البحث", max: 10, entries: 4, groupId: g1.id, color: "#db2777" },
  ];
  let groups, cols;
  if (f === "final") {
    const g2 = { id: fgId(), label: "الاختبارات التحريرية القصيرة", max: 20, color: FG_GROUP_COLORS[1] };
    const g3 = { id: fgId(), label: "اختبار نهاية الفترة", max: 40, color: "#dc2626", exam: true };
    groups = [g1, g2, g3];
    cols = [...perf,
      { label: "اختبار قصير (١)", max: 20, weight: 0.5, groupId: g2.id, color: "#ea580c" },
      { label: "اختبار قصير (٢)", max: 20, weight: 0.5, groupId: g2.id, color: "#ca8a04" },
      { label: "اختبار نهائي", max: 40, exam: true, groupId: g3.id, color: "#dc2626" }];
  } else {
    const p2 = Object.keys(m.parts || {}).find(l => !l.includes("المهام الأدائية")) || "تقويمات تحريرية";
    const prac = /تطبيقات|متنوعة/.test(p2), oral = /شفهية|متنوعة/.test(p2);
    const g2 = { id: fgId(), label: p2.includes("تقويم") ? p2 : "التقويمات التحريرية والشفهية", max: 60, color: FG_GROUP_COLORS[1] };
    groups = [g1, g2];
    cols = [...perf,
      { label: "اختبار قصير (١)", max: 20, groupId: g2.id, color: "#ea580c" },
      { label: "اختبار قصير (٢)", max: 20, groupId: g2.id, color: "#ca8a04" },
      { label: prac ? "تطبيقات عملية" : oral ? "تقويم شفهي" : "اختبار قصير (٣)", max: 20, groupId: g2.id, color: "#16a34a" }];
  }
  return { groups, cols: cols.map(c => ({ id: fgId(), entries: 1, weight: 1, ...c })), form: f, v: 4 };
}

function fgNewSheet(defaults = {}) {
  const model = defaults.model || "4";
  return {
    id: "fg-" + Date.now(), teacher: "", subject: "", level: FG_LEVELS[0], section: "1",
    semester: FG_SEMESTERS[0], year: "١٤٤٧هـ", edu: "الإدارة العامة للتعليم",
    school: `${SP.name}`, model, ...fgBuildColumns(model),
    students: Array.from({ length: 5 }, () => ({ id: fgId(), name: "", scores: {} })),
    ...defaults, updated: Date.now(),
  };
}

const FG_CSS = `
.fg{font-family:'Cairo','Noto Naskh Arabic',sans-serif;color:#0f172a}
.fg-card{background:#fff;border:1px solid #e2e8f0;border-radius:22px;box-shadow:0 10px 30px -18px rgba(15,23,42,.25)}
.fg-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;border:1px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:800;font-size:12.5px;color:#334155;cursor:pointer;transition:all .18s;white-space:nowrap}
.fg-btn:hover{border-color:#94a3b8;transform:translateY(-1px);box-shadow:0 6px 14px -8px rgba(15,23,42,.35)}
.fg-btn.pri{background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;border-color:transparent}
.fg-btn.vio{background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;border-color:transparent}
.fg-btn.grn{background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;border-color:transparent}
.fg-btn.red{color:#dc2626;border-color:#fecaca;background:#fff5f5}
.fg-inp{width:100%;height:38px;border-radius:11px;border:1px solid #e2e8f0;background:#f8fafc;padding:0 10px;font-family:inherit;font-size:13px;font-weight:700;outline:none;transition:all .15s}
.fg-inp:focus{border-color:#2dd4bf;background:#fff;box-shadow:0 0 0 3px rgba(45,212,191,.18)}
.fg-lbl{font-size:11px;font-weight:800;color:#64748b;margin-bottom:4px;display:block}
.fg-klish{position:relative;overflow:hidden;border-radius:22px 22px 0 0;background:linear-gradient(135deg,#0f3b4c 0%,#0f766e 55%,#14b8a6 100%);color:#fff;padding:18px 24px}
.fg-klish::after{content:'';position:absolute;inset:auto -60px -90px auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.14),transparent 70%)}
.fg-klish .col{font-size:12.5px;font-weight:800;line-height:1.9}
.fg-klish input{background:transparent;border:none;border-bottom:1px dashed rgba(255,255,255,.35);color:#fff;font-family:inherit;font-weight:800;font-size:12.5px;outline:none;width:100%}
.fg-klish input:focus{border-bottom-color:#fff}
.fg-title{font-size:21px;font-weight:900;text-align:center;letter-spacing:-.3px}
.fg-wrap{overflow:auto;max-height:68vh;border-top:1px solid #e2e8f0}
.fg-tbl{border-collapse:separate;border-spacing:0;min-width:100%;font-size:12.5px}
.fg-tbl th,.fg-tbl td{border-left:1px solid #eef2f6;border-bottom:1px solid #eef2f6;text-align:center;white-space:nowrap}
.fg-tbl thead th{position:sticky;z-index:3;background:#fff}
.fg-tbl thead tr.r1 th{top:0;height:44px}
.fg-tbl thead tr.r2 th{top:44px;height:104px;vertical-align:top}
.fg-tbl thead tr.r3 th{top:148px;height:26px;font-size:11px;font-weight:900;color:#475569;padding:0 4px}
.fg-avg{font-weight:900;font-size:13.5px;min-width:58px;border-right:2px solid var(--c)!important}
.fg-sub input{min-width:38px!important}
.fg-tbl .stk1{position:sticky;right:0;z-index:4;background:#fff}
.fg-tbl .stk2{position:sticky;right:44px;z-index:4;background:#fff;box-shadow:-6px 0 10px -8px rgba(15,23,42,.25)}
.fg-tbl thead .stk1,.fg-tbl thead .stk2{z-index:6}
.fg-grp{color:#fff;font-weight:900;font-size:13px;padding:0 10px}
.fg-grp .gx{display:inline-flex;align-items:center;gap:6px}
.fg-grp .pill{background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1px 9px;font-size:11px}
.fg-grp .warn{background:#fef08a;color:#854d0e;border-radius:999px;padding:1px 8px;font-size:10.5px}
.fg-grp .addc{background:#fff;color:inherit;border:none;border-radius:8px;width:24px;height:24px;font-weight:900;cursor:pointer;font-size:15px;line-height:1}
.fg-ch{min-width:86px;padding:6px 6px 4px;position:relative}
.fg-ch .bar{height:4px;border-radius:4px;margin:0 6px 6px}
.fg-ch input.l{width:100%;border:none;background:transparent;text-align:center;font-family:inherit;font-weight:900;font-size:12px;color:#0f172a;outline:none;border-radius:6px;padding:2px}
.fg-ch input.l:focus{background:#f1f5f9}
.fg-ch .mx{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:3px;font-size:10.5px;font-weight:800;color:#64748b}
.fg-ch .mx input{width:42px;height:22px;border:1px solid #e2e8f0;border-radius:6px;text-align:center;font-family:inherit;font-weight:900;font-size:11px;outline:none}
.fg-ch .tools{display:flex;justify-content:center;gap:4px;margin-top:5px;opacity:.8;transition:opacity .2s}
.fg-ch:hover .tools{opacity:1}
.fg-ch .fg-xdel{position:absolute;top:3px;left:3px;width:19px;height:19px;border:none;border-radius:50%;background:#fee2e2;color:#dc2626;font-size:10px;font-weight:900;cursor:pointer;line-height:1;display:grid;place-items:center;z-index:2}
.fg-ch .fg-xdel:hover{background:#dc2626;color:#fff}
.fg-addcol{background:#f8fafc!important;padding:6px!important;vertical-align:middle}
.fg-addcol button{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%;border:2px dashed #94a3b8;border-radius:10px;background:#fff;color:#0f766e;font-family:inherit;font-weight:900;font-size:18px;cursor:pointer;padding:6px 4px;line-height:1}
.fg-addcol button span{font-size:11px}
.fg-addcol button:hover{border-color:#0f766e;background:#f0fdfa}
.fg-addcol select{margin-top:5px;width:100%;border:1px solid #e2e8f0;border-radius:8px;font-family:inherit;font-size:11px;font-weight:800;padding:3px;background:#fff;color:#475569}
.fg-addcol-td{background:#f8fafc}
.fg-addrows{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;color:#334155;font-size:12.5px;font-weight:800}
.fg-addrows input{width:56px;height:32px;border:1px solid #cbd5e1;border-radius:8px;text-align:center;font-family:inherit;font-weight:900;font-size:13px}
.fg-ch .tools button{border:none;background:#f1f5f9;border-radius:6px;width:22px;height:20px;cursor:pointer;font-size:11px}
.fg-ch .tools button.del:hover{background:#fee2e2}
.fg-sw{position:absolute;top:100%;right:50%;transform:translateX(50%);z-index:20;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:8px;display:grid;grid-template-columns:repeat(6,20px);gap:5px;box-shadow:0 14px 30px -12px rgba(15,23,42,.4)}
.fg-sw span{width:20px;height:20px;border-radius:6px;cursor:pointer;border:2px solid #fff;box-shadow:0 0 0 1px #e2e8f0}
.fg-cell input{width:100%;min-width:52px;height:36px;border:none;background:transparent;text-align:center;font-family:inherit;font-weight:800;font-size:13px;outline:none}
.fg-cell input:focus{background:#fff;box-shadow:inset 0 0 0 2px var(--c)}
.fg-cell.bad input{color:#dc2626;background:#fee2e2}
.fg-name input{width:100%;min-width:165px;height:36px;border:none;background:transparent;padding:0 10px;font-family:inherit;font-weight:800;font-size:13px;outline:none}
.fg-name input:focus{background:#f0fdfa}
.fg-tbl tbody tr:hover td{filter:brightness(.97)}
.fg-tbl tbody tr:hover .stk1,.fg-tbl tbody tr:hover .stk2{background:#f8fafc}
.fg-tot{font-weight:900;font-size:14px;min-width:74px}
.fg-badge{display:inline-block;border-radius:999px;padding:3px 10px;font-weight:900;font-size:11px}
.fg-rowdel{border:none;background:transparent;color:#cbd5e1;cursor:pointer;font-size:13px}
.fg-rowdel:hover{color:#dc2626}
.fg-foot td{background:#f8fafc;font-weight:900;color:#334155;height:38px}
.fg-kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.fg-kpi div{border-radius:16px;padding:12px 14px;color:#fff}
.fg-kpi b{display:block;font-size:22px;font-weight:900;line-height:1.1}
.fg-kpi small{font-size:11px;font-weight:700;opacity:.9}
.fg-modal{position:fixed;inset:0;z-index:200;background:rgba(15,23,42,.45);backdrop-filter:blur(3px);display:grid;place-items:center;padding:16px}
.fg-modal>div{background:#fff;border-radius:22px;width:min(560px,100%);max-height:88vh;overflow:auto;padding:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.45)}
.fg-sheets{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
.fg-sheet{flex-shrink:0;border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:8px 12px;cursor:pointer;text-align:right;font-family:inherit;min-width:170px;transition:all .15s}
.fg-sheet.on{border-color:#0d9488;background:#f0fdfa;box-shadow:0 0 0 3px rgba(13,148,136,.12)}
.fg-sheet b{display:block;font-size:12.5px;font-weight:900}
.fg-sheet small{font-size:10.5px;color:#64748b;font-weight:700}
@media (max-width:768px){.fg-kpi{grid-template-columns:repeat(2,1fr)}.fg-title{font-size:17px}}
`;

function FormativeGradebookPage({ classList = [] }) {
  const [sheets, setSheets] = useState([]);
  const [rowsN, setRowsN] = useState(1);
  const [activeId, setActiveId] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [swatch, setSwatch] = useState(null);
  const [modal, setModal] = useState(null); // paste | excel | classes | model
  const [pasteText, setPasteText] = useState("");
  const [xl, setXl] = useState(null); // {sheets, sheet, col, target, adv}
  const [toast, setToast] = useState("");
  const [showStyle, setShowStyle] = useState(false);
  const [teachersList, setTeachersList] = useState(FG_TEACHERS_DEFAULT);
  const [ink, setInk] = useState(() => { try { return localStorage.getItem("fg-ink") || "full"; } catch { return "full"; } });
  const staffRef = useRef(null);
  useEffect(() => { (async () => { try { const t = await DB.get("formative-teachers", null); if (Array.isArray(t) && t.length) setTeachersList(t); } catch {} })(); }, []);
  const saveTeachers = (list) => { const u = [...new Set(list.map(x => String(x).trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ar")); setTeachersList(u); try { DB.set("formative-teachers", u); } catch {} return u; };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 3500); return () => clearTimeout(t); }, [toast]);
  const fileRef = useRef(null);
  const saveT = useRef(null);

  useEffect(() => {
    (async () => {
      let list = [];
      try { list = (await DB.get("formative-sheets", [])) || []; } catch {}
      if (!Array.isArray(list) || !list.length) list = [fgNewSheet()];
      // ترقية السجلات القديمة (بدون درجات) إلى التقسيم الجديد: أعمدة رئيسية بخانات + أسماء الاختبارات
      list = list.map(sh => {
        const old = (sh.v || 0) < 4;
        const hasScores = (sh.students || []).some(st => Object.keys(st.scores || {}).length);
        return old && !hasScores ? { ...sh, ...fgBuildColumns(sh.model || "4") } : sh;
      });
      setSheets(list); setActiveId(list[0].id); setLoaded(true);
    })();
  }, []);

  const persist = (list) => {
    if (saveT.current) clearTimeout(saveT.current);
    saveT.current = setTimeout(() => { try { DB.set("formative-sheets", list); } catch {} }, 700);
  };
  const sheet = sheets.find(s => s.id === activeId) || sheets[0];
  const update = (fn) => setSheets(prev => {
    const next = prev.map(s => s.id === sheet.id ? { ...fn(s), updated: Date.now() } : s);
    persist(next); return next;
  });
  const set = (k, v) => update(s => ({ ...s, [k]: v }));

  if (!loaded || !sheet) return <div className="fg p-10 text-center font-bold text-gray-400">جاري تحميل السجل…</div>;

  const modelInfo = (typeof GA_MODELS !== "undefined" && GA_MODELS[sheet.model]) || null;
  const subjects = (typeof GA_SUBJECTS !== "undefined" && GA_SUBJECTS["متوسط"]) || {};
  const wOf = c => (+c.weight > 0 ? +c.weight : 1);
  const examGroup = sheet.groups.find(g => g.exam);
  // النسبة الشرطية تُطبق على الاختبار النهائي في المواد المقوّمة ختامياً
  const form = sheet.form || fgFormOf(sheet.model);
  const examCols = form === "final" ? sheet.cols.filter(c => c.exam || (examGroup && c.groupId === examGroup.id)) : [];
  const maxTotal = Math.round(sheet.cols.reduce((a, c) => a + (+c.max || 0) * wOf(c), 0) * 100) / 100;

  // ── العمليات على الأعمدة
  const addCol = (groupId) => update(s => {
    const g = s.groups.find(x => x.id === groupId);
    const idx = s.cols.map(c => c.groupId).lastIndexOf(groupId);
    const col = { id: fgId(), label: "عمود جديد", max: 5, groupId, color: FG_PALETTE[s.cols.length % FG_PALETTE.length] || g.color };
    const cols = [...s.cols]; cols.splice(idx + 1, 0, col);
    return { ...s, cols };
  });
  const delCol = (id) => {
    const c = sheet.cols.find(x => x.id === id);
    if (!window.confirm(`حذف عمود «${c.label}» وجميع درجاته؟`)) return;
    update(s => ({ ...s, cols: s.cols.filter(x => x.id !== id), students: s.students.map(st => { const sc = { ...st.scores }; Object.keys(sc).forEach(k => { if (k === id || k.startsWith(id + "#")) delete sc[k]; }); return { ...st, scores: sc }; }) }));
  };
  const setCol = (id, k, v) => update(s => ({ ...s, cols: s.cols.map(c => c.id === id ? { ...c, [k]: v } : c) }));
  const moveCol = (id, dir) => update(s => {
    const cols = [...s.cols]; const i = cols.findIndex(c => c.id === id); const j = i + dir;
    if (j < 0 || j >= cols.length || cols[j].groupId !== cols[i].groupId) return s;
    [cols[i], cols[j]] = [cols[j], cols[i]]; return { ...s, cols };
  });
  const addGroup = () => update(s => {
    const g = { id: fgId(), label: "مكوّن إضافي", max: 10, color: FG_GROUP_COLORS[s.groups.length % FG_GROUP_COLORS.length] };
    return { ...s, groups: [...s.groups, g], cols: [...s.cols, { id: fgId(), label: "عمود جديد", max: 10, groupId: g.id, color: g.color }] };
  });
  const setGroup = (id, k, v) => update(s => ({ ...s, groups: s.groups.map(g => g.id === id ? { ...g, [k]: v } : g) }));
  const delGroup = (id) => {
    if (!window.confirm("حذف هذا المكوّن بكل أعمدته ودرجاته؟")) return;
    update(s => ({ ...s, groups: s.groups.filter(g => g.id !== id), cols: s.cols.filter(c => c.groupId !== id) }));
  };
  const applyModel = (key) => {
    const hasScores = sheet.students.some(st => Object.keys(st.scores || {}).length);
    if (hasScores && !window.confirm("تطبيق النموذج سيعيد بناء الأعمدة ويمسح الدرجات المرصودة. متابعة؟")) return;
    update(s => ({ ...s, model: key, ...fgBuildColumns(key), students: s.students.map(st => ({ ...st, scores: {} })) }));
    setModal(null);
  };
  const applyForm = (f) => {
    if (f === form && (sheet.v || 0) >= 4) return;
    const hasScores = sheet.students.some(st => Object.keys(st.scores || {}).length);
    if (hasScores && !window.confirm("تغيير النموذج سيعيد بناء الأعمدة ويمسح الدرجات المرصودة في هذا السجل. متابعة؟")) return;
    const mk = f === fgFormOf(sheet.model) ? sheet.model : (f === "final" ? "2" : "4");
    update(s => ({ ...s, model: mk, ...fgBuildColumns(mk, f), students: s.students.map(st => ({ ...st, scores: {} })) }));
  };
  const onSubject = (sub) => {
    const key = subjects[sub];
    update(s => {
      const hasScores = s.students.some(st => Object.keys(st.scores || {}).length);
      if (key && key !== s.model && !hasScores) return { ...s, subject: sub, model: key, ...fgBuildColumns(key) };
      return { ...s, subject: sub };
    });
  };

  // ── الطلاب
  const mergeNames = (students, names) => {
    const clean = students.filter(st => st.name.trim() || Object.keys(st.scores || {}).length);
    const existing = new Set(clean.map(st => st.name.trim().replace(/\s+/g, " ")));
    const add = [];
    names.forEach(n => { const name = String(n ?? "").trim().replace(/\s+/g, " "); if (name && !existing.has(name)) { existing.add(name); add.push({ id: fgId(), name, scores: {} }); } });
    return { list: [...clean, ...add], added: add.length };
  };
  // استيراد إلى سجل محدد (الحالي / المطابق للفصل / جديد) مع تعبئة بيانات الفصل
  const importTo = (target, names, meta) => {
    const info = {};
    if (meta?.levelNorm) info.level = meta.levelNorm;
    if (meta?.section) info.section = meta.section;
    if (meta?.teacher) info.teacher = meta.teacher;
    if (meta?.subject) info.subject = meta.subject;
    let added = 0, targetId = sheet.id;
    {
      const prev = sheets; let next;
      if (target === "new") {
        const base = fgNewSheet({ teacher: sheet.teacher, subject: sheet.subject, model: sheet.model, semester: sheet.semester, edu: sheet.edu, school: sheet.school, ...info });
        const m = mergeNames([], names); added = m.added;
        const ns = { ...base, students: m.list }; targetId = ns.id;
        next = [ns, ...prev];
      } else {
        targetId = target === "current" ? sheet.id : target;
        next = prev.map(sh => { if (sh.id !== targetId) return sh; const m = mergeNames(sh.students, names); added = m.added; return { ...sh, ...(target === "current" ? info : {}), students: m.list, updated: Date.now() }; });
      }
      setSheets(next); persist(next);
    }
    setActiveId(targetId);
    setTimeout(() => setToast(`✅ تم استيراد ${added} طالب${meta?.levelNorm ? ` — ${meta.levelNorm} / ${meta.section || ""}` : ""}`), 50);
  };
  const addStudents = (names) => update(s => {
    const clean = s.students.filter(st => st.name.trim() || Object.keys(st.scores || {}).length);
    const existing = new Set(clean.map(st => st.name.trim().replace(/\s+/g, " ")));
    const add = [];
    names.forEach(n => { const name = String(n ?? "").trim().replace(/\s+/g, " "); if (name && !existing.has(name)) { existing.add(name); add.push({ id: fgId(), name, scores: {} }); } });
    return { ...s, students: [...clean, ...add] };
  });
  const addBlank = (n = 1) => update(s => ({ ...s, students: [...s.students, ...Array.from({ length: Math.max(1, Math.min(60, +n || 1)) }, () => ({ id: fgId(), name: "", scores: {}, keep: 1 }))] }));
  const delBlankRows = () => { const n = sheet.students.filter(st => !st.name.trim() && !Object.values(st.scores || {}).some(v => v !== "" && v != null)).length; if (!n) return; if (window.confirm(`حذف ${n} صفاً فارغاً (بدون اسم ولا درجات)؟`)) update(s => ({ ...s, students: s.students.filter(st => st.name.trim() || Object.values(st.scores || {}).some(v => v !== "" && v != null)) })); };
  const dupCol = (id) => update(s => { const i = s.cols.findIndex(c => c.id === id); if (i < 0) return s; const c = s.cols[i]; const m = String(c.label).match(/^(.*?)\s*(\d+)$/); const label = m ? `${m[1]} ${+m[2] + 1}` : `${c.label} ٢`; const cols = [...s.cols]; cols.splice(i + 1, 0, { ...c, id: fgId(), label }); return { ...s, cols }; });
  const addColEnd = () => update(s => { let groups = s.groups; let g = groups[groups.length - 1]; if (!g) { g = { id: fgId(), label: "مكوّن", max: 10, color: FG_GROUP_COLORS[0] }; groups = [g]; } const col = { id: fgId(), label: "عمود جديد", max: 5, groupId: g.id, color: FG_PALETTE[s.cols.length % FG_PALETTE.length] || g.color }; const idx = s.cols.map(c => c.groupId).lastIndexOf(g.id); const cols = [...s.cols]; cols.splice(idx + 1, 0, col); return { ...s, groups, cols }; });
  const setName = (id, name) => update(s => ({ ...s, students: s.students.map(st => st.id === id ? { ...st, name } : st) }));
  const delStudent = (id) => update(s => ({ ...s, students: s.students.filter(st => st.id !== id) }));
  const setScore = (sid, cid, v) => update(s => ({ ...s, students: s.students.map(st => {
    if (st.id !== sid) return st;
    const sc = { ...st.scores };
    if (v === "") delete sc[cid]; else sc[cid] = v;
    return { ...st, scores: sc };
  }) }));
  const sortByName = () => update(s => ({ ...s, students: [...s.students].sort((a, b) => (a.name || "ي").localeCompare(b.name || "ي", "ar")) }));

  // ── الحسابات
  const num = v => { const n = parseFloat(String(v ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))); return isNaN(n) ? null : n; };
  const nEntries = c => Math.max(1, Math.min(10, parseInt(c.entries) || 1));
  const keysOf = c => nEntries(c) > 1 ? Array.from({ length: nEntries(c) }, (_, k) => `${c.id}#${k}`) : [c.id];
  // حد الخانة: درجة العمود ÷ عدد الخانات (مثال ١٠ ÷ ٥ = ٢)
  const entryMax = c => Math.round((+c.max || 0) / nEntries(c) * 100) / 100;
  // قيمة العمود الخام: مجموع خاناته (بحد أقصى درجة العمود)
  const colRaw = (st, c) => {
    const em = entryMax(c);
    const vals = keysOf(c).map(k => num(st.scores?.[k])).filter(n => n != null).map(n => Math.min(Math.max(n, 0), em));
    if (!vals.length) return null;
    return Math.round(Math.min(vals.reduce((a, b) => a + b, 0), +c.max || 0) * 100) / 100;
  };
  // القيمة المحتسبة في المجموع (فترة أولى وثانية ÷٢)
  const colValue = (st, c) => { const v = colRaw(st, c); return v == null ? null : Math.round(v * wOf(c) * 100) / 100; };
  const rowCalc = (st) => {
    let t = 0, any = false;
    sheet.cols.forEach(c => { const n = colValue(st, c); if (n != null) { t += n; any = true; } });
    const pct = maxTotal ? (t / maxTotal) * 100 : 0;
    let cond = true;
    if (examCols.length) {
      const exMax = examCols.reduce((a, c) => a + (+c.max || 0), 0);
      const exGot = examCols.reduce((a, c) => a + (colRaw(st, c) || 0), 0);
      const exAny = examCols.some(c => colRaw(st, c) != null);
      cond = !exAny || exGot >= exMax * 0.2;
    }
    return { t: Math.round(t * 100) / 100, pct, any, cond };
  };
  const named = sheet.students.filter(st => st.name.trim());
  const calcs = named.map(rowCalc).filter(r => r.any);
  const avg = calcs.length ? calcs.reduce((a, r) => a + r.pct, 0) / calcs.length : 0;
  const excellent = calcs.filter(r => r.pct >= 90).length;
  const weak = calcs.filter(r => r.pct < 50 || !r.cond).length;
  const colAvg = (c) => { const v = named.map(st => colRaw(st, c)).filter(n => n != null); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "—"; };
  const keyAvg = (k) => { const v = named.map(st => num(st.scores?.[k])).filter(n => n != null); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : ""; };
  const spanOf = c => nEntries(c);
  const orderedColsAll = sheet.groups.flatMap(g => sheet.cols.filter(c => c.groupId === g.id));
  const anyMulti = orderedColsAll.some(c => nEntries(c) > 1);

  // تنقل بالأسهم و Enter
  const onKey = (e, r, c) => {
    const go = (rr, cc) => { const el = document.querySelector(`[data-fg="${rr}-${cc}"]`); if (el) { e.preventDefault(); el.focus(); el.select?.(); } };
    if (e.key === "Enter" || e.key === "ArrowDown") go(r + 1, c);
    else if (e.key === "ArrowUp") go(r - 1, c);
    else if (e.key === "ArrowLeft" && e.target.selectionStart === e.target.value.length) go(r, c + 1);
    else if (e.key === "ArrowRight" && e.target.selectionStart === 0) go(r, c - 1);
  };

  // ── Excel
  const onExcel = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    try {
      const XLSX = await loadXLSX();
      const wb = XLSX.read(await f.arrayBuffer());
      const sheetsParsed = wb.SheetNames.map(n => ({ name: n, ...fgParseRows(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: "" })) }));
      const usable = sheetsParsed.filter(x => x.body.length);
      if (!usable.length) { alert("الملف فارغ"); return; }
      const bestSheet = usable.reduce((a, b) => fgUniqueNames(b.body, b.col).length > fgUniqueNames(a.body, a.col).length ? b : a);
      const m = bestSheet.meta || {};
      const match = m.levelNorm ? sheets.find(sh => sh.level === m.levelNorm && String(sh.section) === String(m.section || "")) : null;
      const curEmpty = !sheet.students.some(st => st.name.trim());
      const target = match ? match.id : (curEmpty ? "current" : (m.levelNorm ? "new" : "current"));
      setXl({ fname: f.name, sheets: usable, sheet: bestSheet.name, col: bestSheet.col, target, adv: false });
      setModal("excel");
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
  };
  // تحديث قائمة المعلمين من تقرير الحضور والانصراف (يأخذ من مسمّاه «معلم»)
  const onStaffFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    try {
      const XLSX = await loadXLSX();
      const wb = XLSX.read(await f.arrayBuffer());
      const found = [];
      wb.SheetNames.forEach(n => {
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: "" });
        let hi = -1, nc = -1, jc = -1;
        for (let i = 0; i < Math.min(rows.length, 40) && hi < 0; i++) {
          const r = rows[i].map(x => String(x ?? "").trim());
          const a = r.findIndex(x => /^(الإسم|الاسم|اسم الموظف|اسم المعلم)$/.test(x));
          if (a >= 0) { hi = i; nc = a; jc = r.findIndex(x => /المسمى|الوظيفة/.test(x)); }
        }
        if (hi < 0) return;
        rows.slice(hi + 1).forEach(r => { const nm = String(r[nc] ?? "").trim(); const job = jc >= 0 ? String(r[jc] ?? "") : "معلم"; if (nm && /معلم/.test(job)) found.push(nm); });
      });
      const uniq = [...new Set(found)];
      if (!uniq.length) { alert("لم أجد معلمين في الملف — تأكد أنه تقرير الحضور والانصراف (عمود «الإسم» و«المسمى الوظيفي»)"); return; }
      const before = new Set(teachersList);
      const merged = saveTeachers([...teachersList, ...uniq]);
      setToast(`✅ قائمة المعلمين: ${merged.length} معلم (${uniq.filter(x => !before.has(x)).length} جديد)`);
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
  };
  const onTeacherPick = (v) => {
    if (v === "__add") { const n = window.prompt("اسم المعلم:"); if (n && n.trim()) { saveTeachers([...teachersList, n.trim()]); set("teacher", n.trim()); } return; }
    set("teacher", v);
  };
  const ST = { line: "#94a3b8", lineW: 1, vline: "#e2e8f0", cells: "tint", tint: 14, zebra: "#f1f5f9", head: "#0f172a", ...(sheet.style || {}) };
  const setStyle = (k, v) => update(s => ({ ...s, style: { ...(s.style || {}), [k]: v } }));
  const hexA = (hex, a) => { const h = String(hex || "#000").replace("#", ""); const n = parseInt(h.length === 3 ? h.split("").map(x => x + x).join("") : h.slice(0, 6), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
  const cellBg = (c, ri, filled) => ST.cells === "white" ? (ri % 2 && ST.zebraOn ? ST.zebra : "#fff") : ST.cells === "zebra" ? (ri % 2 ? ST.zebra : "#fff") : hexA(c.color, (ST.tint / 100) * (filled ? 1.3 : .6));
  const fromRoster = async () => {
    const lvI = FG_LEVELS.indexOf(sheet.level) + 1; const ck = `${lvI}-${sheet.section}`;
    const ros = await maGet(MA_ROSTER); const L = maArr(ptObj(ros)[ck] && ptObj(ros)[ck].students).filter(x => x && x.id && x.name);
    if (!L.length) { alert(`لا توجد أسماء لفصل ${maClassName(ck)} في كشوف المدرسة — ارفع كشف نور من «سجل التأخر الصباحي ← الفصول»`); return; }
    const nn = t => String(t || "").replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
    const cur = sheet.students.filter(st => st.name.trim()); const hasScores = cur.some(st => Object.keys(st.scores || {}).length);
    if (cur.length && !window.confirm(`استيراد ${L.length} طالب من كشف ${maClassName(ck)}؟\n${hasScores ? "ستبقى درجات الطلاب المطابقين بالاسم." : "سيُستبدل الطلاب الحاليون."}`)) return;
    const bySid = new Map(cur.filter(st => st.sid).map(st => [st.sid, st])); const byName = new Map(cur.map(st => [nn(st.name), st]));
    const students = L.map(x => { const o = bySid.get(x.id) || byName.get(nn(x.name)); return { id: o ? o.id : fgId(), sid: x.id, name: x.name, scores: o ? o.scores || {} : {} }; });
    update(s => ({ ...s, ck, students })); setToast(`✅ استُورد ${L.length} طالب من كشف ${maClassName(ck)} — مرتبطون ببوابة ولي الأمر`);
  };
  // تغيير الصف/الفصل من الأعلى ← تُحمَّل أسماء الفصل الجديد من كشوف المدرسة تلقائياً
  const changeClass = async (lv, sec) => {
    const lvI = FG_LEVELS.indexOf(lv) + 1; const ck = `${lvI}-${sec}`; const curCk = `${FG_LEVELS.indexOf(sheet.level) + 1}-${sheet.section}`;
    if (ck === curCk) return;
    const ex = sheets.find(x => x.id !== sheet.id && x.level === lv && String(x.section) === String(sec) && (x.subject || "") === (sheet.subject || "") && (x.teacher || "") === (sheet.teacher || "") && x.semester === sheet.semester);
    if (ex && window.confirm(`يوجد سجل محفوظ لفصل ${maClassName(ck)} في نفس المادة والفترة — فتحه؟`)) { setActiveId(ex.id); return; }
    const ros = await maGet(MA_ROSTER); const L = maArr(ptObj(ros)[ck] && ptObj(ros)[ck].students).filter(x => x && x.id && x.name);
    const studs = L.map(x => ({ id: fgId(), sid: x.id, name: x.name, scores: {} }));
    const blank = Array.from({ length: 5 }, () => ({ id: fgId(), name: "", scores: {} }));
    const hasScores = sheet.students.some(st => Object.keys(st.scores || {}).length);
    const named = sheet.students.some(st => st.name.trim());
    if (hasScores || (named && !L.length && !sheet.ck)) {
      if (!window.confirm(`السجل الحالي (${maClassName(curCk)}) ${hasScores ? "فيه درجات مرصودة" : "فيه أسماء"} — سيُنشأ سجل جديد لفصل ${maClassName(ck)} بنفس الأعمدة والإعدادات، ويبقى السجل الحالي محفوظاً. متابعة؟`)) return;
      const ns = { ...JSON.parse(JSON.stringify(sheet)), id: "fg-" + Date.now(), level: lv, section: sec, ck, pub: false, students: studs.length ? studs : blank, updated: Date.now() };
      const next = [ns, ...sheets]; setSheets(next); setActiveId(ns.id); persist(next);
    } else update(x => ({ ...x, level: lv, section: sec, ck, students: studs.length ? studs : blank }));
    setToast(L.length ? `✅ ${maClassName(ck)}: تم تحميل ${L.length} طالب من كشوف المدرسة` : `⚠️ لا توجد أسماء لفصل ${maClassName(ck)} في كشوف المدرسة — ارفع كشف نور من «سجل التأخر الصباحي ← الفصول» أو أضف الأسماء يدوياً`);
  };
  const onLevel = (lv) => changeClass(lv, (FG_SECTIONS[lv] || []).includes(String(sheet.section)) ? sheet.section : "1");
  const distribute = (gid) => update(s => {
    const g = s.groups.find(x => x.id === gid); const cs = s.cols.filter(c => c.groupId === gid);
    if (!g || !cs.length) return s;
    const base = Math.floor((+g.max || 0) / cs.length * 2) / 2; let rest = (+g.max || 0) - base * cs.length;
    const ids = cs.map(c => c.id);
    return { ...s, cols: s.cols.map(c => { const i = ids.indexOf(c.id); if (i < 0) return c; let v = base; if (i === ids.length - 1) v = +(base + rest).toFixed(2); return { ...c, max: v }; }) };
  });
  const exportExcel = async () => {
    const XLSX = await loadXLSX();
    const h1 = ["م", "اسم الطالب"], h2 = ["", ""], h3 = ["", ""];
    orderedColsAll.forEach(c => {
      const g = sheet.groups.find(x => x.id === c.groupId); const first = sheet.cols.find(x => x.groupId === c.groupId) === c;
      const span = spanOf(c);
      for (let k = 0; k < span; k++) {
        h1.push(first && k === 0 ? `${g.label} (${g.max})` : "");
        h2.push(k === 0 ? `${c.label} (${c.max})` : "");
        h3.push(span > 1 ? `${k + 1} (/${entryMax(c)})` : (wOf(c) === 0.5 ? "÷٢" : ""));
      }
    });
    h1.push("المجموع"); h2.push(`من ${maxTotal}`); h3.push("");
    const rows = named.map((st, i) => { const r = rowCalc(st); const out = [i + 1, st.name];
      orderedColsAll.forEach(c => { keysOf(c).forEach(k => out.push(num(st.scores?.[k]) ?? "")); });
      out.push(r.any ? r.t : ""); return out; });
    const aoa = [
      ["المملكة العربية السعودية — وزارة التعليم — " + sheet.edu],
      [sheet.school + " — سجل رصد التقويم التكويني"],
      [`المعلم: ${sheet.teacher || "—"}   المادة: ${sheet.subject || "—"}   الصف: ${sheet.level} / ${sheet.section}   ${sheet.semester}   العام: ${sheet.year}`],
      [], h1, h2, h3, ...rows,
    ];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"] = [{ wch: 5 }, { wch: 30 }, ...h1.slice(2).map(() => ({ wch: 9 }))];
    ws["!rtl"] = true;
    const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
    XLSX.utils.book_append_sheet(wb, ws, "التقويم التكويني");
    XLSX.writeFile(wb, `التقويم_التكويني_${sheet.subject || "مادة"}_${sheet.level}_${sheet.section}.xlsx`);
  };
  const downloadTemplate = async () => {
    const XLSX = await loadXLSX();
    const ws = XLSX.utils.aoa_to_sheet([["م", "اسم الطالب"], [1, "محمد عبدالله أحمد"], [2, "فهد سعد علي"]]);
    ws["!cols"] = [{ wch: 5 }, { wch: 32 }];
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "الطلاب");
    XLSX.writeFile(wb, "نموذج_أسماء_الطلاب.xlsx");
  };

  // ── طباعة (ألوان كاملة / خفيفة لتوفير الحبر / أبيض وأسود)
  const setInkM = v => { setInk(v); try { localStorage.setItem("fg-ink", v); } catch {} };
  const print = () => {
    const LT = ink === "light", BW = ink === "bw";
    const cellBgP = (c, i) => BW ? (i % 2 ? "#f5f5f5" : "#fff") : LT ? (i % 2 ? "#fafafa" : "#fff") : cellBg(c, i, true);
    const logo = typeof SCHOOL_LOGO !== "undefined" ? `<img src="${SCHOOL_LOGO}" style="width:62px;height:62px">` : "";
    const HR = anyMulti ? 3 : 2;
    const gh = sheet.groups.map(g => { const n = sheet.cols.filter(c => c.groupId === g.id).reduce((a, c) => a + spanOf(c), 0); return n ? `<th colspan="${n}" style="${BW ? "background:#fff;color:#000;border:1.5px solid #000" : LT ? `background:${hexA(g.color, .12)};color:${g.color};border-top:3px solid ${g.color}` : `background:${g.color};color:#fff`}">${g.label} (${g.max})</th>` : ""; }).join("");
    const ch = orderedColsAll.map(c => `<th colspan="${spanOf(c)}" ${spanOf(c) === 1 && anyMulti ? 'rowspan="2"' : ""} style="${BW ? "background:#fff;border-top:2px solid #000" : LT ? `background:#fff;border-top:2px solid ${c.color};color:${c.color}` : `background:${hexA(c.color, .15)};border-top:3px solid ${c.color}`}">${c.label}<br><small>${c.max}${wOf(c) === 0.5 ? " ÷٢" : ""}</small></th>`).join("");
    const sh3 = orderedColsAll.filter(c => nEntries(c) > 1).map(c => keysOf(c).map((_, k) => `<th style="background:${BW || LT ? "#fff" : hexA(c.color, .1)};font-size:9px">${k + 1}</th>`).join("")).join("");
    const prows = sheet.students.filter(st => (st.name || "").trim() || st.keep || Object.values(st.scores || {}).some(v => v !== "" && v != null));
    const body = prows.map((st, i) => { const r = rowCalc(st);
      const cells = orderedColsAll.map(c => { const v = colValue(st, c);
        return keysOf(c).map(k => `<td style="background:${cellBgP(c, i)}">${st.scores?.[k] ?? ""}</td>`).join(""); }).join("");
      return `<tr><td>${i + 1}</td><td style="text-align:right;padding-right:8px;font-weight:700;white-space:nowrap;height:22px">${st.name || ""}</td>${cells}<td style="font-weight:900">${r.any ? r.t : ""}${r.any && !r.cond ? "<br><small style='color:#dc2626'>لم يحقق النسبة الشرطية</small>" : ""}</td></tr>`; }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل التقويم التكويني</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">
<style>@page{size:A4 landscape;margin:10mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Cairo,Tahoma,sans-serif;margin:0;color:#0f172a}
.k{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:3px solid #0f766e;padding-bottom:8px;margin-bottom:8px;font-size:12px;font-weight:700;line-height:1.8}
.k .l{text-align:left}h1{text-align:center;font-size:18px;margin:4px 0;color:#0f766e}
.info{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;font-size:12px;font-weight:700;background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:6px;margin-bottom:8px}
table{width:100%;border-collapse:collapse;font-size:11px}th,td{border:1px solid ${ST.vline};border-bottom:${ST.lineW}px solid ${ST.line};padding:4px;text-align:center}th small{font-weight:400;color:#475569}
.sig{display:flex;justify-content:space-around;margin-top:26px;font-weight:700;font-size:12px}
${BW ? `body{color:#000}h1{color:#000!important}.k{border-bottom-color:#000!important}.info{background:#fff!important;border-color:#000!important}img{filter:grayscale(1)}th,td{border-color:#999!important}` : LT ? `.info{background:#fff!important}.k{border-bottom-width:1.5px!important}` : ""}</style></head><body>
<div class="k"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${sheet.edu}<br>${sheet.school}</div><div>${logo}</div><div class="l">العام الدراسي: ${sheet.year}<br>${sheet.semester}<br>المادة: ${sheet.subject || "—"}</div></div>
<h1>سجل رصد التقويم التكويني</h1>
<div class="info"><span>المعلم: ${sheet.teacher || "—"}</span><span>المادة: ${sheet.subject || "—"}</span><span>الصف: ${sheet.level}</span><span>الفصل: ${sheet.section}</span><span>عدد الطلاب: ${named.length}</span><span>${FG_FORMS[form].ic} ${FG_FORMS[form].t}</span></div>
<table style="font-size:10px"><thead><tr><th rowspan="${HR}">م</th><th rowspan="${HR}" style="min-width:150px">اسم الطالب</th>${gh}<th rowspan="${HR}">المجموع<br><small>${maxTotal}</small></th></tr><tr>${ch}</tr>${anyMulti ? `<tr>${sh3}</tr>` : ""}</thead><tbody>${body}</tbody></table>
<div class="sig"><span>معلم المادة: ${sheet.teacher || "............"}</span><span>التوقيع: ............</span><span>مدير المدرسة: ${SP.principalShort} ............</span></div>
<script>setTimeout(()=>print(),600)</script></body></html>`);
  };

  // ── إدارة السجلات
  const newSheet = () => {
    const s = fgNewSheet({ teacher: sheet.teacher, subject: sheet.subject, model: sheet.model, semester: sheet.semester, edu: sheet.edu });
    const next = [s, ...sheets]; setSheets(next); setActiveId(s.id); persist(next);
  };
  const dupSheet = () => {
    const s = { ...JSON.parse(JSON.stringify(sheet)), id: "fg-" + Date.now(), section: sheet.section, students: sheet.students.map(st => ({ ...st, id: fgId(), scores: {} })) };
    s.students = s.students.map(st => ({ ...st, scores: {} }));
    const next = [s, ...sheets]; setSheets(next); setActiveId(s.id); persist(next);
  };
  const deleteSheet = () => {
    if (!window.confirm("حذف هذا السجل نهائياً؟")) return;
    let next = sheets.filter(s => s.id !== sheet.id);
    if (!next.length) next = [fgNewSheet()];
    setSheets(next); setActiveId(next[0].id); persist(next);
  };

  const groupSum = (g) => Math.round(sheet.cols.filter(c => c.groupId === g.id).reduce((a, c) => a + (+c.max || 0) * wOf(c), 0) * 100) / 100;
  let colIndex = -1;

  return (
    <div className="fg px-3 md:px-6 py-4" dir="rtl">
      <style>{FG_CSS}</style>

      {/* شريط السجلات */}
      <div className="fg-card p-3 mb-4">
        <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span style={{ width: 38, height: 38, borderRadius: 12, display: "grid", placeItems: "center", fontSize: 20, background: "linear-gradient(135deg,#2dd4bf,#0f766e)", boxShadow: "0 6px 14px -6px #0f766e" }}>📘</span>
            <div><div className="font-black" style={{ fontSize: 16 }}>سجلات التقويم التكويني</div><div className="text-xs font-bold text-gray-400">وفق لائحة تقويم الطالب — سجل لكل مادة وفصل</div></div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="fg-btn pri" onClick={newSheet}>＋ سجل جديد</button>
            <button className="fg-btn" onClick={dupSheet}>⧉ نسخ لفصل آخر</button>
            <button className="fg-btn red" onClick={deleteSheet}>🗑 حذف السجل</button>
          </div>
        </div>
        <div className="fg-sheets">
          {sheets.map(s => (
            <button key={s.id} className={`fg-sheet ${s.id === sheet.id ? "on" : ""}`} onClick={() => setActiveId(s.id)}>
              <b>📚 {s.subject || "مادة غير محددة"}</b>
              <small>{s.level.replace("الصف ", "")} / {s.section} • {s.students.filter(x => x.name.trim()).length} طالب</small>
            </button>
          ))}
        </div>
      </div>

      <div className="fg-card">
        {/* الكليشة */}
        <div className="fg-klish">
          <div className="grid items-center gap-4" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
            <div className="col">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <input value={sheet.edu} onChange={e => set("edu", e.target.value)} />
              <input value={sheet.school} onChange={e => set("school", e.target.value)} />
            </div>
            <div className="text-center" style={{ position: "relative", zIndex: 1 }}>
              {typeof SCHOOL_LOGO !== "undefined" && <img src={SCHOOL_LOGO} alt="" style={{ width: 64, height: 64, margin: "0 auto 4px", filter: "drop-shadow(0 4px 10px rgba(0,0,0,.3))" }} />}
              <div className="fg-title">سجل رصد التقويم التكويني</div>
              {modelInfo && <div style={{ fontSize: 11, fontWeight: 800, opacity: .85 }}>{modelInfo.name} • تقويم {modelInfo.type} • {maxTotal} درجة</div>}
            </div>
            <div className="col" style={{ textAlign: "left" }}>
              <div className="flex gap-1 items-center justify-end">العام الدراسي: <input style={{ width: 70, textAlign: "center" }} value={sheet.year} onChange={e => set("year", e.target.value)} /></div>
              <div>{sheet.semester}</div>
              <div>المادة: {sheet.subject || "—"}</div>
              <div>{sheet.level} / {sheet.section}</div>
            </div>
          </div>
        </div>

        {/* بيانات المعلم والمادة */}
        <div className="p-4 grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", background: "linear-gradient(180deg,#f0fdfa,#fff)" }}>
          <div>
            <span className="fg-lbl flex items-center justify-between">👨‍🏫 المعلم
              <button onClick={() => staffRef.current?.click()} title="تحديث قائمة المعلمين من تقرير الحضور والانصراف" style={{ background: "none", border: "none", color: "#0d9488", fontWeight: 800, fontSize: 10.5, cursor: "pointer", fontFamily: "inherit" }}>📥 تحديث القائمة</button>
            </span>
            <input ref={staffRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onStaffFile} />
            <select className="fg-inp" value={sheet.teacher || ""} onChange={e => onTeacherPick(e.target.value)}>
              <option value="">— اختر المعلم ({teachersList.length}) —</option>
              {[...new Set([...(sheet.teacher && !teachersList.includes(sheet.teacher) ? [sheet.teacher] : []), ...teachersList])].map(t => <option key={t} value={t}>{t}</option>)}
              <option value="__add">➕ إضافة معلم آخر…</option>
            </select>
          </div>
          <div><span className="fg-lbl">📚 المادة</span>
            <input className="fg-inp" list="fg-subjects" value={sheet.subject} placeholder="اختر أو اكتب المادة" onChange={e => onSubject(e.target.value)} />
            <datalist id="fg-subjects">{Object.keys(subjects).map(s => <option key={s} value={s} />)}</datalist>
          </div>
          <div><span className="fg-lbl">🎓 الصف</span><select className="fg-inp" value={sheet.level} onChange={e => onLevel(e.target.value)}>{FG_LEVELS.map(l => <option key={l}>{l}</option>)}</select></div>
          <div><span className="fg-lbl">🚪 الفصل</span><select className="fg-inp" value={sheet.section} onChange={e => changeClass(sheet.level, e.target.value)}>{[...new Set([...(FG_SECTIONS[sheet.level] || ["1"]), String(sheet.section || "1")])].map(l => <option key={l} value={l}>{sheet.level.replace("الصف ", "")} / {l}</option>)}</select></div>
          <div><span className="fg-lbl">🗓 الفترة الدراسية</span><select className="fg-inp" value={sheet.semester} onChange={e => set("semester", e.target.value)}>{FG_SEMESTERS.map(l => <option key={l}>{l}</option>)}</select></div>
          <div><span className="fg-lbl">📐 نموذج التوزيع</span><button className="fg-inp text-right" style={{ cursor: "pointer" }} onClick={() => setModal("model")}>{modelInfo ? `${modelInfo.name} — ${modelInfo.type}` : "مخصص"} ▾</button></div>
        </div>
        <div className="px-4 pb-3 grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
          {Object.entries(FG_FORMS).map(([k, f]) => { const on = form === k; return (
            <button key={k} type="button" onClick={() => applyForm(k)} style={{ textAlign: "right", fontFamily: "inherit", cursor: "pointer", borderRadius: 18, padding: "12px 14px", border: `2px solid ${on ? f.c : "#e2e8f0"}`, background: on ? `linear-gradient(135deg,${f.c}14,#fff)` : "#fff", boxShadow: on ? `0 8px 20px -12px ${f.c}` : "none", display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 26 }}>{f.ic}</span>
              <span style={{ flex: 1, minWidth: 0 }}><b style={{ display: "block", fontSize: 14, fontWeight: 900, color: on ? f.c : "#0f172a" }}>{f.t}{on ? " ✓" : ""}</b><small style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>{f.d}</small></span>
            </button>); })}
          <div style={{ gridColumn: "1/-1", fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>ℹ️ {form === "final" ? "تُطبَّق النسبة الشرطية (٢٠٪ من درجة الاختبار النهائي = ٨ من ٤٠). الاختباران القصيران كل منهما من ٢٠ ويُحتسب نصفه." : "لا يوجد اختبار نهائي: التقويمات التحريرية والشفهية/العملية من ٦٠ (ثلاثة تقويمات كل منها من ٢٠)."} الدور الثاني: يحتفظ الطالب بـ٤٠ ويُختبر من ٦٠.</div>
        </div>

        {/* مؤشرات */}
        <div className="px-4 pb-3 fg-kpi">
          <div style={{ background: "linear-gradient(135deg,#14b8a6,#0f766e)" }}><b>{named.length}</b><small>عدد الطلاب</small></div>
          <div style={{ background: "linear-gradient(135deg,#60a5fa,#2563eb)" }}><b>{calcs.length ? avg.toFixed(1) + "%" : "—"}</b><small>متوسط الفصل</small></div>
          <div style={{ background: "linear-gradient(135deg,#34d399,#16a34a)" }}><b>{excellent}</b><small>ممتاز (٩٠٪ فأكثر)</small></div>
          <div style={{ background: "linear-gradient(135deg,#fb7185,#dc2626)" }}><b>{weak}</b><small>بحاجة لخطة علاجية</small></div>
        </div>

        {/* الأدوات */}
        <div className="px-4 pb-3 flex gap-2 flex-wrap items-center">
          <button className="fg-btn grn" onClick={() => fileRef.current?.click()}>📥 استيراد الطلاب من Excel</button>
          <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onExcel} />
          <button className="fg-btn" onClick={() => { setPasteText(""); setModal("paste"); }}>📋 لصق الأسماء</button>
          <button className="fg-btn pri" onClick={fromRoster}>🏫 من كشوف المدرسة</button>
          {classList.length > 0 && <button className="fg-btn" onClick={() => setModal("classes")}>🏫 من فصول الموقع</button>}
          <button className="fg-btn" style={sheet.pub ? { background: "#dbeafe", borderColor: "#2563eb", color: "#1d4ed8" } : null} onClick={() => { const lvI = FG_LEVELS.indexOf(sheet.level) + 1; update(s => ({ ...s, pub: !s.pub, ck: s.ck || `${lvI}-${s.section}` })); setToast(sheet.pub ? "🔒 أُخفيت الدرجات عن أولياء الأمور" : "👪 أصبحت الدرجات ظاهرة في بوابة ولي الأمر"); }}>{sheet.pub ? "👪 ✓ ظاهرة لأولياء الأمور" : "👪 إظهار لأولياء الأمور"}</button>
          <button className="fg-btn" onClick={() => addBlank(1)}>＋ طالب</button>
          <button className="fg-btn" onClick={sortByName}>↕ ترتيب أبجدي</button>
          <button className="fg-btn red" onClick={() => { if (window.confirm(`مسح جميع الطلاب (${named.length}) ودرجاتهم من هذا السجل؟`)) update(s => ({ ...s, students: Array.from({ length: 5 }, () => ({ id: fgId(), name: "", scores: {} })) })); }}>🧹 مسح الطلاب</button>
          <span style={{ flex: 1 }} />
          <button className="fg-btn" onClick={() => setShowStyle(v => !v)} style={showStyle ? { borderColor: "#0d9488", color: "#0d9488" } : undefined}>🎨 الألوان والخطوط</button>
          <button className="fg-btn" onClick={addGroup}>＋ مكوّن تقويم</button>
          <button className="fg-btn vio" onClick={exportExcel}>📤 تصدير Excel</button>
          <span style={{ display: "inline-flex", gap: 0, borderRadius: 12, overflow: "hidden", border: "1px solid #0f766e" }}><select value={ink} onChange={e => setInkM(e.target.value)} style={{ border: "none", fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, padding: "0 8px", background: "#f0fdfa", color: "#0f766e" }}><option value="full">🎨 ألوان كاملة</option><option value="light">🌤️ ألوان خفيفة (توفير الحبر)</option><option value="bw">⚫ أبيض وأسود (أقصى توفير)</option></select><button className="fg-btn pri" style={{ borderRadius: 0 }} onClick={print}>🖨 طباعة</button></span>
        </div>

        {showStyle && (
          <div className="mx-4 mb-3 p-4 rounded-2xl" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
            <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))" }}>
              <div>
                <div className="fg-lbl">➖ الخطوط الأفقية (بين الطلاب)</div>
                <div className="flex items-center gap-2 flex-wrap">
                  <input type="color" value={ST.line} onChange={e => setStyle("line", e.target.value)} style={{ width: 38, height: 32, border: "none", background: "none" }} />
                  {["#94a3b8", "#475569", "#0f172a", "#0d9488", "#2563eb", "#dc2626"].map(c => <span key={c} onClick={() => setStyle("line", c)} style={{ width: 22, height: 22, borderRadius: 6, background: c, cursor: "pointer", outline: ST.line === c ? "2px solid #0f172a" : "none", outlineOffset: 2 }} />)}
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs font-bold text-gray-500">السُّمك
                  {[1, 2, 3].map(w => <button key={w} className="fg-btn" style={{ padding: "4px 10px", borderColor: ST.lineW === w ? "#0d9488" : undefined, color: ST.lineW === w ? "#0d9488" : undefined }} onClick={() => setStyle("lineW", w)}>{w === 1 ? "رفيع" : w === 2 ? "متوسط" : "عريض"}</button>)}
                </div>
                <div className="fg-lbl mt-3">┃ الخطوط العمودية</div>
                <div className="flex items-center gap-2">
                  <input type="color" value={ST.vline} onChange={e => setStyle("vline", e.target.value)} style={{ width: 38, height: 32, border: "none", background: "none" }} />
                  {["#e2e8f0", "#cbd5e1", "#94a3b8", "#475569"].map(c => <span key={c} onClick={() => setStyle("vline", c)} style={{ width: 22, height: 22, borderRadius: 6, background: c, cursor: "pointer", outline: ST.vline === c ? "2px solid #0f172a" : "none", outlineOffset: 2 }} />)}
                </div>
              </div>
              <div>
                <div className="fg-lbl">▦ خلفية الخلايا</div>
                <div className="flex gap-2 flex-wrap">
                  {[["tint", "بلون العمود"], ["zebra", "مخططة"], ["white", "بيضاء"]].map(([k, l]) => <button key={k} className="fg-btn" style={{ padding: "6px 12px", borderColor: ST.cells === k ? "#0d9488" : undefined, color: ST.cells === k ? "#0d9488" : undefined }} onClick={() => setStyle("cells", k)}>{l}</button>)}
                </div>
                {ST.cells === "tint" && <div className="mt-2 text-xs font-bold text-gray-500">درجة اللون <input type="range" min="4" max="40" value={ST.tint} onChange={e => setStyle("tint", +e.target.value)} style={{ verticalAlign: "middle", accentColor: "#0d9488" }} /></div>}
                {ST.cells === "zebra" && <div className="mt-2 flex items-center gap-2 text-xs font-bold text-gray-500">لون الصف المخطط <input type="color" value={ST.zebra} onChange={e => setStyle("zebra", e.target.value)} style={{ width: 38, height: 30, border: "none", background: "none" }} /></div>}
                <div className="fg-lbl mt-3">⬛ رأس المجموع</div>
                <input type="color" value={ST.head} onChange={e => setStyle("head", e.target.value)} style={{ width: 38, height: 32, border: "none", background: "none" }} />
              </div>
              <div>
                <div className="fg-lbl">🎨 ألوان المكوّنات والأعمدة</div>
                <div style={{ maxHeight: 190, overflow: "auto" }}>
                  {sheet.groups.map(g => (
                    <div key={g.id} className="mb-2">
                      <label className="flex items-center gap-2 font-black text-xs"><input type="color" value={g.color} onChange={e => setGroup(g.id, "color", e.target.value)} style={{ width: 30, height: 26, border: "none", background: "none" }} />{g.label}</label>
                      <div className="flex gap-1 flex-wrap pr-6">
                        {sheet.cols.filter(c => c.groupId === g.id).map(c => <label key={c.id} className="flex items-center gap-1 text-xs font-bold" style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "1px 6px 1px 2px" }}><input type="color" value={c.color} onChange={e => setCol(c.id, "color", e.target.value)} style={{ width: 22, height: 22, border: "none", background: "none" }} />{c.label}</label>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-2"><button className="fg-btn" style={{ padding: "5px 12px" }} onClick={() => update(s => ({ ...s, style: {} }))}>↺ الألوان الافتراضية</button></div>
          </div>
        )}

        {/* الجدول العرضي */}
        <div className="fg-wrap">
          <style>{`.fg-tbl td,.fg-tbl th{border-bottom:${ST.lineW}px solid ${ST.line}!important;border-left:1px solid ${ST.vline}!important}.fg-tbl thead th{border-bottom:${Math.max(ST.lineW, 1.5)}px solid ${ST.line}!important}`}</style>
          <table className="fg-tbl">
            <thead>
              <tr className="r1">
                <th rowSpan={anyMulti ? 3 : 2} className="stk1" style={{ width: 44, minWidth: 44 }}>م</th>
                <th rowSpan={anyMulti ? 3 : 2} className="stk2" style={{ minWidth: 175 }}>اسم الطالب</th>
                {sheet.groups.map(g => {
                  const gcols = sheet.cols.filter(c => c.groupId === g.id);
                  if (!gcols.length) return null;
                  const n = gcols.reduce((a, c) => a + spanOf(c), 0);
                  const sum = groupSum(g);
                  return (
                    <th key={g.id} colSpan={n} className="fg-grp" style={{ background: `linear-gradient(135deg, ${g.color}, ${g.color}cc)` }}>
                      <span className="gx">
                        <input value={g.label} onChange={e => setGroup(g.id, "label", e.target.value)} style={{ background: "transparent", border: "none", color: "#fff", fontFamily: "inherit", fontWeight: 900, fontSize: 13, outline: "none", width: Math.max(90, g.label.length * 8.5), textAlign: "center" }} />
                        <input type="number" min="0" value={g.max} title="درجة المكوّن" onChange={e => setGroup(g.id, "max", e.target.value === "" ? "" : +e.target.value)} style={{ width: 46, height: 24, borderRadius: 999, border: "1px solid rgba(255,255,255,.5)", background: "rgba(255,255,255,.22)", color: "#fff", textAlign: "center", fontFamily: "inherit", fontWeight: 900, fontSize: 12, outline: "none" }} />
                        {sum !== +g.max && <><span className="warn" title="مجموع درجات الأعمدة لا يطابق درجة المكوّن">⚠ {sum}/{g.max}</span><button className="addc" style={{ color: g.color, width: "auto", padding: "0 6px", fontSize: 11 }} title="توزيع درجة المكوّن بالتساوي على أعمدته" onClick={() => distribute(g.id)}>⚖ توزيع</button></>}
                        <button className="addc" style={{ color: g.color, width: "auto", padding: "0 7px", fontSize: 11.5 }} title="إضافة عمود رئيسي" onClick={() => addCol(g.id)}>＋ عمود</button>
                        <button className="addc" style={{ color: "#dc2626" }} title="حذف المكوّن بكل أعمدته" onClick={() => delGroup(g.id)}>🗑</button>
                      </span>
                    </th>
                  );
                })}
                <th rowSpan={anyMulti ? 3 : 2} className="fg-addcol" style={{ minWidth: 92 }}>
                  <button onClick={addColEnd} title="إضافة عمود جديد في آخر السجل">＋<span>إضافة عمود</span></button>
                  <select value="" onChange={e => { if (e.target.value) dupCol(e.target.value); }} title="تكرار عمود موجود">
                    <option value="">⧉ تكرار عمود…</option>
                    {orderedColsAll.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </th>
                <th rowSpan={anyMulti ? 3 : 2} style={{ minWidth: 80, background: ST.head, color: "#fff", fontWeight: 900 }}>المجموع<div style={{ fontSize: 11, opacity: .7 }}>من {maxTotal}</div></th>
                <th rowSpan={anyMulti ? 3 : 2} style={{ width: 34, background: ST.head }}></th>
              </tr>
              <tr className="r2">
                {orderedColsAll.map(c => {
                  const multi = nEntries(c) > 1;
                  return (
                  <th key={c.id} className="fg-ch" colSpan={spanOf(c)} rowSpan={!multi && anyMulti ? 2 : 1} style={{ background: c.color + "10" }}>
                    <button className="fg-xdel" title="حذف العمود" onClick={() => delCol(c.id)}>✕</button>
                    <div className="bar" style={{ background: c.color }} />
                    <input className="l" value={c.label} onChange={e => setCol(c.id, "label", e.target.value)} />
                    <div className="mx">
                      من <input type="number" min="0" value={c.max} onChange={e => setCol(c.id, "max", e.target.value === "" ? "" : +e.target.value)} />
                      <span style={{ marginRight: 4 }}>خانات</span>
                      <input type="number" min="1" max="10" value={nEntries(c)} title="عدد الخانات داخل العمود" onChange={e => setCol(c.id, "entries", Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))} style={{ width: 34 }} />
                    </div>
                    <div className="tools">
                      <button title="نقل يميناً" onClick={() => moveCol(c.id, -1)}>→</button>
                      <button title="اللون" onClick={() => setSwatch(swatch === c.id ? null : c.id)} style={{ background: c.color }}>&nbsp;</button>
                      <button title="نقل يساراً" onClick={() => moveCol(c.id, 1)}>←</button>
                      <button title={wOf(c) === 0.5 ? "تُحسب ÷٢ — اضغط لإلغاء القسمة" : "اضغط لاحتساب هذا العمود ÷٢"} onClick={() => setCol(c.id, "weight", wOf(c) === 0.5 ? 1 : 0.5)} style={{ width: "auto", padding: "0 4px", fontWeight: 900, background: wOf(c) === 0.5 ? c.color : "#f1f5f9", color: wOf(c) === 0.5 ? "#fff" : "#475569" }}>÷٢</button>
                      <button title="تكرار العمود (نسخة بنفس الإعدادات بجانبه)" onClick={() => dupCol(c.id)} style={{ fontWeight: 900 }}>⧉</button>
                    </div>
                    {wOf(c) === 0.5 && <div style={{ fontSize: 9.5, fontWeight: 800, color: c.color }}>يُحتسب {Math.round((+c.max || 0) / 2 * 100) / 100} في المجموع</div>}
                    {swatch === c.id && (
                      <div className="fg-sw" onMouseLeave={() => setSwatch(null)}>
                        {FG_PALETTE.map(p => <span key={p} style={{ background: p }} onClick={() => { setCol(c.id, "color", p); setSwatch(null); }} />)}
                        <input type="color" value={c.color} onChange={e => setCol(c.id, "color", e.target.value)} title="لون مخصص" style={{ width: 20, height: 20, border: "none", padding: 0, background: "none", gridColumn: "span 1" }} />
                      </div>
                    )}
                  </th>);
                })}
              </tr>
              {anyMulti && (
                <tr className="r3">
                  {orderedColsAll.filter(c => nEntries(c) > 1).flatMap(c =>
                    keysOf(c).map((k, i) => <th key={k} style={{ background: hexA(c.color, .1) }}>{i + 1}<span style={{ fontSize: 9, color: "#94a3b8", fontWeight: 700 }}> /{entryMax(c)}</span></th>)
                  )}
                </tr>
              )}
            </thead>
            <tbody>
              {sheet.students.map((st, ri) => {
                const r = rowCalc(st);
                let ci = -1;
                return (
                  <tr key={st.id}>
                    <td className="stk1" style={{ fontWeight: 900, color: "#94a3b8" }}>{ri + 1}</td>
                    <td className="stk2 fg-name"><input data-fg={`${ri}-n`} value={st.name} placeholder="اسم الطالب…" onChange={e => setName(st.id, e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); if (ri === sheet.students.length - 1) addBlank(1); setTimeout(() => document.querySelector(`[data-fg="${ri + 1}-n"]`)?.focus(), 30); } }} /></td>
                    {orderedColsAll.flatMap(c => {
                      const multi = nEntries(c) > 1;
                      const cells = keysOf(c).map(k => {
                        ci++; const idx = ci;
                        const v = st.scores?.[k] ?? ""; const n = num(v);
                        const lim = entryMax(c);
                        const bad = n != null && (n > lim || n < 0);
                        return (
                          <td key={k} className={`fg-cell ${multi ? "fg-sub" : ""} ${bad ? "bad" : ""}`} style={{ background: cellBg(c, ri, n != null), "--c": c.color }}>
                            <input data-fg={`${ri}-${idx}`} inputMode="decimal" value={v} onChange={e => setScore(st.id, k, e.target.value.replace(/[^\d.٠-٩]/g, ""))} onKeyDown={e => onKey(e, ri, idx)} title={bad ? `الحد الأعلى ${lim}` : ""} />
                          </td>
                        );
                      });
                      return cells;
                    })}
                    <td className="fg-addcol-td"></td>
                    <td className="fg-tot" style={{ color: "#0f172a" }}>{r.any ? r.t : ""}{r.any && !r.cond && <div style={{ fontSize: 9, fontWeight: 800, color: "#dc2626" }}>لم يحقق النسبة الشرطية</div>}</td>
                    <td><button className="fg-rowdel" title="حذف الطالب" onClick={() => { if (!st.name || window.confirm(`حذف ${st.name}؟`)) delStudent(st.id); }}>✕</button></td>
                  </tr>
                );
              })}
              {!sheet.students.length && <tr><td colSpan={orderedColsAll.reduce((a, c) => a + spanOf(c), 0) + 5} style={{ padding: 40, color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب — استورد من Excel أو الصق الأسماء</td></tr>}
            </tbody>
            <tfoot>
              <tr className="fg-foot">
                <td className="stk1"></td>
                <td className="stk2" style={{ textAlign: "right", paddingRight: 10 }}>📊 متوسط العمود</td>
                {orderedColsAll.flatMap(c => nEntries(c) > 1
                  ? keysOf(c).map(k => <td key={k} style={{ color: c.color, fontSize: 11 }}>{keyAvg(k)}</td>)
                  : [<td key={c.id} style={{ color: c.color }}>{colAvg(c)}</td>])}
                <td className="fg-addcol-td"></td>
                <td>{calcs.length ? (calcs.reduce((a, r) => a + r.t, 0) / calcs.length).toFixed(1) : "—"}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="p-3 flex items-center justify-between flex-wrap gap-2 text-xs font-bold text-gray-500">
          <span className="fg-addrows">
            <span>إضافة</span>
            <input type="number" min="1" max="60" value={rowsN} onChange={e => setRowsN(e.target.value)} />
            <span>صف</span>
            <button className="fg-btn pri" onClick={() => addBlank(rowsN)}>＋ إضافة صفوف في آخر السجل</button>
            <button className="fg-btn" onClick={delBlankRows} title="حذف الصفوف التي ليس فيها اسم ولا درجات">🧹 حذف الصفوف الفارغة</button>
          </span>
          <span>💡 Enter للانتقال للطالب التالي • الأسهم للتنقل • الخلية الحمراء تتجاوز الدرجة • يُحفظ تلقائياً</span>
        </div>
      </div>

      {/* نافذة: لصق الأسماء */}
      {modal === "paste" && (
        <div className="fg-modal" onClick={() => setModal(null)}><div onClick={e => e.stopPropagation()}>
          <h3 className="font-black text-lg mb-1">📋 لصق أسماء الطلاب</h3>
          <p className="text-xs text-gray-500 font-bold mb-3">اسم في كل سطر (يمكن النسخ من نور أو Excel مباشرة)</p>
          <textarea className="fg-inp" style={{ height: 260, padding: 12, lineHeight: 1.9 }} value={pasteText} onChange={e => setPasteText(e.target.value)} placeholder={"محمد عبدالله أحمد\nفهد سعد علي\n..."} />
          <div className="flex gap-2 mt-3 justify-end">
            <button className="fg-btn" onClick={() => setModal(null)}>إلغاء</button>
            <button className="fg-btn pri" onClick={() => { addStudents(pasteText.split(/\n/).map(l => l.replace(/^\s*\d+[\s.\-)]*/, "").split("\t").find(x => /[؀-ۿ]/.test(x)) || "")); setModal(null); }}>إضافة {pasteText.split(/\n/).filter(l => l.trim()).length} طالب</button>
          </div>
        </div></div>
      )}

      {/* نافذة: Excel */}
      {modal === "excel" && xl && (() => {
        const sh = xl.sheets.find(x => x.name === xl.sheet) || xl.sheets[0];
        const names = fgUniqueNames(sh.body, xl.col);
        const m = sh.meta || {};
        const hdrs = sh.headerRow || [];
        const match = m.levelNorm ? sheets.find(x => x.level === m.levelNorm && String(x.section) === String(m.section || "")) : null;
        const chip = (icon, label, val) => (
          <div style={{ flex: "1 1 130px", background: val ? "#f0fdfa" : "#f8fafc", border: `1px solid ${val ? "#99f6e4" : "#e2e8f0"}`, borderRadius: 14, padding: "8px 12px" }}>
            <div style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>{icon} {label}</div>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: val ? "#0f766e" : "#cbd5e1" }}>{val || "غير محدد"}</div>
          </div>
        );
        const opt = (value, title, sub) => (
          <label key={value} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 14, cursor: "pointer", border: `1.5px solid ${xl.target === value ? "#0d9488" : "#e2e8f0"}`, background: xl.target === value ? "#f0fdfa" : "#fff" }}>
            <input type="radio" checked={xl.target === value} onChange={() => setXl({ ...xl, target: value })} style={{ marginTop: 4, accentColor: "#0d9488" }} />
            <div><div style={{ fontWeight: 900, fontSize: 13 }}>{title}</div><div style={{ fontSize: 11, fontWeight: 700, color: "#64748b" }}>{sub}</div></div>
          </label>
        );
        return (
        <div className="fg-modal" onClick={() => setModal(null)}><div onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-black text-lg">📥 استيراد الطلاب</h3>
            <span className="fg-badge" style={{ background: names.length ? "#dcfce7" : "#fee2e2", color: names.length ? "#15803d" : "#b91c1c", fontSize: 12.5 }}>👨‍🎓 {names.length} طالب</span>
          </div>
          {sh.staff && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: 12, padding: "10px 12px", fontSize: 12.5, fontWeight: 800, marginBottom: 10, lineHeight: 1.8 }}>
              ⚠️ هذا الملف يبدو <u>تقرير حضور موظفين</u> وليس كشف طلاب. من نور صدّر «كشف بأسماء الطلاب» للفصل.
            </div>
          )}

          {/* ١) الفصل المكتشف */}
          <div className="fg-lbl">الفصل المكتشف من الملف</div>
          <div className="flex gap-2 flex-wrap mb-3">
            {chip("🎓", "الصف", m.levelNorm || m.level)}
            {chip("🚪", "الفصل", m.section)}
            {chip("🏫", "المدرسة", m.school)}
          </div>

          {/* ٢) الطلاب */}
          <div style={{ maxHeight: 210, overflow: "auto", border: "1px solid #e2e8f0", borderRadius: 14, marginBottom: 6 }}>
            {names.slice(0, 80).map((n, i) => <div key={i} style={{ padding: "6px 12px", borderBottom: "1px solid #f1f5f9", fontWeight: 700, fontSize: 13, background: i % 2 ? "#fafafa" : "#fff" }}><span style={{ color: "#94a3b8", marginLeft: 10, display: "inline-block", width: 20 }}>{i + 1}</span>{n}</div>)}
            {!names.length && <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800, fontSize: 13 }}>لم أجد أسماء — اضغط «تغيير عمود الأسماء» أدناه</div>}
          </div>
          <button onClick={() => setXl({ ...xl, adv: !xl.adv })} style={{ background: "none", border: "none", color: "#64748b", fontWeight: 800, fontSize: 11.5, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>{xl.adv ? "▲ إخفاء" : "⚙ تغيير عمود الأسماء"}</button>
          {xl.adv && (
            <div className="grid gap-2 mb-3" style={{ gridTemplateColumns: xl.sheets.length > 1 ? "1fr 1fr" : "1fr" }}>
              {xl.sheets.length > 1 && <select className="fg-inp" value={xl.sheet} onChange={e => { const n = xl.sheets.find(x => x.name === e.target.value); setXl({ ...xl, sheet: n.name, col: n.col }); }}>{xl.sheets.map(x => <option key={x.name} value={x.name}>📄 {x.name}</option>)}</select>}
              <select className="fg-inp" value={xl.col} onChange={e => setXl({ ...xl, col: +e.target.value })}>
                {(sh.used || []).map(i => { const ex = String((sh.body.find(r => String(r[i] ?? "").trim()) || [])[i] ?? "").slice(0, 24); return <option key={i} value={i}>{String(hdrs[i] ?? "").trim() || "بدون عنوان"} — {ex}</option>; })}
              </select>
            </div>
          )}

          {/* ٣) الوجهة */}
          <div className="fg-lbl">أين تُضاف الأسماء؟</div>
          <div className="grid gap-2 mb-3">
            {match && opt(match.id, `سجل ${match.level} / ${match.section} الموجود`, `${match.subject || "بدون مادة"} • ${match.students.filter(x => x.name.trim()).length} طالب حالياً — تُضاف الأسماء الجديدة فقط`)}
            {opt("current", "السجل المفتوح الآن", `${sheet.subject || "بدون مادة"} • ${sheet.level} / ${sheet.section}${m.levelNorm ? " ← يُحدَّث إلى " + m.levelNorm + " / " + (m.section || "") : ""}`)}
            {opt("new", "سجل جديد لهذا الفصل", `${m.levelNorm || sheet.level} / ${m.section || sheet.section} — بنفس المادة والأعمدة`)}
          </div>

          <div className="flex gap-2 justify-between items-center flex-wrap">
            <button className="fg-btn" onClick={downloadTemplate}>⬇ نموذج فارغ</button>
            <div className="flex gap-2">
              <button className="fg-btn" onClick={() => setModal(null)}>إلغاء</button>
              <button className="fg-btn grn" disabled={!names.length} style={{ opacity: names.length ? 1 : .5 }} onClick={() => {
                if (names.length > 70 && !window.confirm(`سيتم إضافة ${names.length} اسماً — عدد كبير لفصل واحد. متابعة؟`)) return;
                importTo(xl.target, names, m); setModal(null);
              }}>✔ استيراد {names.length} طالب</button>
            </div>
          </div>
        </div></div>
        );
      })()}

      {toast && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 300, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5, boxShadow: "0 14px 30px -10px rgba(0,0,0,.5)" }}>{toast}</div>}

      {/* نافذة: من فصول الموقع */}
      {modal === "classes" && (
        <div className="fg-modal" onClick={() => setModal(null)}><div onClick={e => e.stopPropagation()}>
          <h3 className="font-black text-lg mb-3">🏫 استيراد من فصول الموقع</h3>
          <div className="grid gap-2">
            {classList.map(c => { const n = (c.students || []).filter(s => s.name).length; return (
              <button key={c.id} className="fg-sheet" style={{ minWidth: 0 }} onClick={() => { addStudents((c.students || []).map(s => s.name)); setModal(null); }}>
                <b>{c.name || `${c.level} / ${c.section}`}</b><small>{n} طالب {c.teacher ? "• " + c.teacher : ""}</small>
              </button>); })}
          </div>
        </div></div>
      )}

      {/* نافذة: نموذج اللائحة */}
      {modal === "model" && (
        <div className="fg-modal" onClick={() => setModal(null)}><div onClick={e => e.stopPropagation()}>
          <h3 className="font-black text-lg mb-1">📐 نموذج توزيع الدرجات</h3>
          <p className="text-xs text-gray-500 font-bold mb-3">اختيار نموذج يبني الأعمدة تلقائياً حسب مكوناته (يمكنك بعدها الإضافة والحذف)</p>
          <div className="grid gap-2">
            {typeof GA_MODELS !== "undefined" && Object.entries(GA_MODELS).map(([k, m]) => (
              <button key={k} className={`fg-sheet ${sheet.model === k ? "on" : ""}`} style={{ minWidth: 0 }} onClick={() => applyModel(k)}>
                <b>{m.name} — تقويم {m.type}</b>
                <small>{Object.entries(m.parts).map(([p, v]) => `${p} (${v})`).join(" + ")}</small>
                <small style={{ display: "block", color: "#94a3b8" }}>الدور الثاني: {m.round2}</small>
              </button>
            ))}
          </div>
        </div></div>
      )}
    </div>
  );
}


function GalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title:"", description:"", imageBase64:"" });
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    DB.get("school-gallery", []).then(d => { setItems(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  const handleImage = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (!file.type.startsWith("image/")) { alert("صور فقط"); return; }
    if (file.size > 3 * 1024 * 1024) { alert("الحجم الأقصى 3 ميغابايت"); return; }
    const b64 = await readFileAsync(file, "dataurl");
    setForm(f => ({ ...f, imageBase64: b64 }));
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.imageBase64) { alert("أدخل العنوان والصورة"); return; }
    setSaving(true);
    const updated = [{ id: Date.now(), ...form, createdAt: new Date().toLocaleDateString("ar-SA") }, ...items];
    setItems(updated); await DB.set("school-gallery", updated);
    setForm({ title:"", description:"", imageBase64:"" });
    setShowAdd(false); setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("حذف هذه الصورة؟")) return;
    const updated = items.filter(i => i.id !== id);
    setItems(updated); await DB.set("school-gallery", updated);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="text-4xl animate-bounce">🖼</div></div>;

  return (
    <div className="space-y-5">
      {preview && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4" onClick={() => setPreview(null)}>
          <div className="max-w-2xl w-full bg-white rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <img src={preview.imageBase64} alt={preview.title} className="w-full max-h-96 object-contain bg-gray-100" />
            <div className="p-4">
              <h3 className="font-black text-gray-800">{preview.title}</h3>
              {preview.description && <p className="text-sm text-gray-500 mt-1">{preview.description}</p>}
              <p className="text-xs text-gray-400 mt-2">{preview.createdAt}</p>
            </div>
          </div>
        </div>
      )}

      <div className="page-header-bar" style={{background:"linear-gradient(135deg,#db2777,#7c3aed)"}}>
        <div className={cx.row}>
          <div>
            <h2 className="text-2xl font-black">🖼 معرض الأنشطة</h2>
            <p className="opacity-80 text-sm mt-1">أبرز الفعاليات والأنشطة المدرسية</p>
          </div>
          <button onClick={() => setShowAdd(!showAdd)} className="px-5 py-2.5 bg-white text-pink-700 font-black rounded-2xl hover:shadow-lg">
            {showAdd ? "إلغاء" : "+ إضافة صورة"}
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-pink-200 space-y-3">
          <h3 className="font-black text-pink-800">إضافة صورة للمعرض</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={cx.label}>العنوان *</label>
              <input value={form.title} onChange={e => setForm(f => ({...f,title:e.target.value}))}
                placeholder="مثال: بطولة كرة القدم الداخلية"
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none text-sm" />
            </div>
            <div>
              <label className={cx.label}>الوصف</label>
              <input value={form.description} onChange={e => setForm(f => ({...f,description:e.target.value}))}
                placeholder="وصف مختصر…"
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none text-sm" />
            </div>
          </div>
          <div className="border-2 border-dashed border-pink-200 rounded-xl p-6 text-center hover:border-pink-400 transition-all">
            {form.imageBase64 ? (
              <div className="relative inline-block">
                <img src={form.imageBase64} alt="preview" className="max-h-40 rounded-lg mx-auto" />
                <button onClick={() => setForm(f => ({...f,imageBase64:""}))} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs font-bold">✕</button>
              </div>
            ) : (
              <div>
                <div className="text-4xl mb-2">🖼</div>
                <button onClick={() => fileRef.current?.click()} className="px-4 py-2 bg-pink-600 text-white text-sm font-bold rounded-xl hover:bg-pink-700">
                  اختر صورة
                </button>
                <p className="text-xs text-gray-400 mt-2">JPG, PNG, WEBP — الحجم الأقصى 3 ميغابايت</p>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </div>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-pink-600 text-white font-black rounded-xl hover:bg-pink-700 disabled:opacity-50">
            {saving ? "حفظ…" : "💾 إضافة للمعرض"}
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <div className="text-5xl mb-3">🖼</div>
          <p className="font-black text-gray-600">المعرض فارغ</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-all cursor-pointer" onClick={() => setPreview(item)}>
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <img src={item.imageBase64} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <button onClick={e => { e.stopPropagation(); handleDelete(item.id); }}
                  className="absolute top-2 left-2 w-7 h-7 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  ✕
                </button>
              </div>
              <div className="p-3">
                <p className="font-black text-gray-800 text-sm line-clamp-1">{item.title}</p>
                {item.description && <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{item.description}</p>}
                <p className="text-xs text-gray-300 mt-1">{item.createdAt}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


function gaGradeLabel(p){ 
  if(p>=90) return{l:"ممتاز",    c:"#10b981",bg:"#dcfce7"};
  if(p>=80) return{l:"جيد جداً", c:"#3b82f6",bg:"#dbeafe"};
  if(p>=70) return{l:"جيد",      c:"#f59e0b",bg:"#fef3c7"};
  if(p>=60) return{l:"مقبول",    c:"#f97316",bg:"#ffedd5"};
  if(p>=50) return{l:"ضعيف",     c:"#ef4444",bg:"#fee2e2"};
  return          {l:"دون المستوى",c:"#991b1b",bg:"#fce7f3"};
}

function GradeAnalysisPage() {
  const [stage,   setStage]   = useState("متوسط");
  const [sem,     setSem]     = useState("الكل");
  const [tab,     setTab]     = useState("excel"); // default
  const [students,setStudents]= useState([]);
  const [showForm,setShowForm]= useState(false);
  const [editId,  setEditId]  = useState(null);
  const [form,    setForm]    = useState({name:"",sem:"الفصل الأول",grades:{}});

  const subjMap  = GA_SUBJECTS[stage] || {};
  const subjNames= Object.keys(subjMap);

  const [xlsxMsg, setXlsxMsg] = useState("");
  const [xlsxLoading, setXlsxLoading] = useState(false);
  const xlsxRef = useRef(null);

  const handleXlsxImport = async (file) => {
    if (!file) return;
    setXlsxLoading(true); setXlsxMsg("");
    try {
      const XLSX = await loadXLSX();
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, {type:"array"});
      const newStudents = [];

      // خريطة المواد الإنجليزية → العربية (نموذج وزارة التعليم)
      const EN_TO_AR = {
        "math": "الرياضيات",
        "science": "العلوم",
        "english": "اللغة الإنجليزية",
        "arabic": "اللغة العربية",
        "quran": "القرآن الكريم والدراسات الإسلامية",
        "islamic": "القرآن الكريم والدراسات الإسلامية",
        "social": "الدراسات الاجتماعية",
        "digital": "المهارات الرقمية",
        "art": "التربية الفنية",
        "physical": "التربية البدنية والدفاع عن النفس",
        "1mh": "المهارات الحياتية والأسرية",
        "life": "المهارات الحياتية والأسرية",
        "critical": "التفكير الناقد",
      };

      // كل ورقة = طالب واحد (نموذج وزارة التعليم السعودية)
      for (const sheetName of wb.SheetNames) {
        const ws = wb.Sheets[sheetName];
        // قراءة الخلايا بالمؤشر (row, col) مباشرة لتجاوز مشكلة الدمج
        const ref = ws["!ref"];
        if (!ref) continue;
        const range = XLSX.utils.decode_range(ref);
        const getCell = (r, c) => {
          const addr = XLSX.utils.encode_cell({r, c});
          const cell = ws[addr];
          return cell ? cell.v : null;
        };

        // اسم الطالب: صف 28 (index 27)، عمود 35 (index 34)
        let studentName = "";
        for (let c = 0; c <= 44; c++) {
          const v = String(getCell(27, c) || "");
          if (v.includes("اسم الطالب:")) {
            studentName = v.replace("اسم الطالب:","").replace(/[:‏]/g,"").trim();
            break;
          }
        }
        if (!studentName || studentName.length < 2) continue;

        // رقم الهوية: صف 29 (index 28)
        let nationalId = "";
        for (let c = 0; c <= 44; c++) {
          const prev = String(getCell(28, c) || "");
          if (prev.includes("Identity") || prev.includes("رقم")) {
            nationalId = String(getCell(28, c+1) || getCell(28, c+2) || "");
            break;
          }
        }

        // الفصل الدراسي: صف 15 (index 14)
        let sem = "الفصل الأول";
        for (let c = 0; c <= 44; c++) {
          const v = String(getCell(14, c) || "");
          if (v.includes("الثاني") && v.includes("فصل")) { sem = "الفصل الثاني"; break; }
          if (v.includes("الأول") && v.includes("فصل")) { sem = "الفصل الأول"; break; }
        }

        // المعدل العام والتقدير: صفوف 49-50 (index 48-49)
        let gpa = "";
        let generalGrade = "";
        for (let c = 0; c <= 44; c++) {
          const r49 = getCell(48, c);
          if (r49 && String(r49).includes("%")) { gpa = String(r49).replace("%","").trim(); }
          const r50 = getCell(49, c);
          if (r50 && ["ممتاز","جيد جداً","جيد","مقبول","ضعيف"].includes(String(r50).trim())) {
            generalGrade = String(r50).trim();
          }
        }

        // درجات المواد: صفوف 35-47 (index 34-46)
        // الأعمدة الفعلية: 18=اسم إنجليزي، 24=تقدير، 28=موزونة، 34=مجموع/100، 38=نهائي، 40=أدوات
        const grades = {};
        const m_subj = GA_SUBJECTS[stage] || {};
        const subjectRows = [];

        for (let r = 34; r <= 47; r++) {
          const engName = String(getCell(r, 17) || "").toLowerCase().trim();
          const gradeAr = String(getCell(r, 23) || "").trim();
          const weighted = Number(getCell(r, 27)) || 0;
          const total100 = Number(getCell(r, 33)) || 0;
          const finalExam = Number(getCell(r, 37)) || 0;
          const evalTools = Number(getCell(r, 39)) || 0;
          const shortTests = Number(getCell(r, 41)) || 0;

          if (!engName || total100 === 0) continue;

          // تطابق الاسم الإنجليزي مع المواد
          let matchedSubj = null;
          const engLower = engName.toLowerCase();

          // أولاً: مطابقة مباشرة
          for (const [key, arSubj] of Object.entries(EN_TO_AR)) {
            if (engLower.includes(key)) {
              // تحقق أنها في قائمة مواد المرحلة المختارة
              for (const subj of Object.keys(m_subj)) {
                if (subj === arSubj || subj.includes(arSubj.substring(0,4))) {
                  matchedSubj = subj; break;
                }
              }
              if (matchedSubj) break;
            }
          }

          if (!matchedSubj) continue;

          const m = GA_MODELS[m_subj[matchedSubj]] || GA_MODELS["4"];
          const cw = Math.min(Math.max(0, total100 - finalExam), m.cw);
          const feScore = Math.min(Math.max(0, finalExam), m.fe);

          grades[matchedSubj] = {
            cw: m.fe > 0 ? cw : Math.min(total100, m.cw),
            fe: m.fe > 0 ? feScore : 0,
            total: total100,
            finalExam,
            evalTools,
            shortTests,
            weighted,
            gradeAr,
          };

          subjectRows.push({
            subj: matchedSubj,
            engName,
            gradeAr,
            total: total100,
            finalExam,
            evalTools,
            shortTests,
            weighted,
          });
        }

        if (Object.keys(grades).length === 0) continue;

        newStudents.push({
          id: Date.now() + Math.random()*1e5,
          name: studentName,
          nationalId,
          sem,
          stage,
          grades,
          gpa,
          generalGrade,
          subjectRows,
        });
      }

      if (newStudents.length === 0) {
        setXlsxMsg("⚠️ لم يُعثر على بيانات. تأكد أن الملف بنموذج وزارة التعليم (كل ورقة = طالب)");
        setXlsxLoading(false); return;
      }

      setStudents(p=>[...p.filter(s=>s.stage!==stage), ...newStudents]);
      setXlsxMsg(`✅ تم استيراد ${newStudents.length} طالب بكامل بياناتهم!`);
      setTimeout(()=>setTab("general"),1500);
    } catch(e) { setXlsxMsg("❌ خطأ: "+e.message); }
    setXlsxLoading(false);
  };

  const getModel = (sub) => GA_MODELS[subjMap[sub]] || GA_MODELS["4"];
  const subTotal = (sc) => { if (!sc) return 0; if (sc.total !== undefined && sc.total > 0) return Math.round(sc.total*100)/100; return Math.min((sc.cw||0)+(sc.fe||0),100); };
  const stuAvg   = (s)  => { if (s.gpa && parseFloat(s.gpa)>0) return Math.round(parseFloat(s.gpa)*100)/100; const sc=subjNames.filter(n=>subTotal(s.grades?.[n])>0).map(n=>subTotal(s.grades?.[n])); return sc.length ? Math.round(sc.reduce((a,b)=>a+b,0)/sc.length*100)/100 : 0; };
  const filtered = students.filter(s=>s.stage===stage&&(sem==="الكل"||s.sem===sem));

  // ألوان التقديرات الاحترافية
  const GRADE_PALETTE = {
    "ممتاز":     {bg:"#16a34a",light:"#dcfce7",text:"#14532d",border:"#22c55e"},
    "جيد جداً":  {bg:"#2563eb",light:"#dbeafe",text:"#1e3a8a",border:"#3b82f6"},
    "جيد":       {bg:"#d97706",light:"#fef3c7",text:"#78350f",border:"#f59e0b"},
    "مقبول":     {bg:"#ea580c",light:"#ffedd5",text:"#7c2d12",border:"#f97316"},
    "ضعيف":      {bg:"#dc2626",light:"#fee2e2",text:"#7f1d1d",border:"#ef4444"},
    "دون المستوى":{bg:"#7c3aed",light:"#ede9fe",text:"#3b0764",border:"#8b5cf6"},
  };
  const GRADE_ORDER = ["ممتاز","جيد جداً","جيد","مقبول","ضعيف","دون المستوى"];

  // رسم أعمدة احترافي
  const GradeBarChart = ({data, height=160, showLabels=true}) => {
    const max = Math.max(...data.map(d=>d.value), 1);
    return (
      <div style={{display:"flex",alignItems:"flex-end",gap:6,height,padding:"0 4px"}}>
        {data.map((d,i)=>{
          const p = GRADE_PALETTE[d.label]||{bg:"#6b7280",light:"#f3f4f6",text:"#374151"};
          const h = Math.max(d.value/max*100, d.value>0?8:2);
          return (
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
              {showLabels && d.value>0 && <div style={{fontSize:10,fontWeight:700,color:p.bg}}>{d.value}</div>}
              <div style={{width:"100%",borderRadius:"6px 6px 0 0",background:p.bg,height:h+"%",minHeight:d.value?4:1,transition:"height .5s ease",opacity:d.value?1:.25}}/>
              <div style={{fontSize:9,color:p.text,textAlign:"center",fontWeight:600,maxWidth:40,lineHeight:1.1}}>
                {d.label.substring(0,4)}
              </div>
              {d.pct!==undefined && <div style={{fontSize:9,color:"#6b7280"}}>{d.pct}%</div>}
            </div>
          );
        })}
      </div>
    );
  };

  // رسم دائري تقدمي
  const CircleProgress = ({value,max=100,color,size=80,label,sublabel}) => {
    const r = (size/2)-8;
    const circ = 2*Math.PI*r;
    const dash = Math.min(value/max,1)*circ;
    return (
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
        <div style={{position:"relative",width:size,height:size}}>
          <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
            <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f3f4f6" strokeWidth={size/12}/>
            <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={size/12}
              strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"/>
          </svg>
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontSize:size/5,fontWeight:900,color,lineHeight:1}}>{value}</span>
            {sublabel && <span style={{fontSize:8,color:"#6b7280",lineHeight:1}}>{sublabel}</span>}
          </div>
        </div>
        {label && <div style={{fontSize:11,fontWeight:600,color:"#374151",textAlign:"center"}}>{label}</div>}
      </div>
    );
  };

  const analytics = React.useMemo(()=>{
    if (!filtered.length) return null;
    const ss = {};
    subjNames.forEach(sub=>{ ss[sub]={scores:[],gradeCount:{"ممتاز":0,"جيد جداً":0,"جيد":0,"مقبول":0,"ضعيف":0,"دون المستوى":0},pass:0,fail:0}; });
    
    const ranked = filtered.map(s=>{
      // استخدام GPA من الإكسل مباشرة
      const avg = stuAvg(s);
      let total=0; let cnt=0;
      subjNames.forEach(sub=>{
        const sc = s.grades?.[sub];
        const v  = subTotal(sc);
        if(v>0){
          ss[sub].scores.push(v);
          total+=v; cnt++;
          // استخدام تقدير الإكسل مباشرة
          const grKey = sc?.gradeAr || gaGradeLabel(v).l;
          if(grKey in ss[sub].gradeCount) ss[sub].gradeCount[grKey]++;
          v>=60?ss[sub].pass++:ss[sub].fail++;
        }
      });
      return{...s,avg,total:Math.round(total*100)/100};
    }).sort((a,b)=>b.avg-a.avg);

    subjNames.forEach(sub=>{
      const sc=ss[sub].scores;
      if(!sc.length) return;
      const m=sc.reduce((a,b)=>a+b,0)/sc.length;
      ss[sub].avg=Math.round(m*100)/100;
      ss[sub].max=Math.max(...sc);
      ss[sub].min=Math.min(...sc);
      ss[sub].sd =Math.round(Math.sqrt(sc.reduce((a,b)=>a+Math.pow(b-m,2),0)/sc.length)*100)/100;
      ss[sub].pr =Math.round(ss[sub].pass/sc.length*100);
    });
    
    const avgs=ranked.map(s=>s.avg);
    const oa=Math.round(avgs.reduce((a,b)=>a+b,0)/avgs.length*100)/100;
    const passed=avgs.filter(a=>a>=60).length;
    const grades={};
    ranked.forEach(s=>{ const g=(s.generalGrade||gaGradeLabel(s.avg).l); grades[g]=(grades[g]||0)+1; });
    const best=subjNames.length?subjNames.reduce((a,b)=>(ss[a]?.avg||0)>(ss[b]?.avg||0)?a:b,""):"-";
    const worst=subjNames.length?subjNames.reduce((a,b)=>(ss[a]?.avg||100)<(ss[b]?.avg||100)?a:b,""):"-";
    return{ranked,ss,oa,mx:Math.max(...avgs),mn:Math.min(...avgs),passed,failed:avgs.length-passed,passRate:Math.round(passed/avgs.length*100),total:avgs.length,grades,best,worst};
  },[filtered.length, stage, sem, JSON.stringify(students)]);

  // رسم الأعمدة المبسط بدون Chart.js
  const BarChart = ({data,max=100,colors})=>(
    <div className="flex items-end gap-1 h-40 overflow-x-auto pb-1">
      {data.map((d,i)=>{
        const h=max>0?Math.round(d.value/max*100):0;
        return(
          <div key={i} className="flex flex-col items-center flex-shrink-0" style={{minWidth:28}}>
            <div className="text-xs font-black mb-1" style={{color:colors?colors[i%colors.length]:GA_CC[i%GA_CC.length],fontSize:9}}>{d.value}</div>
            <div className="rounded-t-lg w-full transition-all" style={{height:h+"%",minHeight:2,background:colors?colors[i%colors.length]:GA_CC[i%GA_CC.length],width:24}}/>
            <div className="text-center mt-1 text-gray-400" style={{fontSize:8,maxWidth:28,lineHeight:1.1,wordBreak:"break-word"}}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );

  const RadarChart = ({data})=>{
    const n=data.length; if(n<3) return null;
    const cx=100,cy=100,r=75;
    const pts=data.map((d,i)=>{
      const a=(i/n)*2*Math.PI-Math.PI/2;
      const v=d.value/100*r;
      return{x:cx+Math.cos(a)*v,y:cy+Math.sin(a)*v,lx:cx+Math.cos(a)*(r+18),ly:cy+Math.sin(a)*(r+18),label:d.label,value:d.value};
    });
    const axes=data.map((_,i)=>{ const a=(i/n)*2*Math.PI-Math.PI/2; return{x1:cx,y1:cy,x2:cx+Math.cos(a)*r,y2:cy+Math.sin(a)*r}; });
    const poly=pts.map(p=>`${p.x},${p.y}`).join(" ");
    const rings=[25,50,75,100].map(pct=>data.map((_,i)=>{ const a=(i/n)*2*Math.PI-Math.PI/2,rv=pct/100*r; return`${cx+Math.cos(a)*rv},${cy+Math.sin(a)*rv}`; }).join(" "));
    return(
      <svg viewBox="0 0 200 200" className="w-full" style={{maxHeight:220}}>
        {rings.map((p,i)=><polygon key={i} points={p} fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>)}
        {axes.map((a,i)=><line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="#e5e7eb" strokeWidth="0.5"/>)}
        <polygon points={poly} fill="#6366f125" stroke="#6366f1" strokeWidth="1.5"/>
        {pts.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3" fill="#6366f1"/>)}
        {pts.map((p,i)=><text key={i} x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" fontSize="6" fill="#64748b">{p.label.substring(0,6)}</text>)}
      </svg>
    );
  };

  const loadDemo = ()=>{
    const names=["أحمد محمد","فاطمة علي","خالد سعد","نورة أحمد","عبدالله يوسف","مريم خالد","سلطان فهد","ريم سعود","يزيد عمر","ليلى حسن","عمر إبراهيم","سارة ناصر","فيصل عبدالرحمن","هند سالم","راكان ماجد"];
    const news=[];
    ["الفصل الأول","الفصل الثاني"].forEach(s=>{
      names.forEach(nm=>{
        const grades={};
        subjNames.forEach(sub=>{ const m=getModel(sub); grades[sub]={cw:Math.round(m.cw*(0.4+Math.random()*0.6)),fe:m.fe>0?Math.round(m.fe*(0.3+Math.random()*0.7)):0}; });
        news.push({id:Date.now()+Math.random()*1e5,name:nm,sem:s,stage,grades});
      });
    });
    setStudents(p=>[...p.filter(s=>s.stage!==stage),...news]);
    setTab("dashboard");
  };

  const saveStudent = ()=>{
    if(!form.name.trim()){alert("أدخل اسم الطالب");return;}
    if(editId){ setStudents(p=>p.map(s=>s.id===editId?{...s,...form,stage}:s)); setEditId(null); }
    else { setStudents(p=>[...p,{id:Date.now(),stage,...form}]); }
    setForm({name:"",sem:"الفصل الأول",grades:{}}); setShowForm(false);
  };

  const printReport = ()=>{
    if(!analytics) return;
    const r=analytics;
    const COLORS={"ممتاز":"#16a34a","جيد جداً":"#2563eb","جيد":"#d97706","مقبول":"#ea580c","ضعيف":"#dc2626","دون المستوى":"#7c3aed"};
    const BG={"ممتاز":"#dcfce7","جيد جداً":"#dbeafe","جيد":"#fef3c7","مقبول":"#ffedd5","ضعيف":"#fee2e2","دون المستوى":"#ede9fe"};
    const rows=r.ranked.map((s,i)=>{
      const g=gaGradeLabel(s.avg);
      return `<tr style="background:${i%2===0?"#fff":"#f9fafb"}"><td style="font-weight:700;color:#64748b">${i+1}</td><td style="font-weight:700">${s.name}</td><td>${s.sem}</td>${subjNames.map(sub=>`<td style="text-align:center;font-weight:600">${subTotal(s.grades?.[sub])}</td>`).join("")}<td style="font-weight:800;color:#6366f1">${s.avg}%</td><td><span style="background:${g.bg};color:${g.c};padding:2px 8px;border-radius:12px;font-weight:700;font-size:11px">${g.l}</span></td></tr>`;
    }).join("");
    const subRows=subjNames.map((sub,i)=>{ const s=r.ss[sub]; const m=getModel(sub); const g=gaGradeLabel(s.avg); return `<tr style="background:${i%2===0?"#fff":"#f9fafb"}"><td style="font-weight:700">${sub}</td><td><span style="background:#ede9fe;color:#6d28d9;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700">${m.name}</span></td><td style="text-align:center;color:${m.type==="ختامي"?"#f59e0b":"#10b981"};font-weight:700">${m.type}</td><td style="text-align:center;font-weight:700;color:#3b82f6">${s.avg}%</td><td style="text-align:center;color:#10b981;font-weight:600">${s.max}</td><td style="text-align:center;color:#ef4444;font-weight:600">${s.min}</td><td style="text-align:center">${s.pr}%</td><td><span style="background:${g.bg};color:${g.c};padding:2px 8px;border-radius:12px;font-weight:700;font-size:11px">${g.l}</span></td></tr>`; }).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">
    <title>تقرير تحليل الدرجات — ${stage} — ${sem}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    <style>
      *{margin:0;padding:0;box-sizing:border-box}
      body{font-family:'Cairo',sans-serif;direction:rtl;color:#1e293b;background:#fff;padding:20px;font-size:12px}
      .hd{background:linear-gradient(135deg,#0f172a,#1e3a5f);color:white;padding:20px 24px;border-radius:14px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center}
      .hd h1{font-size:18px;font-weight:900;margin-bottom:4px}.hd p{opacity:.7;font-size:12px}
      .kpi{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px}
      .kc{border-radius:12px;padding:12px;text-align:center;border:1px solid #e2e8f0}
      .kv{font-size:20px;font-weight:900;margin-bottom:2px}.kl{font-size:10px;color:#64748b;font-weight:600}
      h3{font-size:13px;font-weight:900;margin:16px 0 8px;color:#1e3a5f;border-right:4px solid #6366f1;padding-right:10px}
      table{width:100%;border-collapse:collapse;margin-bottom:14px;font-size:11px}
      th{background:#1e3a5f;color:#e2e8f0;padding:8px 6px;text-align:right;font-weight:700;font-size:10px}
      td{padding:6px;border-bottom:1px solid #f0f4f8}
      tr:nth-child(even){background:#f9fafb}
      .badge{padding:2px 8px;border-radius:20px;font-weight:700;font-size:10px}
      .medal-row-0{background:#fef9c3!important}.medal-row-1{background:#f0fdf4!important}.medal-row-2{background:#fff7ed!important}
      .footer{text-align:center;margin-top:16px;font-size:10px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:10px}
      .rec-box{background:#eff6ff;border-radius:10px;padding:14px;margin-bottom:14px;border:1px solid #bfdbfe}
      .rec-box h4{color:#1e40af;font-size:12px;font-weight:900;margin-bottom:8px}
      .rec-box p{font-size:11px;line-height:2;color:#1e3a8a}
      @media print{
        @page{size:A4 landscape;margin:1cm}
        body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      }
    </style></head><body>
    <div class="hd">
      <div>
        <h1>📊 تقرير تحليل نتائج الطلاب</h1>
        <p>${SP.name} — المرحلة: ${stage} | الفصل: ${sem} | ${r.total} طالب</p>
        <p>تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")} — دليل وزارة التعليم ١٤٤٧/١٤٤٨ هـ</p>
      </div>
    </div>
    <div class="kpi">
      <div class="kc" style="background:#ede9fe"><div class="kv" style="color:#6366f1">${r.oa}%</div><div class="kl">المعدل العام</div></div>
      <div class="kc" style="background:#dcfce7"><div class="kv" style="color:#16a34a">${r.passRate}%</div><div class="kl">نسبة النجاح</div></div>
      <div class="kc" style="background:#dcfce7"><div class="kv" style="color:#16a34a">${r.passed}</div><div class="kl">ناجح</div></div>
      <div class="kc" style="background:#fee2e2"><div class="kv" style="color:#dc2626">${r.failed}</div><div class="kl">دور ثانٍ</div></div>
      <div class="kc" style="background:#e0f2fe"><div class="kv" style="color:#0369a1">${r.total}</div><div class="kl">إجمالي الطلاب</div></div>
    </div>
    <h3>📚 تحليل المواد الدراسية</h3>
    <table>
      <thead><tr><th>المادة</th><th>النموذج</th><th>العدد</th>
        <th style="color:#fca5a5">ضعيف</th><th style="color:#fca5a5">%</th>
        <th style="color:#fdba74">مقبول</th><th style="color:#fdba74">%</th>
        <th style="color:#fde047">جيد</th><th style="color:#fde047">%</th>
        <th style="color:#93c5fd">جيد جداً</th><th style="color:#93c5fd">%</th>
        <th style="color:#86efac">ممتاز</th><th style="color:#86efac">%</th>
        <th style="color:#a5b4fc">المتوسط</th>
      </tr></thead>
      <tbody>${subRows}</tbody>
    </table>
    <h3>👨‍🎓 ترتيب الطلاب</h3>
    <table>
      <thead><tr><th>الترتيب</th><th>الاسم</th>
        ${subjNames.map(s=>`<th style="font-size:9px">${s.substring(0,6)}</th>`).join("")}
        <th style="color:#a5b4fc">المعدل</th><th>التقدير</th>
        <th style="color:#86efac">ممتاز</th><th style="color:#93c5fd">جيد جداً</th>
        <th style="color:#fde047">جيد</th><th style="color:#fdba74">مقبول</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="rec-box">
      <h4>💡 التوصيات التربوية</h4>
      <p>• المادة الأضعف: <strong>${r.worst}</strong> (${r.ss[r.worst]?.avg}%) — تحتاج خطة دعم وتقوية</p>
      <p>${r.failed>0?`• يوجد <strong>${r.failed}</strong> طالب يحتاج اختبار الدور الثاني — يحتفظ بـ40 ويُختبر من 60`:"• جميع الطلاب ناجحون — نتيجة مشرفة 🎉"}</p>
      <p>• نسبة النجاح ${r.passRate}% — ${r.passRate>=90?"ممتازة وتستحق التكريم 🎉":r.passRate>=70?"جيدة وتستحق التعزيز":"تحتاج خطة تحسين عاجلة"}</p>
      <p>• أقوى مادة: <strong>${r.best}</strong> (${r.ss[r.best]?.avg}%) — نموذج يُحتذى به</p>
    </div>
    <div class="footer">${SP.name} — نظام تحليل الدرجات الإلكتروني © ١٤٤٧ هـ</div>
    <script>window.onload=()=>window.print()</script>
    </body></html>`);
  };

  const TABS=[
    {id:"excel",      l:"📤 استيراد"},
    {id:"general",    l:"📊 الإحصائي العام"},
    {id:"subjects",   l:"📚 تحليل المواد"},
    {id:"classes",    l:"🏫 تحليل الفصول"},
    {id:"studata",    l:"📋 بيانات الطلاب"},
    {id:"ranking",    l:"🏆 ترتيب الأوائل"},
    {id:"exam",       l:"📝 تحليل الاختبار"},
    {id:"comparison", l:"🔄 مقارنة الفترات"},
    {id:"report",     l:"📄 التقرير الكامل"},
  ];

  return (
    <div dir="rtl" className="space-y-4">
      {/* رأس الصفحة */}
      <div className="rounded-b-2xl overflow-hidden shadow-xl" style={{background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 50%,#6366f1 100%)"}}>
        <div className="p-6 text-white">
          <h2 className="text-2xl font-black mb-1">📊 تحليل درجات الطلاب</h2>
          <p className="opacity-80 text-sm">دليل توزيع الدرجات — وزارة التعليم السعودية ١٤٤٧ هـ</p>
        </div>
      </div>

      {/* فلاتر */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap gap-3 items-end">
        <div><label className={cx.label}>المرحلة</label>
          <select value={stage} onChange={e=>{setStage(e.target.value);setTab("dashboard");setStudents(p=>p.filter(s=>s.stage!==e.target.value));}} className={cx.input} style={{fontFamily:"inherit"}}>
            {["ابتدائي","متوسط","ثانوي"].map(s=><option key={s} value={s}>{s}</option>)}
          </select></div>
        <div><label className={cx.label}>الفصل</label>
          <select value={sem} onChange={e=>setSem(e.target.value)} className={cx.input} style={{fontFamily:"inherit"}}>
            {["الفصل الأول","الفصل الثاني","الكل"].map(s=><option key={s} value={s}>{s}</option>)}
          </select></div>
        <div className="flex gap-2 mr-auto">
          <button onClick={loadDemo} className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black">🔄 بيانات تجريبية</button>
          <button onClick={printReport} disabled={!analytics} className="px-4 py-2 rounded-xl text-white text-xs font-black disabled:opacity-40" style={{background:"linear-gradient(135deg,#0f172a,#6366f1)"}}>🖨️ طباعة التقرير</button>
        </div>
      </div>

      {/* تبويبات */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)}
            className={"flex-shrink-0 px-3 py-2 rounded-xl text-xs font-black transition-all "+
              (tab===t.id?"bg-indigo-600 text-white shadow":"text-gray-500 hover:bg-gray-50")}>
            {t.l}
          </button>
        ))}
      </div>

      {/* - لوحة القيادة - */}
      {/* - استيراد إكسل - */}
      {tab==="excel" && (
        <div className="space-y-4">
          {/* إرشادات */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
            <h3 className="font-black text-gray-800 text-sm">📤 استيراد درجات الفصل من ملف Excel</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-2 text-xs text-blue-800 leading-relaxed">
              <div className="font-black mb-2">📋 كيف يجب أن يكون ملف الإكسل:</div>
              <div>• <strong>الصف الأول:</strong> رؤوس الأعمدة (اسم الطالب، الفصل، درجات المواد)</div>
              <div>• عمود <strong>اسم الطالب</strong> أو <strong>Name</strong> — يحتوي أسماء الطلاب</div>
              <div>• أعمدة المواد — يمكن أن تكون درجة إجمالية أو (أعمال سنة + اختبار نهائي)</div>
              <div>• النظام يتعرف على المواد تلقائياً إذا ذُكر اسمها في رأس العمود</div>
            </div>
            
            {/* نموذج الملف */}
            <div className="overflow-x-auto">
              <div className="text-xs font-black text-gray-500 mb-2">مثال لشكل الملف المطلوب:</div>
              <table className="text-xs border-collapse min-w-full">
                <thead><tr className="bg-teal-600 text-white">
                  <th className="border border-teal-500 px-3 py-2">اسم الطالب</th>
                  <th className="border border-teal-500 px-3 py-2">الفصل</th>
                  {Object.keys(GA_SUBJECTS[stage]||{}).slice(0,4).map(s=>(
                    <th key={s} className="border border-teal-500 px-3 py-2">{s.substring(0,6)} إجمالي</th>
                  ))}
                </tr></thead>
                <tbody>
                  {["أحمد محمد","فاطمة علي","خالد سعد"].map((n,i)=>(
                    <tr key={i} className={i%2===0?"bg-white":"bg-gray-50"}>
                      <td className="border border-gray-200 px-3 py-1.5">{n}</td>
                      <td className="border border-gray-200 px-3 py-1.5">الفصل الأول</td>
                      {Object.keys(GA_SUBJECTS[stage]||{}).slice(0,4).map(s=>(
                        <td key={s} className="border border-gray-200 px-3 py-1.5 text-center">{70+Math.floor(Math.random()*30)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* رفع الملف */}
            <div className="border-2 border-dashed border-indigo-300 rounded-2xl p-8 text-center bg-indigo-50 hover:bg-indigo-100 transition-all cursor-pointer"
              onClick={()=>xlsxRef.current?.click()}>
              <div className="text-4xl mb-2">📁</div>
              <div className="font-black text-indigo-700 mb-1">اضغط لرفع ملف Excel</div>
              <div className="text-xs text-indigo-500">.xlsx أو .xls</div>
              <input ref={xlsxRef} type="file" accept=".xlsx,.xls" className="hidden"
                onChange={e=>handleXlsxImport(e.target.files?.[0])}/>
            </div>

            {xlsxLoading && (
              <div className="flex items-center justify-center gap-3 py-4">
                <div className="animate-spin text-2xl">⏳</div>
                <span className="font-bold text-gray-600">جاري معالجة الملف...</span>
              </div>
            )}
            {xlsxMsg && (
              <div className={"rounded-2xl p-4 text-sm font-bold text-center "+(xlsxMsg.startsWith("✅")?"bg-green-50 text-green-700 border border-green-200":"bg-red-50 text-red-700 border border-red-200")}>
                {xlsxMsg}
              </div>
            )}
          </div>

          {/* مواد المرحلة */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-gray-800 mb-3 text-sm">📚 مواد {stage} التي سيتم تحليلها ({Object.keys(GA_SUBJECTS[stage]||{}).length} مادة)</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(GA_SUBJECTS[stage]||{}).map(([subj,mid])=>{
                const m = GA_MODELS[mid];
                return (
                  <div key={subj} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                    <span className="text-xs font-bold text-gray-700">{subj}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{background:m.type==="ختامي"?"#fef3c7":"#dcfce7",color:m.type==="ختامي"?"#b45309":"#166534"}}>{m.name}</span>
                      <span className="text-xs text-gray-400">{m.cw}+{m.fe}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* أو بيانات تجريبية */}
          <div className="flex gap-3">
            <button onClick={loadDemo} className="flex-1 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm">
              🔄 تحميل بيانات تجريبية كاملة
            </button>
            {students.filter(s=>s.stage===stage).length>0 && (
              <button onClick={()=>setTab("dashboard")} className="flex-1 py-3 rounded-2xl font-black text-sm text-white" style={{background:"linear-gradient(135deg,#0f172a,#6366f1)"}}>
                📊 عرض التحليل ({students.filter(s=>s.stage===stage).length} طالب)
              </button>
            )}
          </div>
        </div>
      )}

      {tab==="dashboard" && (
        <div className="space-y-5">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border">
              <div className="text-5xl mb-3">📊</div>
              <div className="font-black text-gray-600 mb-2">لا توجد بيانات</div>
              <div className="text-sm text-gray-400 mb-4">ارفع ملف Excel أو اضغط "بيانات تجريبية"</div>
              <button onClick={()=>setTab("excel")} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-black text-sm">📤 استيراد بيانات</button>
            </div>
          ) : (
            <>
              {/* KPI */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {l:"عدد الطلاب",v:analytics.total,c:"#6366f1",bg:"#ede9fe"},
                  {l:"المعدل العام",v:analytics.oa+"%",c:gaGradeLabel(analytics.oa).c,bg:gaGradeLabel(analytics.oa).bg,sub:gaGradeLabel(analytics.oa).l},
                  {l:"نسبة النجاح",v:analytics.passRate+"%",c:"#10b981",bg:"#dcfce7",sub:analytics.passed+" ناجح"},
                  {l:"دور ثانٍ",v:analytics.failed,c:analytics.failed>0?"#ef4444":"#10b981",bg:analytics.failed>0?"#fee2e2":"#dcfce7",sub:analytics.failed>0?"يحتاج متابعة":"ممتاز"},
                ].map(k=>(
                  <div key={k.l} className="rounded-2xl p-4 text-center" style={{background:k.bg}}>
                    <div className="text-3xl font-black" style={{color:k.c}}>{k.v}</div>
                    <div className="text-xs font-bold mt-1" style={{color:k.c,opacity:.8}}>{k.l}</div>
                    {k.sub && <div className="text-xs mt-0.5" style={{color:k.c,opacity:.6}}>{k.sub}</div>}
                  </div>
                ))}
              </div>

              {/* رسم الأعمدة — متوسط درجة كل مادة */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 text-sm">📊 متوسط الدرجة لكل مادة</h3>
                <div className="space-y-2">
                  {subjNames.map((sub,i)=>{
                    const avg=analytics.ss[sub]?.avg||0;
                    const g=gaGradeLabel(avg);
                    const m=getModel(sub);
                    const pct=avg;
                    return (
                      <div key={sub} className="flex items-center gap-3">
                        <div className="text-xs font-bold text-gray-600 text-right flex-shrink-0" style={{width:130,fontSize:11}}>{sub.substring(0,14)}</div>
                        <div className="flex-1 h-6 rounded-lg overflow-hidden" style={{background:"#f3f4f6"}}>
                          <div className="h-full rounded-lg flex items-center justify-end pr-2 transition-all duration-700"
                            style={{width:pct+"%", background:g.bg, border:`1px solid ${g.c}44`}}>
                            <span className="text-xs font-black" style={{color:g.c}}>{avg}%</span>
                          </div>
                        </div>
                        <div className="text-xs px-2 py-0.5 rounded-full font-bold flex-shrink-0"
                          style={{background:m.type==="ختامي"?"#fef3c7":"#dcfce7",color:m.type==="ختامي"?"#b45309":"#166534",fontSize:10}}>
                          {m.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* توزيع التقديرات — رسم دائري */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 text-sm">🎯 توزيع التقديرات</h3>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {[{l:"ممتاز",min:90},{l:"جيد جداً",min:80,max:90},{l:"جيد",min:70,max:80},{l:"مقبول",min:60,max:70},{l:"ضعيف",min:50,max:60},{l:"دون المستوى",max:50}].map(gr=>{
                    const count=analytics.ranked.filter(s=>gr.max?(s.avg>=(gr.min||0)&&s.avg<gr.max):(s.avg>=gr.min)).length;
                    const pct=Math.round(count/analytics.total*100);
                    const g=gaGradeLabel(gr.min||0);
                    const w=Math.max(pct,2);
                    return count>0?(
                      <div key={gr.l} className="text-center">
                        <div className="rounded-2xl px-3 py-2 mb-1" style={{background:g.bg,minWidth:60}}>
                          <div className="text-xl font-black" style={{color:g.c}}>{count}</div>
                          <div className="text-xs font-bold" style={{color:g.c,opacity:.8}}>{gr.l}</div>
                          <div className="text-xs" style={{color:g.c,opacity:.6}}>{pct}%</div>
                        </div>
                      </div>
                    ):null;
                  })}
                </div>
                {/* شريط تراكمي */}
                <div className="h-8 rounded-xl overflow-hidden flex" style={{direction:"ltr"}}>
                  {[
                    {l:"ممتاز",min:90,c:"#10b981"},{l:"جيد جداً",min:80,max:90,c:"#3b82f6"},
                    {l:"جيد",min:70,max:80,c:"#84cc16"},{l:"مقبول",min:60,max:70,c:"#f59e0b"},
                    {l:"ضعيف",min:50,max:60,c:"#f97316"},{l:"دون المستوى",max:50,c:"#ef4444"},
                  ].map(gr=>{
                    const count=analytics.ranked.filter(s=>gr.max?(s.avg>=(gr.min||0)&&s.avg<gr.max):(s.avg>=gr.min)).length;
                    const pct=count/analytics.total*100;
                    return pct>0?<div key={gr.l} title={`${gr.l}: ${count} طالب`} style={{width:pct+"%",background:gr.c,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {pct>8&&<span style={{color:"#fff",fontSize:10,fontWeight:700}}>{Math.round(pct)}%</span>}
                    </div>:null;
                  })}
                </div>
                <div className="flex flex-wrap gap-2 mt-2 justify-center">
                  {[{l:"ممتاز",c:"#10b981"},{l:"جيد جداً",c:"#3b82f6"},{l:"جيد",c:"#84cc16"},{l:"مقبول",c:"#f59e0b"},{l:"دون المستوى",c:"#ef4444"}].map(x=>(
                    <span key={x.l} className="flex items-center gap-1 text-xs text-gray-500">
                      <span className="inline-block w-3 h-3 rounded" style={{background:x.c}}/>
                      {x.l}
                    </span>
                  ))}
                </div>
              </div>

              {/* مخطط الرادار */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-3 text-sm">🌐 مخطط الرادار — نقاط القوة والضعف</h3>
                <RadarChart data={subjNames.map(s=>({label:s,value:analytics.ss[s]?.avg||0}))}/>
              </div>
            </>
          )}
        </div>
      )}
      {tab==="students" && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            <button onClick={()=>{setForm({name:"",sem:"الفصل الأول",grades:{}});setEditId(null);setShowForm(true);}} className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-black text-sm hover:bg-indigo-700">➕ إضافة طالب</button>
            <button onClick={loadDemo} className="px-4 py-2 rounded-xl bg-amber-500 text-white font-black text-sm hover:bg-amber-600">🔄 بيانات تجريبية</button>
            {filtered.length>0 && <button onClick={()=>{if(confirm("حذف جميع الطلاب؟")) setStudents(p=>p.filter(s=>!(s.stage===stage&&(sem==="الكل"||s.sem===sem))));}} className="px-4 py-2 rounded-xl bg-red-100 text-red-600 font-black text-sm hover:bg-red-200">🗑️ مسح</button>}
          </div>

          {showForm && (
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5 space-y-4">
              <div className="font-black text-indigo-800 text-sm">{editId?"✏️ تعديل":"➕ إضافة طالب"}</div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={cx.label}>اسم الطالب *</label>
                  <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="أدخل الاسم" className={cx.input} style={{fontFamily:"inherit"}}/></div>
                <div><label className={cx.label}>الفصل</label>
                  <select value={form.sem} onChange={e=>setForm(p=>({...p,sem:e.target.value}))} className={cx.input} style={{fontFamily:"inherit"}}>
                    <option>الفصل الأول</option><option>الفصل الثاني</option></select></div>
              </div>
              <div>
                <div className="text-xs font-black text-gray-600 mb-2">📚 درجات المواد</div>
                <div className="grid gap-2" style={{gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))"}}>
                  {subjNames.map(sub=>{
                    const m=getModel(sub);
                    const total=Math.min((form.grades[sub]?.cw||0)+(form.grades[sub]?.fe||0),100);
                    const tg=total>0?gaGradeLabel(total):null;
                    return(
                      <div key={sub} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100" style={{background:"#f8fafc"}}>
                          <span className="text-xs font-black text-gray-800">{sub}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{background:m.type==="ختامي"?"#fef3c7":"#dcfce7",color:m.type==="ختامي"?"#b45309":"#166534"}}>{m.name}</span>
                            {tg && <span className="text-xs px-1.5 py-0.5 rounded-full font-black" style={{background:tg.bg,color:tg.c}}>{total}</span>}
                          </div>
                        </div>
                        <div className="flex gap-2 p-2">
                          <div className="flex-1">
                            <label className="text-xs text-gray-400 block mb-0.5">أعمال السنة (/{m.cw})</label>
                            <input type="number" min="0" max={m.cw} value={form.grades[sub]?.cw??""} onChange={e=>setForm(p=>({...p,grades:{...p.grades,[sub]:{...(p.grades[sub]||{}),cw:Math.min(Number(e.target.value),m.cw)}}}))}
                              className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm text-center focus:outline-none focus:border-indigo-400" style={{fontFamily:"inherit"}}/>
                          </div>
                          {m.fe>0 && (
                            <div className="flex-1">
                              <label className="text-xs text-gray-400 block mb-0.5">اختبار نهائي (/{m.fe})</label>
                              <input type="number" min="0" max={m.fe} value={form.grades[sub]?.fe??""} onChange={e=>setForm(p=>({...p,grades:{...p.grades,[sub]:{...(p.grades[sub]||{}),fe:Math.min(Number(e.target.value),m.fe)}}}))}
                                className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm text-center focus:outline-none focus:border-indigo-400" style={{fontFamily:"inherit"}}/>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={saveStudent} className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700">{editId?"💾 حفظ":"✅ إضافة"}</button>
                <button onClick={()=>{setShowForm(false);setEditId(null);}} className="px-4 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold">إلغاء</button>
              </div>
            </div>
          )}

          {filtered.length>0 ? (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead style={{background:"#0f172a"}}>
                    <tr>
                      <th className="px-3 py-3 text-right text-gray-300 font-bold">#</th>
                      <th className="px-3 py-3 text-right text-gray-300 font-bold whitespace-nowrap">الاسم</th>
                      <th className="px-2 py-3 text-center text-gray-300 font-bold">الفصل</th>
                      {subjNames.map(s=><th key={s} className="px-2 py-3 text-center text-gray-300 font-bold whitespace-nowrap">{s.substring(0,6)}</th>)}
                      <th className="px-3 py-3 text-center text-gray-300 font-bold">المعدل</th>
                      <th className="px-3 py-3 text-center text-gray-300 font-bold">التقدير</th>
                      <th className="px-2 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s,i)=>{
                      const avg=stuAvg(s); const g=gaGradeLabel(avg);
                      return(
                        <tr key={s.id} className={i%2===0?"":"bg-gray-50"}>
                          <td className="px-3 py-2.5 text-gray-400 font-bold">{i+1}</td>
                          <td className="px-3 py-2.5 font-bold text-gray-800 whitespace-nowrap">{s.name}</td>
                          <td className="px-2 py-2.5 text-center text-gray-400">{s.sem.replace("الفصل","ف")}</td>
                          {subjNames.map(sub=>{ const t=subTotal(s.grades?.[sub]); const sg=t>0?gaGradeLabel(t):null;
                            return <td key={sub} className="px-2 py-2.5 text-center font-bold" style={{color:sg?sg.c:"#9ca3af"}}>{t||"—"}</td>; })}
                          <td className="px-3 py-2.5 text-center font-black" style={{color:"#6366f1"}}>{avg}%</td>
                          <td className="px-3 py-2.5 text-center"><span className="px-2 py-0.5 rounded-full font-black" style={{background:g.bg,color:g.c,fontSize:10}}>{g.l}</span></td>
                          <td className="px-2 py-2.5">
                            <div className="flex gap-1">
                              <button onClick={()=>{setForm({name:s.name,sem:s.sem,grades:{...s.grades}});setEditId(s.id);setShowForm(true);}} className="bg-blue-50 text-blue-600 px-1.5 py-1 rounded-lg hover:bg-blue-100 text-xs">✏️</button>
                              <button onClick={()=>{if(confirm("حذف؟")) setStudents(p=>p.filter(x=>x.id!==s.id));}} className="bg-red-50 text-red-500 px-1.5 py-1 rounded-lg hover:bg-red-100 text-xs">🗑️</button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">👨‍🎓</div><div className="font-black text-gray-400">لا توجد بيانات — أضف طلاباً أو اضغط "بيانات تجريبية"</div></div>
          )}
        </div>
      )}

      {/* - نماذج التقويم - */}
      {tab==="models" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="px-5 py-3 border-b font-black text-gray-800 text-sm">⚖️ المواد ونماذجها — {stage}</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-black text-gray-500">المادة</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-indigo-600">النموذج</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-gray-500">النوع</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-blue-600">أعمال السنة</th>
                    <th className="px-3 py-3 text-center text-xs font-black text-amber-600">اختبار نهائي</th>
                    <th className="px-4 py-3 text-right text-xs font-black text-gray-500">الدور الثاني</th>
                  </tr>
                </thead>
                <tbody>
                  {subjNames.map((sub,i)=>{
                    const m=getModel(sub);
                    return(
                      <tr key={sub} className={i%2===0?"":"bg-gray-50"}>
                        <td className="px-4 py-3 font-bold text-gray-800 text-sm">{sub}</td>
                        <td className="px-3 py-3 text-center"><span className="text-xs px-2 py-1 rounded-full font-bold bg-indigo-100 text-indigo-700">{m.name}</span></td>
                        <td className="px-3 py-3 text-center"><span className="text-xs px-2 py-1 rounded-full font-bold" style={{background:m.type==="ختامي"?"#fef3c7":"#dcfce7",color:m.type==="ختامي"?"#b45309":"#166534"}}>{m.type}</span></td>
                        <td className="px-3 py-3 text-center font-black text-blue-700">{m.cw}</td>
                        <td className="px-3 py-3 text-center font-black" style={{color:m.fe?"#d97706":"#9ca3af"}}>{m.fe||"—"}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{m.round2}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-gray-800 mb-3 text-sm">📘 القواعد العامة</h3>
            <div className="space-y-2">
              {GA_RULES.map((r,i)=>(
                <div key={i} className="flex items-start gap-3 bg-indigo-50 rounded-xl px-4 py-3 border-r-4 border-indigo-500">
                  <span className="text-xs font-black text-indigo-600 flex-shrink-0">{i+1}.</span>
                  <span className="text-xs text-gray-700 leading-relaxed">{r}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="px-5 py-3 border-b font-black text-gray-800 text-sm">📊 جدول التقديرات</div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-right text-xs font-black text-gray-500">التقدير</th><th className="px-4 py-3 text-center text-xs font-black text-gray-500">النسبة</th></tr></thead>
              <tbody>
                {[{l:"ممتاز",r:"90-100%"},{l:"جيد جداً",r:"80-89%"},{l:"جيد",r:"70-79%"},{l:"مقبول",r:"60-69%"},{l:"ضعيف",r:"50-59%"},{l:"راسب",r:"أقل من 50%"}].map((g,i)=>{
                  const gl=gaGradeLabel(g.l==="ممتاز"?90:g.l==="جيد جداً"?80:g.l==="جيد"?70:g.l==="مقبول"?60:g.l==="ضعيف"?50:0);
                  return <tr key={g.l} className={i%2===0?"":"bg-gray-50"}><td className="px-4 py-3"><span className="text-xs font-black px-3 py-1 rounded-full" style={{background:gl.bg,color:gl.c}}>{g.l}</span></td><td className="px-4 py-3 text-center font-bold text-gray-700">{g.r}</td></tr>;
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* - التحليل الشامل - */}
      {tab==="analysis" && !analytics && (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📈</div><div className="font-black text-gray-400">أضف بيانات أولاً</div></div>
      )}
      {tab==="analysis" && analytics && (
        <div className="space-y-5">
          {/* تحليل مفصّل لكل مادة */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-black text-gray-800 mb-4 text-sm">📚 التحليل الإحصائي لكل مادة</h3>
            <div className="space-y-4">
              {subjNames.map((sub,i)=>{
                const s=analytics.ss[sub]; if(!s) return null;
                const g=gaGradeLabel(s.avg); const m=getModel(sub);
                const avgFinal=filtered.reduce((sum,st)=>sum+(st.grades?.[sub]?.finalExam||0),0)/Math.max(filtered.length,1);
                const avgTools=filtered.reduce((sum,st)=>sum+(st.grades?.[sub]?.evalTools||0),0)/Math.max(filtered.length,1);
                const avgShort=filtered.reduce((sum,st)=>sum+(st.grades?.[sub]?.shortTests||0),0)/Math.max(filtered.length,1);
                const hasDetail=filtered.some(st=>st.grades?.[sub]?.finalExam!==undefined);
                return (
                  <div key={sub} className="border-2 rounded-2xl overflow-hidden" style={{borderColor:g.c+"33"}}>
                    {/* رأس المادة */}
                    <div className="flex items-center justify-between px-4 py-3" style={{background:g.bg}}>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm" style={{color:g.c}}>{sub}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{background:"#fff8",color:g.c}}>{m.name} — {m.type}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <div className="text-lg font-black" style={{color:g.c}}>{s.avg}%</div>
                          <div className="text-xs" style={{color:g.c,opacity:.7}}>المتوسط</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-black" style={{color:g.c}}>{s.pr}%</div>
                          <div className="text-xs" style={{color:g.c,opacity:.7}}>نجاح</div>
                        </div>
                      </div>
                    </div>
                    {/* شريط المتوسط */}
                    <div className="px-4 pt-3 pb-1">
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                        <span>أدنى: {s.min}%</span><span>أعلى: {s.max}%</span>
                      </div>
                      <div className="relative h-4 rounded-full overflow-hidden" style={{background:"#f3f4f6"}}>
                        <div className="absolute h-full rounded-full" style={{width:s.avg+"%",background:g.c,opacity:.7}}/>
                        <div className="absolute h-full w-0.5 bg-gray-800" style={{right:s.avg+"%"}}/>
                        <div className="absolute h-full rounded-full border-2" style={{right:s.min+"%",left:(100-s.max)+"%",borderColor:g.c+"66",background:"transparent"}}/>
                      </div>
                    </div>
                    {/* مكونات الدرجة */}
                    {hasDetail && (
                      <div className="px-4 pb-3 pt-2">
                        <div className="text-xs font-bold text-gray-500 mb-2">توزيع المكونات (متوسط الفصل)</div>
                        <div className="grid grid-cols-3 gap-2">
                          {m.fe>0 && <div className="bg-blue-50 rounded-xl p-2 text-center">
                            <div className="text-base font-black text-blue-700">{Math.round(avgFinal*10)/10}</div>
                            <div className="text-xs text-blue-500 font-bold">اختبار نهائي</div>
                            <div className="text-xs text-blue-400">من {m.fe}</div>
                          </div>}
                          <div className="bg-amber-50 rounded-xl p-2 text-center">
                            <div className="text-base font-black text-amber-700">{Math.round(avgTools*10)/10}</div>
                            <div className="text-xs text-amber-500 font-bold">أدوات تقييم</div>
                          </div>
                          {avgShort>0 && <div className="bg-purple-50 rounded-xl p-2 text-center">
                            <div className="text-base font-black text-purple-700">{Math.round(avgShort*10)/10}</div>
                            <div className="text-xs text-purple-500 font-bold">اختبارات قصيرة</div>
                          </div>}
                        </div>
                      </div>
                    )}
                    {/* توزيع الطلاب في هذه المادة */}
                    <div className="px-4 pb-3">
                      <div className="text-xs font-bold text-gray-500 mb-1">توزيع الطلاب</div>
                      <div className="h-5 rounded-lg overflow-hidden flex" style={{direction:"ltr"}}>
                        {[{min:90,c:"#10b981"},{min:80,max:90,c:"#3b82f6"},{min:70,max:80,c:"#84cc16"},{min:60,max:70,c:"#f59e0b"},{min:50,max:60,c:"#f97316"},{max:50,c:"#ef4444"}].map((gr,j)=>{
                          const cnt=filtered.filter(st=>{const v=subTotal(st.grades?.[sub]);return gr.max?(v>=(gr.min||0)&&v<gr.max):(v>=gr.min);}).length;
                          const pct=cnt/filtered.length*100;
                          return pct>0?<div key={j} title={`${cnt} طالب`} style={{width:pct+"%",background:gr.c,display:"flex",alignItems:"center",justifyContent:"center"}}>
                            {pct>8&&<span style={{color:"#fff",fontSize:10,fontWeight:700}}>{cnt}</span>}
                          </div>:null;
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* إحصائيات عامة */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[{l:"المعدل العام",v:analytics.oa+"%",c:"#6366f1"},{l:"أعلى معدل",v:analytics.mx+"%",c:"#10b981"},{l:"أدنى معدل",v:analytics.mn+"%",c:"#ef4444"},{l:"الانحراف المعياري",v:analytics.sd,c:"#f59e0b"},{l:"أقوى مادة",v:(analytics.best||"").substring(0,8),c:"#0ea5e9"},{l:"أضعف مادة",v:(analytics.worst||"").substring(0,8),c:"#f97316"},{l:"ناجح",v:analytics.passed,c:"#10b981"},{l:"دور ثانٍ",v:analytics.failed,c:"#ef4444"}].map(k=>(
              <div key={k.l} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
                <div className="text-xs font-bold text-gray-400 mb-1">{k.l}</div>
                <div className="font-black text-lg" style={{color:k.c}}>{k.v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* - التحليل الإحصائي العام - */}
      {tab==="general" && (
        <div className="space-y-5">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border">
              <div className="text-5xl mb-3">📊</div>
              <div className="font-black text-gray-600 mb-2">استورد بيانات أولاً</div>
              <button onClick={()=>setTab("excel")} className="mt-3 px-5 py-2 rounded-xl bg-indigo-600 text-white font-black text-sm">📤 استيراد</button>
            </div>
          ) : (
            <>
              {/* بطاقات دائرية رئيسية */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  {label:"العدد الكلي",   value:analytics.total,   color:"#10b981", max:analytics.total, sub:"طالب"},
                  {label:"متوسط الدرجات", value:analytics.oa,      color:"#6366f1", max:100,             sub:"%"},
                  {label:"نسبة النجاح",   value:analytics.passRate,color:gaGradeLabel(analytics.oa).c, max:100, sub:"%"},
                ].map(item=>(
                  <div key={item.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col items-center gap-3">
                    <CircleProgress value={item.value} max={item.max} color={item.color} size={100} sublabel={item.sub}/>
                    <div className="text-sm font-black text-gray-600">{item.label}</div>
                  </div>
                ))}
              </div>

              {/* توزيع التقديرات العام بياناً */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-1 text-sm">📊 توزيع التقديرات العام</h3>
                <p className="text-xs text-gray-400 mb-4">بناءً على المعدل العام لكل طالب — {analytics.total} طالب</p>
                <GradeBarChart height={140} data={GRADE_ORDER.map(g=>{
                  const c = analytics.grades[g]||0;
                  return {label:g, value:c, pct:analytics.total?Math.round(c/analytics.total*100):0};
                })}/>
                {/* شريط تراكمي */}
                <div className="mt-4 h-7 rounded-xl overflow-hidden flex" style={{direction:"ltr"}}>
                  {GRADE_ORDER.map(g=>{
                    const c=analytics.grades[g]||0;
                    const pct=analytics.total?c/analytics.total*100:0;
                    const p=GRADE_PALETTE[g];
                    return pct>0?(
                      <div key={g} title={`${g}: ${c} طالب (${Math.round(pct)}%)`}
                        style={{width:pct+"%",background:p.bg,display:"flex",alignItems:"center",justifyContent:"center",transition:"width .5s"}}>
                        {pct>8&&<span style={{color:"#fff",fontSize:11,fontWeight:700}}>{Math.round(pct)}%</span>}
                      </div>
                    ):null;
                  })}
                </div>
                <div className="flex flex-wrap gap-3 mt-3 justify-center">
                  {GRADE_ORDER.map(g=>{
                    const c=analytics.grades[g]||0;
                    if(!c) return null;
                    const p=GRADE_PALETTE[g];
                    return <span key={g} className="flex items-center gap-1 text-xs font-bold" style={{color:p.text}}>
                      <span className="inline-block w-3 h-3 rounded" style={{background:p.bg}}/>
                      {g}: {c} ({analytics.total?Math.round(c/analytics.total*100):0}%)
                    </span>;
                  })}
                </div>
              </div>

              {/* تحليل تفصيلي لكل مادة */}
              {subjNames.map(sub=>{
                const s=analytics.ss[sub]; if(!s||!s.scores?.length) return null;
                const counts=s.gradeCount||{};
                const n=filtered.length;
                const passed=Object.entries(counts).filter(([g])=>["ممتاز","جيد جداً","جيد","مقبول"].includes(g)).reduce((a,[,v])=>a+v,0);
                const failed=n-passed;
                return (
                  <div key={sub} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-black text-blue-700 text-base">{sub}</h3>
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-3 py-1 rounded-full font-bold"
                          style={{background:gaGradeLabel(s.avg).bg,color:gaGradeLabel(s.avg).c}}>
                          متوسط: {s.avg}%
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="rounded-2xl p-3 text-center border border-gray-100 bg-gray-50">
                        <div className="text-sm text-gray-500 font-bold mb-1">العدد الكلي</div>
                        <div className="text-3xl font-black text-gray-800">{n}</div>
                      </div>
                      <div className="rounded-2xl p-3 text-center border border-green-200 bg-green-50">
                        <div className="text-sm text-green-600 font-bold mb-1">الناجحون</div>
                        <div className="text-3xl font-black text-green-700">{passed}</div>
                        <div className="text-xs text-green-500 mt-1">
                          {GRADE_ORDER.slice(0,4).map(g=>counts[g]>0?`${g}:${counts[g]}`:null).filter(Boolean).join(" | ")}
                        </div>
                      </div>
                      <div className="rounded-2xl p-3 text-center border border-red-200 bg-red-50">
                        <div className="text-sm text-red-500 font-bold mb-1">المتعثرون</div>
                        <div className="text-3xl font-black text-red-600">{failed}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="rounded-2xl p-3 text-center border border-green-100 bg-green-50">
                        <div className="text-xs text-green-500 font-bold mb-1">متوسط الدرجات</div>
                        <div className="text-2xl font-black text-green-700">{s.avg}</div>
                        <div className="text-xs text-green-400">{s.avg}%</div>
                      </div>
                      <div className="rounded-2xl p-3 text-center border border-green-100 bg-green-50">
                        <div className="text-xs text-green-500 font-bold mb-1">أعلى درجة</div>
                        <div className="text-2xl font-black text-green-700">{s.max}</div>
                      </div>
                      <div className="rounded-2xl p-3 text-center border border-red-100 bg-red-50">
                        <div className="text-xs text-red-400 font-bold mb-1">أقل درجة</div>
                        <div className="text-2xl font-black text-red-600">{s.min}</div>
                      </div>
                    </div>
                    {/* رسم أعمدة التقديرات */}
                    <div className="border border-gray-100 rounded-xl p-3">
                      <div className="text-xs font-bold text-gray-400 mb-2">توزيع التقديرات</div>
                      <GradeBarChart height={100} data={GRADE_ORDER.map(g=>({
                        label:g, value:counts[g]||0, pct:n?Math.round((counts[g]||0)/n*100):0
                      }))}/>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}

      {tab==="subjects" && (
        <div className="space-y-4">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📚</div><div className="font-black text-gray-400">استورد بيانات أولاً</div></div>
          ) : (
            <>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead style={{background:"#1e3a5f"}}>
                      <tr>
                        <th className="px-3 py-3 text-right text-xs text-gray-200 font-bold sticky right-0" style={{background:"#1e3a5f"}}>م</th>
                        <th className="px-3 py-3 text-right text-xs text-gray-200 font-bold sticky" style={{minWidth:120}}>المادة</th>
                        <th className="px-3 py-3 text-center text-xs text-gray-300 font-bold">العدد</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#ef4444"}}>ضعيف</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#fed7aa"}}>%</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#fb923c"}}>مقبول</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#fde68a"}}>%</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#fef08a"}}>جيد</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#bfdbfe"}}>%</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#93c5fd"}}>جيد جداً</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#bfdbfe"}}>%</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#86efac"}}>ممتاز</th>
                        <th className="px-3 py-3 text-center text-xs font-bold" style={{color:"#bbf7d0"}}>%</th>
                        <th className="px-3 py-3 text-center text-xs text-gray-300 font-bold">متوسط</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(()=>{
                        const totals={n:0,dha:0,maq:0,jay:0,jj:0,mum:0,scores:[]};
                        const rows = subjNames.map((sub,i)=>{
                          const n=filtered.length;
                          const gc=(analytics.ss[sub]?.gradeCount)||{};
                          const dha=gc["ضعيف"]||0;
                          const maq=gc["مقبول"]||0;
                          const jay=gc["جيد"]||0;
                          const jj =gc["جيد جداً"]||0;
                          const mum=gc["ممتاز"]||0;
                          const avg=analytics.ss[sub]?.avg||0;
                          totals.n+=n; totals.dha+=dha; totals.maq+=maq; totals.jay+=jay; totals.jj+=jj; totals.mum+=mum;
                          totals.scores.push(avg);
                          const pct=v=>n>0?(v/n*100).toFixed(2)+"%":"0.00%";
                          const g=gaGradeLabel(avg);
                          return (
                            <tr key={sub} className={i%2===0?"":"bg-gray-50"} style={{borderBottom:"1px solid #f3f4f6"}}>
                              <td className="px-3 py-2.5 text-center text-gray-400 font-bold text-xs">{i+1}</td>
                              <td className="px-3 py-2.5 font-bold text-gray-800 text-xs">{sub.length>18?sub.substring(0,16)+"...":sub}</td>
                              <td className="px-3 py-2.5 text-center font-bold text-gray-700">{n}</td>
                              <td className="px-3 py-2.5 text-center font-black text-red-600">{dha}</td>
                              <td className="px-2 py-2.5 text-center text-red-400 text-xs">{pct(dha)}</td>
                              <td className="px-3 py-2.5 text-center font-black text-orange-600">{maq}</td>
                              <td className="px-2 py-2.5 text-center text-orange-400 text-xs">{pct(maq)}</td>
                              <td className="px-3 py-2.5 text-center font-black text-yellow-600">{jay}</td>
                              <td className="px-2 py-2.5 text-center text-yellow-500 text-xs">{pct(jay)}</td>
                              <td className="px-3 py-2.5 text-center font-black text-blue-600">{jj}</td>
                              <td className="px-2 py-2.5 text-center text-blue-400 text-xs">{pct(jj)}</td>
                              <td className="px-3 py-2.5 text-center font-black text-green-600">{mum}</td>
                              <td className="px-2 py-2.5 text-center text-green-500 text-xs">{pct(mum)}</td>
                              <td className="px-3 py-2.5 text-center font-black text-xs px-2 py-1 rounded-full" style={{color:g.c}}>{avg}%</td>
                            </tr>
                          );
                        });
                        const tn=totals.n; const ts=totals.scores;
                        const tavg=ts.length?Math.round(ts.reduce((a,b)=>a+b,0)/ts.length*100)/100:0;
                        const pct=v=>tn>0?(v/tn*100).toFixed(2)+"%":"0.00%";
                        rows.push(
                          <tr key="total" style={{background:"#1e3a5f",color:"#fff",borderTop:"2px solid #6366f1"}}>
                            <td colSpan={2} className="px-4 py-3 font-black text-right text-sm">الإجمالي</td>
                            <td className="px-3 py-3 text-center font-black">{tn}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#fca5a5"}}>{totals.dha}</td>
                            <td className="px-2 py-3 text-center text-xs" style={{color:"#fca5a5"}}>{pct(totals.dha)}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#fdba74"}}>{totals.maq}</td>
                            <td className="px-2 py-3 text-center text-xs" style={{color:"#fdba74"}}>{pct(totals.maq)}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#fde047"}}>{totals.jay}</td>
                            <td className="px-2 py-3 text-center text-xs" style={{color:"#fde047"}}>{pct(totals.jay)}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#93c5fd"}}>{totals.jj}</td>
                            <td className="px-2 py-3 text-center text-xs" style={{color:"#93c5fd"}}>{pct(totals.jj)}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#86efac"}}>{totals.mum}</td>
                            <td className="px-2 py-3 text-center text-xs" style={{color:"#86efac"}}>{pct(totals.mum)}</td>
                            <td className="px-3 py-3 text-center font-black" style={{color:"#a5b4fc"}}>{tavg}%</td>
                          </tr>
                        );
                        return rows;
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* رسم بياني مخرجات المعلمين */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-black text-gray-800 mb-4 text-sm">📊 الرسم البياني — توزيع التقديرات لكل مادة</h3>
                <div className="overflow-x-auto">
                  <div style={{display:"flex",gap:16,minWidth:subjNames.length*90}}>
                    {subjNames.map((sub,i)=>{
                      const gc=(analytics.ss[sub]?.gradeCount)||{};
                      const n=filtered.length;
                      return (
                        <div key={sub} style={{flex:"0 0 80px",textAlign:"center"}}>
                          <div className="text-xs font-bold text-gray-600 mb-2 truncate" title={sub} style={{fontSize:9}}>
                            {sub.substring(0,8)}
                          </div>
                          <GradeBarChart height={120} showLabels={false} data={GRADE_ORDER.slice(0,5).map(g=>({
                            label:g, value:gc[g]||0, pct:n?Math.round((gc[g]||0)/n*100):0
                          }))}/>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 mt-3 justify-center">
                  {GRADE_ORDER.slice(0,5).map(g=>{
                    const p=GRADE_PALETTE[g];
                    return <span key={g} className="flex items-center gap-1 text-xs font-bold" style={{color:p.text}}>
                      <span className="inline-block w-3 h-3 rounded" style={{background:p.bg}}/>{g}
                    </span>;
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {tab==="classes" && (
        <div className="space-y-4">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">🏫</div><div className="font-black text-gray-400">استورد بيانات أولاً</div></div>
          ) : (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead style={{background:"#1e3a5f"}}>
                    <tr>
                      <th className="px-4 py-3 text-right text-xs text-gray-200 font-bold">الرقم</th>
                      <th className="px-4 py-3 text-right text-xs text-gray-200 font-bold">الصف</th>
                      <th className="px-4 py-3 text-center text-xs text-gray-200 font-bold">العدد</th>
                      <th className="px-4 py-3 text-center text-xs text-gray-300 font-bold">غائب</th>
                      <th className="px-4 py-3 text-center text-xs text-red-300 font-bold">ضعيف</th>
                      <th className="px-4 py-3 text-center text-xs text-orange-300 font-bold">مقبول</th>
                      <th className="px-4 py-3 text-center text-xs text-yellow-300 font-bold">جيد</th>
                      <th className="px-4 py-3 text-center text-xs text-blue-300 font-bold">جيد جداً</th>
                      <th className="px-4 py-3 text-center text-xs text-green-300 font-bold">ممتاز</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(() => {
                      const sems=sem==="الكل"?["الفصل الأول","الفصل الثاني"]:([sem]);
                      const rows=[];
                      let tot={n:0,gh:0,dh:0,mq:0,jy:0,jj:0,mm:0};
                      sems.forEach((s,idx)=>{
                        const ss=filtered.filter(x=>x.sem===s||sem!=="الكل");
                        if(!ss.length) return;
                        const n=ss.length;
                        const gh=0;
                        const dh=ss.filter(x=>stuAvg(x)>=50&&stuAvg(x)<60).length;
                        const mq=ss.filter(x=>stuAvg(x)>=60&&stuAvg(x)<70).length;
                        const jy=ss.filter(x=>stuAvg(x)>=70&&stuAvg(x)<80).length;
                        const jj=ss.filter(x=>stuAvg(x)>=80&&stuAvg(x)<90).length;
                        const mm=ss.filter(x=>stuAvg(x)>=90).length;
                        tot.n+=n; tot.gh+=gh; tot.dh+=dh; tot.mq+=mq; tot.jy+=jy; tot.jj+=jj; tot.mm+=mm;
                        rows.push(
                          <tr key={s} className={idx%2===0?"":"bg-gray-50"}>
                            <td className="px-4 py-3 text-center text-gray-400 font-bold">{idx+1}</td>
                            <td className="px-4 py-3 font-bold text-gray-800">{stage} — {s}</td>
                            <td className="px-4 py-3 text-center font-black text-gray-700">{n}</td>
                            <td className="px-4 py-3 text-center font-black text-gray-500">{gh}</td>
                            <td className="px-4 py-3 text-center font-black text-red-600">{dh}</td>
                            <td className="px-4 py-3 text-center font-black text-orange-600">{mq}</td>
                            <td className="px-4 py-3 text-center font-black text-yellow-600">{jy}</td>
                            <td className="px-4 py-3 text-center font-black text-blue-600">{jj}</td>
                            <td className="px-4 py-3 text-center font-black text-green-600">{mm}</td>
                          </tr>
                        );
                      });
                      rows.push(
                        <tr key="total" className="bg-blue-50 border-t-2 border-blue-200">
                          <td colSpan={2} className="px-4 py-3 font-black text-blue-700 text-right">المجموع</td>
                          <td className="px-4 py-3 text-center font-black text-blue-700">{tot.n}</td>
                          <td className="px-4 py-3 text-center font-black text-gray-600">{tot.gh}</td>
                          <td className="px-4 py-3 text-center font-black text-red-600">{tot.dh}</td>
                          <td className="px-4 py-3 text-center font-black text-orange-600">{tot.mq}</td>
                          <td className="px-4 py-3 text-center font-black text-yellow-600">{tot.jy}</td>
                          <td className="px-4 py-3 text-center font-black text-blue-600">{tot.jj}</td>
                          <td className="px-4 py-3 text-center font-black text-green-600">{tot.mm}</td>
                        </tr>
                      );
                      return rows;
                    })()}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* - بيانات الطلاب الكاملة - */}
      {tab==="studata" && (
        <div className="space-y-4">
          {filtered.length===0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">👨‍🎓</div><div className="font-black text-gray-400">استورد بيانات أولاً</div></div>
          ) : (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full" style={{fontSize:11}}>
                  <thead style={{background:"#1e3a5f",position:"sticky",top:0,zIndex:10}}>
                    <tr>
                      <th className="px-2 py-3 text-center text-gray-200 font-bold whitespace-nowrap">م</th>
                      <th className="px-3 py-3 text-right text-gray-200 font-bold whitespace-nowrap" style={{minWidth:120}}>الاسم</th>
                      <th className="px-2 py-3 text-center text-gray-300 font-bold whitespace-nowrap">الفصل</th>
                      {subjNames.map(s=><th key={s} className="px-2 py-3 text-center text-gray-200 font-bold" style={{minWidth:50,writingMode:"vertical-rl",transform:"rotate(180deg)",height:60}}>{s.substring(0,8)}</th>)}
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#86efac"}}>المعدل</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#86efac"}}>ممتاز</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#93c5fd"}}>جيد جداً</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#fde047"}}>جيد</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#fdba74"}}>مقبول</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#a5b4fc"}}>التقدير</th>
                      <th className="px-2 py-3 text-center font-bold whitespace-nowrap" style={{color:"#fcd34d"}}>الترتيب</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...filtered].sort((a,b)=>stuAvg(b)-stuAvg(a)).map((s,i)=>{
                      const avg=stuAvg(s);
                      const g=gaGradeLabel(avg);
                      const gc={};
                      subjNames.forEach(sub=>{
                        const gr=s.grades?.[sub]?.gradeAr||gaGradeLabel(subTotal(s.grades?.[sub])).l;
                        gc[gr]=(gc[gr]||0)+1;
                      });
                      const rowBg=i===0?"#fef9c3":i===1?"#f0fdf4":i===2?"#fff7ed":i%2===0?"#fff":"#f9fafb";
                      return (
                        <tr key={s.id} style={{background:rowBg,borderBottom:"1px solid #f3f4f6"}}>
                          <td className="px-2 py-2 text-center text-gray-400 font-bold">{i+1}</td>
                          <td className="px-3 py-2 font-bold text-gray-800 whitespace-nowrap text-xs">{s.name.length>20?s.name.substring(0,18)+"...":s.name}</td>
                          <td className="px-2 py-2 text-center text-gray-400 text-xs">{s.sem.replace("الفصل","ف")}</td>
                          {subjNames.map(sub=>{
                            const v=subTotal(s.grades?.[sub]);
                            const gr=s.grades?.[sub]?.gradeAr||"";
                            const p=GRADE_PALETTE[gr]||{};
                            return <td key={sub} className="px-2 py-2 text-center font-black" style={{color:p.bg||"#9ca3af",fontSize:11}}>{v||"—"}</td>;
                          })}
                          <td className="px-2 py-2 text-center font-black text-sm" style={{color:"#6366f1"}}>{Number(avg).toFixed(2)}%</td>
                          <td className="px-2 py-2 text-center font-black text-green-600">{gc["ممتاز"]||0}</td>
                          <td className="px-2 py-2 text-center font-black text-blue-600">{gc["جيد جداً"]||0}</td>
                          <td className="px-2 py-2 text-center font-black text-yellow-600">{gc["جيد"]||0}</td>
                          <td className="px-2 py-2 text-center font-black text-orange-600">{gc["مقبول"]||0}</td>
                          <td className="px-2 py-2 text-center">
                            <span className="px-2 py-0.5 rounded-full font-black text-xs" style={{background:g.bg,color:g.c}}>{s.generalGrade||g.l}</span>
                          </td>
                          <td className="px-2 py-2 text-center font-black">
                            {i===0?"🥇":i===1?"🥈":i===2?"🥉":<span className="text-gray-600 text-xs font-bold">{i+1}</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {tab==="ranking" && (
        <div className="space-y-4">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">🏆</div><div className="font-black text-gray-400">أضف بيانات أولاً</div></div>
          ) : (
            <>
              {analytics.ranked.length>=3 && (
                <div className="flex justify-center items-end gap-4 py-4">
                  {[1,0,2].map(pos=>{
                    const s=analytics.ranked[pos];
                    const medals=["🥇","🥈","🥉"];
                    const colors=["#f59e0b","#6366f1","#f97316"];
                    return(
                      <div key={pos} className="text-center" style={{transform:pos===0?"scale(1.08)":"scale(1)"}}>
                        <div className="text-3xl mb-1">{medals[pos]}</div>
                        <div className="bg-white rounded-2xl shadow-lg px-4 py-3 border-2 min-w-24" style={{borderColor:colors[pos]}}>
                          <div className="font-black text-gray-800 text-sm">{s.name.split(" ")[0]}</div>
                          <div className="text-xl font-black mt-1" style={{color:colors[pos]}}>{s.avg}%</div>
                          <div className="text-xs text-gray-400">{s.sem.replace("الفصل","ف")}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead style={{background:"#0f172a"}}><tr>
                      <th className="px-3 py-3 text-center text-xs text-gray-300 font-bold">الترتيب</th>
                      <th className="px-3 py-3 text-right text-xs text-gray-300 font-bold">الاسم</th>
                      <th className="px-3 py-3 text-center text-xs text-green-300 font-bold">المعدل %</th>
                      {subjNames.slice(0,5).map(s=><th key={s} className="px-2 py-3 text-center text-xs text-gray-300 font-bold" style={{minWidth:55}}>{s.substring(0,6)}</th>)}
                      <th className="px-3 py-3 text-center text-xs text-yellow-300 font-bold">التقدير</th>
                    </tr></thead>
                    <tbody>
                      {analytics.ranked.map((s,i)=>{
                        const g=gaGradeLabel(s.avg);
                        return(
                          <tr key={s.id} style={{background:i===0?"#fef3c7":i===1?"#ede9fe":i===2?"#ffedd5":i%2===0?"#fff":"#f8fafc"}}>
                            <td className="px-3 py-3 font-black text-lg text-center">{i<3?["🥇","🥈","🥉"][i]:i+1}</td>
                            <td className="px-3 py-3 font-bold text-gray-800">
                              {s.name}
                              {s.nationalId && <div className="text-xs text-gray-400">{s.nationalId}</div>}
                            </td>
                            <td className="px-3 py-3 text-center font-black text-lg" style={{color:"#6366f1"}}>{Number(s.avg).toFixed(2)}%</td>
                            {subjNames.slice(0,5).map(sub=>{
                              const v=subTotal(s.grades?.[sub]);
                              const gc=gaGradeLabel(v);
                              return <td key={sub} className="px-2 py-3 text-center font-black text-sm" style={{color:v?gc.c:"#9ca3af"}}>{v||"—"}</td>;
                            })}
                            <td className="px-3 py-3 text-center">
                              <span className="text-xs font-black px-2 py-1 rounded-full" style={{background:g.bg,color:g.c}}>
                                {s.generalGrade || g.l}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* - تحليل الاختبار - */}
      {tab==="exam" && (
        <div className="space-y-4">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📝</div><div className="font-black text-gray-400">استورد بيانات أولاً</div></div>
          ) : (
            <>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <div className="px-5 py-3 border-b" style={{background:"#1e3a5f"}}>
                  <h3 className="font-black text-white text-sm">📝 متوسط درجات اختبار نهاية الفصل — المواد ذات الاختبار النهائي</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead style={{background:"#f8fafc"}}>
                      <tr>
                        <th className="px-4 py-3 text-right text-xs font-black text-gray-500">م</th>
                        <th className="px-4 py-3 text-right text-xs font-black text-gray-500">المادة</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-gray-500">الفصل</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-gray-500">عدد الطلاب</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-blue-600">مجموع الدرجات</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-green-600">متوسط الدرجات</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-gray-400">الدرجة العظمى</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-gray-400">أعلى</th>
                        <th className="px-4 py-3 text-center text-xs font-black text-gray-400">أدنى</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(()=>{
                        const examSubjs = subjNames.filter(sub=>{
                          const m=getModel(sub);
                          return m.fe>0 && filtered.some(s=>s.grades?.[sub]?.finalExam>0);
                        });
                        let totalSum=0, totalN=0;
                        const rows = examSubjs.map((sub,i)=>{
                          const m=getModel(sub);
                          const scores=filtered.map(s=>s.grades?.[sub]?.finalExam||0).filter(v=>v>0);
                          const n=filtered.length;
                          const sum=scores.reduce((a,b)=>a+b,0);
                          const avg=scores.length?Math.round(sum/scores.length*100)/100:0;
                          const max2=scores.length?Math.max(...scores):0;
                          const min2=scores.length?Math.min(...scores):0;
                          totalSum+=sum; totalN+=n;
                          const g=gaGradeLabel(avg/m.fe*100);
                          return (
                            <tr key={sub} className={i%2===0?"":"bg-gray-50"} style={{borderBottom:"1px solid #f3f4f6"}}>
                              <td className="px-4 py-2.5 text-center text-gray-400 font-bold text-xs">{i+1}</td>
                              <td className="px-4 py-2.5 font-bold text-gray-800">{sub}</td>
                              <td className="px-4 py-2.5 text-center text-xs text-gray-500">{sem==="الكل"?"الكل":sem}</td>
                              <td className="px-4 py-2.5 text-center font-bold text-gray-700">{n}</td>
                              <td className="px-4 py-2.5 text-center font-black text-blue-600">{Math.round(sum*100)/100}</td>
                              <td className="px-4 py-2.5 text-center">
                                <span className="font-black px-2 py-0.5 rounded-full text-xs" style={{background:g.bg,color:g.c}}>{avg}</span>
                              </td>
                              <td className="px-4 py-2.5 text-center text-gray-500 font-bold">{m.fe}</td>
                              <td className="px-4 py-2.5 text-center text-green-600 font-black">{max2}</td>
                              <td className="px-4 py-2.5 text-center text-red-500 font-black">{min2}</td>
                            </tr>
                          );
                        });
                        if(examSubjs.length>0){
                          rows.push(
                            <tr key="total" style={{background:"#1e3a5f",color:"#fff"}}>
                              <td colSpan={3} className="px-4 py-3 font-black text-right">الكل</td>
                              <td className="px-4 py-3 text-center font-black">{totalN}</td>
                              <td className="px-4 py-3 text-center font-black" style={{color:"#93c5fd"}}>{Math.round(totalSum*100)/100}</td>
                              <td className="px-4 py-3 text-center font-black" style={{color:"#86efac"}}>{totalN?Math.round(totalSum/totalN*100)/100:0}</td>
                              <td colSpan={3}/>
                            </tr>
                          );
                        }
                        return examSubjs.length===0
                          ? <tr><td colSpan={9} className="px-4 py-8 text-center text-gray-400 font-bold">لا توجد مواد بها اختبار نهائي في البيانات المستوردة</td></tr>
                          : rows;
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* رسم بياني — متوسط درجات الاختبار */}
              {filtered.some(s=>subjNames.some(sub=>s.grades?.[sub]?.finalExam>0)) && (
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-black text-gray-800 mb-4 text-sm">📊 مقارنة متوسط درجات الاختبار النهائي</h3>
                  <div className="space-y-3">
                    {subjNames.filter(sub=>getModel(sub).fe>0&&filtered.some(s=>s.grades?.[sub]?.finalExam>0)).map((sub,i)=>{
                      const m=getModel(sub);
                      const scores=filtered.map(s=>s.grades?.[sub]?.finalExam||0);
                      const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100;
                      const pct=avg/m.fe*100;
                      const g=gaGradeLabel(pct);
                      return (
                        <div key={sub}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-gray-700">{sub} <span className="text-gray-400">(من {m.fe})</span></span>
                            <span className="font-black text-sm px-2 py-0.5 rounded-full" style={{background:g.bg,color:g.c}}>{avg}</span>
                          </div>
                          <div className="h-4 rounded-full overflow-hidden" style={{background:"#f3f4f6"}}>
                            <div className="h-full rounded-full" style={{width:pct+"%",background:g.c,opacity:.8}}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* - مقارنة الفترات - */}

      {tab==="comparison" && (
        <div className="space-y-5">
          {(() => {
            const sems=["الفصل الأول","الفصل الثاني"];
            const semData={};
            sems.forEach(s=>{
              const ss=students.filter(x=>x.stage===stage&&x.sem===s);
              if(!ss.length) return;
              const avgs=ss.map(x=>stuAvg(x));
              const oa=Math.round(avgs.reduce((a,b)=>a+b,0)/avgs.length*100)/100;
              const passed=avgs.filter(a=>a>=60).length;
              const grades={};
              ss.forEach(x=>{ const g=x.generalGrade||gaGradeLabel(stuAvg(x)).l; grades[g]=(grades[g]||0)+1; });
              const subStats={};
              subjNames.forEach(sub=>{
                const scores=ss.map(x=>subTotal(x.grades?.[sub])).filter(v=>v>0);
                const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100:0;
                const examScores=ss.map(x=>x.grades?.[sub]?.finalExam||0);
                const examAvg=Math.round(examScores.reduce((a,b)=>a+b,0)/ss.length*100)/100;
                const gc={};
                ss.forEach(x=>{ const g=x.grades?.[sub]?.gradeAr||gaGradeLabel(subTotal(x.grades?.[sub])).l; gc[g]=(gc[g]||0)+1; });
                subStats[sub]={avg,examAvg,gc,n:ss.length};
              });
              semData[s]={overall:oa,passed,failed:avgs.length-passed,passRate:Math.round(passed/avgs.length*100),count:ss.length,grades,subStats};
            });
            const avSems=Object.keys(semData);
            if(!avSems.length) return (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm border">
                <div className="text-4xl mb-2">🔄</div>
                <div className="font-black text-gray-500">أضف بيانات الفصلين للمقارنة</div>
                <div className="text-xs text-gray-300 mt-1">استورد ملف الفصل الأول ثم ملف الفصل الثاني</div>
              </div>
            );
            const colors=["#6366f1","#0d9488"];
            const lightColors=["#ede9fe","#d1fae5"];
            return (
              <>
                {/* ملخص الفصلين */}
                <div className="grid gap-4" style={{gridTemplateColumns:`repeat(${avSems.length},1fr)`}}>
                  {avSems.map((s,i)=>{
                    const d=semData[s]; const g=gaGradeLabel(d.overall);
                    return (
                      <div key={s} className="rounded-2xl p-5 border-2" style={{background:lightColors[i],borderColor:colors[i]+"44"}}>
                        <div className="text-center mb-3">
                          <div className="text-sm font-black mb-1" style={{color:colors[i]}}>{s}</div>
                          <CircleProgress value={d.overall} max={100} color={colors[i]} size={90} sublabel="%"/>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div><div className="text-lg font-black" style={{color:colors[i]}}>{d.count}</div><div className="text-xs text-gray-500">طالب</div></div>
                          <div><div className="text-lg font-black text-green-600">{d.passRate}%</div><div className="text-xs text-gray-500">نجاح</div></div>
                          <div><div className="text-lg font-black text-red-500">{d.failed}</div><div className="text-xs text-gray-500">دور ثانٍ</div></div>
                        </div>
                        {/* توزيع التقديرات */}
                        <div className="mt-3">
                          <GradeBarChart height={80} data={GRADE_ORDER.map(g=>({label:g,value:d.grades[g]||0}))}/>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* مقارنة مادة بمادة */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <div className="px-5 py-3 border-b" style={{background:"#1e3a5f"}}>
                    <h3 className="font-black text-white text-sm">📊 مقارنة المواد بين الفترتين</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead style={{background:"#f8fafc"}}>
                        <tr>
                          <th className="px-4 py-3 text-right text-xs font-black text-gray-500">المادة</th>
                          {avSems.map((s,i)=><th key={s} className="px-3 py-3 text-center text-xs font-black" style={{color:colors[i]}}>{s.replace("الفصل","ف")}</th>)}
                          {avSems.length>=2 && <th className="px-3 py-3 text-center text-xs font-black text-gray-400">الفرق</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {subjNames.map((sub,i)=>{
                          const vals=avSems.map(s=>semData[s]?.subStats[sub]?.avg||0);
                          const diff=vals.length>=2?Math.round((vals[0]-vals[1])*100)/100:0;
                          const diffColor=diff>0?"#16a34a":diff<0?"#dc2626":"#6b7280";
                          return (
                            <tr key={sub} className={i%2===0?"":"bg-gray-50"} style={{borderBottom:"1px solid #f3f4f6"}}>
                              <td className="px-4 py-3 font-bold text-gray-800 text-xs">{sub}</td>
                              {vals.map((v,j)=>{
                                const g=gaGradeLabel(v);
                                return <td key={j} className="px-3 py-3 text-center">
                                  <span className="font-black text-sm px-2 py-0.5 rounded-full" style={{background:g.bg,color:g.c}}>{v}%</span>
                                </td>;
                              })}
                              {avSems.length>=2 && <td className="px-3 py-3 text-center font-black text-sm" style={{color:diffColor}}>
                                {diff>0?"+":""}{diff}% {diff>0?"▲":diff<0?"▼":"="}
                              </td>}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* رسم بياني المقارنة */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-black text-gray-800 mb-4 text-sm">📈 الرسم البياني المقارن</h3>
                  <div className="space-y-3">
                    {subjNames.map(sub=>(
                      <div key={sub}>
                        <div className="text-xs font-bold text-gray-700 mb-1">{sub}</div>
                        <div className="space-y-1">
                          {avSems.map((s,i)=>{
                            const v=semData[s]?.subStats[sub]?.avg||0;
                            const g=gaGradeLabel(v);
                            return (
                              <div key={s} className="flex items-center gap-2">
                                <span className="text-xs font-bold flex-shrink-0" style={{width:40,color:colors[i]}}>{s.replace("الفصل ","ف")}</span>
                                <div className="flex-1 h-5 rounded-full overflow-hidden" style={{background:"#f3f4f6"}}>
                                  <div className="h-full rounded-full flex items-center justify-end pr-2"
                                    style={{width:v+"%",background:colors[i],opacity:.85}}>
                                    {v>10&&<span className="text-white text-xs font-black">{v}%</span>}
                                  </div>
                                </div>
                                <span className="text-xs font-black w-12 text-right" style={{color:g.c}}>{v}%</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 justify-center mt-3">
                    {avSems.map((s,i)=>(
                      <span key={s} className="flex items-center gap-1 text-xs font-bold" style={{color:colors[i]}}>
                        <span className="inline-block w-4 h-3 rounded" style={{background:colors[i]}}/>{s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* - التقرير الكامل - */}
      {tab==="report" && (
        <div className="space-y-4">
          {!analytics ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border"><div className="text-4xl mb-2">📄</div><div className="font-black text-gray-400">استورد بيانات أولاً</div></div>
          ) : (
            <>
              {/* ملخص إحصائي */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-gray-800 text-sm">📊 ملخص النتائج</h3>
                  <div className="text-xs text-gray-400">{stage} — {sem} — {analytics.total} طالب</div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    {l:"المعدل العام",v:analytics.oa+"%",c:"#6366f1",bg:"#ede9fe"},
                    {l:"نسبة النجاح",v:analytics.passRate+"%",c:"#10b981",bg:"#dcfce7"},
                    {l:"دور ثانٍ",v:analytics.failed,c:"#ef4444",bg:"#fee2e2"},
                    {l:"أقوى مادة",v:(analytics.best||"").substring(0,8),c:"#0ea5e9",bg:"#e0f2fe"},
                    {l:"أضعف مادة",v:(analytics.worst||"").substring(0,8),c:"#f97316",bg:"#ffedd5"},
                    {l:"أعلى معدل",v:analytics.mx+"%",c:"#16a34a",bg:"#dcfce7"},
                    {l:"أدنى معدل",v:analytics.mn+"%",c:"#dc2626",bg:"#fee2e2"},
                    {l:"إجمالي الطلاب",v:analytics.total,c:"#7c3aed",bg:"#f5f3ff"},
                  ].map(k=>(
                    <div key={k.l} className="rounded-2xl p-3" style={{background:k.bg}}>
                      <div className="text-xs font-bold opacity-60" style={{color:k.c}}>{k.l}</div>
                      <div className="text-xl font-black mt-1" style={{color:k.c}}>{k.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* توصيات */}
              <div className="rounded-2xl p-5 border-2 border-indigo-200 bg-indigo-50">
                <h3 className="font-black text-indigo-800 mb-3 text-sm">💡 التوصيات التربوية</h3>
                <div className="space-y-2 text-sm text-indigo-800">
                  {analytics.failed>0 && <div className="flex gap-2"><span>🔄</span><span>يوجد <strong>{analytics.failed}</strong> طالب يحتاج اختبار الدور الثاني — يحتفظ بـ40 ويُختبر من 60</span></div>}
                  <div className="flex gap-2"><span>📉</span><span>المادة الأضعف: <strong>{analytics.worst}</strong> ({analytics.ss[analytics.worst]?.avg}%) — تحتاج دعماً وخطة تحسين</span></div>
                  <div className="flex gap-2"><span>📈</span><span>نسبة النجاح {analytics.passRate}% {analytics.passRate>=90?"ممتازة 🎉":analytics.passRate>=70?"جيدة وتستحق تعزيزها":"تحتاج خطة تحسين عاجلة"}</span></div>
                  <div className="flex gap-2"><span>🏆</span><span>أفضل مادة: <strong>{analytics.best}</strong> ({analytics.ss[analytics.best]?.avg}%) — نموذج يُحتذى به</span></div>
                </div>
              </div>
              {/* أزرار الطباعة */}
              <div className="grid grid-cols-2 gap-3">
                <button onClick={printReport}
                  className="py-4 rounded-2xl text-white font-black text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  style={{background:"linear-gradient(135deg,#1e3a5f,#6366f1)"}}>
                  🖨️ طباعة التقرير الكامل
                </button>
                <button onClick={()=>{
                  const sem1=students.filter(s=>s.stage===stage&&s.sem==="الفصل الأول");
                  const sem2=students.filter(s=>s.stage===stage&&s.sem==="الفصل الثاني");
                  if(!sem1.length||!sem2.length){alert("يلزم وجود بيانات الفصلين للمقارنة");return;}
                  setTab("comparison");
                }}
                  className="py-4 rounded-2xl text-white font-black text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  style={{background:"linear-gradient(135deg,#0d9488,#059669)"}}>
                  🔄 مقارنة الفترتين
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const GA_CC = ["#2dd4bf","#f472b6","#818cf8","#fb923c","#34d399","#f87171","#a78bfa","#fbbf24","#38bdf8","#e879f9","#84cc16","#06b6d4"];

const GA_RULES = [
  "يُنفذ التقويم التكويني باستمرار بعد كل وحدة دراسية في جميع المواد",
  "يتم إجراء اختبارات تحريرية قصيرة من (20) درجة مرتين على الأقل خلال الفترة الدراسية",
  "المواد المُقوَّمة ختامياً: الرياضيات والعربية + الإنجليزية والعلوم (باقي الصفوف)",
  "تُطبق النسبة الشرطية (20%) من درجة الاختبار التحريري في المواد المُقوَّمة ختامياً",
  "عند إخفاق الطالب يحتفظ بـ (40) درجة ويُختبر الدور الثاني من (60) درجة",
  "لا يُمنح الطالب درجة كاملة في المشاركة في المقرر الذي غاب فيه بدون عذر",
  "لا يُعاد للطالب المتغيب بدون عذر عن الاختبارات القصيرة",
];


const GdRing = ({ v, c, l, sub }) => <div style={{ display: "grid", justifyItems: "center", gap: 4, minWidth: 110 }}><div className="gd-ring" style={{ "--p": v == null ? 0 : v, "--c": c }}><div><b>{v == null ? "—" : maAr(Math.round(v)) + "٪"}</b><small>{l}</small></div></div>{sub && <small style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b", textAlign: "center" }}>{sub}</small>}</div>;

const gdHijM = dk => { try { const p = {}; new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { month: "long", year: "numeric" }).formatToParts(maDate(dk)).forEach(x => { p[x.type] = x.value; }); return { k: `${p.year}|${p.month}`, l: p.month }; } catch { return { k: dk.slice(0, 7), l: dk.slice(0, 7) }; } };

function GuardianDossier({ me, d, setTab, onRep }) {
  const [X, setX] = useState(d && d.X ? d.X : null); const [nb, setNb] = useState(null); const [flt, setFlt] = useState("all");
  const today = maKey(new Date());
  useEffect(() => { let on = true;
    if (d && d.X) setX(d.X); else spxLoad("2000-01-01", today, me.ck).then(r => { if (on) setX(spxCompute(r)); }).catch(() => { if (on) setX({ list: [], classes: [] }); });
    if (String(me.ck).startsWith("3-")) Promise.all([maGet(`school-nafsbook-idx/${me.sid}`), maGet(`school-nafsbook-tc/${me.sid}`), maGet(`school-nafsbook-open/${me.ck}`), maGet(`school-nafsbook-seen/${me.sid}/at`)]).then(([i, t, o, sa]) => { if (on) setNb({ i: ptObj(i), t: ptObj(t), o: ptObj(o), sa }); }).catch(() => {});
    return () => { on = false; }; }, [me.sid, me.ck]);
  if (!X) return <div className="pt-item text-center" style={{ fontWeight: 900, color: "#64748b" }}>⏳ جارٍ إعداد الملف الشامل…</div>;
  const s = X.list.find(x => x.sid === me.sid) || null; const c = (X.classes || []).find(x => x.ck === me.ck);
  const absD = s ? s.absD : [...maArr(d.abs)].sort(); const nAbs = absD.length; const L = gdLvl(nAbs);
  const lateN = s ? s.late : maArr(d.lat).length; const first = String(me.name || "").split(" ")[0];
  const absPct = s && s.days ? Math.round(1000 * nAbs / s.days) / 10 : null; const latePct = s && s.pres ? Math.round(1000 * s.late / s.pres) / 10 : null;
  // الأشهر الهجرية
  const MO = {}; absD.forEach(k => { const m = gdHijM(k); (MO[m.k] = MO[m.k] || { l: m.l, a: 0, t: 0, k: k }).a++; }); maArr(s ? s.lateL : d.lat).forEach(x => { const m = gdHijM(x.dk); (MO[m.k] = MO[m.k] || { l: m.l, a: 0, t: 0, k: x.dk }).t++; });
  const months = Object.values(MO).sort((a, b) => a.k.localeCompare(b.k)); const mx = Math.max(1, ...months.map(m => Math.max(m.a, m.t)));
  // تقييم المعلمين: أحدث تصنيف لكل مادة
  const bySub = {}; maArr(d.cls).forEach(r => { const k = r.subject || "تقييم عام"; if (!bySub[k] || (r.at || 0) > (bySub[k].at || 0)) bySub[k] = r; });
  // كل الملاحظات في خط زمني واحد
  const TL = [];
  if (s) { s.bnPos.forEach(x => TL.push({ g: "pos", dk: x.dk, ic: x.c.ic || "⭐", t: x.c.t, n: x.note, by: x.by, c: "#15803d" }));
    s.bnNeg.forEach(x => TL.push({ g: "neg", dk: x.dk, ic: x.c.ic || "⚠️", t: x.c.t, n: x.note, by: x.by, c: "#be123c" }));
    s.dc.forEach(x => TL.push({ g: "neg", dk: x.dk, ic: x.c.ic || "📌", t: x.c.t, n: x.note, by: x.by, c: "#9f1239" }));
    s.sdNotes.forEach(x => TL.push({ g: "tch", dk: x.dk, ic: "👨‍🏫", t: x.subject ? `ملاحظة معلم ${x.subject}` : "ملاحظة معلم", n: x.txt, c: "#1d4ed8" })); }
  Object.values(maArr(d.cls)).forEach(r => SC_DIMS.forEach(dm => { const nt = r.it && r.it[SC_NK[dm.k]]; if (nt) TL.push({ g: "tch", dk: r.at ? maKey(new Date(r.at)) : "", ic: dm.ic, t: `${r.subject || "تقييم"} • ${dm.t}`, n: nt, by: r.teacher, c: "#4f46e5" }); }));
  if (nb) Object.entries(nb.t).forEach(([b, pg]) => Object.entries(ptObj(pg)).forEach(([p, x]) => { if (x && x.t) TL.push({ g: "tch", dk: x.at ? maKey(new Date(x.at)) : "", ic: "📚", t: `مراجع نافس – ${{ math: "الرياضيات", sci: "العلوم", ar: "لغتي" }[b] || b} ص ${maAr(p)}`, n: x.t, by: x.by, c: "#7c3aed" }); }));
  TL.sort((a, b) => String(b.dk).localeCompare(String(a.dk)));
  const TLf = TL.filter(x => flt === "all" || x.g === flt);
  const nbPages = nb ? Object.values(nb.i).reduce((t, b) => t + Object.keys(ptObj(b)).length, 0) : 0; const nbOpen = nb ? Object.values(nb.o).reduce((t, b) => t + Object.keys(ptObj(b)).length, 0) : 0;
  const IC = { "🚫": "ban", "⏰": "clock", "📅": "calendar", "👨‍🏫": "users", "📝": "pen", "📚": "book" };
  const card = (ic, t, ch, bc = "#64748b") => <div className="pt-item" style={{ borderTop: `4px solid ${bc}` }}><div className="flex items-center gap-2"><span className="gd-ch" style={{ background: bc + "1a", color: bc }}><GdIco n={IC[ic] || "file"} /></span><b style={{ fontSize: 15.5 }}>{t}</b></div><div style={{ marginTop: 10 }}>{ch}</div></div>;
  const excS = absExcSet(s, d.exc); const excN = absD.filter(k => excS.has(k)).length;
  const goNafs = () => { try { localStorage.setItem("nafsbook-stu-v1", JSON.stringify({ id: me.sid, name: me.name, ck: me.ck, nh: me.nh, until: Date.now() + 30 * 864e5 })); } catch {} window.location.hash = "marji"; window.location.reload(); };
  return <div className="grid gap-3"><style>{GD_CSS}</style>
    <div className="pt-item" style={{ background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}>
      <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 17, display: "inline-flex", alignItems: "center", gap: 8 }}><GdIco n="file" s={20} /> الملف الشامل — {me.name}</b><span style={{ marginRight: "auto", fontSize: 12, fontWeight: 800, opacity: .85 }}>{s && X.T ? spxRangeTxt(X) : "منذ بداية العام"}</span>{s && <button className="ma-btn" style={{ background: "#fbbf24", color: "#1f2937", border: "none" }} onClick={() => printWindow(spxStudentHTML([s], X))}><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><GdIco n="download" s={16} /> تحميل التقرير PDF</span></button>}</div>
      <div className="flex gap-3 flex-wrap justify-around" style={{ marginTop: 14, background: "rgba(255,255,255,.96)", borderRadius: 18, padding: "12px 8px", color: "#0f172a" }}>
        <GdRing v={s ? s.attPct : null} c={s && s.attPct != null && s.attPct < 90 ? "#dc2626" : "#16a34a"} l="الحضور" sub={c && c.attPct != null ? `متوسط الفصل ${maAr(c.attPct)}٪` : ""} />
        <GdRing v={s ? s.punct : null} c="#0891b2" l="الحضور في الموعد" sub={s && s.late ? `${maAr(s.late)} تأخر • ${maAr(s.lateMins)} دقيقة` : "بلا تأخر 🌟"} />
        <GdRing v={s ? s.ev : null} c="#7c3aed" l="التقييم" sub={s && s.ev != null ? spxEvLv(s.ev).l : "لم يُقيَّم بعد"} />
        <div style={{ display: "grid", gap: 6, alignContent: "center", minWidth: 130 }}>
          <div style={{ background: "#f0fdf4", borderRadius: 12, padding: "6px 10px", fontWeight: 900, color: "#15803d", display: "flex", alignItems: "center", gap: 6 }}><GdIco n="star" s={16} /> إيجابية: {maAr(s ? s.pos : 0)}</div>
          <div style={{ background: "#fff1f2", borderRadius: 12, padding: "6px 10px", fontWeight: 900, color: "#be123c", display: "flex", alignItems: "center", gap: 6 }}><GdIco n="shield" s={16} /> ملاحظات: {maAr(s ? s.neg : maArr(d.bn).filter(r => r.neg).length)}</div>
          {s && s.rD && <div style={{ background: "#eff6ff", borderRadius: 12, padding: "6px 10px", fontWeight: 900, color: "#1d4ed8", display: "flex", alignItems: "center", gap: 6 }}><GdIco n="medal" s={16} /> الانضباط: {maAr(s.rD)} من {maAr(s.cn)}</div>}
        </div>
      </div>
    </div>

    <GdSummons me={me} d={d} onRep={onRep} />

    {card("🚫", `الغياب: ${maAr(nAbs)} ${nAbs === 1 ? "يوم" : "أيام"}${absPct != null ? ` — ${maAr(absPct)}٪ من أيام الدراسة` : ""}`, <>
      {nAbs > 0 && <div className="flex gap-2 flex-wrap" style={{ marginBottom: 4 }}>{excN > 0 && <span className="gd-tag" style={{ background: "#dcfce7", color: "#15803d" }}>بعذر مقبول: {maAr(excN)}</span>}<span className="gd-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>بدون عذر: {maAr(nAbs - excN)}</span></div>}
      <div className="gd-lad">{GD_LADDER.map(x => <i key={x.n} style={{ left: `${x.n / 11 * 100}%` }}><span>{maAr(x.n)} {x.n === 3 ? "تنبيه" : x.n === 5 ? "استدعاء" : "إنذار"}</span></i>)}<em style={{ right: `${100 - Math.min(97, Math.max(3, nAbs / 11 * 100))}%` }}>{first}: {maAr(nAbs)}</em></div>
      <div style={{ borderRadius: 14, padding: "10px 12px", background: L ? L.bg : "#f0fdf4", color: L ? L.c : "#15803d", fontWeight: 900, fontSize: 14 }}>{L ? `${L.t} — ${L.m}` : nAbs ? `غياب محدود — بقي ${maAr(3 - nAbs)} ${3 - nAbs === 1 ? "يوم" : "أيام"} على التنبيه الأول` : "لا غياب — انتظام كامل، بارك الله فيه"}{nAbs > 0 && nAbs < GD_ABS_SUMMON && <div style={{ fontSize: 12.5, fontWeight: 800, marginTop: 4, color: "#9a3412" }}>بقي {maAr(GD_ABS_SUMMON - nAbs)} {GD_ABS_SUMMON - nAbs === 1 ? "يوم" : "أيام"} على حد استدعاء ولي الأمر ({maAr(GD_ABS_SUMMON)} أيام)</div>}</div>
      {nAbs > 0 && <div className="flex gap-1 flex-wrap mt-2">{[...absD].reverse().slice(0, 12).map(k => <span key={k} className="pt-st" style={{ background: excS.has(k) ? "#f0fdf4" : "#fef2f2", color: excS.has(k) ? "#15803d" : "#b91c1c" }}>{maDay(maDate(k))} {maHijri(maDate(k))}{excS.has(k) ? " • بعذر" : ""}</span>)}{nAbs > 12 && <button className="gd-chip" onClick={() => setTab("abs")}>الكل ←</button>}</div>}
    </>, L ? L.c : "#16a34a")}

    {card("⏰", `التأخر الصباحي: ${maAr(lateN)} مرة${latePct != null ? ` (${maAr(latePct)}٪ من أيام حضوره)` : ""}`, <>
      <div className="flex gap-2 flex-wrap">{s && [[`${maAr(s.lateMins)} دقيقة`, "مجموع التأخر"], [`${maAr(s.lateAvg)} د`, "متوسط التأخر"], [maAr(s.lateP1), "بعد الحصة الأولى"], [`${maAr(s.lateMax)} د`, "أطول تأخر"]].map(([v, l]) => <div key={l} style={{ flex: "1 1 110px", background: "#fff7ed", borderRadius: 12, padding: "8px 10px", textAlign: "center" }}><b style={{ fontSize: 18, color: "#c2410c" }}>{v}</b><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{l}</div></div>)}</div>
      <div style={{ marginTop: 8, borderRadius: 12, padding: "8px 12px", fontWeight: 900, fontSize: 13.5, background: lateN >= GD_LATE_WARN ? "#fee2e2" : lateN ? "#fff7ed" : "#f0fdf4", color: lateN >= GD_LATE_WARN ? "#b91c1c" : lateN ? "#c2410c" : "#15803d" }}>{lateN >= GD_LATE_WARN ? `تأخر متكرر (${maAr(lateN)} مرات) — يؤثر على الحصة الأولى وانضباط الطالب` : lateN ? `بقي ${maAr(GD_LATE_WARN - lateN)} قبل تنبيه التأخر المتكرر` : "لم يتأخر أبدًا"}</div>
    </>, lateN >= GD_LATE_WARN ? "#b91c1c" : "#ea580c")}

    {months.length > 0 && card("📅", "الغياب والتأخر شهرًا بشهر", <>
      <div className="gd-mon">{months.map(m => <div key={m.k}><div className="bb"><i style={{ height: `${m.a / mx * 100}%`, background: "#dc2626", minHeight: m.a ? 4 : 0 }} title={`غياب ${m.a}`} /><i style={{ height: `${m.t / mx * 100}%`, background: "#f59e0b", minHeight: m.t ? 4 : 0 }} title={`تأخر ${m.t}`} /></div><small>{m.l}</small><small style={{ color: "#94a3b8" }}>{maAr(m.a)} • {maAr(m.t)}</small></div>)}</div>
      <div className="flex gap-3 mt-2" style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}><span><i style={{ display: "inline-block", width: 10, height: 10, background: "#dc2626", borderRadius: 3 }} /> غياب</span><span><i style={{ display: "inline-block", width: 10, height: 10, background: "#f59e0b", borderRadius: 3 }} /> تأخر</span></div>
    </>, "#334155")}

    {card("👨‍🏫", "تقييم المعلمين", <>
      {s && s.evN > 0 && <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>{SD_CR.map(cr => { const v = s.evPer[cr.k]; const lv = spxEvLv(v); return <div key={cr.k} style={{ background: cr.soft, borderRadius: 14, padding: "8px 10px" }}><div style={{ fontSize: 12.5, fontWeight: 900, color: cr.ac }}>{cr.ic} {cr.t}</div><div style={{ height: 8, borderRadius: 9, background: "#fff", margin: "6px 0", overflow: "hidden" }}><i style={{ display: "block", height: "100%", width: `${v || 0}%`, background: cr.ac }} /></div><b style={{ fontSize: 13, color: lv.c }}>{v == null ? "—" : `${maAr(v)}٪ • ${lv.l}`}</b></div>; })}</div>}
      {Object.keys(bySub).length > 0 ? <div className="grid gap-2 mt-2">{Object.entries(bySub).map(([sub, r]) => <div key={sub} className="flex items-center gap-2 flex-wrap" style={{ padding: "8px 10px", borderRadius: 12, background: "#f8fafc" }}><b style={{ fontSize: 14, minWidth: 110 }}>📚 {sub}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{r.teacher}</span><span className="flex gap-1 flex-wrap" style={{ marginRight: "auto" }}>{SC_DIMS.map(dm => { const i = r.it[dm.k]; if (i == null) return null; const [l, cc, bg] = scLv(dm.k, i); return <span key={dm.k} className="pt-st" style={{ background: bg, color: cc }}>{dm.ic} {l}</span>; })}</span></div>)}</div>
        : !(s && s.evN) && <div style={{ color: "#94a3b8", fontWeight: 800 }}>لم يُسجَّل تقييم من المعلمين بعد</div>}
    </>, "#7c3aed")}

    {card("📝", `الملاحظات المسجّلة (${maAr(TL.length)})`, <>
      <div className="flex gap-2 flex-wrap">{[["all", "الكل"], ["pos", `إيجابية (${maAr(TL.filter(x => x.g === "pos").length)})`], ["neg", `سلوكية (${maAr(TL.filter(x => x.g === "neg").length)})`], ["tch", `من المعلمين (${maAr(TL.filter(x => x.g === "tch").length)})`]].map(([k, l]) => <button key={k} className={`gd-chip ${flt === k ? "on" : ""}`} onClick={() => setFlt(k)}>{l}</button>)}</div>
      <div className="grid gap-2 mt-2">{TLf.slice(0, 40).map((x, i) => <div key={i} className="gd-tl" style={{ "--c": x.c }}><span className="gd-tli" style={{ "--c": x.c }}><GdIco n={x.g === "pos" ? "star" : x.g === "neg" ? "alert" : x.ic === "📚" ? "book" : "user"} s={16} /></span><div style={{ flex: 1, minWidth: 0 }}><div className="flex gap-2 flex-wrap" style={{ alignItems: "baseline" }}><b style={{ fontSize: 13.5, color: x.c }}>{x.t}</b>{x.dk && <small style={{ fontWeight: 800, color: "#94a3b8" }}>{maDay(maDate(x.dk))} {maHijri(maDate(x.dk))}</small>}{x.by && <small style={{ fontWeight: 800, color: "#94a3b8" }}>• {x.by}</small>}</div>{x.n && <div style={{ fontSize: 13, fontWeight: 700, color: "#334155", marginTop: 2 }}>{x.n}</div>}</div></div>)}
        {!TLf.length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 10 }}>{flt === "neg" ? "🌟 لا ملاحظات سلوكية" : "لا يوجد"}</div>}</div>
    </>, "#be123c")}

    {String(me.ck).startsWith("3-") && card("📚", "مراجع نافس", <div className="flex items-center gap-3 flex-wrap">
      <div style={{ flex: 1, minWidth: 180, fontWeight: 800, fontSize: 13.5, lineHeight: 1.9 }}>{nb ? <>حلّ {maAr(nbPages)} صفحة في دفتره{nb.sa ? ` • آخر دخول ${ptWhen(nb.sa)}` : " • لم يدخل بعد"}{nbOpen ? <><br /><b style={{ color: "#1d4ed8" }}>📝 {maAr(nbOpen)} اختبار أسبوعي متاح الآن</b></> : ""}</> : "⏳"}</div>
      <button className="ma-btn pri" onClick={goNafs}>📚 افتح مراجع نافس</button></div>, "#7c3aed")}

    <details className="gd-how"><summary>كيف تُحسب هذه الأرقام؟</summary>
      <div>• <b>أيام الدراسة المرصودة{s ? ` (${maAr(s.days)} يوم)` : ""}:</b> الأيام التي رُصد فيها كشف الحضور لفصل الطالب{X && X.T && X.T.first ? ` منذ ${maDay(maDate(X.T.first))} ${maHijri(maDate(X.T.first))}` : ""}.</div>
      <div>• <b>الغياب:</b> كل يوم سُجّل فيه الطالب غائبًا في كشف فصله (بهويته أو باسمه)، ويُحسب اليوم مرة واحدة مهما تكرر. <b>نسبة الحضور</b> = (أيام الدراسة − الغياب) ÷ أيام الدراسة.</div>
      <div>• <b>بعذر مقبول:</b> يوم غياب يقع ضمن عذر رفعه ولي الأمر في «الأعذار» وقبلته المدرسة.</div>
      <div>• <b>التأخر:</b> كل يوم سُجّل فيه في سجل التأخر الصباحي، والدقائق من بداية الطابور حتى وقت وصوله. <b>الحضور في الموعد</b> = (أيام حضوره − مرات تأخره) ÷ أيام حضوره.</div>
      <div>• <b>الملاحظات السلوكية:</b> الملاحظات المسجّلة عليه في «متابعة السلوك» و«الانضباط»، والإيجابية تُعرض منفصلة.</div>
      <div>• <b>تقييم المعلمين:</b> متوسط تقييمات المعلمين اليومية (المشاركة، الواجبات، الأدوات، السلوك) محوّلة إلى نسبة.</div>
      <div>• الأرقام في أعلى الصفحة وفي «تقريري» وهنا من المصدر نفسه، فهي متطابقة دائمًا.</div>
    </details>
    {maArr(d.reps).some(GD_PENDING) && <button className="ma-btn pri" style={{ justifySelf: "start" }} onClick={() => setTab("alerts")}>📨 لديكم تنبيهات أو دعوات من المدرسة بانتظار الرد ←</button>}
  </div>;
}


export { DutyReportSheet, DutyReportsTab, DutySignSheet, DutyTeacherView, ExcReport, FormativeGradebookPage, GalleryPage, GradeAnalysisPage, GuardianDossier };
