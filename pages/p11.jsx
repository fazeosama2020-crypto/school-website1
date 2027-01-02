// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
import { sbLoad, sbFind } from "../SigBank.jsx";
import { sigLoad, actSignLoad, ActDocs, adApi, AnnAckBox, AnnAckPick, AnnAckGuardian, annAckApi, ACT_LEAD, ANN_HTML_CSS, ANN_NODE, ASM_CFG, ASM_NODE, AbsenceStatsPage, ActCards, ActPlans, ActivitiesPage, AdminAttendancePage, AnnAudience, AnnDateLine, AnnT, AnnViews, AttendanceAnalysisPage, CV_PLAN, CV_VN, DB, DailyAttendanceTrackerPage, FIREBASE_URL, FONTS, HIJRI_MONTHS, HealthPlan, LIC_NODE, LOGO_URL, MA_CSS, MA_LV, MA_META, MA_ROSTER, MOE_LOGO, NQ_SCHOOL, PH_NODE, PT_ROLE_LBL, PT_STAFF, PT_STAFF_ROLES, PeriodPicker, PhoneBook, PublicComments, RMT_DEF, SB_NODE, SCHOOL_LOGO, SC_AC, SC_ACM, SC_DIMS, SC_META, SC_NK, SC_NODE, SC_SUBJECTS, SDX_CSS, SDX_DEF_CFG, SDX_NODE, SDX_SCHOOL, SIGREQ, SP, ST2, STT_CSS, SbTrackPanel, SdxCount, SigPadMini, StudentActivity, TT_ABS, TT_ACK, TT_CFG, TT_LOG, TT_LVC, TT_NODE, TT_OLD, TT_ORD, TT_PDF, TT_SO, TT_SUBC, TT_TQ, TeacherAccountsSection, TeacherNamesManager, TtClock, TtCountModal, TtEditor, WEEK_DAYS, WaBtn, _rmtCfgC, achApi, actApi, annFit, apApi, asmCut, asmDays, asmEff, asmHij, asmK, asmLateM, asmTeachers, cvDayMap, cvNorm, cx, dpApi, fbPatch, fbRange, fmtGreg, fmtHijri, generateWeekDays, gregorianToHijri, hdRemDay, hijriToGregorian, hpApi, inCompute, inHdr, inLoad, inOpen, inSig, licHash, licNormId, licParseStaffFile, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maKey, maNextWork, maOff, maOffName, maPad, maPut, mlFmtT, mlToMin, pLabel, phOf, printWindow, ptEsc, ptGuessRole, ptId, ptObj, ptReadRosters, ptVals, pushSend, readFileAsync, rosApply, rosItems, rosPlan, rosSum, rrRange, scCSS, scLv, scSummary, sdx12, sdxClean, sdxCompute, sdxDate, sdxDayName, sdxDur, sdxGreg, sdxHij, sdxHolidays, sdxKey, sdxNum, sdxPad, sdxShort, sdxTm, sigTk, sttAtT, sttBusy, sttCk, sttClassOf, sttFindMe, sttHM, sttNorm, sttPlan, sttRes, sttSlotsOn, sttWkAll, sttWkCalc, sttWkLoad, trWho, ttAbsAt, ttAbsLbl, ttAbsRng, ttBreak, ttClean, ttDayIdx, ttDetail, ttFixCfg, ttFixTimes, ttFresh, ttHMnow, ttK, ttKindR, ttPTo, ttPrintTeachers, ttRemTimes, ttRk, ttShort, ttSoTxt, ttStamp, ttStampTxt, ttTKey, waUrl, weekLabel, wkStart } from "../App.jsx";

function ttXlsxParse(XLSX, wb, fname) {
  const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
  const nz = s => String(s == null ? "" : s).replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).trim();
  const DN = DAYS.map(nz);
  const dayOf = s => { const t = nz(s); for (let i = 0; i < 5; i++) if (t.includes(DN[i])) return i; return -1; };
  let best = null;
  for (const sn of wb.SheetNames) {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "", raw: false });
    for (let h = 0; h < Math.min(8, rows.length); h++) {
      const r1 = rows[h] || [], r2 = rows[h + 1] || [];
      const nameCol = r1.findIndex(v => /معلم|الاسم|اسم/.test(nz(v)));
      if (nameCol < 0) continue;
      const map = {}; let cur = -1, two = false;
      const W = Math.max(r1.length, r2.length);
      for (let j = 0; j < W; j++) {
        if (j === nameCol) continue;
        const d = dayOf(r1[j]); if (d >= 0) cur = d;
        let p = NaN; const m1 = nz(r1[j]).match(/(\d)\s*$/);
        if (d >= 0 && m1) p = +m1[1] - 1;
        else if (/^\d$/.test(nz(r2[j]))) { p = +nz(r2[j]) - 1; two = true; }
        if (cur >= 0 && p >= 0 && p < 7) map[j] = { d: cur, p };
      }
      const n = Object.keys(map).length;
      if (n >= 25 && (!best || n > best.n)) best = { sn, rows, h, nameCol, map, n, start: h + (two ? 2 : 1) };
    }
  }
  if (!best) return { err: "لم أجد ورقة فيها عمود «المعلم» وأعمدة الأيام والحصص (مثل: الأحد 1 … الخميس 7، أو صف للأيام وتحته أرقام الحصص)." };
  const T = [], subs = [], C = {}, RS = {}, warn = [];
  DAYS.forEach(d => { RS[d] = Array.from({ length: 7 }, () => [null, null, null]); });
  const clsKey = s => {
    const t = nz(s); let m = t.match(/(\d)\s*م\s*\/\s*(\d+)/) || t.match(/(\d)\s*\/\s*(\d+)/) || t.match(/(\d)\s*-\s*(\d+)/);
    if (m) return m[1] + "-" + m[2];
    m = t.match(/(اول|ثاني|ثالث)\s*(?:متوسط|م)?\s*(\d+)/); if (m) return (["اول", "ثاني", "ثالث"].indexOf(m[1]) + 1) + "-" + m[2];
    return null;
  };
  let nL = 0, nS = 0;
  for (let r = best.start; r < best.rows.length; r++) {
    const row = best.rows[r] || [];
    const name = String(row[best.nameCol] || "").replace(/^\s*(أ\/|أ\.|الأستاذ|الاستاذ)\s*/, "").replace(/\s+/g, " ").trim();
    if (!name || /^\d+$/.test(name) || name.length < 3) continue;
    const ti = T.length; T.push(name);
    for (const [j, { d, p }] of Object.entries(best.map)) {
      const v = String(row[j] || "").trim(); if (!v) continue;
      const sb = nz(v).match(/(انتظار|احتياط)\s*(\d)/);
      if (sb) { const k = +sb[2] - 1; if (k >= 0 && k < 3) { if (RS[DAYS[d]][p][k] != null) warn.push(`احتياط ${k + 1} مكرر: ${DAYS[d]} الحصة ${p + 1}`); RS[DAYS[d]][p][k] = ti; nS++; } continue; }
      const ck = clsKey(v);
      if (!ck) { warn.push(`لم أفهم الخانة «${v.replace(/\n/g, " ")}» للمعلم ${name}`); continue; }
      let sub = v.split(/\n/).map(x => x.trim()).filter(x => x && !clsKey(x) && !/½/.test(x))[0] || v.replace(/\d\s*م?\s*[\/-]\s*\d+/, "").replace(/(أول|اول|ثاني|ثالث)\s*(متوسط)?\s*\d+/, "").replace(/[-–\n]/g, " ").trim();
      sub = sub.replace(/\s+/g, " ").trim() || "مادة";
      let si = subs.indexOf(sub); if (si < 0) { si = subs.length; subs.push(sub); }
      if (!C[ck]) C[ck] = Array.from({ length: 5 }, () => Array.from({ length: 7 }, () => [-1, -1]));
      if (C[ck][d][p][1] >= 0) warn.push(`تعارض: الفصل ${ck} ${DAYS[d]} الحصة ${p + 1} عند أكثر من معلم`);
      C[ck][d][p] = [si, ti]; nL++;
    }
  }
  if (!T.length || !nL) return { err: "قرأت الورقة لكن لم أجد حصصًا. اكتب في كل خانة المادة ثم الفصل، مثل: رياضيات 1م/1، أو «انتظار 1»." };
  let times = null;
  const tsn = wb.SheetNames.find(s => /وقات|توقيت/.test(s));
  if (tsn) {
    const tr = XLSX.utils.sheet_to_json(wb.Sheets[tsn], { header: 1, defval: "", raw: false });
    const hm = v => { const m = String(v).match(/(\d{1,2}):(\d{2})/); if (!m) return null; let h = +m[1]; if (/م|PM/i.test(String(v)) && h < 12) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
    const tt = tr.map(r => [hm(r[1]), hm(r[2])]).filter(x => x[0] && x[1]);
    if (tt.length >= 7) times = tt.slice(0, 7);
  }
  const S = [...subs, "احتياط 1", "احتياط 2", "احتياط 3"];
  const last = T.map(n => n.split(" ").slice(-1)[0]);
  const A = T.map((n, i) => last.filter(x => x === last[i]).length > 1 ? n[0] + "." + last[i] : last[i]);
  const keys = Object.keys(C).sort((a, b) => { const [x1, y1] = a.split("-").map(Number), [x2, y2] = b.split("-").map(Number); return x1 - x2 || y1 - y2; });
  const C2 = {}; keys.forEach(k => C2[k] = C[k]);
  const tt = { ver: "xlsx-" + Date.now(), at: Date.now(), src: "استيراد Excel" + (fname ? " — " + fname : ""), D: DAYS.slice(), P: 7, T, A, S, SA: S.map(s => s.slice(0, 8)), C: C2, RS, R: RS };
  if (times) tt.times = times;
  const empty = []; keys.forEach(k => { let n = 0; C2[k].forEach(d => d.forEach(c => { if (c[1] < 0) n++; })); if (n) empty.push(`${k}: ${n}`); });
  return { tt, times, sum: { sheet: best.sn, teachers: T.length, classes: keys.length, lessons: nL, standby: nS, subjects: subs.length, empty }, warn: [...new Set(warn)] };
}

function TtExcelImport({ by, onClose, onSaved }) {
  const [res, setRes] = React.useState(null); const [err, setErr] = React.useState(""); const [busy, setBusy] = React.useState(false); const [fn, setFn] = React.useState("");
  const onFile = async f => { setErr(""); setRes(null); if (!f) return; setFn(f.name); setBusy(true);
    try { const XLSX = await loadXLSX(); const wb = XLSX.read(await f.arrayBuffer()); const r = ttXlsxParse(XLSX, wb, f.name); if (r.err) setErr(r.err); else setRes(r); } catch (e) { setErr("تعذّرت قراءة الملف. تأكد أنه ملف Excel (xlsx)."); }
    setBusy(false); };
  const save = async () => { if (!res) return; setBusy(true);
    try { const [a, c] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG)]); await maPut(TT_OLD, { tt: a || null, cfg: c || null, at: Date.now() });
      const nt = { ...res.tt, at: Date.now(), by }; const ok = await maPut(TT_NODE, nt);
      if (ok && res.times) await maPut(TT_CFG, { ...(c && typeof c === "object" ? c : {}), times: res.times });
      setBusy(false); if (!ok) { setErr("⚠️ تعذّر حفظ الجدول."); return; } onSaved(nt, res.times);
    } catch (e) { setBusy(false); setErr("⚠️ تعذّر حفظ الجدول."); } };
  const S = res && res.sum;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} dir="rtl" onClick={e => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "min(620px,100%)", maxHeight: "90vh", overflow: "auto", padding: 18, borderTop: "5px solid #c09a3b" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}><b style={{ fontSize: 19, color: "#0d2547" }}>📥 استيراد جدول من Excel</b><button className="ma-btn" disabled={busy} onClick={onClose}>إغلاق</button></div>
        <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.8, margin: "10px 0" }}>ورقة «جدول المعلمين»: عمود باسم المعلم، ثم أعمدة الأيام والحصص (صف للأيام وتحته أرقام الحصص ١–٧، أو عناوين مثل «الأحد 1»). في كل خانة: المادة ثم الفصل (مثل: رياضيات 1م/1)، أو «انتظار 1/2/3». ورقة «أوقات الحصص» اختيارية: الحصة، من، إلى.</p>
        <label className="ma-btn" style={{ background: "#0d2547", color: "#fff", borderColor: "#0d2547", display: "inline-block", cursor: "pointer" }}>{busy && !res ? "⏳ جارٍ القراءة..." : "اختيار ملف Excel"}<input type="file" accept=".xlsx,.xls" hidden onChange={e => { onFile(e.target.files[0]); e.target.value = ""; }} /></label>
        {fn && <span style={{ marginInlineStart: 8, fontSize: 13 }}>{fn}</span>}
        {err && <div style={{ marginTop: 12, padding: 10, borderRadius: 10, background: "#fde0de", color: "#7f1d1d", fontWeight: 700 }}>{err}</div>}
        {S && <div style={{ marginTop: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 8 }}>
            {[["المعلمون", S.teachers], ["الفصول", S.classes], ["الحصص", S.lessons], ["الاحتياط", S.standby], ["المواد", S.subjects]].map(([a, b]) => <div key={a} style={{ border: "1px solid #e2e8f0", borderRadius: 10, padding: "8px 10px" }}><div style={{ fontSize: 12, color: "#64748b" }}>{a}</div><b style={{ fontSize: 22, color: "#0d2547" }}>{b}</b></div>)}
          </div>
          <p style={{ fontSize: 13, color: "#475569" }}>الورقة: {S.sheet} • {res.times ? `أوقات الحصص من الملف (${res.times[0][0]} – ${res.times[6][1]})` : "أوقات الحصص الحالية تبقى كما هي"}{S.empty.length ? ` • خانات فارغة: ${S.empty.join("، ")}` : ""}</p>
          {res.warn.length > 0 && <details style={{ fontSize: 13, color: "#92400e" }}><summary>تنبيهات ({res.warn.length})</summary><ul>{res.warn.slice(0, 40).map((w, i) => <li key={i}>{w}</li>)}</ul></details>}
          <div style={{ marginTop: 12, padding: 10, borderRadius: 10, background: "#fff7e0", fontSize: 13 }}>سيحل هذا الجدول محل الجدول الحالي في كل الموقع (الشاشة الرئيسية، الحصص الآن، جداول المعلمين، الاحتياط)، ويُحفظ الحالي نسخةً احتياطية.</div>
          <button className="ma-btn" style={{ marginTop: 10, background: "#16a34a", color: "#fff", borderColor: "#16a34a" }} disabled={busy} onClick={save}>{busy ? "⏳ جارٍ الحفظ..." : "✅ اعتماد الجدول في الموقع"}</button>
        </div>}
      </div>
    </div>
  );
}

const maPrevWork = k => { const d = maDate(k); for (let i = 0; i < 40; i++) { d.setDate(d.getDate() - 1); const x = maKey(d); if (!maOff(x)) return x; } return k; };

function HolDayBanner({ dk, onGo, what = "الرصد" }) {
  const nm = maOffName(dk); if (!nm) return null; const D = maDate(dk); const p = maPrevWork(dk), n = maNextWork(dk); const today = maKey(new Date());
  return <div className="ma-card p-3 flex items-center gap-3 flex-wrap" dir="rtl" style={{ border: "2px solid #a8874a", background: "linear-gradient(135deg,#fffbeb,#fff 60%)" }}>
    <span style={{ fontSize: 34 }}>🌴</span>
    <div style={{ flex: "1 1 240px", minWidth: 0 }}><b style={{ fontSize: 16, color: "#12305a" }}>{maDay(D)} {maHijri(D)} — {nm}</b>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>يوم إجازة: لا يُطلب فيه {what}، ولا يُحتسب في النسب والإحصائيات. يمكنك مراجعة يوم سابق.</div></div>
    {onGo && <div className="flex gap-2 flex-wrap"><button className="ma-btn pri" onClick={() => onGo(p)}>◀ آخر يوم دوام: {maDay(maDate(p))} {maHijri(maDate(p))}</button>{n <= maKey(new Date(Date.now() + 60 * 864e5)) && <button className="ma-btn" onClick={() => onGo(n)}>أول يوم دوام بعدها ▶</button>}{dk !== today && <button className="ma-btn" onClick={() => onGo(today)}>اليوم</button>}</div>}
  </div>;
}

const TT_STD730 = [["07:30", "08:15"], ["08:15", "09:00"], ["09:00", "09:45"], ["10:05", "10:45"], ["10:45", "11:25"], ["11:25", "12:05"], ["12:05", "12:45"]];

function SttTimesEditor({ times, P, by, onClose, onSaved }) {
  // الدوام نهاراً: أي وقت قبل ٦ صباحاً يُفهم أنه بعد الظهر (١٢:٢٠ ص ← ١٢:٢٠ م)
  const fixPM = v => { const m = String(v || "").match(/^(\d{1,2}):(\d{2})/); if (!m) return v; const h = +m[1]; return h < 6 ? `${String(h + 12).padStart(2, "0")}:${m[2]}` : v; };
  const [t, setT] = useState(() => Array.from({ length: P }, (_, i) => [...(times[i] || ["", ""])].map(fixPM)));
  const [busy, setBusy] = useState(false);
  const shift = m => setT(x => x.map(([a, b]) => [a ? sttHM(mlToMin(a) + m) : a, b ? sttHM(mlToMin(b) + m) : b]));
  const err = t.map(([a, b], i) => { if (!a || !b) return "أكمل الوقت"; if (mlToMin(b) <= mlToMin(a)) return "النهاية قبل البداية"; const pe = i > 0 && t[i - 1][1] ? mlToMin(t[i - 1][1]) : null; if (pe != null && mlToMin(a) < pe) return "تتداخل مع السابقة"; return ""; });
  const save = async () => {
    if (err.some(Boolean)) return; setBusy(true);
    const c = ptObj(await maGet(TT_CFG)); const ok = await maPut(TT_CFG, { ...c, times: t, tAt: Date.now(), tBy: by || "" });
    setBusy(false); if (ok) onSaved(t); else alert("تعذّر الحفظ — تحقق من الاتصال");
  };
  const sb = { fontFamily: "inherit", cursor: "pointer", border: "1.5px solid #c7d2fe", background: "#eef2ff", color: "#3730a3", borderRadius: 12, padding: "6px 12px", fontWeight: 900, fontSize: 13 };
  return <div className="stt-sheet" onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16 }}>
    <div style={{ width: 44, height: 5, borderRadius: 9, background: "#cbd5e1", margin: "0 auto 12px" }} />
    <b style={{ fontSize: 17 }}>⏱ أوقات الحصص</b>
    <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "4px 0 10px" }}>تُطبَّق فوراً على لوحة «الحصص الآن» وشاشة العرض والجدول وبوابة الطلاب.</div>
    <div className="flex gap-2 flex-wrap items-center" style={{ marginBottom: 10 }}>
      <b style={{ fontSize: 13 }}>كل الحصص:</b>
      <button style={{ ...sb, background: "#fef3c7", borderColor: "#c9a227", color: "#7c2d12" }} onClick={() => setT(Array.from({ length: P }, (_, i) => [...(TT_STD730[i] || ["", ""])]))}>🕢 التوقيت المعتمد (يبدأ ٧:٣٠)</button>
      <button style={sb} onClick={() => shift(-10)}>تقديم ١٠ د</button>
      <button style={sb} onClick={() => shift(-5)}>تقديم ٥ د</button>
      <button style={sb} onClick={() => shift(5)}>تأخير ٥ د</button>
      <button style={sb} onClick={() => shift(10)}>تأخير ١٠ د</button>
    </div>
    <div className="grid gap-2" style={{ maxHeight: "55vh", overflow: "auto" }}>
      {t.map(([a, b], i) => { const gap = i > 0 && a && t[i - 1][1] ? mlToMin(a) - mlToMin(t[i - 1][1]) : 0; return <div key={i}>
        {gap > 0 && <div style={{ fontSize: 11.5, fontWeight: 800, color: "#0f766e", textAlign: "center", margin: "0 0 4px" }}>☕ فاصل {maAr(gap)} دقيقة</div>}
        <div className="flex gap-2 items-center flex-wrap" style={{ padding: "8px 10px", borderRadius: 14, background: err[i] ? "#fef2f2" : "#f8fafc", border: `1.5px solid ${err[i] ? "#fecaca" : "#eef2f7"}` }}>
          <b style={{ width: 82, fontSize: 13.5 }}>{TT_ORD[i]}</b>
          <input type="time" className="ma-inp" style={{ width: 130, height: 38 }} value={a} onChange={e => setT(x => x.map((y, j) => j === i ? [fixPM(e.target.value), y[1]] : y))} aria-label={`بداية الحصة ${TT_ORD[i]}`} />
          <span style={{ fontWeight: 900, color: "#94a3b8" }}>←</span>
          <input type="time" className="ma-inp" style={{ width: 130, height: 38 }} value={b} onChange={e => setT(x => x.map((y, j) => j === i ? [y[0], fixPM(e.target.value)] : y))} aria-label={`نهاية الحصة ${TT_ORD[i]}`} />
          <span style={{ fontSize: 12, fontWeight: 900, color: err[i] ? "#b91c1c" : "#64748b" }}>{err[i] || (a && b ? `${maAr(mlToMin(b) - mlToMin(a))} د` : "")}</span>
        </div>
      </div>; })}
    </div>
    <div className="flex gap-2 mt-3">
      <button className="ma-btn pri" disabled={busy || err.some(Boolean)} onClick={save}>{busy ? "⏳" : "💾 حفظ الأوقات"}</button>
      <button className="ma-btn" onClick={onClose}>إلغاء</button>
    </div>
  </div></div>;
}

const DR_CSS = `*{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:A4;margin:7mm}
.pg{border-color:#3730a3}.pg::before{background:linear-gradient(90deg,#1e1b4b,#3730a3,#0e7490,#d4a017)}th{background:#1e1b4b}
.dh{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;border-radius:18px;padding:12px 16px;margin:6px 0 10px;color:#fff;background:linear-gradient(135deg,#1e1b4b,#3730a3 60%,#0e7490)}
.dh small{font-size:10.5px;font-weight:800;opacity:.85}.dh b{font-size:18px}.dh p{margin:4px 0 0;font-size:11px;font-weight:700;opacity:.92;line-height:1.7}
.rg{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#fbbf24 calc(var(--p)*1%),rgba(255,255,255,.18) 0)}
.rg div{width:66px;height:66px;border-radius:50%;background:#1e1b4b;display:grid;place-items:center;text-align:center;font-size:18px;font-weight:900;line-height:1.05}.rg small{display:block;font-size:8px;font-weight:800;opacity:.85}
.kk{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:0 0 10px}.kk div{border-radius:12px;padding:7px 3px;text-align:center;font-weight:800;font-size:9.5px;border:1.5px solid}.kk b{display:block;font-size:20px;line-height:1.15}
h3{font-size:13px;margin:12px 0 6px;color:#1e1b4b;display:flex;align-items:center;gap:6px}h3::after{content:"";flex:1;height:2px;background:linear-gradient(90deg,#c7d2fe,transparent)}
table.pp td,table.ab td{font-size:10px}.bar{display:flex;height:9px;border-radius:999px;overflow:hidden;background:#f1f5f9;min-width:90px}.bar i{display:block;height:100%}
.tc{border:1.5px solid #e0e7ff;border-radius:14px;margin:0 0 8px;overflow:hidden;break-inside:avoid}
.tc .th{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:6px 10px;background:#eef2ff}.tc .th b{font-size:12px;color:#1e1b4b}
.tc table{margin:0}.tc td{font-size:9.8px}.pl{display:inline-block;border-radius:999px;padding:1px 8px;font-weight:900;font-size:9px;white-space:nowrap}
.ch{display:inline-block;border-radius:999px;padding:2px 9px;margin:2px;font-size:9.5px;font-weight:800;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}
.dr{border:1.5px dashed #a5b4fc;border-radius:14px;padding:8px 12px;margin-top:10px;min-height:70px;break-inside:avoid}.dr b{font-size:11.5px;color:#3730a3}.dr i{display:block;border-bottom:1px dotted #cbd5e1;height:18px}
tr{break-inside:avoid}.tt span{background:linear-gradient(135deg,#3730a3,#1e1b4b)}.sg .pn{color:#3730a3}`;

async function ttDayReport({ T, times, dk, di, log, absList, plan, by, subName }) {
  if (di < 0) { alert("لا يوجد دوام في هذا اليوم"); return; }
  const acks = ptObj(await maGet(TT_ACK)); const D = maDate(dk);
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const cell = (ck, p) => T.C[ck] && T.C[ck][di] && T.C[ck][di][p];
  const rows = Object.entries(ptObj(log)).filter(([k, v]) => v && typeof v === "object" && +k.split("_")[0] === di).map(([k, v]) => { const [d, p, ck] = k.split("_"); return { dk, d: +d, p: +p, ck, ...v }; });
  const auto = n => /^غياب المعلم/.test(String(n || ""));
  const hasNote = r => !!(r.cn || (r.note && !auto(r.note)));
  const kind = r => ttKindR(r);
  const P = times.map((t, p) => { const sch = cks.filter(ck => { const c = cell(ck, p); return c && c[0] >= 0; }).length; const R = rows.filter(r => r.p === p); const n = k => R.filter(r => kind(r) === k).length; return { p, t, sch, rec: R.length, ok: n("ok"), late: n("late"), early: n("early"), abs: n("absent"), sub: R.filter(r => r.st === "sub").length, note: R.filter(hasNote).length }; });
  const tot = k => P.reduce((a, x) => a + x[k], 0);
  const sch = tot("sch"), iss = tot("late") + tot("early") + tot("abs"), pct = sch ? Math.round((sch - iss) / sch * 100) : 100;
  const lateMin = rows.filter(r => r.st === "late").reduce((a, r) => a + (+r.mins || 0), 0);
  const K = [["#0f172a", "#f1f5f9", sch, "📚 الحصص المجدولة"], ["#15803d", "#dcfce7", tot("ok"), "✅ حضور منتظم"], ["#c2410c", "#ffedd5", tot("late"), `⏰ تأخر${lateMin ? ` (${maAr(lateMin)} د)` : ""}`], ["#7c3aed", "#ede9fe", tot("early"), "🚪 خروج مبكر"], ["#991b1b", "#fecaca", absList.length, "👤 معلمون غائبون"], ["#b91c1c", "#fee2e2", tot("abs"), "❌ حصص الغائبين"], ["#0f766e", "#ccfbf1", tot("sub"), "🔄 غُطّيت بالانتظار"], ["#0369a1", "#e0f2fe", tot("note"), "📝 ملاحظات"]];
  const kk = `<div class="kk" style="grid-template-columns:repeat(${K.length},1fr)">` + K.map(([c, bg, v, l]) => `<div style="background:${bg};color:${c};border-color:${c}44"><b>${maAr(v)}</b>${l}</div>`).join("") + `</div>`;
  const pp = P.map(x => { const w = v => x.sch ? v / x.sch * 100 : 0; const un = Math.max(0, x.sch - x.rec); return `<tr><td><b>${TT_ORD[x.p]}</b></td><td>${mlFmtT(x.t[0])} – ${mlFmtT(x.t[1])}</td><td>${maAr(x.sch)}</td><td style="color:#15803d;font-weight:900">${maAr(x.ok)}</td><td style="color:#c2410c;font-weight:900">${x.late ? maAr(x.late) : "—"}</td><td style="color:#7c3aed;font-weight:900">${x.early ? maAr(x.early) : "—"}</td><td style="color:#b91c1c;font-weight:900">${x.abs ? maAr(x.abs) : "—"}${x.sub ? `<br><small style="color:#0f766e">${maAr(x.sub)} انتظار</small>` : ""}</td><td style="color:#0369a1">${x.note ? maAr(x.note) : "—"}</td><td style="color:#94a3b8">${un ? maAr(un) : "✓"}</td><td><div class="bar"><i style="width:${w(x.ok)}%;background:#16a34a"></i><i style="width:${w(x.late)}%;background:#ea580c"></i><i style="width:${w(x.early)}%;background:#7c3aed"></i><i style="width:${w(x.abs)}%;background:#dc2626"></i></div></td></tr>`; }).join("");
  // الغائبون وتغطية حصصهم
  const ab = absList.map((ti, i) => { const my = []; times.forEach((_, p) => cks.forEach(ck => { const c = cell(ck, p); if (c && c[1] === ti) my.push({ p, ck }); })); const v = my.map(x => ptObj(log)[ttK(di, x.p, x.ck)] || null); const cov = v.filter(x => x && x.st === "sub"); const no = v.filter(x => x && x.st === "absent").length; const wait = my.filter(x => { const k = ttK(di, x.p, x.ck); return plan[k] && !plan[k].done; }).length; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(ttClean(T.T[ti]))}</b></td><td>${maAr(my.length)}</td><td style="color:#0f766e;font-weight:900">${maAr(cov.length)}</td><td style="color:#b91c1c;font-weight:900">${no ? maAr(no) : "—"}</td><td>${wait ? maAr(wait) : "—"}</td><td class="r">${[...new Set(cov.map(x => ttClean(T.T[x.sub])))].map(ptEsc).join("، ") || "—"}</td></tr>`; }).join("");
  // ملاحظات كل معلم
  const G = {}; rows.filter(r => r.st !== "ok" || hasNote(r)).forEach(r => { (G[r.ti] = G[r.ti] || []).push(r); });
  const ST = { ok: ["✅ حضر", "#15803d"], late: ["⏰ تأخر", "#c2410c"], early: ["🚪 خروج مبكر", "#7c3aed"], absent: ["❌ غياب بلا بديل", "#b91c1c"], sub: ["🔄 غياب — بديل", "#0f766e"], note: ["📝 ملاحظة", "#0369a1"] };
  const tcs = Object.entries(G).sort((a, b) => b[1].length - a[1].length || ttClean(T.T[a[0]]).localeCompare(ttClean(T.T[b[0]]), "ar")).map(([ti, R]) => {
    const A = ptObj(acks[ttTKey(T, +ti)]); const c = k => R.filter(r => (k === "absent" ? kind(r) === "absent" : r.st === k)).length;
    const chips = [["late", "⏰", "#c2410c"], ["early", "🚪", "#7c3aed"], ["absent", "❌", "#b91c1c"]].filter(([k]) => c(k)).map(([k, ic, col]) => `<span class="pl" style="background:${col};color:#fff">${ic} ${maAr(c(k))}</span>`).join(" ") + (R.filter(hasNote).length ? ` <span class="pl" style="background:#0369a1;color:#fff">📝 ${maAr(R.filter(hasNote).length)}</span>` : "");
    const tr = R.sort((a, b) => a.p - b.p).map(r => { const s = ST[r.st] || ST.note; const note = [r.note && !auto(r.note) ? r.note : "", r.cn ? `على الفصل: ${[r.cn.c, r.cn.t].filter(Boolean).join(" — ")}` : ""].filter(Boolean).join(" • "); const a = A[ttRk(r)]; return `<tr><td>${TT_ORD[r.p] || maAr(r.p + 1)}</td><td>${maClassName(r.ck)}</td><td>${ptEsc(subName(r.si))}</td><td><span class="pl" style="background:${s[1]}22;color:${s[1]}">${s[0]}</span></td><td class="r">${ptEsc(ttDetail(T, r)) || "—"}</td><td class="r">${ptEsc(note) || "—"}</td><td>${a ? `✓ ${maAr(new Date(a).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }))}` : `<span style="color:#94a3b8">لم يطّلع</span>`}</td></tr>`; }).join("");
    return `<div class="tc"><div class="th"><b>👤 أ. ${ptEsc(ttClean(T.T[ti]))}</b>${chips}</div><table><thead><tr><th>الحصة</th><th>الفصل</th><th>المادة</th><th>الحالة</th><th class="r">التفاصيل</th><th class="r">الملاحظة</th><th>اطّلاع المعلم</th></tr></thead><tbody>${tr}</tbody></table></div>`;
  }).join("");
  const teach = new Set(); cks.forEach(ck => times.forEach((_, p) => { const c = cell(ck, p); if (c && c[0] >= 0 && c[1] >= 0) teach.add(c[1]); }));
  const good = [...teach].filter(ti => !G[ti] && !absList.includes(ti)).map(ti => ttClean(T.T[ti])).sort((a, b) => a.localeCompare(b, "ar"));
  const unrec = sch - rows.filter(r => { const c = cell(r.ck, r.p); return c && c[0] >= 0; }).length;
  inOpen(`<section class="pg">${inHdr("التقرير اليومي لمتابعة سير الحصص الدراسية", `${maDay(D)}<br>${maHijri(D)}<br>${maGreg(D)}`)}
    <div class="dh"><div><small>ملخص اليوم</small><br><b>${maDay(D)} — ${maHijri(D)}</b><p>رُصدت ${maAr(rows.length)} حصة من ${maAr(sch)} حصة مجدولة${unrec > 0 ? ` • لم تُرصد ${maAr(unrec)}` : ""} • الغائبون: ${maAr(absList.length)} • معلمون عليهم ملاحظات: ${maAr(Object.keys(G).length)}</p></div><div class="rg" style="--p:${pct}"><div>${maAr(pct)}٪<small>انضباط الحصص</small></div></div></div>
    ${kk}
    <div style="font-size:10px;font-weight:800;color:#64748b;margin:-4px 0 8px">ℹ️ «حصص الغائبين» = عدد <b>الحصص</b> التي غاب معلمها (لا عدد المعلمين) — مثال: ٣ معلمين غائبين لهم ٧ حصص مرصودة.</div>
    <h3>🕒 سير الحصص حصةً بحصة</h3>
    <table class="pp"><thead><tr><th>الحصة</th><th>الوقت</th><th>المجدولة</th><th>✅ منتظم</th><th>⏰ تأخر</th><th>🚪 خروج</th><th>❌ حصص الغائبين</th><th>📝 ملاحظات</th><th>لم تُرصد</th><th style="width:18%">المؤشر</th></tr></thead><tbody>${pp}</tbody></table>
    ${absList.length ? `<h3>🚫 المعلمون الغائبون وتغطية حصصهم</h3><table class="ab"><thead><tr><th>م</th><th class="r">المعلم</th><th>حصصه اليوم</th><th>غُطّيت</th><th>دون بديل</th><th>بانتظار الاعتماد</th><th class="r">البدلاء</th></tr></thead><tbody>${ab}</tbody></table>` : ""}
    <h3>📝 ملاحظات اليوم لكل معلم (${maAr(Object.keys(G).length)})</h3>
    ${tcs || `<div style="text-align:center;padding:14px;font-weight:900;color:#15803d">🌟 لا توجد ملاحظات على المعلمين في هذا اليوم</div>`}
    ${good.length ? `<h3>🌟 معلمون بلا ملاحظات اليوم (${maAr(good.length)})</h3><div>${good.map(n => `<span class="ch">${ptEsc(n)}</span>`).join("")}</div>` : ""}
    <div class="dr"><b>✍️ توجيهات مدير المدرسة</b><i></i><i></i><i></i></div>
    <div class="sg"><div>وكيل الشؤون التعليمية<br><b class="pn">${ptEsc(by || "")}</b><span>............</span></div><div>تاريخ الاطلاع<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div></section>`, "التقرير اليومي لسير الحصص", DR_CSS);
}

const RR_SEC = [["kp", "📊 الملخص والمؤشرات"], ["day", "📅 السير اليومي للفترة"], ["tch", "👥 انضباط المعلمين (الحصص والطابور)"], ["tnote", "📝 ملاحظات المعلمين بالتفصيل"], ["asm", "🎺 حضور الطابور"], ["cls", "🏫 الفصول: الحضور والتأخر والملاحظات"], ["cnote", "🏷️ ملاحظات الفصول"], ["stu", "🎓 الطلاب الأكثر غياباً وتأخراً"], ["good", "🌟 المعلمون المنضبطون"], ["dir", "✍️ توجيهات المدير والتوقيعات"]];

async function ttRangeReport({ T, times, f, t, by, subName, secs, fs = 1.15 }) {
  const has = k => secs.includes(k);
  const [LOG, ABS, acfg, ASM, D] = await Promise.all([fbRange(TT_LOG, f, t), fbRange(TT_ABS, f, t), maGet(ASM_CFG), fbRange(ASM_NODE, f, t), inLoad(f, t).catch(() => null)]);
  const IC = D ? inCompute(D) : null;
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const days = []; for (let d = maDate(f); maKey(d) <= t; d.setDate(d.getDate() + 1)) { const k = maKey(d); if (maOff(k)) continue; const di = ttDayIdx(T, d); if (di < 0) continue; days.push({ k, di, D: new Date(d) }); }
  if (!days.length) { alert("لا توجد أيام دوام في هذه الفترة"); return; }
  const auto = n => /^غياب المعلم/.test(String(n || "")); const hasNote = r => !!(r.cn || (r.note && !auto(r.note)));
  const POS = /^(⭐|👍|💻|🎯)/;
  const TS = {}; const tOf = ti => TS[ti] = TS[ti] || { ti, n: ttClean(T.T[ti]), sch: 0, late: 0, lm: 0, early: 0, em: 0, ab: 0, abD: 0, pm: 0, sub: 0, pos: 0, neg: 0, notes: [], asm: {} };
  const CS = {}; const cOf = ck => CS[ck] = CS[ck] || { ck, cn: {}, list: [] };
  let schT = 0; const DR = [];
  days.forEach(({ k, di }) => {
    let sch = 0; cks.forEach(ck => times.forEach((_, p) => { const c = T.C[ck] && T.C[ck][di] && T.C[ck][di][p]; if (c && c[0] >= 0) { sch++; if (c[1] >= 0) tOf(c[1]).sch++; } }));
    schT += sch;
    const rows = Object.entries(ptObj(LOG[k])).filter(([kk, v]) => v && typeof v === "object" && +kk.split("_")[0] === di).map(([kk, v]) => { const [d, pp, ck] = kk.split("_"); return { dk: k, d: +d, p: +pp, ck, ...v }; });
    const n = x => rows.filter(r => ttKindR(r) === x).length;
    const ab = Object.values(ptObj(ABS[k])).filter(x => x && x.ti != null); ab.forEach(x => tOf(+x.ti).abD++);
    rows.forEach(r => { if (r.ti == null) return; const o = tOf(+r.ti); const kd = ttKindR(r);
      if (r.st === "late") { o.late++; o.lm += +r.mins || 0; } else if (r.st === "early") { o.early++; o.em += +r.out || 0; } else if (kd === "absent") o.ab++; else if (kd === "perm") o.pm++;
      if (r.st === "sub" && r.sub != null && r.sub >= 0) tOf(+r.sub).sub++;
      const nt = r.note && !auto(r.note) ? r.note : ""; if (nt) { if (POS.test(nt)) o.pos++; else o.neg++; }
      if (r.st === "late" || r.st === "early" || kd === "absent" || nt) o.notes.push({ k, p: r.p, ck: r.ck, si: r.si, st: r.st, kd, det: ttDetail(T, r), nt });
      if (r.cn && (r.cn.c || r.cn.t)) { const c = cOf(r.ck); const cat = r.cn.c || "أخرى"; c.cn[cat] = (c.cn[cat] || 0) + 1; c.list.push({ k, p: r.p, cat, t: r.cn.t || "", ti: r.ti }); }
    });
    const att = D ? Object.values(ptObj(D.att && D.att[k])) : []; const sa = att.reduce((a, r) => a + maArr(r && r.absent).length, 0), st = att.reduce((a, r) => a + (+(r && r.total) || 0), 0);
    const sl = D ? Object.values(ptObj(D.late && D.late[k])).length : 0;
    DR.push({ k, sch, rec: rows.length, late: n("late"), early: n("early"), abs: n("absent"), sub: rows.filter(r => r.st === "sub").length, tab: ab.length, sa, st, sl, notes: rows.filter(hasNote).length });
  });
  // الطابور
  const AL = asmTeachers(acfg); const ad = asmDays(acfg, ASM, f, t).filter(k => days.some(d => d.k === k)); const AS = AL.map(x => { const c = { p: 0, l: 0, lx: 0, x: 0, o: 0, a: 0, g: 0, lm: 0 }; ad.forEach(k => { const e = asmEff(acfg, ptObj(ASM[k]), k, x.k); if (e && e.st) { c[e.st] = (c[e.st] || 0) + 1; if (e.r) c.lm += asmLateM(e.r, asmCut(acfg, ASM[k])); } }); return { n: x.n, k: x.k, c }; });
  const asmByName = {}; AS.forEach(a => { asmByName[asmK(ttClean(a.n))] = a; });
  Object.values(TS).forEach(o => { const a = asmByName[asmK(o.n)]; if (a) o.asm = a.c; });
  const asmN = AS.reduce((a, x) => a + ad.length, 0), asmIss = AS.reduce((a, x) => a + x.c.l + x.c.lx + x.c.x + x.c.o + x.c.a + x.c.g, 0), asmP = asmN ? Math.round((asmN - asmIss) / asmN * 100) : null;
  const sum = k => DR.reduce((a, x) => a + x[k], 0);
  const iss = sum("late") + sum("early") + sum("abs"), pct = schT ? Math.round((schT - iss) / schT * 100) : 100;
  const sAbs = sum("sa"), sTot = sum("st"), sAtt = sTot ? Math.round((1 - sAbs / sTot) * 1000) / 10 : null;
  const bnNeg = IC ? Object.values(IC.S).reduce((a, x) => a + x.bnNeg, 0) : 0;
  const lmT = Object.values(TS).reduce((a, o) => a + o.lm, 0);
  const tIss = o => o.late + o.early + o.ab + o.abD + o.neg + (o.asm.a || 0) + (o.asm.l || 0) + (o.asm.o || 0) + (o.asm.g || 0);
  const tPct = o => o.sch ? Math.max(0, Math.round((o.sch - o.late - o.early - o.ab) / o.sch * 100)) : null;
  const TL = Object.values(TS).filter(o => o.sch || o.abD || o.notes.length).sort((a, b) => tIss(b) - tIss(a) || a.n.localeCompare(b.n, "ar"));
  const pcol = v => v == null ? "#94a3b8" : v >= 95 ? "#15803d" : v >= 85 ? "#b45309" : "#b91c1c";
  const dash = v => v ? maAr(v) : "—";
  const per = f === t ? maHijri(maDate(f)) : `من ${maHijri(maDate(f))} إلى ${maHijri(maDate(t))}`; const ttl = days.length <= 5 && f !== t ? "التقرير الأسبوعي الشامل" : days.length > 5 ? "التقرير الشهري الشامل" : "التقرير الشامل";
  const H = [];
  if (has("kp")) { const K = [["#0f172a", "#f1f5f9", days.length, "📅 أيام الدوام"], ["#0f172a", "#f8fafc", schT, "📚 الحصص المجدولة"], ["#c2410c", "#ffedd5", sum("late"), `⏰ تأخر عن الحصص${lmT ? ` (${maAr(lmT)} د)` : ""}`], ["#7c3aed", "#ede9fe", sum("early"), "🚪 خروج مبكر"], ["#b91c1c", "#fee2e2", Object.values(TS).reduce((a, o) => a + o.abD, 0), "❌ غياب معلمين (يوم)"], ["#0f766e", "#ccfbf1", sum("sub"), "🔄 حصص انتظار"], ["#6d28d9", "#f3e8ff", asmP == null ? "—" : asmP + "٪", "🎺 انضباط الطابور"], ["#0369a1", "#e0f2fe", sAtt == null ? "—" : sAtt + "٪", "🎓 حضور الطلاب"], ["#ea580c", "#fff7ed", sum("sl"), "🌅 تأخر صباحي (طلاب)"], ["#be123c", "#ffe4e6", bnNeg, "📝 ملاحظات سلوكية"]];
    H.push(`<div class="dh"><div><small>ملخص الفترة</small><br><b>${per}</b><p>${maAr(days.length)} يوم دوام • ${maAr(schT)} حصة مجدولة • رُصدت ${maAr(sum("rec"))} • ملاحظات الحصص ${maAr(sum("notes"))} • معلمون عليهم ملاحظات ${maAr(TL.filter(o => tIss(o)).length)}</p></div><div class="rg" style="--p:${pct}"><div>${maAr(pct)}٪<small>انضباط الحصص</small></div></div></div><div class="kk" style="grid-template-columns:repeat(5,1fr)">${K.map(([c, bg, v, l]) => `<div style="background:${bg};color:${c};border-color:${c}44"><b>${typeof v === "number" ? maAr(v) : String(v).replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x])}</b>${l}</div>`).join("")}</div>`); }
  if (has("day")) H.push(`<h3>📅 السير اليومي خلال الفترة</h3><table><thead><tr><th>اليوم</th><th>التاريخ</th><th>المجدولة</th><th>رُصد</th><th>⏰ تأخر</th><th>🚪 خروج</th><th>❌ غياب حصص</th><th>🔄 انتظار</th><th>غياب معلمين</th><th>انضباط الحصص</th><th>غياب الطلاب</th><th>تأخر صباحي</th></tr></thead><tbody>${DR.map(x => { const v = x.sch ? Math.round((x.sch - x.late - x.early - x.abs) / x.sch * 100) : null; return `<tr><td><b>${maDay(maDate(x.k))}</b></td><td>${asmHij(maDate(x.k))}</td><td>${maAr(x.sch)}</td><td>${maAr(x.rec)}</td><td style="color:#c2410c">${dash(x.late)}</td><td style="color:#7c3aed">${dash(x.early)}</td><td style="color:#b91c1c">${dash(x.abs)}</td><td style="color:#0f766e">${dash(x.sub)}</td><td>${dash(x.tab)}</td><td><b style="color:${pcol(v)}">${v == null ? "—" : maAr(v) + "٪"}</b></td><td>${x.st ? `${maAr(x.sa)} <small>(${maAr(Math.round(x.sa / x.st * 1000) / 10)}٪)</small>` : "—"}</td><td>${dash(x.sl)}</td></tr>`; }).join("")}<tr style="background:#eef2ff;font-weight:900"><td colspan="2">الإجمالي</td><td>${maAr(schT)}</td><td>${maAr(sum("rec"))}</td><td>${maAr(sum("late"))}</td><td>${maAr(sum("early"))}</td><td>${maAr(sum("abs"))}</td><td>${maAr(sum("sub"))}</td><td>${maAr(sum("tab"))}</td><td>${maAr(pct)}٪</td><td>${maAr(sAbs)}</td><td>${maAr(sum("sl"))}</td></tr></tbody></table>`);
  if (has("tch")) H.push(`<h3>👥 انضباط المعلمين خلال الفترة</h3><table><thead><tr><th>م</th><th class="r">المعلم</th><th>الحصص</th><th>⏰ تأخر (د)</th><th>🚪 خروج (د)</th><th>غياب (يوم)</th><th>حصص غياب</th><th>🔄 انتظار غطّاه</th><th>📝 ملاحظات +/−</th><th>🎺 الطابور: لم يحضر / متأخر / مستأذن / غائب</th><th>انضباط الحصص</th></tr></thead><tbody>${TL.map((o, i) => { const v = tPct(o); const a = o.asm; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(o.n)}</b></td><td>${maAr(o.sch)}</td><td style="color:#c2410c">${o.late ? `${maAr(o.late)} <small>(${maAr(o.lm)})</small>` : "—"}</td><td style="color:#7c3aed">${o.early ? `${maAr(o.early)} <small>(${maAr(o.em)})</small>` : "—"}</td><td style="color:#b91c1c;font-weight:900">${dash(o.abD)}</td><td>${dash(o.ab)}</td><td style="color:#0f766e">${dash(o.sub)}</td><td>${o.pos || o.neg ? `<span style="color:#15803d">+${maAr(o.pos)}</span> / <span style="color:#b91c1c">−${maAr(o.neg)}</span>` : "—"}</td><td>${a && Object.keys(a).length ? `${dash(a.a)} / ${dash((a.l || 0) + (a.lx || 0))} / ${dash(a.x)} / ${dash(a.g)}` : "—"}</td><td><b style="color:${pcol(v)}">${v == null ? "—" : maAr(v) + "٪"}</b></td></tr>`; }).join("")}</tbody></table>`);
  if (has("tnote")) { const W = TL.filter(o => o.notes.length); H.push(`<h3>📝 ملاحظات المعلمين بالتفصيل (${maAr(W.length)} معلم)</h3>${W.map(o => `<div class="tc"><div class="th"><b>👤 أ. ${ptEsc(o.n)}</b>${o.late ? `<span class="pl" style="background:#c2410c;color:#fff">⏰ ${maAr(o.late)}</span>` : ""}${o.early ? `<span class="pl" style="background:#7c3aed;color:#fff">🚪 ${maAr(o.early)}</span>` : ""}${o.ab ? `<span class="pl" style="background:#b91c1c;color:#fff">❌ ${maAr(o.ab)}</span>` : ""}${o.pos ? `<span class="pl" style="background:#15803d;color:#fff">⭐ ${maAr(o.pos)}</span>` : ""}${o.neg ? `<span class="pl" style="background:#0369a1;color:#fff">📝 ${maAr(o.neg)}</span>` : ""}</div><table><thead><tr><th>التاريخ</th><th>الحصة</th><th>الفصل</th><th>المادة</th><th class="r">الحالة والتفاصيل</th><th class="r">الملاحظة</th></tr></thead><tbody>${o.notes.sort((a, b) => a.k.localeCompare(b.k) || a.p - b.p).map(r => `<tr><td>${maDay(maDate(r.k)).replace("ال", "")} ${asmHij(maDate(r.k), false)}</td><td>${TT_ORD[r.p] || maAr(r.p + 1)}</td><td>${maClassName(r.ck)}</td><td>${ptEsc(subName(r.si))}</td><td class="r">${ptEsc(r.det || (r.kd === "absent" ? "غياب" : "—"))}</td><td class="r">${ptEsc(r.nt) || "—"}</td></tr>`).join("")}</tbody></table></div>`).join("") || `<div class="ok">🌟 لا توجد ملاحظات على المعلمين خلال الفترة</div>`}`); }
  if (has("asm") && AS.length) { const A2 = AS.filter(a => a.c.l + a.c.lx + a.c.x + a.c.o + a.c.a + a.c.g).sort((x, y) => (y.c.a + y.c.g + y.c.l + y.c.o) - (x.c.a + x.c.g + x.c.l + x.c.o)); H.push(`<h3>🎺 حضور المعلمين للطابور (${maAr(ad.length)} يوم حصر • الانضباط ${asmP == null ? "—" : maAr(asmP) + "٪"})</h3>${A2.length ? `<table><thead><tr><th>م</th><th class="r">المعلم</th><th>✅ حضر</th><th>⏰ متأخر (د)</th><th>🕐 تأخر لظرف</th><th>📝 مستأذن</th><th>🚶 لم يحضر الطابور</th><th>🏃 خرج دون إذن</th><th>🚫 غائب</th><th>الانضباط</th></tr></thead><tbody>${A2.map((a, i) => { const c = a.c; const v = ad.length ? Math.round((ad.length - c.l - c.lx - c.x - c.o - c.a - c.g) / ad.length * 100) : null; return `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(a.n)}</b></td><td>${maAr(c.p)}</td><td style="color:#c2410c">${c.l ? `${maAr(c.l)} <small>(${maAr(c.lm)})</small>` : "—"}</td><td>${dash(c.lx)}</td><td>${dash(c.x)}</td><td style="color:#b91c1c;font-weight:900">${dash(c.a)}</td><td>${dash(c.o)}</td><td>${dash(c.g)}</td><td><b style="color:${pcol(v)}">${v == null ? "—" : maAr(v) + "٪"}</b></td></tr>`; }).join("")}</tbody></table>` : `<div class="ok">🌟 جميع المعلمين حضروا الطابور طوال الفترة</div>`}`); }
  if (has("cls") && IC) { const CL = Object.values(IC.C).sort((a, b) => a.ck.localeCompare(b.ck, "en", { numeric: true })); H.push(`<h3>🏫 الفصول خلال الفترة</h3><table><thead><tr><th class="r">الفصل</th><th>الطلاب</th><th>نسبة الحضور</th><th>أيام الغياب</th><th>تأخر صباحي</th><th>ملاحظات صفية</th><th>ملاحظات سلوكية</th><th>🔴 خطر</th><th>🟡 متابعة</th><th>المؤشر</th></tr></thead><tbody>${CL.map(c => { const cs = CS[c.ck]; const cn = cs ? Object.values(cs.cn).reduce((a, b) => a + b, 0) : 0; const ar = c.attRate == null ? null : Math.round(c.attRate * 1000) / 10; return `<tr><td class="r"><b>${maClassName(c.ck)}</b></td><td>${maAr(c.n)}</td><td><b style="color:${pcol(ar)}">${ar == null ? "—" : maAr(ar) + "٪"}</b></td><td>${dash(c.absN)}</td><td>${dash(c.lateN)}</td><td>${dash(cn)}</td><td>${dash(c.bnN || 0)}</td><td style="color:#b91c1c">${dash(c.r)}</td><td style="color:#b45309">${dash(c.y)}</td><td><b>${maAr(c.score)}</b></td></tr>`; }).join("")}</tbody></table>`); }
  if (has("cnote")) { const CC = Object.values(CS).filter(c => c.list.length).sort((a, b) => b.list.length - a.list.length); H.push(`<h3>🏷️ ملاحظات المعلمين على الفصول (${maAr(CC.reduce((a, c) => a + c.list.length, 0))})</h3>${CC.length ? `<table><thead><tr><th class="r">الفصل</th><th>العدد</th><th class="r">التصنيف</th><th class="r">آخر الملاحظات</th></tr></thead><tbody>${CC.map(c => `<tr><td class="r"><b>${maClassName(c.ck)}</b></td><td>${maAr(c.list.length)}</td><td class="r">${Object.entries(c.cn).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${ptEsc(k)} (${maAr(v)})`).join("، ")}</td><td class="r" style="font-size:.9em">${c.list.slice(-4).map(x => `${asmHij(maDate(x.k), false)}: ${ptEsc(x.t || x.cat)}${x.ti != null ? ` — ${ptEsc(ttClean(T.T[x.ti]))}` : ""}`).join("<br>")}</td></tr>`).join("")}</tbody></table>` : `<div class="ok">لا توجد ملاحظات على الفصول</div>`}`); }
  if (has("stu") && IC) { const S = Object.values(IC.S); const tA = S.filter(x => x.abs.length).sort((a, b) => b.abs.length - a.abs.length).slice(0, 15), tL = S.filter(x => x.late.length).sort((a, b) => b.late.length - a.late.length).slice(0, 15), tB = S.filter(x => x.bnNeg).sort((a, b) => b.bnNeg - a.bnNeg).slice(0, 10);
    const li = (L, f) => L.length ? `<table><tbody>${L.map((x, i) => `<tr><td style="width:18px">${maAr(i + 1)}</td><td class="r">${ptEsc(x.name)}</td><td>${maClassName(x.ck).replace(" متوسط", "")}</td><td><b>${maAr(f(x))}</b></td></tr>`).join("")}</tbody></table>` : `<div class="ok">🌟 لا يوجد</div>`;
    H.push(`<h3>🎓 الطلاب الأكثر غياباً وتأخراً وملاحظات</h3><div class="g3"><div><b class="g3h" style="color:#b91c1c">🚫 الأكثر غياباً (أيام)</b>${li(tA, x => x.abs.length)}</div><div><b class="g3h" style="color:#c2410c">⏰ الأكثر تأخراً صباحياً</b>${li(tL, x => x.late.length)}</div><div><b class="g3h" style="color:#be123c">📝 الأكثر ملاحظات سلوكية</b>${li(tB, x => x.bnNeg)}</div></div>`); }
  if (has("good")) { const G = Object.values(TS).filter(o => o.sch && !tIss(o)).map(o => o.n).sort((a, b) => a.localeCompare(b, "ar")); if (G.length) H.push(`<h3>🌟 معلمون منضبطون بلا ملاحظات طوال الفترة (${maAr(G.length)})</h3><div>${G.map(n => `<span class="ch">${ptEsc(n)}</span>`).join("")}</div>`); }
  if (has("dir")) H.push(`<div class="dr"><b>✍️ توجيهات مدير المدرسة</b><i></i><i></i><i></i></div><div class="sg"><div>وكيل الشؤون التعليمية<br><b class="pn">${ptEsc(by || "")}</b><span>............</span></div><div>تاريخ الاطلاع<br><span>............</span></div><div>مدير المدرسة<br><b class="pn">${SP.principalShort}</b><span>............</span></div></div>`);
  const z = n => `${(n * fs).toFixed(1)}px`;
  inOpen(`<section class="pg">${inHdr(ttl, `${per.replace(" إلى ", "<br>إلى ")}`)}${H.join("")}</section>`, ttl, DR_CSS + `@page{size:A4;margin:7mm}table{font-size:${z(9.8)}}td,th{padding:${z(3)} ${z(4)}}.tc td{font-size:${z(9.5)}}h3{font-size:${z(13)};break-after:avoid;page-break-after:avoid}.dh p{font-size:${z(11)}}.kk div{font-size:${z(9.5)}}.kk b{font-size:${z(18)}}.ok{border:1.5px solid #86efac;background:#f0fdf4;border-radius:10px;padding:8px 12px;font-weight:800;font-size:${z(11)};text-align:center}.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.g3h{display:block;font-size:${z(11)};margin-bottom:3px}.g3 td{font-size:${z(9.5)}}`);
}

function SchoolTimetablePage({ by = "الإدارة", canEdit = true, ro = false, me = null }) {
  const [tt, setTt] = useState(null); const [times0, setTimes0] = useState(null);
  const [dateK, setDateK] = useState(maKey(new Date()));
  const [log, setLog] = useState({}); const [absO, setAbsO] = useState({});
  const [view, setView] = useState(ro ? "tch" : "cls"); const [sel, setSel] = useState(""); const [mode, setMode] = useState("day"); const [cmp, setCmp] = useState(null);
  const [cell, setCell] = useState(null); const [addA, setAddA] = useState(false); const [q, setQ] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [now, setNow] = useState(new Date()); const [showPlan, setShowPlan] = useState(null);
  const [rr, setRr] = useState(null); const [cnt, setCnt] = useState(false); const [wkS, setWkS] = useState(null);
  useEffect(() => { if (!tt) return; let on = true; setWkS(null); sttWkLoad(ttFresh(tt), dateK).then(r => { if (on) setWkS(r); }).catch(() => { if (on) setWkS({ dk: dateK, err: 1 }); }); return () => { on = false; }; }, [tt, dateK]);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const [tEd, setTEd] = useState(false); const [jEd, setJEd] = useState(false); const [xImp, setXImp] = useState(false);
  useEffect(() => { (async () => {
    let [a, c] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG)]);
    const stale = ttFresh(a) === TT_PDF && a !== TT_PDF;
    if (stale) {
      if (canEdit && !ro) { await maPut(TT_OLD, { tt: a || null, cfg: c || null, at: Date.now() }); const ok = await maPut(TT_NODE, { ...TT_PDF, by }); await maPut(TT_CFG, { ...(c && typeof c === "object" ? c : {}), times: TT_PDF.times }); if (ok) toast(`✅ اعتُمد الجدول المحدَّث (${TT_PDF.src}) — فصول + معلمون + احتياط ١/٢/٣، والقديم محفوظ نسخةً احتياطية`); }
      a = TT_PDF; c = { ...(c || {}), times: TT_PDF.times };
    }
    setTt(a); setTimes0(ttFixTimes(c && Array.isArray(c.times) ? c.times : TT_PDF.times)); ttFixCfg(c);
    if (ro && me) { const i = sttFindMe(a, me.name); if (i >= 0) setSel(String(i)); }
  })(); }, []);
  const loadDay = async () => { const [l, ab] = await Promise.all([maGet(`${TT_LOG}/${dateK}`), maGet(`${TT_ABS}/${dateK}`)]); setLog(l && typeof l === "object" ? l : {}); setAbsO(ab && typeof ab === "object" ? ab : {}); };
  useEffect(() => { loadDay(); const t = setInterval(() => { if (!cell && !addA) loadDay(); }, 45000); return () => clearInterval(t); }, [dateK, cell, addA]);
  // الزيارات الصفية لهذا اليوم (تظهر في الجدول اليومي)
  const [cvv, setCvv] = useState({});
  useEffect(() => { if (!tt) return; let alive = true; maGet(CV_PLAN).then(pl => { if (alive) setCvv(cvDayMap(pl, tt, dateK)); }).catch(() => {}); return () => { alive = false; }; }, [tt, dateK]);
  if (!tt) return <div className="p-10 text-center font-bold text-gray-400">⏳ جاري تحميل الجدول…</div>;
  const vAt = (ti, p) => cvv[`${ti}_${p}`];
  const visL = Object.values(cvv).sort((a, b) => (a.p < 0 ? 99 : a.p) - (b.p < 0 ? 99 : b.p));

  const T = tt; const D = maDate(dateK); const isToday = dateK === maKey(new Date());
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const di = ttDayIdx(T, D);
  const remD = hdRemDay(dateK); const times = remD ? ttRemTimes(dateK, T.P) : (times0 || TT_PDF.times).slice(0, T.P);
  const nowM = now.getHours() * 60 + now.getMinutes();
  const curP = isToday ? times.findIndex(([a, b]) => nowM >= mlToMin(a) && nowM < mlToMin(b)) : -1;
  const absList = remD ? [] : Object.values(absO).filter(x => x && x.ti != null).sort((a, b) => (a.o || 0) - (b.o || 0)).map(x => +x.ti);
  const absRng = ttAbsRng(absO);
  const plan = sttPlan(T, di, absList, log, absRng, wkS && wkS.dk === dateK && wkS.quota ? wkS : null);
  const subName = si => si >= 0 ? (T.SA && T.SA[si]) || T.S[si] : "—";
  const sc = si => TT_SUBC[si % TT_SUBC.length] || "#64748b";
  const canRec = !ro && (isToday || canEdit);
  const meIdx = me ? sttFindMe(T, me.name) : -1;

  const putLog = async (d, p, ck, v) => {
    const k = ttK(d, p, ck); const rec = v ? { ...v, ...ttStamp(log[k], times, p, isToday), by, at: Date.now() } : null;
    setLog(o => { const n = { ...o }; if (rec) n[k] = rec; else delete n[k]; return n; });
    const ok = rec ? await maPut(`${TT_LOG}/${dateK}/${k}`, rec) : await fetch(`${FIREBASE_URL}/school/${TT_LOG}/${dateK}/${k}.json`, { method: "DELETE" }).then(r => r.ok).catch(() => false);
    if (ok && rec && rec.st === "sub" && rec.sub != null && isToday && !rec.pm && !hdRemDay(dateK) && (!log[k] || log[k].sub !== rec.sub)) { pushSend({ to: { ti: [+rec.sub] }, title: "🛡️ حصة احتياط", body: `الحصة ${TT_ORD[p]} (${mlFmtT(times[p] && times[p][0])}) — ${maClassName(ck)}`, url: "/#teacher:sb", urlA: "/#staff:sched", tag: "sub-" + k, by, urgent: 1 }); fbPatch({ [`${SB_NODE}/${dateK}/${k}`]: { sub: +rec.sub, sent: { at: Date.now(), by, ch: "push", n: 1 } } }); }
    if (!ok) toast("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return ok;
  };
  const addAbs = async ti => {
    if (absList.includes(ti)) return; const o = absList.length + 1; const rec = { ti, o, at: Date.now(), by };
    setAbsO(x => ({ ...x, ["t" + ti]: rec })); setAddA(false); setQ("");
    const ok = await maPut(`${TT_ABS}/${dateK}/t${ti}`, rec); if (!ok) toast("⚠️ تعذّر الحفظ");
    const n = di >= 0 ? cks.filter(ck => T.C[ck][di].some(c => c[1] === ti)).length : 0;
    toast(`🚫 ${ttClean(T.T[ti])} غائب (${maAr(o)}) — ${maAr(n)} حصة ستُغطّى من احتياط ${maAr(Math.min(o, 3))}`);
  };
  // عودة المعلم الغائب أثناء اليوم: تُغطّى بالاحتياط فقط الحصص التي بدأت قبل عودته
  const retAbs = async ti => { const now = new Date(); const def = maPad(now.getHours()) + ":" + maPad(now.getMinutes()); const hm = (window.prompt(`وقت عودة ${ttClean(T.T[ti])} (مثال 09:20):`, def) || "").trim(); if (!/^\d{1,2}:\d{2}$/.test(hm)) return;
    const cur = absO["t" + ti] || { ti }; const toP = ttPTo(times, hm.padStart(5, "0")); const rec = { ...cur, toP, ret: hm.padStart(5, "0"), retBy: by };
    setAbsO(x => ({ ...x, ["t" + ti]: rec })); const ok = await maPut(`${TT_ABS}/${dateK}/t${ti}`, rec);
    const kill = Object.entries(log).filter(([k, v]) => v && +v.ti === ti && (v.st === "absent" || v.st === "sub") && +k.split("_")[0] === di && +k.split("_")[1] > toP).map(([k]) => k);
    if (kill.length && window.confirm(`عاد المعلم — حذف ${maAr(kill.length)} توزيع احتياط لحصصه بعد عودته؟`)) for (const k of kill) { const [d, p, ck] = k.split("_"); await putLog(+d, +p, ck, null); }
    toast(ok ? `↩️ ${ttClean(T.T[ti])} عاد ${mlFmtT(rec.ret)} — ${toP < 0 ? "قبل حصصه" : `غطّى الاحتياط حتى الحصة ${TT_ORD[toP]}`}` : "⚠️ تعذّر الحفظ"); };
  const delAbs = async ti => {
    if (!window.confirm(`إلغاء غياب ${ttClean(T.T[ti])}؟`)) return;
    const rest = absList.filter(x => x !== ti); const n = {}; rest.forEach((t, i) => { n["t" + t] = { ...(absO["t" + t] || { ti: t }), o: i + 1 }; });
    setAbsO(n); await maPut(`${TT_ABS}/${dateK}`, Object.keys(n).length ? n : null);
    const kill = Object.entries(log).filter(([k, v]) => v && v.ti === ti && (v.st === "absent" || v.st === "sub") && +k.split("_")[0] === di).map(([k]) => k);
    if (kill.length && window.confirm(`حذف ${maAr(kill.length)} رصد احتياط سابق لهذا المعلم اليوم؟`)) for (const k of kill) { const [d, p, ck] = k.split("_"); await putLog(+d, +p, ck, null); }
  };
  const approve = async () => {
    const rows = Object.entries(plan).filter(([, x]) => !x.done); if (!rows.length) { toast("✓ كل حصص الغائبين موزّعة"); return; }
    setBusy(true); for (const [k, x] of rows) { const [si] = T.C[x.ck][di][x.p]; await putLog(di, x.p, x.ck, x.sub != null ? { st: "sub", ti: x.a, si, sub: x.sub, lvl: x.lvl, note: "غياب المعلم" } : { st: "absent", ti: x.a, si, note: "غياب المعلم — بلا بديل" }); }
    setBusy(false); toast(`✅ اعتُمد توزيع الاحتياط لـ ${maAr(rows.length)} حصة`);
  };

  // ── وصف خانة (فصل) في يوم d حصة p
  const infoCls = (d, p, ck) => {
    const [si, ti] = T.C[ck][d][p]; if (si < 0) return null;
    const isD = d === di; const v = isD ? log[ttK(d, p, ck)] : null; const pk = isD ? plan[ttK(d, p, ck)] : null;
    const absent = isD && absList.includes(ti) && ttAbsAt(absRng, ti, p);
    let bd = null;
    if (v && v.st === "sub") { const L = TT_LVC[v.lvl || 4]; bd = { t: `${v.pm ? "🙋🛡️" : "🔄"} ${ttShort(T, v.sub)}${v.so && v.so !== "ok" && TT_SO[v.so] ? " " + TT_SO[v.so].ic : v.so === "ok" ? " ✓" : ""}`, c: L.c, bg: L.bg }; }
    else if (v && ST2[v.st]) { const x = ST2[v.st]; bd = { t: `${x.ic} ${v.st === "late" ? maAr(v.mins) + "د" : v.st === "early" ? "-" + maAr(v.out) + "د" : x.l}`, c: x.c, bg: x.bg }; }
    else if (pk && pk.sub != null) { const L = TT_LVC[pk.lvl]; bd = { t: `↩ ${ttShort(T, pk.sub)}`, c: L.c, bg: L.bg, sug: true }; }
    else if (absent) bd = { t: "🚫 غائب", c: "#b91c1c", bg: "#fee2e2" };
    return { si, ti, v, pk, absent, bd };
  };
  const ClsCell = ({ d, p, ck, tview, cp }) => {
    const x = infoCls(d, p, ck); if (!x) return <div style={{ minHeight: 56 }} />;
    const bg = x.v && x.v.st === "sub" ? TT_LVC[x.v.lvl || 4].bg : x.bd && !x.bd.sug ? x.bd.bg : x.absent ? "#fff1f2" : "#f8fafc";
    return <button type="button" className={`stt-c ${d === di && p === curP ? "now" : ""} ${x.bd && x.bd.sug ? "sug" : ""}`} style={{ "--sc": sc(x.si), background: bg, borderColor: x.bd ? x.bd.c + "66" : "transparent" }} onClick={() => setCell({ d, p, ck })}>
      <small style={{ color: sc(x.si) }}>{subName(x.si)}</small>
      <b style={{ color: x.absent ? "#b91c1c" : undefined }}>{tview ? (cp ? sttCk(ck) : maClassName(ck)) : ttShort(T, x.ti)}</b>
      {x.bd && <span className="bd" style={{ color: x.bd.c, background: "#fff" }}>{x.bd.t}</span>}
      {x.v && x.v.cn && x.v.st !== "note" && <span title={`ملاحظة على الفصل: ${x.v.cn.c || ""} ${x.v.cn.t || ""}`} style={{ position: "absolute", top: 2, left: 4, fontSize: 12 }}>📝</span>}
      {d === di && vAt(x.ti, p) && <span title="زيارة صفية" style={{ position: "absolute", top: 1, right: 3, fontSize: 12 }}>🎯</span>}
    </button>;
  };
  // خانة معلم: حصة، أو احتياط ملوّن، أو تغطية
  const TchCell = ({ d, p, ti, cp }) => {
    const ck = sttClassOf(T, d, p, ti);
    if (ck) return <ClsCell d={d} p={p} ck={ck} tview cp={cp} />;
    const lv = sttRes(T, d, p).indexOf(ti) + 1;
    const isD = d === di;
    const cov = isD ? Object.entries(log).find(([k, v]) => v && v.st === "sub" && v.sub === ti && +k.split("_")[1] === p && +k.split("_")[0] === d) : null;
    const sug = isD && !cov ? Object.values(plan).find(x => !x.done && x.sub === ti && x.p === p) : null;
    const tgt = cov ? cov[0].split("_")[2] : sug ? sug.ck : null;
    if (tgt) { const L = TT_LVC[cov ? (cov[1].lvl || lv || 4) : sug.lvl]; return <button type="button" className={`stt-c ${sug ? "sug" : ""}`} style={{ "--sc": L.c, background: L.bg, borderColor: L.c + "88" }} onClick={() => setCell({ d, p, ck: tgt })}><small style={{ color: L.c }}>{L.l}{sug ? " • مقترح" : ""}</small><b>🔄 {cp ? sttCk(tgt) : maClassName(tgt)}</b></button>; }
    if (lv) { const L = TT_LVC[lv]; return <div className="stt-c" style={{ "--sc": L.c, background: `repeating-linear-gradient(135deg,${L.bg},${L.bg} 7px,#fff 7px,#fff 12px)`, borderColor: L.c + "44", cursor: "default" }}>{cp ? <div style={{ textAlign: "center" }}><small style={{ color: L.c, fontSize: 9.5, overflow: "visible" }}>احتياط</small><b style={{ color: L.c, fontSize: 19, lineHeight: 1.1 }}>{maAr(lv)}</b></div> : <><small style={{ color: L.c }}>🛡️ {L.l}</small><b style={{ color: L.c }}>مناوب</b></>}</div>; }
    return <div style={{ minHeight: 56, borderRadius: 12, background: "#fcfcfd" }} />;
  };

  // ── الطباعة
  const PCSS = `@page{size:A4 landscape;margin:7mm}.pg{border-color:#3730a3}.pg::before{background:linear-gradient(90deg,#1e1b4b,#3730a3,#0891b2,#fbbf24)}.tt span{background:linear-gradient(135deg,#3730a3,#1e1b4b)}th{background:#1e1b4b}
  table.w td{height:52px;vertical-align:middle;font-size:11px}table.w td.dh{background:#eef2ff;font-weight:900;font-size:12px;width:70px}table.w td b{display:block;font-size:12.5px}table.w td i{font-style:normal;display:block;font-size:10px;font-weight:800;color:#475569}
  .lgd{display:flex;gap:6px;justify-content:center;margin:6px 0}.lgd span{border-radius:999px;padding:2px 10px;font-weight:900;font-size:10.5px}.sg .pn{color:#3730a3}`;
  const weekHTML = (kind, key) => {
    const head = `<tr><th>اليوم</th>${times.map((t, p) => `<th>${TT_ORD[p]}<br><small>${mlFmtT(t[0])} - ${mlFmtT(t[1])}</small></th>`).join("")}</tr>`;
    const rows = T.D.map((dn, d) => `<tr><td class="dh">${dn}</td>${times.map((_, p) => {
      if (kind === "cls") { const [si, ti] = T.C[key][d][p]; return si < 0 ? "<td></td>" : `<td style="border-top:4px solid ${sc(si)}"><b style="color:${sc(si)}">${ptEsc(subName(si))}</b><i>${ptEsc(ttClean(T.T[ti]))}</i></td>`; }
      const ck = sttClassOf(T, d, p, key); if (ck) { const [si] = T.C[ck][d][p]; return `<td style="border-top:4px solid ${sc(si)}"><b>${ptEsc(maClassName(ck))}</b><i style="color:${sc(si)}">${ptEsc(subName(si))}</i></td>`; }
      const lv = sttRes(T, d, p).indexOf(key) + 1; return lv ? `<td style="background:${TT_LVC[lv].bg};color:${TT_LVC[lv].c}"><b>🛡️ ${TT_LVC[lv].l}</b></td>` : "<td></td>";
    }).join("")}</tr>`).join("");
    const nm = kind === "cls" ? `جدول فصل ${maClassName(key)}` : `جدول المعلم: ${ttClean(T.T[key])}`;
    const cnt = kind === "tch" ? (() => { let n = 0, r = 0; T.D.forEach((_, d) => times.forEach((_, p) => { if (sttClassOf(T, d, p, key)) n++; else if (sttRes(T, d, p).includes(key)) r++; })); return `<div class="lgd"><span style="background:#eef2ff;color:#3730a3">📚 ${maAr(n)} حصة أسبوعياً</span><span style="background:#e0f2fe;color:#0284c7">🛡️ ${maAr(r)} حصة احتياط</span></div>`; })() : "";
    return `<section class="pg">${inHdr(nm, `${maDay(new Date())}<br>${maHijri(new Date())}`)}${cnt}<table class="w"><thead>${head}</thead><tbody>${rows}</tbody></table>${kind === "tch" ? `<div class="lgd">${[1, 2, 3].map(i => `<span style="background:${TT_LVC[i].bg};color:${TT_LVC[i].c}">${TT_LVC[i].l}</span>`).join("")}</div>` : ""}${inSig(by, "وكيل الشؤون التعليمية")}</section>`;
  };
  const printWeek = (all) => {
    const list = view === "cls" ? (all || sel === "" ? cks : [sel]).map(k => weekHTML("cls", k)) : (all || sel === "" ? T.T.map((_, i) => i) : [+sel]).map(i => weekHTML("tch", i));
    inOpen(list.join(""), "الجدول المدرسي", PCSS);
  };
  const printSubs = () => {
    if (di < 0) return; const rows = Object.values(plan).sort((a, b) => a.p - b.p || absList.indexOf(a.a) - absList.indexOf(b.a));
    const body = rows.map((x, i) => { const [si] = T.C[x.ck][di][x.p]; const L = TT_LVC[x.lvl]; return `<tr><td>${maAr(i + 1)}</td><td><b>${TT_ORD[x.p]}</b><br><small>${mlFmtT(times[x.p][0])}</small></td><td>${ptEsc(maClassName(x.ck))}</td><td>${ptEsc(subName(si))}</td><td style="color:#b91c1c;font-weight:900">${ptEsc(ttClean(T.T[x.a]))}</td><td style="font-weight:900">${x.sub != null ? ptEsc(ttClean(T.T[x.sub])) : "—"}</td><td>${L ? `<span class="lv" style="background:${L.bg};color:${L.c}">${L.l}</span>` : "بلا بديل"}</td><td style="width:90px"></td></tr>`; }).join("");
    inOpen(`<section class="pg">${inHdr("كشف توزيع حصص الانتظار (الاحتياط)", `${maDay(D)}<br>${maHijri(D)}<br>${maGreg(D)}`)}
      <div class="kp"><div><b>${maAr(absList.length)}</b>معلم غائب</div><div><b>${maAr(rows.length)}</b>حصة تحتاج بديلاً</div><div><b>${maAr(rows.filter(x => x.sub != null).length)}</b>حصة مغطاة</div><div><b>${maAr(rows.filter(x => x.done).length)}</b>معتمدة</div></div>
      <div class="lgd">${absList.map((t, i) => `<span style="background:#fee2e2;color:#991b1b">${maAr(i + 1)}) ${ptEsc(ttClean(T.T[t]))}</span>`).join("")}</div>
      <table><thead><tr><th>م</th><th>الحصة</th><th>الفصل</th><th>المادة</th><th>المعلم الغائب</th><th>المعلم البديل</th><th>نوع الاحتياط</th><th>توقيع البديل</th></tr></thead><tbody>${body || `<tr><td colspan="8">لا توجد حصص</td></tr>`}</tbody></table>${inSig(by, "وكيل الشؤون التعليمية")}</section>`, "كشف الاحتياط", PCSS.replace("A4 landscape", "A4"));
  };

  // ── تبديل اليوم عبر أيام الأسبوع الحالي
  const weekDate = d => { const x = new Date(); const base = new Date(x.getFullYear(), x.getMonth(), x.getDate() - (x.getDay() === 5 || x.getDay() === 6 ? -((7 - x.getDay()) % 7) : x.getDay())); base.setDate(base.getDate() + d); return maKey(base); };
  const selLbl = view === "cls" ? (sel === "" ? "كل الفصول" : maClassName(sel)) : view === "tch" ? (sel === "" ? "كل المعلمين" : ttClean(T.T[+sel])) : "";
  const tList = T.T.map((n, i) => ({ i, n: ttClean(n) })).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const cur = cell ? log[ttK(cell.d, cell.p, cell.ck)] || {} : {};
  const myCov = meIdx >= 0 && di >= 0 ? [...Object.entries(log).filter(([k, v]) => v && v.st === "sub" && v.sub === meIdx && +k.split("_")[0] === di).map(([k, v]) => ({ p: +k.split("_")[1], ck: k.split("_")[2], lvl: v.lvl, ok: true })), ...Object.values(plan).filter(x => !x.done && x.sub === meIdx).map(x => ({ p: x.p, ck: x.ck, lvl: x.lvl }))].sort((a, b) => a.p - b.p) : [];

  // ── بطاقات اليوم لعنصر واحد (مريحة للجوال)
  const brk = ttBreak(times); const brkRow = p => brk && brk.after === p ? <div key={"brk" + p} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 14, background: "repeating-linear-gradient(135deg,#ecfeff,#ecfeff 8px,#fff 8px,#fff 14px)", border: "1.5px dashed #06b6d4", color: "#0e7490", fontWeight: 900, fontSize: 14 }}>🥪 الفسحة<small style={{ fontWeight: 800 }}>{mlFmtT(brk.f)} – {mlFmtT(brk.t)}</small>{isToday && nowM >= mlToMin(brk.f) && nowM < mlToMin(brk.t) && <span className="stt-lv" style={{ background: "#cffafe", color: "#0e7490" }}>● الآن</span>}</div> : null;
  const DayCards = () => di < 0 ? null : <div className="grid gap-2">{times.flatMap((t, p) => [(() => {
    if (view === "cls") { const x = infoCls(di, p, sel); if (!x) return null; return <button key={p} type="button" className={`stt-card ${p === curP ? "now" : ""}`} onClick={() => setCell({ d: di, p, ck: sel })}>
      <div className="pn"><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div>
      <div className="bx" style={{ "--sc": sc(x.si) }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 17, color: sc(x.si) }}>{T.S[x.si]}</b>{p === curP && <span className="stt-lv" style={{ background: "#cffafe", color: "#0e7490" }}>● الآن</span>}{vAt(x.ti, p) && <span className="stt-lv" style={{ background: "#7c3aed", color: "#fff" }}>🎯 زيارة صفية</span>}{x.bd && <span className="stt-lv" style={{ background: x.bd.bg, color: x.bd.c, border: x.bd.sug ? `1.5px dashed ${x.bd.c}` : "none" }}>{x.bd.sug ? "مقترح " : ""}{x.bd.t}</span>}</div>
        <div style={{ fontSize: 14, fontWeight: 800, color: x.absent ? "#b91c1c" : "#334155", marginTop: 2 }}>👤 {ttClean(T.T[x.ti])}</div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{mlFmtT(t[0])} إلى {mlFmtT(t[1])}</div></div></button>; }
    const ti = +sel; const ck = sttClassOf(T, di, p, ti); const lv = sttRes(T, di, p).indexOf(ti) + 1;
    const cv = myCovAll(ti).find(z => z.p === p);
    if (ck) { const x = infoCls(di, p, ck); return <button key={p} type="button" className={`stt-card ${p === curP ? "now" : ""}`} onClick={() => setCell({ d: di, p, ck })}><div className="pn"><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div><div className="bx" style={{ "--sc": sc(x.si) }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 17 }}>{maClassName(ck)}</b>{p === curP && <span className="stt-lv" style={{ background: "#cffafe", color: "#0e7490" }}>● الآن</span>}{x.bd && <span className="stt-lv" style={{ background: x.bd.bg, color: x.bd.c }}>{x.bd.t}</span>}{vAt(ti, p) && <span className="stt-lv" style={{ background: "#7c3aed", color: "#fff" }}>🎯 زيارة صفية</span>}</div><div style={{ fontSize: 14, fontWeight: 900, color: sc(x.si) }}>{T.S[x.si]}</div><div style={{ fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{mlFmtT(t[0])} إلى {mlFmtT(t[1])}</div></div></button>; }
    if (cv) { const L = TT_LVC[cv.lvl || lv || 4]; return <button key={p} type="button" className="stt-card" style={{ borderColor: L.c }} onClick={() => setCell({ d: di, p, ck: cv.ck })}><div className="pn" style={{ background: L.bg, color: L.c }}><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div><div className="bx" style={{ "--sc": L.c, background: L.bg }}><b style={{ fontSize: 16, color: L.c }}>🔄 تغطية {maClassName(cv.ck)}</b><div style={{ fontSize: 13, fontWeight: 800, color: "#334155" }}>{L.l}{cv.ok ? " • معتمد" : " • مقترح"}</div></div></button>; }
    if (lv) { const L = TT_LVC[lv]; return <div key={p} className="stt-card" style={{ cursor: "default", borderColor: L.c + "66" }}><div className="pn" style={{ background: L.bg, color: L.c }}><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div><div className="bx" style={{ "--sc": L.c }}><b style={{ fontSize: 16, color: L.c }}>🛡️ {L.l}</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>مناوب احتياط — جاهز عند غياب زميل</div></div></div>; }
    return <div key={p} className="stt-card" style={{ cursor: "default", opacity: .7 }}><div className="pn"><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div><div className="bx" style={{ "--sc": "#e2e8f0" }}><b style={{ fontSize: 14, color: "#94a3b8" }}>☕ فراغ</b></div></div>;
  })(), brkRow(p)])}</div>;
  function myCovAll(ti) { return [...Object.entries(log).filter(([k, v]) => v && v.st === "sub" && v.sub === ti && +k.split("_")[0] === di).map(([k, v]) => ({ p: +k.split("_")[1], ck: k.split("_")[2], lvl: v.lvl, ok: true })), ...Object.values(plan).filter(x => !x.done && x.sub === ti).map(x => ({ p: x.p, ck: x.ck, lvl: x.lvl }))]; }

  const colC = (dd, p) => dd === di && p === curP ? "nowc" : dd === di && isToday && times[p] && mlToMin(times[p][1]) <= nowM ? "pastc" : "";
  const WeekGrid = () => <div className="stt-wrap stt-wk"><table className="stt-g" style={{ tableLayout: "fixed" }}><thead><tr><th className="rh" style={{ width: 54 }}>اليوم</th>{times.map((t, p) => <th key={p} className={p === curP ? "now" : ""}>{maAr(p + 1)}<small>{mlFmtT(t[0])}</small></th>)}</tr></thead>
    <tbody>{T.D.map((dn, d) => <tr key={d}><td className="rh" style={{ fontSize: 12, background: d === di ? "#eef2ff" : "#fff", color: d === di ? "#3730a3" : undefined }}>{dn}</td>{times.map((_, p) => <td key={p} className={colC(d, p)}>{view === "cls" ? <ClsCell d={d} p={p} ck={sel} cp /> : <TchCell d={d} p={p} ti={+sel} cp />}</td>)}</tr>)}</tbody></table></div>;

  const allTable = dd => <div className="stt-wrap"><table className="stt-g"><thead><tr><th className="rh">{view === "cls" ? "الفصل" : "المعلم"}</th>{times.map((t, p) => <th key={p} className={dd === di && p === curP ? "now" : ""}>{TT_ORD[p]}<small>{mlFmtT(t[0])} – {mlFmtT(t[1])}</small></th>)}</tr></thead>
            <tbody>{view === "cls" ? cks.map(ck => <tr key={ck}><td className="rh" style={{ color: MA_LV[+ck[0] - 1]?.c, cursor: "pointer" }} onClick={() => setSel(ck)}>{sttCk(ck)}</td>{times.map((_, p) => <td key={p} className={colC(dd, p)}><ClsCell d={dd} p={p} ck={ck} /></td>)}</tr>)
              : tList.map(({ i, n }) => <tr key={i}><td className="rh" style={{ cursor: "pointer", color: absList.includes(i) ? "#b91c1c" : undefined, background: absList.includes(i) ? "#fef2f2" : "#fff", maxWidth: 110, overflow: "hidden", textOverflow: "ellipsis" }} title="اضغط لعرض جدوله الكامل ووقت خروجه" onClick={() => setCmp([i])}>{absList.includes(i) ? "🚫 " : ""}{n.split(" ").slice(0, 2).join(" ")}</td>{times.map((_, p) => <td key={p} className={colC(dd, p)}><TchCell d={dd} p={p} ti={i} /></td>)}</tr>)}</tbody></table></div>;
  const planRows = Object.values(plan).sort((a, b) => absList.indexOf(a.a) - absList.indexOf(b.a) || a.p - b.p);
  const pending = planRows.filter(x => !x.done).length;
  const openPlan = showPlan === null ? pending > 0 : showPlan;

  return (
    <div className="ma stt px-2 md:px-6 py-3" dir="rtl">
      <style>{MA_CSS + STT_CSS}</style>
      <div className="grid gap-3" style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="stt-hero">
          <div style={{ position: "relative", zIndex: 1 }} className="grid gap-2">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{SP.name}</div>
                <div style={{ fontSize: 23, fontWeight: 900 }}>🗓️ الجدول المدرسي</div>
                <div style={{ fontSize: 13.5, fontWeight: 800, opacity: .95 }}>{maDay(D)} • {maHijri(D)}</div></div>
              <div className="flex gap-2 items-center"><input type="date" className="ma-inp" style={{ width: 150, height: 38, color: "#0f172a", background: "#fff", fontWeight: 800 }} value={dateK} onChange={e => e.target.value && setDateK(e.target.value)} />{!isToday && <button className="ma-btn" onClick={() => setDateK(maKey(new Date()))}>اليوم</button>}</div>
            </div>
            {isToday && <TtClock times={times} />}
            {!ro && <div className="flex gap-2 flex-wrap">{canEdit && <button className="ma-btn" style={{ background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.35)" }} onClick={() => setTEd(true)}>⏱ أوقات الحصص</button>}{canEdit && <button className="ma-btn" style={{ background: "#fbbf24", color: "#1e1b4b", borderColor: "#fbbf24" }} onClick={() => setJEd(true)}>✏️ تعديل الجدول والاحتياط</button>}{canEdit && <button className="ma-btn" style={{ background: "#16a34a", color: "#fff", borderColor: "#16a34a" }} onClick={() => setXImp(true)}>📥 استيراد جدول من Excel</button>}<button className="ma-btn gold" disabled={di < 0} onClick={() => ttDayReport({ T, times, dk: dateK, di, log, absList, plan, by, subName })}>🖨 التقرير اليومي للمدير</button><button className="ma-btn" style={{ background: "#e0e7ff", color: "#1e1b4b", borderColor: "#e0e7ff" }} onClick={() => setCnt(true)}>🧮 حصر الاحتياط والغياب</button><button className="ma-btn" style={{ background: "#fff", color: "#1e1b4b", borderColor: "#fff" }} onClick={() => { const [a, b] = rrRange("w"); let sv = null; try { sv = JSON.parse(localStorage.getItem("rr-secs") || "null"); } catch {} setRr({ k: "w", f: a, t: b, secs: Array.isArray(sv) ? sv : RR_SEC.map(x => x[0]), fs: 1.15, busy: false }); }}>📊 التقرير الأسبوعي والشهري</button></div>}
            {rr && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.6)", display: "grid", placeItems: "center", padding: 12 }} onClick={() => !rr.busy && setRr(null)}><div className="ma-card" dir="rtl" style={{ width: "min(600px,100%)", maxHeight: "92vh", overflow: "auto", padding: 16, color: "#0f172a", display: "grid", gap: 12 }} onClick={e => e.stopPropagation()}>
              <b style={{ fontSize: 17, color: "#1e1b4b" }}>📊 التقرير الشامل — أسبوعي / شهري / فترة</b>
              <div><b style={{ fontSize: 13 }}>الفترة</b><div className="flex gap-1 flex-wrap mt-1">{[["w", "هذا الأسبوع"], ["pw", "الأسبوع الماضي"], ["m", "هذا الشهر"], ["pm", "الشهر الماضي"], ["c", "فترة مخصصة"]].map(([k, l]) => <button key={k} className="ma-btn" style={rr.k === k ? { background: "#3730a3", color: "#fff", borderColor: "#3730a3" } : null} onClick={() => { if (k === "c") setRr({ ...rr, k }); else { const [a, b] = rrRange(k); setRr({ ...rr, k, f: a, t: b }); } }}>{l}</button>)}</div>
                <div className="flex gap-2 flex-wrap mt-2 items-center" style={{ fontSize: 13, fontWeight: 800 }}><label>من <input type="date" className="ma-inp" style={{ width: 160 }} value={rr.f} onChange={e => setRr({ ...rr, k: "c", f: e.target.value })} /></label><label>إلى <input type="date" className="ma-inp" style={{ width: 160 }} value={rr.t} onChange={e => setRr({ ...rr, k: "c", t: e.target.value })} /></label><span style={{ color: "#64748b" }}>{rr.f && rr.t ? `${asmHij(maDate(rr.f))} — ${asmHij(maDate(rr.t))}` : ""}</span></div></div>
              <div><div className="flex items-center gap-2"><b style={{ fontSize: 13, flex: 1 }}>محتوى التقرير</b><button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setRr({ ...rr, secs: RR_SEC.map(x => x[0]) })}>الكل</button><button className="ma-btn" style={{ padding: "3px 10px", fontSize: 12 }} onClick={() => setRr({ ...rr, secs: [] })}>لا شيء</button></div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 6, marginTop: 6 }}>{RR_SEC.map(([k, l]) => { const on = rr.secs.includes(k); return <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", padding: "7px 10px", borderRadius: 10, border: `1.5px solid ${on ? "#3730a3" : "#e2e8f0"}`, background: on ? "#eef2ff" : "#fff", fontWeight: 800, fontSize: 13, cursor: "pointer" }}><input type="checkbox" checked={on} onChange={() => setRr({ ...rr, secs: on ? rr.secs.filter(x => x !== k) : RR_SEC.map(x => x[0]).filter(x => x === k || rr.secs.includes(x)) })} />{l}</label>; })}</div></div>
              <div className="flex gap-1 flex-wrap items-center"><b style={{ fontSize: 13 }}>حجم الخط:</b>{[[1, "عادي"], [1.15, "كبير"], [1.3, "كبير جداً"]].map(([k, l]) => <button key={k} className="ma-btn" style={rr.fs === k ? { background: "#3730a3", color: "#fff", borderColor: "#3730a3" } : null} onClick={() => setRr({ ...rr, fs: k })}>{l}</button>)}</div>
              <div className="flex gap-2"><button className="ma-btn pri" style={{ flex: 1, background: "#3730a3", borderColor: "#3730a3" }} disabled={rr.busy || !rr.f || !rr.t || rr.f > rr.t || !rr.secs.length} onClick={async () => { setRr({ ...rr, busy: true }); try { localStorage.setItem("rr-secs", JSON.stringify(rr.secs)); } catch {} try { await ttRangeReport({ T, times, f: rr.f, t: rr.t, by, subName, secs: rr.secs, fs: rr.fs }); } catch (e) { alert("تعذّر إعداد التقرير: " + (e && e.message)); } setRr(null); }}>{rr.busy ? "⏳ جارٍ جمع البيانات…" : "🖨️ إعداد التقرير وطباعته"}</button><button className="ma-btn" disabled={rr.busy} onClick={() => setRr(null)}>إلغاء</button></div>
              <small style={{ color: "#64748b", fontWeight: 700, lineHeight: 1.8 }}>يجمع التقرير: سير الحصص وملاحظاتها • تأخر المعلمين وخروجهم وغيابهم وحصص الانتظار • حضور الطابور • حضور الطلاب وغيابهم والتأخر الصباحي • ملاحظات الفصول والملاحظات السلوكية.</small>
            </div></div>}
            <div className="flex gap-2 flex-wrap">{curP >= 0 ? <span className="stt-now"><i />الآن: الحصة {TT_ORD[curP]} • تنتهي بعد {maAr(mlToMin(times[curP][1]) - nowM)} د</span> : isToday && di >= 0 ? <span className="stt-now" style={{ opacity: .85 }}>⏸ خارج وقت الحصص</span> : null}
              <span className="stt-now" style={{ background: "rgba(255,255,255,.1)" }}>🏫 {maAr(cks.length)} فصلاً • 👥 {maAr(T.T.length)} معلماً</span></div>
            <div className="stt-sc" style={{ paddingBottom: 0 }}>{T.D.map((dn, d) => <button key={d} className={`stt-chip ${d === di ? "on" : ""}`} style={{ "--cc": "#fbbf24", color: d === di ? "#1e1b4b" : "#fff", background: d === di ? "#fbbf24" : "rgba(255,255,255,.12)", borderColor: "rgba(255,255,255,.3)" }} onClick={() => setDateK(weekDate(d))}>{dn}</button>)}</div>
          </div>
        </div>

        {maOff(dateK) && <HolDayBanner dk={dateK} onGo={setDateK} what="رصد الحصص والاحتياط" />}
        {ro && meIdx >= 0 && myCov.length > 0 && <div className="ma-card p-3" style={{ border: "2px solid #0284c7", background: "#f0f9ff" }}><b style={{ fontSize: 15, color: "#075985" }}>🛡️ لديك حصص احتياط {isToday ? "اليوم" : "في هذا اليوم"}</b><div className="grid gap-1 mt-2">{myCov.map((x, i) => { const L = TT_LVC[x.lvl || 4]; return <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 800, fontSize: 14 }}><span className="stt-lv" style={{ background: L.bg, color: L.c }}>{L.l}</span>الحصة {TT_ORD[x.p]} ({mlFmtT(times[x.p][0])}) — {maClassName(x.ck)}{x.ok ? " ✓" : " (مقترح)"}</div>; })}</div></div>}
        {(() => { const mine = ro ? visL.filter(v => v.ti === meIdx && meIdx >= 0) : visL; if (!mine.length || di < 0) return null;
          return <div className="ma-card p-3" style={{ border: "2px solid #7c3aed", background: "linear-gradient(135deg,#f5f3ff,#fff)" }}>
            <b style={{ fontSize: 15, color: "#5b21b6" }}>🎯 {ro ? `لديك زيارة صفية ${isToday ? "اليوم" : "في هذا اليوم"}` : `الزيارات الصفية ${isToday ? "اليوم" : "في هذا اليوم"} (${maAr(mine.length)})`}</b>
            <div className="grid gap-1 mt-2">{mine.map(v => <div key={v.id} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontWeight: 800, fontSize: 13.5 }}>
              {!ro && <span className="stt-lv" style={{ background: "#ede9fe", color: "#5b21b6" }}>👤 {v.t}</span>}<span>{v.p >= 0 ? `الحصة ${TT_ORD[v.p]}` : v.pn || ""}{v.p >= 0 && times[v.p] ? ` (${mlFmtT(times[v.p][0])} – ${mlFmtT(times[v.p][1])})` : v.tm ? ` (${maAr(v.tm)})` : ""}</span>
              {v.ck ? <span>• {maClassName(v.ck)}</span> : v.c ? <span>• {v.c}</span> : null}{v.s ? <small style={{ color: "#64748b" }}>• {v.s}</small> : null}<small style={{ color: "#7c3aed" }}>• الزيارة {CV_VN[(+v.v || 1) - 1] || ""}</small></div>)}</div>
          </div>; })()}
        {ro && meIdx < 0 && <div className="ma-card p-3" style={{ fontWeight: 800, color: "#b45309", background: "#fffbeb" }}>🔎 لم أجد اسمك في الجدول تلقائياً — اختر اسمك من قائمة المعلمين بالأسفل</div>}

        {remD && di >= 0 && <div className="ma-card p-3" style={{ border: "2px solid #c7d2fe", background: "#eef2ff", fontWeight: 800, color: "#3730a3", fontSize: 13.5 }}>🏠 <b>دوام عن بعد</b> — أوقات الحصص مبرمجة تلقائياً ({maAr((ptObj(_rmtCfgC).len) || RMT_DEF.len)} دقيقة تبدأ {mlFmtT(times[0] ? times[0][0] : "")}) • لا انتظار ولا احتياط ولا إشراف ولا مناوبة ولا زيارات اليوم.</div>}
        {!ro && di >= 0 && !remD && <div className="ma-card p-3 grid gap-2" style={{ border: absList.length ? "2px solid #fecaca" : undefined }}>
          <div className="flex items-center gap-2 flex-wrap">
            <b style={{ fontSize: 15 }}>🚫 المعلمون الغائبون {isToday ? "اليوم" : ""}</b>
            {absList.map((t, i) => { const ax = absO["t" + t]; const lb = ttAbsLbl(ax, times); return <span key={t} className="stt-abs"><em style={{ background: TT_LVC[Math.min(i + 1, 3)].c }}>{maAr(i + 1)}</em>{ttClean(T.T[t])}{ax && ax.src === "asm" ? <small style={{ fontSize: 10.5, opacity: .75, marginInlineStart: 4 }}>🎺</small> : null}{lb && <small style={{ fontSize: 11, fontWeight: 800, color: "#7c2d12", marginInlineStart: 4 }}>({lb})</small>}{canRec && isToday && !(ax && ax.toP != null && ax.toP < 99) && <button onClick={() => retAbs(t)} title="عاد المعلم" style={{ width: "auto", padding: "0 6px", fontSize: 11 }}>↩️ عاد</button>}{canRec && <button onClick={() => delAbs(t)} title="إلغاء">×</button>}</span>; })}
            {canRec && <button className="ma-btn" style={{ background: "#dc2626", color: "#fff", border: "none", marginRight: absList.length ? 0 : "auto" }} onClick={() => setAddA(true)}>＋ معلم غائب</button>}
          </div>
          {!absList.length ? <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>عند إضافة غائب يستعرض الجدول تلقائياً <b style={{ color: TT_LVC[1].c }}>الاحتياط الأول</b> المتاح لحصصه، والغائب الثاني <b style={{ color: TT_LVC[2].c }}>الاحتياط الثاني</b>، والثالث <b style={{ color: TT_LVC[3].c }}>الاحتياط الثالث</b>.</div> : <>
            <div className="flex items-center gap-2 flex-wrap">
              <button className="ma-btn" onClick={() => setShowPlan(!openPlan)}>{openPlan ? "▾" : "▸"} توزيع الاحتياط ({maAr(planRows.length)} حصة{pending ? ` • ${maAr(pending)} بانتظار الاعتماد` : " • معتمد ✓"})</button>
              {canRec && pending > 0 && <button className="ma-btn grn" disabled={busy || !wkS} onClick={approve}>{busy || !wkS ? "⏳" : "✅ اعتماد التوزيع"}</button>}
              {canRec && planRows.some(x => x.done) && <button className="ma-btn" disabled={busy} title="يُلغى الاعتماد ويعود التوزيع مقترحاً لتعدّله ثم تعتمده من جديد" onClick={async () => { const D0 = planRows.filter(x => x.done); if (!window.confirm(`إلغاء اعتماد ${maAr(D0.length)} حصة احتياط وإعادتها مقترحة للتعديل؟`)) return; setBusy(true); for (const x of D0) await putLog(di, x.p, x.ck, null); setBusy(false); toast("↺ أُلغي الاعتماد — عدّل ثم اضغط «اعتماد التوزيع»"); }}>↺ إلغاء الاعتماد وإعادة التوزيع</button>}
              <button className="ma-btn gold" onClick={printSubs}>🖨 كشف الاحتياط</button>
            </div>
            {planRows.some(x => !x.done && x.why === "cap") && <div style={{ background: "#fff1f2", border: "2px solid #fda4af", borderRadius: 14, padding: "10px 12px", fontWeight: 800, color: "#9f1239", fontSize: 13, lineHeight: 1.8 }}>⚠️ تنبيه للوكيل: {maAr(planRows.filter(x => !x.done && x.why === "cap").length)} حصة بلا بديل مقترح — كل المتاحين في وقتها استوفوا نصابهم الأسبوعي من الاحتياط، ولا يتجاوز النظام النصاب. اضغط الحصة لاختيار البديل يدوياً (يُطلب تأكيد عند تجاوز النصاب) أو اتركها بلا بديل.</div>}
            {openPlan && <div className="stt-pl">{planRows.map(x => { const [si] = T.C[x.ck][di][x.p]; const L = TT_LVC[x.lvl]; return <button key={x.ck + x.p} type="button" className="stt-pr" style={{ borderColor: L ? L.c + "66" : "#fecaca", background: x.done ? (L ? L.bg : "#fff") : "#fff", borderStyle: x.done ? "solid" : "dashed" }} onClick={() => setCell({ d: di, p: x.p, ck: x.ck })}>
              <span className="stt-lv" style={{ background: "#1e1b4b", color: "#fff" }}>الحصة {maAr(x.p + 1)}</span>
              <b style={{ fontSize: 13.5 }}>{maClassName(x.ck)}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: sc(si) }}>{subName(si)}</span>
              <span style={{ fontSize: 12.5, fontWeight: 800, color: "#b91c1c" }}>بدل {ttClean(T.T[x.a])}</span>
              <span style={{ marginRight: "auto", display: "flex", gap: 6, alignItems: "center" }}>{L ? <><span className="stt-lv" style={{ background: L.c, color: "#fff" }}>{L.l}{x.cr ? (x.lvl === 4 ? ` • متبقٍ من نصابه ${maAr(x.cr)}` : ` • رصيده ${maAr(x.cr)}`) : ""}</span><b style={{ fontSize: 14 }}>{ttClean(T.T[x.sub])}</b></> : <b style={{ color: "#b91c1c" }}>⚠️ {x.why === "cap" ? "لا بديل — المتاحون استوفوا نصابهم" : "لا يوجد بديل متاح"}</b>}{x.done ? <span title="معتمد">✅</span> : <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 800 }}>مقترح</span>}{canRec && <span className="stt-lv" style={{ background: "#eef2ff", color: "#3730a3" }}>✏️ تغيير البديل</span>}</span>
            </button>; })}{!planRows.length && <div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>لا توجد حصص للغائبين في هذا اليوم</div>}</div>}
            {openPlan && canRec && planRows.length > 0 && <div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>💡 اضغط أي حصة لتغيير معلم الاحتياط أو جعلها بلا بديل — حتى بعد الاعتماد، ويُحفظ التعديل فوراً.</div>}
            {!ro && planRows.some(x => x.sub != null && x.done) ? <SbTrackPanel T={T} rows={planRows} di={di} times={times} D={D} subName={subName} by={by} isToday={isToday} onEdit={x => setCell({ d: di, p: x.p, ck: x.ck })} /> : openPlan && planRows.some(x => x.sub != null) && <SttWaPanel T={T} rows={planRows} di={di} times={times} D={D} subName={subName} />}
          </>}
        </div>}

        <div className="stt-seg">{[["cls", "🚪 الفصول"], ["tch", "👤 المعلمون"], ...(remD ? [] : [["res", "🛡️ الاحتياط"]]), ...(ro ? [] : [["bal", "⚖️ رصيد الاحتياط"], ["log", "📒 سجل المتابعة"]])].map(([k, l]) => <button key={k} className={view === k ? "on" : ""} onClick={() => { setView(k); setSel(k === "tch" && ro && meIdx >= 0 ? String(meIdx) : ""); }}>{l}</button>)}</div>

        {view !== "res" && view !== "log" && <div className="grid gap-2">
          {view === "cls" ? <div className="stt-sc"><button className={`stt-chip ${sel === "" ? "on" : ""}`} onClick={() => setSel("")}>الكل</button>{cks.map(ck => <button key={ck} className={`stt-chip ${sel === ck ? "on" : ""}`} style={{ "--cc": MA_LV[+ck[0] - 1]?.c, color: sel === ck ? "#fff" : MA_LV[+ck[0] - 1]?.c }} onClick={() => setSel(ck)}>{maClassName(ck)}</button>)}</div>
            : <div className="flex gap-2 items-center"><select className="ma-inp" style={{ flex: 1, height: 44, fontWeight: 800 }} value={sel} onChange={e => setSel(e.target.value)}><option value="">👥 كل المعلمين</option>{tList.map(x => <option key={x.i} value={x.i}>{x.n}{absList.includes(x.i) ? " 🚫" : ""}{x.i === meIdx ? " (أنا)" : ""}</option>)}</select></div>}
          <div className="flex gap-2 items-center flex-wrap">
            {<div className="stt-seg" style={{ flex: "0 1 340px" }}>{[["day", "📋 اليوم"], ["week", sel === "" ? "🗓️ الأسبوع كاملاً يوماً بيوم" : "🗓️ الأسبوع"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{l}</button>)}</div>}
            <div className="flex gap-1 flex-wrap" style={{ marginRight: "auto" }}>{[1, 2, 3].map(i => <span key={i} className="stt-lv" style={{ background: TT_LVC[i].bg, color: TT_LVC[i].c }}>■ {TT_LVC[i].l}</span>)}</div>
            {view === "tch" && <button className="ma-btn" style={{ background: "#0f2557", color: "#fff", borderColor: "#0f2557" }} onClick={() => setCmp(sel !== "" ? [+sel] : [])}>🆚 {sel !== "" ? "جدوله الكامل ووقت الخروج / مقارنة" : "مقارنة الجداول"}</button>}<button className="ma-btn" onClick={() => printWeek(false)}>🖨 {sel === "" ? (view === "cls" ? "جداول الفصول" : "جداول المعلمين") : "طباعة الجدول"}</button>
          </div>
        </div>}

        {view === "log" ? <SttLogPanel T={T} times={times} by={by} subName={subName} />
          : view === "bal" ? <SttBalPanel T={T} dateK={dateK} log={log} curP={curP} isToday={isToday} times={times} />
          : di < 0 && mode !== "week" && view !== "res" ? <div className="ma-card p-8 text-center"><div style={{ fontSize: 44 }}>🌙</div><b>لا يوجد دوام في {maDay(D)}</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, marginTop: 4 }}>اختر يوماً من أيام الأسبوع بالأعلى</div></div>
          : view === "res" ? (di < 0 ? <div className="ma-card p-6 text-center font-bold text-gray-400">اختر يوم دوام</div> : <div className="grid gap-2">{times.map((t, p) => { const res = sttRes(T, di, p); return <div key={p} className={`stt-card ${p === curP ? "now" : ""}`} style={{ cursor: "default" }}><div className="pn"><b>{maAr(p + 1)}</b><small>{mlFmtT(t[0])}</small></div><div className="bx" style={{ "--sc": "#3730a3" }}><div className="grid gap-1">{res.map((ti, i) => { const L = TT_LVC[i + 1]; const cv = Object.entries(log).find(([k, v]) => v && v.st === "sub" && v.sub === ti && +k.split("_")[1] === p && +k.split("_")[0] === di) || Object.values(plan).find(x => x.sub === ti && x.p === p); const cck = cv ? (Array.isArray(cv) ? cv[0].split("_")[2] : cv.ck) : null; return <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><span className="stt-lv" style={{ background: L.c, color: "#fff", minWidth: 66, justifyContent: "center" }}>{L.l}</span><b style={{ fontSize: 14, color: absList.includes(ti) ? "#b91c1c" : "#0f172a", textDecoration: absList.includes(ti) ? "line-through" : "none" }}>{ttClean(T.T[ti])}</b>{cck && <span className="stt-lv" style={{ background: L.bg, color: L.c }}>🔄 {maClassName(cck)}</span>}</div>; })}</div></div></div>; })}</div>)
          : sel !== "" && mode === "day" ? <DayCards />
          : sel !== "" ? <WeekGrid />
          : mode === "week" ? <div className="grid gap-4">{T.D.map((dn, dd) => <div key={dd} className="grid gap-1"><div className="flex items-center gap-2"><b style={{ fontSize: 15.5, color: dd === di ? "#3730a3" : "#0f172a" }}>📅 {dn}</b>{dd === di && <span className="stt-lv" style={{ background: "#eef2ff", color: "#3730a3" }}>اليوم المختار</span>}</div>{allTable(dd)}</div>)}</div>
          : allTable(di)}

        <div style={{ fontSize: 11.5, fontWeight: 700, color: "#94a3b8", textAlign: "center" }}>المصدر: {T.src || "الجدول المدرسي"} • اضغط على أي حصة {ro ? "لعرض تفاصيلها" : "لرصد: حضر • تأخر • خرج من الفصل • غائب مع البديل"}</div>
      </div>

      {cell && <SttSheet key={ttK(cell.d, cell.p, cell.ck)} wk={cell.d === di && wkS && wkS.dk === dateK && wkS.quota ? wkS : null} T={T} d={cell.d} p={cell.p} ck={cell.ck} cur={cur} times={times} plan={cell.d === di ? plan : {}} abs={cell.d === di ? absList : []} log={cell.d === di ? log : {}} isToday={isToday && cell.d === di} ro={ro || !canRec || cell.d !== di} subName={si => T.S[si]} onClose={() => setCell(null)}
        onSave={async (v, mv, swp) => { const ok = await putLog(cell.d, cell.p, cell.ck, v); if (!ok) return; let msg = "✅ تم الحفظ";
          if (mv && swp != null) { const k2 = ttK(cell.d, cell.p, mv); const o = log[k2] || {}; const pk = plan[k2] || {}; const [si2, ti2] = T.C[mv][cell.d][cell.p]; const lv2 = sttRes(T, cell.d, cell.p).indexOf(swp) + 1;
            await putLog(cell.d, cell.p, mv, { ...(o.st === "sub" ? o : { st: "sub", ti: pk.a != null ? pk.a : (o.ti != null ? o.ti : ti2), si: si2, note: "غياب المعلم" }), sub: swp, lvl: lv2 || 4 }); msg = `⇄ تم التبديل: أ. ${ttClean(T.T[v.sub])} هنا، وأ. ${ttClean(T.T[swp])} في ${maClassName(mv)}`; }
          else if (mv) { const o = log[ttK(cell.d, cell.p, mv)]; if (o && o.st === "sub" && +o.sub === +v.sub) await putLog(cell.d, cell.p, mv, null); msg = `↪️ نُقل أ. ${ttClean(T.T[v.sub])} — وأُعيد اقتراح بديل لـ ${maClassName(mv)}، راجعه واعتمده`; }
          setCell(null); toast(msg); }} onClear={async () => { await putLog(cell.d, cell.p, cell.ck, null); setCell(null); }} />}
      {jEd && <TtEditor T0={T} times={times} by={by} onClose={() => setJEd(false)} onSaved={n => { setTt(n); setJEd(false); toast("✅ حُفظ الجدول المعدّل — والسابق محفوظ نسخةً احتياطية"); }} />}
      {xImp && <TtExcelImport by={by} onClose={() => setXImp(false)} onSaved={(nt, tm) => { setTt(nt); if (tm) setTimes0(ttFixTimes(tm)); setXImp(false); toast("✅ اعتُمد الجدول من Excel. للتعديل عليه بالنقل والتغيير افتح «الجدول المدرسي الذكي»"); }} />}
      {tEd && <SttTimesEditor times={times} P={T.P} by={by} onClose={() => setTEd(false)} onSaved={tm => { setTimes0(tm); setTEd(false); toast("✅ حُفظت أوقات الحصص"); }} />}
      {addA && <div className="stt-sheet" onClick={() => setAddA(false)}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 16 }}>
        <div style={{ width: 44, height: 5, borderRadius: 9, background: "#cbd5e1", margin: "0 auto 12px" }} />
        <b style={{ fontSize: 17 }}>🚫 تسجيل معلم غائب — {maDay(D)}</b>
        <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, margin: "4px 0 10px" }}>سيكون الغائب رقم <b style={{ color: TT_LVC[Math.min(absList.length + 1, 3)].c }}>{maAr(absList.length + 1)}</b> ← تُغطّى حصصه من <b style={{ color: TT_LVC[Math.min(absList.length + 1, 3)].c }}>{TT_LVC[Math.min(absList.length + 1, 3)].l}</b> أولاً ثم التالي المتاح</div>
        <input className="ma-inp" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث بالاسم…" />
        <div className="grid gap-1 mt-2" style={{ maxHeight: "55vh", overflow: "auto" }}>{tList.filter(x => !absList.includes(x.i) && (!q || sttNorm(x.n).includes(sttNorm(q)))).map(x => { const n = cks.filter(ck => T.C[ck][di].some(c => c[1] === x.i)).length; return <button key={x.i} type="button" className="stt-cand" onClick={() => addAbs(x.i)}><span style={{ flex: 1, fontWeight: 900, fontSize: 14.5 }}>{x.n}</span><small style={{ fontWeight: 800, color: n ? "#b91c1c" : "#94a3b8" }}>{n ? `${maAr(n)} حصة اليوم` : "لا حصص اليوم"}</small></button>; })}</div>
        <button className="ma-btn" style={{ marginTop: 10, width: "100%" }} onClick={() => setAddA(false)}>إلغاء</button>
      </div></div>}
      {cnt && <TtCountModal T={T} by={by} onClose={() => setCnt(false)} />}
      {cmp && <SttCompare T={T} times={times} init={cmp} d0={di} subName={subName} sc={sc} onClose={() => setCmp(null)} />}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
    </div>);
}

function SttWaPanel({ T, rows, di, times, D, subName }) {
  const [P, setP] = useState({}); const [pb, setPb] = useState(false);
  useEffect(() => { (async () => setP(ptObj(await maGet(PH_NODE))))(); }, []);
  const by = {}; rows.filter(x => x.sub != null).forEach(x => (by[x.sub] = by[x.sub] || []).push(x));
  const txt = (ti, L) => `🛡️ حصص الانتظار (الاحتياط) — ${maDay(D)} ${asmHij(D)}\nالأستاذ الفاضل / ${ttClean(T.T[ti])}\nنأمل تغطية الحصص التالية:\n` + L.sort((a, b) => a.p - b.p).map(x => { const [si] = T.C[x.ck][di][x.p]; return `• الحصة ${TT_ORD[x.p]} (${mlFmtT(times[x.p][0])}) — ${maClassName(x.ck)} — ${subName(si)} بدل أ. ${ttClean(T.T[x.a])} ${TT_LVC[x.lvl] ? "(" + TT_LVC[x.lvl].l + ")" : ""}`; }).join("\n") + `\nشاكرين تعاونكم 🌹 — إدارة المدرسة`;
  const all = `🛡️ توزيع حصص الانتظار — ${maDay(D)} ${asmHij(D)}\n\n` + Object.entries(by).map(([ti, L]) => `👤 ${ttClean(T.T[ti])}: ` + L.sort((a, b) => a.p - b.p).map(x => `الحصة ${TT_ORD[x.p]} ${maClassName(x.ck)}`).join("، ")).join("\n");
  return <div style={{ border: "1.5px solid #bbf7d0", background: "#f0fdf4", borderRadius: 16, padding: 10 }} className="grid gap-2">
    <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 13.5, color: "#166534" }}>📲 إرسال حصص الاحتياط بالواتساب</b><span style={{ marginRight: "auto" }} className="flex gap-2"><button className="ma-btn" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setPb(true)}>📱 الجوالات</button><WaBtn small txt={all} label="للمجموعة" /></span></div>
    {Object.entries(by).map(([ti, L]) => <div key={ti} className="flex items-center gap-2 flex-wrap" style={{ background: "#fff", borderRadius: 12, padding: "6px 10px" }}><b style={{ flex: "1 1 140px", fontSize: 13.5 }}>{ttClean(T.T[+ti])}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>{L.map(x => `ح${maAr(x.p + 1)}`).join(" • ")}</span><WaBtn small ph={phOf(P, ttClean(T.T[+ti]))} txt={txt(+ti, L)} label="إرسال" /></div>)}
    {pb && <PhoneBook names={T.T.map(ttClean).sort((a, b) => a.localeCompare(b, "ar"))} P={P} setP={setP} onClose={() => setPb(false)} />}
  </div>;
}


function generateWeekDaysFromHijri(hDay, hMonth, hYear) {
  // تحويل التاريخ الهجري للميلادي
  const greg = hijriToGregorian(hYear, hMonth, hDay);
  const d = new Date(greg);
  // إيجاد يوم الأحد من نفس الأسبوع
  const dayOfWeek = d.getDay(); // 0=Sun, 1=Mon, ...
  // الجمعة/السبت → يعودان لأحد الأسبوع المنتهي (لا للأسبوع القادم)
  const diffToSunday = -dayOfWeek;
  const sunday = new Date(d);
  sunday.setDate(d.getDate() + diffToSunday);
  return {
    days: WEEK_DAYS.map((name,i) => {
      const dd = new Date(sunday); dd.setDate(sunday.getDate()+i);
      const h = gregorianToHijri(dd.getFullYear(), dd.getMonth()+1, dd.getDate());
      return { name, dateH: fmtHijri(h), dateM: fmtGreg(dd) };
    })
  };
}

function SettingsPage({ teachers, setTeachers, saveTeachers, week, setWeek, saveWeek, users, siteFont, setSiteFont, saveSiteFont, weekArchive, archiveCurrentWeek }) {
  const [newT, setNewT] = useState("");
  const [editWeek, setEditWeek] = useState(false);
  const [tmpWeek, setTmpWeek] = useState(week);
  const [editIdx, setEditIdx] = useState(-1);
  const [editName, setEditName] = useState("");

  const addT = () => { if (!newT.trim()) return; const u = [...teachers, newT.trim()]; setTeachers(u); saveTeachers(u); setNewT(""); };
  const rmT = (i) => { const u = teachers.filter((_,j) => j !== i); setTeachers(u); saveTeachers(u); };
  const saveE = () => { if (!editName.trim()) return; const u = [...teachers]; u[editIdx] = editName.trim(); setTeachers(u); saveTeachers(u); setEditIdx(-1); };
  const saveW = () => { setWeek(tmpWeek); saveWeek(tmpWeek); setEditWeek(false); };
  const updDay = (i, f, v) => setTmpWeek(p => ({...p, days: p.days.map((d,j) => j === i ? {...d, [f]: v} : d)}));

  return (
    <div>
      <h2 className="text-2xl font-black text-teal-900 mb-6">إعدادات النظام</h2>

      {/* ===== إداريو الغياب ===== */}
      {(()=>{
        const [admins, setAdmins] = React.useState([]);
        const [newName, setNewName] = React.useState("");
        const [newId, setNewId] = React.useState("");
        const [saving, setSaving] = React.useState(false);
        const [saved, setSaved] = React.useState(false);

        React.useEffect(()=>{ DB.get("school-absence-admins",[]).then(d=>setAdmins(Array.isArray(d)?d:[])); },[]);

        const persist = async (list) => {
          setSaving(true);
          await DB.set("school-absence-admins", list);
          setSaving(false); setSaved(true);
          setTimeout(()=>setSaved(false),1800);
        };

        const addAdmin = () => {
          if (!newName.trim() || !newId.trim()) return;
          if (admins.find(a=>a.nationalId===newId.trim())) { alert("هذا الرقم مسجّل مسبقاً"); return; }
          const list = [...admins, { name: newName.trim(), nationalId: newId.trim(), addedAt: new Date().toISOString() }];
          setAdmins(list); persist(list); setNewName(""); setNewId("");
        };

        const removeAdmin = (id) => {
          if (!window.confirm("هل تريد حذف هذا الإداري؟")) return;
          const list = admins.filter(a=>a.nationalId!==id);
          setAdmins(list); persist(list);
        };

        return (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-100 mb-6">
            <h3 className="font-bold text-gray-800 mb-1 flex items-center gap-2">
              🎒 إداريو غياب الطلاب
              {saving && <span className="text-xs text-amber-600 font-bold">💾 يحفظ…</span>}
              {saved  && <span className="text-xs text-emerald-600 font-bold">✅ تم الحفظ</span>}
            </h3>
            <p className="text-xs text-gray-400 mb-4">أضف الإداريين المخوّلين بتسجيل غياب الطلاب. يدخلون عبر رقم هويتهم الوطنية فقط.</p>

            {/* إضافة إداري */}
            <div className="flex gap-2 mb-4 flex-wrap">
              <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="اسم الإداري"
                className="flex-1 min-w-32 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-emerald-400 focus:outline-none" />
              <input value={newId} onChange={e=>setNewId(e.target.value)} placeholder="رقم الهوية الوطنية"
                onKeyDown={e=>e.key==="Enter"&&addAdmin()}
                className="flex-1 min-w-36 px-3 py-2 rounded-xl border-2 border-gray-200 text-sm focus:border-emerald-400 focus:outline-none" />
              <button onClick={addAdmin}
                className="px-4 py-2 rounded-xl text-white text-sm font-black"
                style={{background:"linear-gradient(135deg,#065f46,#0d9488)"}}>
                ➕ إضافة
              </button>
            </div>

            {/* قائمة الإداريين */}
            {admins.length === 0 ? (
              <div className="text-center py-6 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-xl">
                لا يوجد إداريون مضافون بعد
              </div>
            ) : (
              <div className="space-y-2">
                {admins.map((a,i)=>(
                  <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl border border-emerald-100" style={{background:"#f0fdf4"}}>
                    <div>
                      <div className="font-black text-sm text-gray-800">{a.name}</div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">🪪 {a.nationalId}</div>
                    </div>
                    <button onClick={()=>removeAdmin(a.nationalId)}
                      className="text-xs px-3 py-1.5 rounded-xl font-black"
                      style={{background:"#fee2e2",color:"#dc2626"}}>
                      🗑️ حذف
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-bold text-gray-800 mb-4">🔤 خط الموقع</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {FONTS.map(f => (
            <button key={f.value} data-kf="" onClick={() => { setSiteFont(f.value); saveSiteFont(f.value); }}
              className={`p-3 rounded-xl border-2 text-sm transition-all text-right ${siteFont === f.value ? "border-teal-500 bg-teal-50 text-teal-800" : "border-gray-200 hover:border-teal-300"}`}
              style={{ fontFamily: f.value }}>
              <div className="font-bold">{f.label}</div>
              <div className="text-xs mt-1 opacity-60">{SP.short}</div>
            </button>
          ))}
        </div>
      </div>
      {/* ===== إعدادات الأسبوع ===== */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="font-bold text-gray-800">📅 إعدادات الأسبوع الدراسي</h3>
          <div className="flex gap-2 flex-wrap">
            <button onClick={archiveCurrentWeek}
              className="bg-amber-100 text-amber-700 hover:bg-amber-200 px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1">
              🗂️ أرشفة الأسبوع الحالي
            </button>
            {!editWeek ? (
              <button onClick={() => { setEditWeek(true); setTmpWeek(week); }} className="bg-teal-100 text-teal-700 px-3 py-2 rounded-xl text-xs font-bold">✏️ تعديل</button>
            ) : (
              <>
                <button onClick={saveW} className="bg-teal-600 text-white px-3 py-2 rounded-xl text-xs font-bold">💾 حفظ</button>
                <button onClick={() => setEditWeek(false)} className="bg-gray-100 text-gray-600 px-3 py-2 rounded-xl text-xs font-bold">إلغاء</button>
              </>
            )}
          </div>
        </div>

        {/* ===== إنشاء أسبوع بالقوائم المنسدلة ===== */}
        {(() => {
          const [calType,  setCalType]  = React.useState("hijri");
          const [selDay,   setSelDay]   = React.useState(10);
          const [selMonth, setSelMonth] = React.useState(10);
          const [selYear,  setSelYear]  = React.useState(1448);
          const [preview,  setPreview]  = React.useState(null);
          const [err,      setErr]      = React.useState("");

          const GREG_M = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
          const yearOptions = calType === "hijri"
            ? Array.from({length:20},(_,i)=>1440+i)
            : Array.from({length:10},(_,i)=>2023+i);

          const doGenerate = () => {
            setErr("");
            try {
              const gen = calType === "hijri"
                ? generateWeekDaysFromHijri(selDay, selMonth, selYear)
                : generateWeekDays(`${selYear}-${String(selMonth).padStart(2,"0")}-${String(selDay).padStart(2,"0")}`);
              setPreview(gen);
            } catch(e) { setErr("تاريخ غير صحيح — تأكد أن اليوم المختار هو الأحد"); }
          };

          const doConfirm = () => {
            if (!preview) return;
            setWeek(preview); saveWeek(preview); setPreview(null);
          };

          React.useEffect(() => { setPreview(null); setErr(""); }, [calType, selDay, selMonth, selYear]);

          return (
            <div className="bg-gradient-to-l from-amber-50 to-teal-50 border-2 border-teal-200 rounded-2xl p-4 mb-4">
              <div className="font-black text-teal-800 text-sm mb-3 flex items-center gap-2">
                📅 تحديد أسبوع جديد
                <span className="text-xs text-gray-400 font-normal">اختر تاريخ يوم الأحد</span>
              </div>

              {/* نوع التقويم */}
              <div className="flex gap-2 mb-3">
                {[{v:"hijri",l:"🌙 هجري"},{v:"gregorian",l:"☀️ ميلادي"}].map(t => (
                  <button key={t.v} onClick={() => {
                    setCalType(t.v);
                    setSelDay(1); setSelMonth(1);
                    setSelYear(t.v==="hijri" ? 1448 : 2026);
                  }} className={"flex-1 py-2 rounded-xl text-sm font-black transition-all border-2 " +
                    (calType===t.v ? "border-teal-500 bg-teal-600 text-white" : "border-gray-200 bg-white text-gray-600 hover:border-teal-300")}>
                    {t.l}
                  </button>
                ))}
              </div>

              {/* القوائم المنسدلة */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">اليوم</label>
                  <select value={selDay} onChange={e => setSelDay(Number(e.target.value))}
                    className="w-full px-2 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm font-bold bg-white text-center"
                    style={{fontFamily:"inherit"}}>
                    {Array.from({length: calType==="hijri" ? 30 : 31}, (_,i) => i+1).map(d => (
                      <option key={d} value={d}>{String(d).padStart(2,"0")}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">الشهر</label>
                  <select value={selMonth} onChange={e => setSelMonth(Number(e.target.value))}
                    className="w-full px-2 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm font-bold bg-white"
                    style={{fontFamily:"inherit"}}>
                    {(calType==="hijri" ? HIJRI_MONTHS : GREG_M).map((m,i) => (
                      <option key={i+1} value={i+1}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">السنة</label>
                  <select value={selYear} onChange={e => setSelYear(Number(e.target.value))}
                    className="w-full px-2 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-400 focus:outline-none text-sm font-bold bg-white text-center"
                    style={{fontFamily:"inherit"}}>
                    {yearOptions.map(y => (
                      <option key={y} value={y}>{y} {calType==="hijri"?"هـ":"م"}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* أزرار */}
              <div className="flex gap-2">
                <button onClick={doGenerate}
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-black transition-all">
                  👁️ معاينة الأسبوع
                </button>
                {preview && (
                  <button onClick={doConfirm}
                    className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-black transition-all animate-pulse">
                    ✅ تأكيد وحفظ
                  </button>
                )}
              </div>

              {err && <div className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 px-3 py-2 rounded-xl">{err}</div>}

              {/* معاينة الأيام */}
              {preview && (
                <div className="mt-3 grid grid-cols-5 gap-1.5">
                  {preview.days.map((d,i) => (
                    <div key={i} className="bg-white rounded-xl p-2 text-center border-2 border-teal-200 shadow-sm">
                      <div className="text-xs font-black text-teal-800">{d.name}</div>
                      <div className="text-xs text-amber-700 font-bold mt-1">🌙 {d.dateH}</div>
                      <div className="text-xs text-gray-500 mt-0.5">☀️ {d.dateM}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {/* عرض وتعديل الأيام */}
        {editWeek ? (
          <div className="space-y-2">{tmpWeek.days.map((day, i) => (
            <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl p-3 flex-wrap">
              <span className="font-black text-teal-800 w-16 text-sm">{day.name}</span>
              <div className="flex-1 min-w-28">
                <label className="text-xs text-gray-400 block mb-0.5">🌙 هجري</label>
                <input type="text" value={day.dateH} onChange={e => updDay(i, "dateH", e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-none text-center" />
              </div>
              <div className="flex-1 min-w-28">
                <label className="text-xs text-gray-400 block mb-0.5">☀️ ميلادي</label>
                <input type="text" value={day.dateM} onChange={e => updDay(i, "dateM", e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-none text-center" />
              </div>
            </div>
          ))}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50">
                <th className="p-2 text-right font-bold text-gray-600">اليوم</th>
                <th className="p-2 text-center font-bold text-amber-700">🌙 هجري</th>
                <th className="p-2 text-center font-bold text-teal-700">☀️ ميلادي</th>
              </tr></thead>
              <tbody>{week.days.map((d,i) => (
                <tr key={i} className={i%2===0?"":"bg-gray-50"}>
                  <td className="p-2 font-black text-gray-800">{d.name}</td>
                  <td className="p-2 text-center font-bold text-amber-800 dir-ltr">{d.dateH} هـ</td>
                  <td className="p-2 text-center font-bold text-teal-800 dir-ltr">{d.dateM} م</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}

        {/* الأرشيف */}
        {weekArchive.length > 0 && (
          <div className="mt-4 border-t border-gray-100 pt-4">
            <div className="text-xs font-black text-gray-500 mb-2">🗂️ الأسابيع المؤرشفة ({weekArchive.length})</div>
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {weekArchive.map((w,i) => (
                <div key={w.id} className="flex items-center justify-between bg-amber-50 rounded-xl px-3 py-2">
                  <span className="text-xs font-bold text-amber-800">{weekLabel(w.week)}</span>
                  <span className="text-xs text-amber-600">{w.archivedAt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <TeacherNamesManager teachers={teachers} setTeachers={setTeachers} saveTeachers={saveTeachers} />
      <div className={cx.card}>
        <h3 className="font-bold text-gray-800 mb-4">🔐 حسابات المستخدمين</h3>
        <div className="space-y-2">{users.map((u, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div><span className="font-bold text-sm">{u.name}</span><span className="text-xs text-gray-400 mr-2">({u.role})</span></div>
            <span className="text-xs text-gray-400">{u.username}</span>
          </div>
        ))}</div>
      </div>
      <TeacherAccountsSection />
    </div>
  );
}


function SigReqs({ me, src, head }) {
  const tk = sigTk(me.name); const [L, setL] = React.useState(null), [open, setOpen] = React.useState(null), [note, setNote] = React.useState(""), [busy, setBusy] = React.useState(false), [msg, setMsg] = React.useState("");
  const load = async () => setL(Object.entries(ptObj(await sigLoad(me.name))).map(([id, x]) => ({ ...x, id })).filter(x => x && x.title && (!src || x.src === src)).sort((a, b) => (a.st === "pend" ? 0 : 1) - (b.st === "pend" ? 0 : 1) || (b.at || 0) - (a.at || 0)));
  const [saved, setSaved] = React.useState(null);
  React.useEffect(() => { load(); sbLoad(maGet).then(() => setSaved(sbFind(me.name))).catch(() => {}); }, []);
  const sign = async (r, img) => { setBusy(true); const nt = note.trim(); const ok = await maPut(r.sigPath, { img, at: Date.now(), note: nt, n: me.name, r: r.role || "" }); if (ok) { const { id, tk: rk, ...rest } = r; await maPut(`${SIGREQ}/${rk || tk}/${id}`, { ...rest, st: "done", done: Date.now(), note: nt }); setMsg("✓ سُجّل توقيعك وملاحظاتك، ويظهران الآن في السجل لدى الإدارة."); setOpen(null); setNote(""); load(); } else setMsg("تعذّر الحفظ — تحقق من الاتصال"); setBusy(false); };
  if (!L) return src ? null : <div style={{ padding: 20 }}>⏳</div>;
  if (src && !L.length) return null;
  return <div style={{ direction: "rtl", display: "grid", gap: 10, ...(src ? { marginTop: 14 } : {}) }}>
    {head && <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", background: "#0b3a4a", color: "#fff", borderRadius: 16, padding: "10px 14px" }}><b style={{ flex: 1, fontSize: 16 }}>{head}</b><span style={{ background: "#fde68a", color: "#78350f", borderRadius: 99, padding: "3px 10px", fontWeight: 900, fontSize: 12.5 }}>{L.filter(r => r.st === "pend").length ? `${L.filter(r => r.st === "pend").length} بانتظار توقيعك` : "✔ مكتمل"}</span></div>}
    {msg && <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46", borderRadius: 12, padding: "8px 12px", fontWeight: 800 }}>{msg}</div>}
    {!L.length && <div className="ma-card p-4" style={{ color: "#64748b" }}>لا توجد طلبات توقيع لك.</div>}
    {L.map(r => <div key={r.id} className="ma-card p-4" style={{ borderInlineStart: `5px solid ${r.st === "pend" ? "#c9a227" : "#16a34a"}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><b style={{ color: "#0b2545", fontSize: 16 }}>{r.title}</b><div style={{ fontSize: 13, color: "#475569", fontWeight: 700 }}>صفتك: {r.role || "عضو"} • من: {r.by || "الإدارة"} • {new Date(r.at).toLocaleDateString("ar-SA-u-ca-islamic-umalqura")}</div></div>
        <span style={{ borderRadius: 999, padding: "3px 12px", fontWeight: 800, fontSize: 12.5, background: r.st === "pend" ? "#fef3c7" : "#dcfce7", color: r.st === "pend" ? "#92400e" : "#15803d" }}>{r.st === "pend" ? "⏳ بانتظار توقيعك" : "✓ وقّعت"}</span></div>
      {r.note0 && <div style={{ marginTop: 8, background: "#f8fafc", borderRadius: 10, padding: "8px 10px", fontSize: 13.5, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{r.note0}</div>}
      {r.st === "done" && r.note && <div style={{ marginTop: 6, fontSize: 13, color: "#334155" }}>ملاحظتك: {r.note}</div>}
      {r.st === "pend" && (open === r.id ? <div style={{ marginTop: 10, display: "grid", gap: 8 }}><label style={{ fontWeight: 800, fontSize: 13 }}>ملاحظاتك (اختياري)<textarea className="ma-inp" rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="أي ملاحظة أو مقترح قبل التوقيع" style={{ width: "100%", marginTop: 4 }} /></label>{saved && <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: "1.5px solid #86efac", background: "#f0fdf4", borderRadius: 14, padding: "8px 12px" }}><img src={saved.img} alt="توقيعي المحفوظ" style={{ height: 44, maxWidth: 140, objectFit: "contain", background: "#fff", borderRadius: 8 }} /><button className="ma-btn ma-btn-primary" disabled={busy} onClick={() => sign(r, saved.img)}>✓ اطّلعت وأعتمد بتوقيعي المحفوظ</button></div>}<div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>{saved ? "أو وقّع من جديد في المربع:" : "وقّع في المربع:"}</div><SigPadMini busy={busy} onSave={img => sign(r, img)} onCancel={() => setOpen(null)} /></div>
        : <button className="ma-btn ma-btn-primary" style={{ marginTop: 10 }} onClick={() => { setOpen(r.id); setNote(""); }}>✍️ اطّلعت — أوقّع الآن</button>)}
    </div>)}
  </div>;
}


async function annFetchOne(id) {
  try {
    const r = await fetch(`${FIREBASE_URL}/school/${ANN_NODE}/${id}.json`);
    const d = await r.json();
    if (d && typeof d === "object") return d;
  } catch {}
  try {
    const r = await fetch(`${FIREBASE_URL}/school/school-announcements.json`);
    const d = await r.json();
    const arr = Array.isArray(d) ? d : (d && typeof d === "object" ? Object.values(d) : []);
    return arr.find(a => a && String(a.id) === String(id)) || null;
  } catch { return null; }
}

function SingleAnnouncementPage({ announcements, siteFont, annId }) {
  const cIcons = { "تعاميم": "📜", "إعلانات": "📢", "تدريب": "🎓", "اجتماعات": "🤝" };
  const priorityColor = { "عاجل": "bg-red-100 text-red-700", "مهم": "bg-amber-100 text-amber-700", "عادي": "bg-gray-100 text-gray-600" };
  const fromList = (announcements || []).find(a => a && String(a.id) === String(annId));
  const [fetched, setFetched] = React.useState(null);
  const [tries, setTries] = React.useState(fromList ? 2 : 0);
  React.useEffect(() => {
    if (fromList || tries >= 2) return;
    let alive = true;
    (async () => { const d = await annFetchOne(annId); if (!alive) return; if (d) setFetched(d); else setTimeout(() => alive && setTries(t => t + 1), 1500); if (d) setTries(2); })();
    return () => { alive = false; };
  }, [annId, tries, fromList]);
  const ann = fromList || fetched;
  if (!ann && tries < 2) return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center" style={{ fontFamily: siteFont, background: "linear-gradient(135deg, #0d9488 0%, #065f46 50%, #064e3b 100%)" }}>
      <div className="bg-white rounded-3xl p-8 text-center shadow-2xl"><div className="text-4xl mb-2 animate-pulse">📢</div><div className="font-bold text-gray-500">جاري تحميل الإعلان…</div></div>
    </div>
  );
  return (
    <div dir="rtl" className="min-h-screen"
      style={{ fontFamily: siteFont, background: "linear-gradient(135deg, #0d9488 0%, #065f46 50%, #064e3b 100%)" }}>
      {/* شريط العنوان */}
      <div className="flex items-center justify-between px-6 py-4 bg-black bg-opacity-20">
        <p className="font-black text-white text-sm">🏫 {SP.name}</p>
        <button onClick={() => { window.location.hash = ""; window.location.reload(); }}
          className="px-4 py-1.5 rounded-xl bg-white bg-opacity-20 text-white font-bold text-sm hover:bg-opacity-30 transition-all">
          ← الرئيسية
        </button>
      </div>
      {/* المحتوى */}
      <div className="w-full px-2 py-4">
        {!ann ? (
          <div className={cx.empty}>
            <div className="text-4xl mb-2">📭</div>
            <p className="font-bold">الإعلان غير موجود</p>
          </div>
        ) : (
          <div className={"bg-white rounded-2xl shadow-2xl overflow-hidden border-r-8 " + (ann.pinned ? "border-amber-400" : "border-teal-400")}
            style={{ backgroundColor: ann.bgColor || "#ffffff" }}>
            {/* رأس الإعلان */}
            <div className="px-8 pt-8 pb-4">
              <AnnAudience ann={ann} size="lg" />
              <div className="flex items-start gap-3 mb-3 flex-wrap">
                <span className="text-3xl">{cIcons[ann.category] || "📢"}</span>
                <h1 className={"font-black flex-1 leading-snug " + (ann.titleSize||"text-2xl")} style={{color: ann.titleColor||"#1f2937", textAlign: ann.titleAlign||"right"}}><AnnT a={ann} /></h1>
                {ann.pinned && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-bold">📌 مثبت</span>}
              </div>
              <AnnDateLine ann={ann} size="lg" />
              <div className="flex gap-2 flex-wrap">
                <span className={"text-xs px-3 py-1 rounded-full font-bold " + (priorityColor[ann.priority] || "bg-gray-100 text-gray-600")}>{ann.priority}</span>
                <span className="text-xs px-3 py-1 rounded-full font-bold bg-teal-50 text-teal-700">{ann.category}</span>
              </div>
            </div>
            {/* فاصل */}
            <div className="border-t border-gray-100 mx-8"></div>
            {/* محتوى الإعلان */}
            <style>{ANN_HTML_CSS}</style>
            <div className="px-4 sm:px-8 py-6 text-gray-700 leading-loose text-base annhtml"
              dangerouslySetInnerHTML={{ __html: annFit(ann.content) }}>
            </div>
            {ann.ack ? <div className="px-3 sm:px-8"><React.Suspense fallback={null}><AnnAckBox api={annAckApi()} ann={ann} /></React.Suspense></div> : null}
            {/* عداد الزوار + التعليقات */}
            <div className="px-8 pb-8">
              <div className="flex justify-center mb-4">
                <AnnViews id={ann.id} />
              </div>
              <PublicComments itemKey={`ann-${ann.id}`} itemTitle={ann.title} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


function SmartTimetableFrame({ hash }) {
  const ref = React.useRef(null);
  const hashRef = React.useRef(hash); hashRef.current = hash;
  const [msg, setMsg] = React.useState("");
  const [pend, setPend] = React.useState(null); const [pubBusy, setPubBusy] = React.useState(false);
  const replyRef = React.useRef(null);
  React.useEffect(() => {
    const reply = (ok, m, at) => { setMsg(m); try { ref.current && ref.current.contentWindow.postMessage({ type: "smarttt-published", ok, msg: m, at }, window.location.origin); } catch (e) {} };
    const h = async e => {
      if (e.origin !== window.location.origin) return;
      const d = e.data || {};
      if (d.type === "smarttt-ai") {
        const back = o => { try { ref.current && ref.current.contentWindow.postMessage({ type: "smarttt-ai-res", id: d.id, ...o }, window.location.origin); } catch (er) {} };
        if (!hashRef.current) { back({ ok: false, msg: "سجّل الدخول بحسابك في الموقع (بالسجل المدني) لاستخدام الذكاء الاصطناعي في الجدول." }); return; }
        try {
          const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hash: hashRef.current, prompt: String(d.prompt || ""), schema: d.schema || null, max: +d.max || 5000, kind: "tt", tag: "timetable" }) });
          const ct = r.headers.get("content-type") || "";
          if (ct.includes("json") || !r.ok) { let j = {}; try { j = await r.json(); } catch (er) {} back({ ok: false, msg: j.msg || "خدمة الذكاء الاصطناعي غير متاحة الآن" }); return; }
          const rd = r.body.getReader(), dec = new TextDecoder(); let out = ""; for (;;) { const { done, value } = await rd.read(); if (done) break; out += dec.decode(value, { stream: true }); }
          back({ ok: true, text: out });
        } catch (er) { back({ ok: false, msg: "تعذّر الاتصال بالذكاء الاصطناعي — تحقق من الإنترنت" }); }
        return;
      }
      if (d.type === "smarttt-draft") { if (d.draft && typeof d.draft.s === "string") { let ok = false; try { ok = await maPut("school-tt-draft", { at: +d.draft.at || Date.now(), s: d.draft.s }); } catch (er) {} try { ref.current && ref.current.contentWindow.postMessage({ type: "smarttt-draft-ok", at: +d.draft.at || 0, ok: ok !== false }, window.location.origin); } catch (er) {} } return; }
      if (d.type === "smarttt-load") { try { const [a0, c0, dr0] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG), maGet("school-tt-draft").catch(() => null)]); const tt0 = ttFresh(a0); ref.current && ref.current.contentWindow.postMessage({ type: "smarttt-site", tt: tt0, times: c0 && Array.isArray(c0.times) ? c0.times : tt0.times, draft: dr0 && typeof dr0.s === "string" ? dr0 : null }, window.location.origin); } catch (er) {} return; }
      if (d.type !== "smarttt-publish" || !d.tt || !d.tt.C || !d.tt.RS) return;
      // نافذة تأكيد داخل الصفحة (بدل window.confirm التي قد يحجبها المتصفح فيبقى النشر معلّقًا)
      replyRef.current = reply; setPend(d.tt); return;
    };
    window.addEventListener("message", h);
    return () => window.removeEventListener("message", h);
  }, []);
  const doPublish = async d => {
    const reply = replyRef.current || (() => {}); setPubBusy(true);
      try {
        const [a, c] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG)]);
        await maPut(TT_OLD, { tt: a || null, cfg: c || null, at: Date.now() });
        const at = Date.now(); const ok = await maPut(TT_NODE, { ...d, at, by: "الجدول المدرسي الذكي" });
        if (ok && d.times) await maPut(TT_CFG, { ...(c && typeof c === "object" ? c : {}), times: d.times });
        reply(!!ok, ok ? "✅ نُشر الجدول في الموقع، والقديم محفوظ نسخةً احتياطية." : "⚠️ تعذّر حفظ الجدول في الموقع.", at);
      } catch (er) { reply(false, "⚠️ تعذّر حفظ الجدول في الموقع."); }
    setPubBusy(false); setPend(null);
  };
  const pendN = pend ? (() => { let L = 0, R = 0; Object.values(pend.C || {}).forEach(G => (G || []).forEach(row => (row || []).forEach(c => { if (Array.isArray(c) && c[1] != null && c[1] >= 0) L++; }))); Object.values(pend.RS || {}).forEach(day => (day || []).forEach(a => (Array.isArray(a) ? a : Object.values(a || {})).forEach(t => { if (t != null && t !== "") R++; }))); return { L, R, T: (pend.T || []).length, C: Object.keys(pend.C || {}).length }; })() : null;
  return (
    <div className="px-2 md:px-6 py-4" dir="rtl">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
        <b style={{ fontSize: 18 }}>🧠 الجدول المدرسي الذكي</b>
        {msg && <span style={{ fontWeight: 700 }}>{msg}</span>}
        <a href="/timetable.html" target="_blank" rel="noopener" style={{ padding: "8px 14px", borderRadius: 8, background: "#0d2547", color: "#fff", textDecoration: "none", fontWeight: 700 }}>فتح في صفحة كاملة</a>
      </div>
      {pend && <div style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(2,6,23,.6)", display: "grid", placeItems: "center", padding: 14 }}>
        <div style={{ width: "min(480px,100%)", background: "#fff", borderRadius: 22, padding: 18, borderTop: "6px solid #c9a227", boxShadow: "0 24px 60px rgba(0,0,0,.3)" }}>
          <b style={{ fontSize: 19, color: "#0b2545" }}>📤 اعتماد الجدول في الموقع</b>
          <p style={{ fontSize: 14, color: "#334155", lineHeight: 1.8, fontWeight: 600, margin: "8px 0" }}>سيُعتمد هذا الجدول في الموقع: الشاشة الرئيسية والحصص الآن وجداول المعلمين والطلاب والاحتياط وتنبيهات الجوال، ويُحفظ الجدول الحالي نسخةً احتياطية.</p>
          {pendN && <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 6, margin: "8px 0 12px" }}>{[["الحصص", pendN.L], ["الاحتياط", pendN.R], ["المعلمون", pendN.T], ["الفصول", pendN.C]].map(([l, v]) => <div key={l} style={{ background: "#f1f5f9", borderRadius: 12, padding: "8px 4px", textAlign: "center" }}><b style={{ display: "block", fontSize: 20, color: "#0b2545" }}>{maAr(v)}</b><small style={{ fontWeight: 800, color: "#64748b" }}>{l}</small></div>)}</div>}
          <div style={{ display: "flex", gap: 8 }}><button disabled={pubBusy} onClick={() => doPublish(pend)} style={{ flex: 1, fontFamily: "inherit", fontWeight: 900, fontSize: 15, border: 0, borderRadius: 14, padding: "11px", background: "#0b2545", color: "#fff", cursor: "pointer" }}>{pubBusy ? "⏳ جارٍ النشر…" : "✅ نعم، اعتمد الجدول"}</button>
            <button disabled={pubBusy} onClick={() => { (replyRef.current || (() => {}))(false, "أُلغي النشر."); setPend(null); }} style={{ fontFamily: "inherit", fontWeight: 800, fontSize: 14, border: "1px solid #cbd5e1", borderRadius: 14, padding: "11px 16px", background: "#fff", cursor: "pointer" }}>إلغاء</button></div>
        </div></div>}
      <iframe ref={ref} src="/timetable.html" title="الجدول المدرسي الذكي" style={{ width: "100%", height: "calc(100vh - 150px)", minHeight: 600, border: "1px solid #dfe3ea", borderRadius: 12, background: "#fff" }} />
    </div>
  );
}


const SDX_PERM = { early: "استئذان خروج", late: "استئذان تأخر", both: "استئذان دخول وخروج", full: "غياب بعذر / إجازة / انتداب" };

const SDX_THANKS = [
  "نشكر لكم انضباطكم المثالي وحرصكم على الحضور في الوقت، فأنتم قدوة لزملائكم وطلابكم.",
  "التزامكم بالوقت عنوانٌ لإخلاصكم في رسالتكم، دمتم نموذجاً مشرّفاً للانضباط.",
  "حضوركم المبكر وبقاؤكم حتى نهاية الدوام يعكس مسؤولية عالية نقدّرها ونعتز بها.",
  "انضباطكم المتميز يصنع بيئة تعليمية مستقرة؛ شكراً من القلب على هذا العطاء.",
  "نثمّن حرصكم الدائم والتزامكم التام، وتستحقون أن تكونوا في مقدمة لوحة التميز.",
];

const SDX_IMPROVE = [
  "لاحظنا تحسناً واضحاً في انضباطكم، شكراً لهذا الحرص ونتطلع إلى المزيد من التقدم.",
  "تقدّمكم في الالتزام بالدوام محل تقدير الإدارة، استمروا على هذا النهج الجميل.",
  "خطوة رائعة نحو التميز؛ تحسّن انضباطكم ملحوظ ومقدّر، بارك الله في جهودكم.",
];

function sdxHijriToG(y, m, d) {
  try {
    const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", month: "numeric", day: "numeric" });
    const approx = new Date(Date.UTC(622, 6, 16) + ((y - 1) * 354.36707 + (m - 1) * 29.5306 + (d - 1)) * 864e5);
    for (let off = -45; off <= 45; off++) {
      const t = new Date(approx.getTime() + off * 864e5); const p = {}; f.formatToParts(t).forEach(x => { p[x.type] = x.value; });
      if (+p.year === y && +p.month === m && +p.day === d) return new Date(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
    }
  } catch {}
  return null;
}

function sdxParseDate(v) {
  if (v === null || v === undefined || v === "") return null;
  if (typeof v === "number" && v > 30000 && v < 80000) { const d = new Date(Math.round((v - 25569) * 864e5)); return sdxKey(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
  if (v instanceof Date && !isNaN(v)) return sdxKey(v);
  const s = sdxNum(v);
  let m = s.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) { const y = +m[1], mo = +m[2], d = +m[3]; if (y > 1900) return `${y}-${sdxPad(mo)}-${sdxPad(d)}`; const g = sdxHijriToG(y, mo, d); return g ? sdxKey(g) : null; }
  m = s.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{2})(?!\d)/);
  if (m && !/\d{1,2}[-/.]\d{1,2}[-/.]\d{4}/.test(s)) { const d = +m[1], mo = +m[2], yy = +m[3]; if (yy >= 40 && yy <= 60) { const g = sdxHijriToG(1400 + yy, mo, d); return g ? sdxKey(g) : null; } return `${2000 + yy}-${sdxPad(mo)}-${sdxPad(d)}`; }
  m = s.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if (m) { const d = +m[1], mo = +m[2], y = +m[3]; if (y > 1900) return `${y}-${sdxPad(mo)}-${sdxPad(d)}`; const g = sdxHijriToG(y, mo, d); return g ? sdxKey(g) : null; }
  return null;
}

const sdxK = (id, n) => { const d = sdxNum(id).replace(/\D/g, ""); return d.length >= 6 ? "i" + d : asmK(n); };

const sdxPick = (arr, seed) => arr[Math.abs([...String(seed)].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7)) % arr.length];

async function sdxReadFile(file) {
  await loadXLSX();
  const XLSX = window.XLSX;
  const wb = XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: "array", cellDates: false });
  const out = []; let fileDate = sdxParseDate(file.name); const warn = [];
  wb.SheetNames.forEach(sn => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "", raw: true });
    let hr = -1;
    for (let i = 0; i < Math.min(rows.length, 30); i++) { const cells = rows[i].map(c => sdxClean(c)).filter(Boolean); if (cells.length >= 3 && cells.some(c => /^(توقيت|وقت)?\s*الحضور$/.test(c)) && cells.some(c => /^(توقيت|وقت)?\s*ال[إا]نصراف$|^ال[إا]سم$|^اسم الموظف$/.test(c))) { hr = i; break; } }
    if (hr < 0) return;
    const H = rows[hr].map(c => sdxClean(c));
    const col = re => H.findIndex(h => re.test(h));
    const C = { n: col(/^(ال)?[إا]سم|اسم الموظف|الموظف|المعلم/), id: col(/السجل|الهوية|رقم الموظف|الرقم الوظيفي/), dt: col(/التاريخ/), st: col(/حالة|الحالة/), pm: col(/^الاستئذانات?$|مدة الاستئذان/), job: col(/المسمى|الوظيفة/), a: col(/توقيت الحضور|وقت الحضور|^الحضور/), d: col(/توقيت ال[إا]نصراف|وقت ال[إا]نصراف|^ال[إا]نصراف/) };
    if (C.a < 0) return;
    // اسم الموظف في رأس التقرير الفردي
    let empName = "", empId = "";
    if (C.n < 0) {
      for (let i = 0; i < hr; i++) { const cell = rows[i].find(c => typeof c === "string" && /من\s*:/.test(c)); if (cell) { const lines = cell.split("\n"); const info = lines.find(l => l.includes("-") && !/من\s*:/.test(l)) || lines[lines.length - 1]; const p = info.split("-").map(s => s.trim()); empName = sdxClean(p[0]); empId = sdxNum(p[1] || "").replace(/\D/g, ""); break; } }
      if (!empName) for (let i = 0; i < hr; i++) { const cell = rows[i].find(c => typeof c === "string" && /[؀-ۿ]{2,}\s+[؀-ۿ]{2,}/.test(c) && !/تقرير|الحضور|من\s*:/.test(c)); if (cell) { empName = sdxClean(cell.split("-")[0]); break; } }
      if (!empName) { warn.push(`«${sn}»: لم أجد اسم الموظف`); return; }
    }
    if (!fileDate && C.dt < 0) for (let i = 0; i < hr; i++) for (const c of rows[i]) { const k = sdxParseDate(c); if (k) { fileDate = k; break; } }
    for (let i = hr + 1; i < rows.length; i++) {
      const r = rows[i]; const name = C.n >= 0 ? sdxClean(r[C.n]) : empName;
      if (!name || /المجموع|الإجمالي|الاجمالي/.test(name)) continue;
      const dt = C.dt >= 0 ? sdxParseDate(r[C.dt]) : null;
      if (C.dt >= 0 && !dt) continue;
      const dtxt = C.dt >= 0 ? sdxClean(r[C.dt]) : "";
      const st = C.st >= 0 ? sdxClean(r[C.st]) : "";
      if (/الجمعة|السبت/.test(dtxt) || /عطلة/.test(st)) continue;
      const a = sdxTm(r[C.a]); const d = C.d >= 0 ? sdxTm(r[C.d]) : null;
      const id = C.id >= 0 ? sdxNum(r[C.id]).replace(/\D/g, "") : empId;
      const pm = C.pm >= 0 ? (sdxTm(r[C.pm]) || 0) : 0; const job = C.job >= 0 ? sdxClean(r[C.job]) : "";
      out.push({ n: name, id, dt, a, d, st, pm, job });
    }
  });
  return { rows: out, fileDate, warn };
}

function sdxWaText(s, kind, range) {
  const head = `السلام عليكم ورحمة الله وبركاته\nالأستاذ الفاضل / ${s.n}\n`;
  const st = `\n📊 نسبة الانضباط: ${s.pct ?? "—"}٪\n📅 أيام الدوام: ${s.days} | الغياب: ${s.abs}\n⏰ دقائق التأخر: ${s.lateMins} | الخروج المبكر: ${s.earlyMins} د\n🗓️ الفترة: ${range}\n`;
  const sign = `\nمع خالص التحية — إدارة ${SDX_SCHOOL}`;
  if (kind === "thanks") return head + "\n🌟 " + sdxPick(SDX_THANKS, s.k) + st + sign;
  if (kind === "improve") return head + `\n📈 ${sdxPick(SDX_IMPROVE, s.k)}\nارتفعت نسبة انضباطكم بمقدار ${s.delta}٪ عن الفترة السابقة.` + st + sign;
  const issues = []; if (s.abs) issues.push(`الغياب (${s.abs} يوم)`); if (s.lateMins) issues.push(`التأخر الصباحي (${s.lateMins} دقيقة في ${s.lateDays} يوم)`); if (s.earlyMins) issues.push(`الانصراف قبل نهاية الدوام (${s.earlyMins} دقيقة)`); if (s.miss) issues.push(`عدم تسجيل بصمة الانصراف (${s.miss} مرة)`);
  return head + `\nنود لفت انتباهكم الكريم إلى ما رصده نظام البصمة من ملاحظات على الدوام: ${issues.join("، ") || "—"}.\nنأمل منكم مراعاة الالتزام بأوقات الدوام الرسمي، وفي حال وجود عذر يُرجى تقديمه للإدارة لتوثيقه.` + st + sign;
}

function SdxRing({ pct, c, size = 64, sw = 7 }) {
  const R = (size - sw) / 2, C = 2 * Math.PI * R, f = C * Math.max(0, Math.min(100, pct || 0)) / 100;
  return <svg width={size} height={size} style={{ flex: "none" }}><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#e8eef0" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${f} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dasharray .9s" }} /><text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fontSize={size * .24} fontWeight="900" fill={c} fontFamily="Cairo">{pct === null || pct === undefined ? "—" : Math.round(pct)}</text></svg>;
}

function SdxSpark({ data, c = "#0f766e", w = 110, h = 30 }) {
  if (!data || data.length < 2) return <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700 }}>—</span>;
  const mn = Math.min(...data.map(d => d.pct), 70), mx = 100; const X = i => 3 + i * (w - 6) / (data.length - 1), Y = v => h - 3 - (v - mn) / (mx - mn || 1) * (h - 6);
  const pts = data.map((d, i) => `${X(i)},${Y(d.pct)}`).join(" ");
  return <svg width={w} height={h}><polyline points={pts} fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />{data.map((d, i) => <circle key={i} cx={X(i)} cy={Y(d.pct)} r="2.6" fill={c}><title>{`أسبوع ${sdxShort(d.w)}: ${d.pct}٪`}</title></circle>)}</svg>;
}

const SdxDelta = ({ d }) => d === null || d === undefined ? <span className="sdx-chip" style={{ background: "#f1f5f9", color: "#64748b" }}>— لا مقارنة</span>
  : d >= 2 ? <span className="sdx-chip" style={{ background: "#dcfce7", color: "#15803d" }}>▲ تحسّن {d}٪</span>
  : d <= -2 ? <span className="sdx-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>▼ تدنٍّ {Math.abs(d)}٪</span>
  : <span className="sdx-chip" style={{ background: "#f1f5f9", color: "#475569" }}>● ثابت {d > 0 ? "+" : ""}{d}٪</span>;

function StaffDisciplinePage({ teachers, attendance, week, weekArchive }) {
  const [days, setDays] = useState({}); const [perm, setPerm] = useState({}); const [staff, setStaff] = useState({}); const [cfg, setCfg] = useState(SDX_DEF_CFG);
  const [phones, setPhones] = useState({}); const [loading, setLoading] = useState(true); const [toast, setToast] = useState("");
  const [tab, setTab] = useState("board"); const [role, setRole] = useState("all"); const [from, setFrom] = useState(""); const [to, setTo] = useState("");
  const [sel, setSel] = useState(null); const [pending, setPending] = useState(null); const [drag, setDrag] = useState(false); const [busy, setBusy] = useState(false);
  const [dayK, setDayK] = useState(""); const [q, setQ] = useState(""); const [showPB, setShowPB] = useState(false); const [legacy, setLegacy] = useState("");
  const fileRef = useRef(null); const [stamp, setStamp] = useState(0);
  const say = t => { setToast(t); setTimeout(() => setToast(""), 3500); };

  const load = async () => {
    setLoading(true); setStamp(Date.now());
    const [D, P, ST, CF, PH] = await Promise.all([maGet(`${SDX_NODE}/days`), maGet(`${SDX_NODE}/perm`), maGet(`${SDX_NODE}/staff`), maGet(`${SDX_NODE}/cfg`), maGet(PH_NODE)]);
    const dd = ptObj(D); setDays(dd); setPerm(ptObj(P)); setStaff(ptObj(ST)); setCfg({ ...SDX_DEF_CFG, ...ptObj(CF) }); setPhones(ptObj(PH));
    const ks = Object.keys(dd).sort();
    if (ks.length) { setTo(t => t || ks[ks.length - 1]); setFrom(f => f || ks[0]); setDayK(k => k || ks[ks.length - 1]); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const dayKeys = React.useMemo(() => Object.keys(days).filter(k => days[k] && days[k].rows).sort(), [days]);
  const HOLS = React.useMemo(() => sdxHolidays(days, cfg), [days, cfg]);
  const R = React.useMemo(() => from && to ? sdxCompute({ days, perm, staff, cfg, from, to, role }) : null, [days, perm, staff, cfg, from, to, role]);
  const rangeTxt = from && to ? (from === to ? `${sdxDayName(from)} ${sdxGreg(from)}` : `من ${sdxGreg(from)} إلى ${sdxGreg(to)}`) : "";

  // ── الرفع والدمج ──
  const onFiles = async files => {
    const L = [...files].filter(f => /\.(xlsx|xls|csv)$/i.test(f.name)); if (!L.length) { say("⚠️ اختر ملف Excel"); return; }
    setBusy(true);
    try {
      const parts = []; for (const f of L) { const r = await sdxReadFile(f); parts.push({ f: f.name, ...r }); }
      const rows = parts.flatMap(p => p.rows.map(r => ({ ...r, dt: r.dt || p.fileDate || "", f: p.f })));
      if (!rows.length) { say("⚠️ لم أتعرف على بيانات حضور في الملف — تأكد أن فيه أعمدة «الاسم» و«توقيت الحضور»"); setBusy(false); return; }
      const noDate = rows.some(r => !r.dt);
      setPending({ files: parts.map(p => p.f), rows, date: noDate ? (parts.find(p => p.fileDate)?.fileDate || sdxKey(new Date())) : "", noDate, warn: parts.flatMap(p => p.warn) });
    } catch (e) { console.error(e); say("⚠️ تعذّرت قراءة الملف"); }
    setBusy(false);
  };
  const commit = async () => {
    if (!pending) return; setBusy(true);
    const o = {}; const touched = new Set(); const st = {}; const srcOf = {};
    pending.rows.forEach(r => {
      const dk = r.dt || pending.date; if (!dk) return; const k = sdxK(r.id, r.n); touched.add(dk); (srcOf[dk] = srcOf[dk] || new Set()).add(r.f);
      o[`${SDX_NODE}/days/${dk}/rows/${k}`] = { n: r.n, id: r.id || "", a: r.a, d: r.d, st: r.st || "", pm: r.pm || 0 };
      if (!staff[k] && !st[`${SDX_NODE}/staff/${k}`]) st[`${SDX_NODE}/staff/${k}`] = { n: r.n, r: r.job && !/معلم|معلمة|مدرس/.test(r.job) ? "a" : "t", job: r.job || "" };
    });
    touched.forEach(dk => { o[`${SDX_NODE}/days/${dk}/up`] = Date.now(); o[`${SDX_NODE}/days/${dk}/src`] = [...(srcOf[dk] || [])].join("، "); });
    const ok = await fbPatch({ ...o, ...st });
    // تحديث محلي فوري
    setDays(prev => { const n = { ...prev }; Object.entries(o).forEach(([p, v]) => { const [, , dk, f, k] = p.split("/"); n[dk] = { ...(n[dk] || {}), rows: { ...((n[dk] || {}).rows || {}) } }; if (f === "rows") n[dk].rows[k] = v; else n[dk][f] = v; }); return n; });
    setStaff(prev => { const n = { ...prev }; Object.entries(st).forEach(([p, v]) => { n[p.split("/")[2]] = v; }); return n; });
    const ks = [...touched].sort(); setFrom(f => !f || ks[0] < f ? ks[0] : f); setTo(t => !t || ks[ks.length - 1] > t ? ks[ks.length - 1] : t); setDayK(ks[ks.length - 1]);
    setPending(null); setBusy(false); say(ok ? `✅ أُضيفت بيانات ${ks.length} يوم (${pending.rows.length} سجل) إلى السجل التراكمي` : "⚠️ حُفظ محلياً وستتم المزامنة عند عودة الاتصال");
  };
  const delDay = async dk => { if (!window.confirm(`حذف بيانات يوم ${sdxDayName(dk)} ${dk} نهائياً؟`)) return; await fbPatch({ [`${SDX_NODE}/days/${dk}`]: null, [`${SDX_NODE}/perm/${dk}`]: null }); setDays(p => { const n = { ...p }; delete n[dk]; return n; }); say("🗑️ حُذف اليوم"); };
  const setP = async (dk, k, t, note = "") => { const v = t ? { t, note } : null; await maPut(`${SDX_NODE}/perm/${dk}/${k}`, v); setPerm(p => { const n = { ...p, [dk]: { ...(p[dk] || {}) } }; if (v) n[dk][k] = v; else delete n[dk][k]; return n; }); };
  const setStaffF = async (k, patch) => { const v = { ...(staff[k] || {}), ...patch }; await maPut(`${SDX_NODE}/staff/${k}`, v); setStaff(p => ({ ...p, [k]: v })); };
  const saveCfg = async v => { setCfg(v); await maPut(`${SDX_NODE}/cfg`, v); };

  const preset = p => { if (!dayKeys.length) return; const last = dayKeys[dayKeys.length - 1]; const L = sdxDate(last);
    if (p === "all") { setFrom(dayKeys[0]); setTo(last); }
    if (p === "day") { setFrom(last); setTo(last); }
    if (p === "week") { const s = new Date(L); s.setDate(L.getDate() - L.getDay()); setFrom(sdxKey(s)); setTo(last); }
    if (p === "month") { setFrom(sdxKey(new Date(L.getFullYear(), L.getMonth(), 1))); setTo(last); }
    if (p === "30") { const s = new Date(L); s.setDate(L.getDate() - 29); setFrom(sdxKey(s)); setTo(last); }
  };
  const ph = s => phOf(phones, s.n.replace(/\s*\(\d{4}\)$/, ""));
  const waLink = (s, kind) => waUrl(ph(s), sdxWaText(s, kind, rangeTxt));
  const kindOf = s => s.cat.k === "star" || s.cat.k === "exc" ? "thanks" : s.improved ? "improve" : "alert";
  const listQ = R ? R.list.filter(s => !q || cvNorm(s.n).includes(cvNorm(q))) : [];
  const selS = R && sel ? R.list.find(s => s.k === sel) : null;

  // ══════════ تقرير PDF ══════════
  const printReport = () => { if (!R) return; printWindow(sdxReportHTML(R, { rangeTxt, from, to, role, cfg })); };

  // ══════════ أجزاء الواجهة ══════════
  const Hero = () => <div className="sdx-hero">
    <div className="flex items-start justify-between gap-3 flex-wrap">
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#f3d891", letterSpacing: .3 }}>نظام البصمة • تحليل تراكمي</div>
        <h2 style={{ fontSize: 26, fontWeight: 900, margin: "2px 0 0" }}>🏅 متابعة أداء انضباط المعلمين والإداريين</h2>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: .85 }}>{stamp ? `🔄 آخر تحديث ${new Date(stamp).toLocaleTimeString("ar-SA-u-nu-latn", { hour: "2-digit", minute: "2-digit" })} • ` : ""}{R ? `${rangeTxt} — ${R.T.days} يوم دوام مسجّل • ${R.T.people} موظفاً${R.T.hol.length ? ` • استُبعدت ${R.T.hol.length} أيام إجازة رسمية` : ""}` : "ارفع ملف البصمة للبدء"}</div>
      </div>
      <div className="flex gap-2 flex-wrap sdx-noprint">
        <button className="sdx-btn ghost" disabled={loading} onClick={async () => { await load(); say("🔄 تم تحديث البيانات"); }}>{loading ? "⏳" : "🔄"} تحديث</button>
        <button className="sdx-btn gold" disabled={busy} onClick={() => fileRef.current?.click()}>📤 رفع ملف بصمة</button>
        <button className="sdx-btn ghost" disabled={!R || !R.list.length} onClick={printReport}>🖨️ تقرير PDF</button>
        <button className="sdx-btn ghost" onClick={() => setShowPB(true)}>📱 الجوالات</button>
      </div>
    </div>
    {R && <div className="sdx-kpis">
      <div className="sdx-kpi"><small>✅ متوسط الانضباط</small><b><SdxCount v={R.T.avgPct} dec={1} suf="٪" /></b><em>نسبة الحضور {R.T.attRate}٪</em></div>
      <div className="sdx-kpi"><small>❌ أيام الغياب</small><b><SdxCount v={R.T.abs} /></b><em>{R.T.exc} يوم بعذر لا يُحتسب</em></div>
      <div className="sdx-kpi"><small>⏰ دقائق التأخر</small><b><SdxCount v={R.T.lateMins} /></b><em>في {R.T.lateDays} حالة • {sdxDur(R.T.lateMins)}</em></div>
      <div className="sdx-kpi"><small>🚪 دقائق الخروج المبكر</small><b><SdxCount v={R.T.earlyMins} /></b><em>في {R.T.earlyDays} حالة • {sdxDur(R.T.earlyMins)}</em></div>
      <div className="sdx-kpi"><small>🏆 المتميزون</small><b><SdxCount v={R.T.stars.length} /></b><em>📈 متحسنون {R.T.improved.length} • 📉 متدنون {R.T.declined.length}</em></div>
      <div className="sdx-kpi"><small>🚨 يحتاجون متابعة</small><b><SdxCount v={R.T.watch.length} /></b><em>بصمة انصراف ناقصة {R.T.miss}</em></div>
    </div>}
  </div>;

  const Filters = () => <div className="sdx-card sdx-noprint flex items-end gap-2 flex-wrap" style={{ padding: 12 }}>
    <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>من تاريخ<br /><input type="date" className="sdx-inp" value={from} min={dayKeys[0]} max={to || undefined} onChange={e => setFrom(e.target.value)} /></label>
    <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>إلى تاريخ<br /><input type="date" className="sdx-inp" value={to} min={from || undefined} onChange={e => setTo(e.target.value)} /></label>
    <div className="flex gap-1 flex-wrap">{[["day", "آخر يوم"], ["week", "هذا الأسبوع"], ["month", "هذا الشهر"], ["30", "آخر 30 يوماً"], ["all", "كل البيانات"]].map(([k, l]) => <button key={k} className="sdx-btn sm" onClick={() => preset(k)}>{l}</button>)}</div>
    <div className="flex gap-1" style={{ marginRight: "auto", background: "#f1f5f9", padding: 4, borderRadius: 12 }}>{[["all", "الكل"], ["t", "👨‍🏫 المعلمون"], ["a", "🏛️ الإداريون"]].map(([k, l]) => <button key={k} className="sdx-btn sm" style={role === k ? { background: "#0b5d55", color: "#fff", borderColor: "#0b5d55" } : {}} onClick={() => setRole(k)}>{l}</button>)}</div>
    <div style={{ fontSize: 11.5, fontWeight: 800, color: "#0f766e", background: "#f0fdfa", border: "1px solid #ccfbf1", borderRadius: 10, padding: "6px 10px" }}>⏱️ الدوام {sdx12(sdxTm(cfg.s))} ← {sdx12(sdxTm(cfg.e))}{+cfg.g ? ` • سماح ${cfg.g} د` : ""}</div>
  </div>;

  const Row = ({ s }) => <div className="sdx-row" onClick={() => { setSel(s.k); setTab("person"); }}>
    <div className="sdx-rank" style={{ background: s.rank <= 3 ? ["#c8a24a", "#94a3b8", "#b7774a"][s.rank - 1] : s.cat.c }}>{s.rank}</div>
    <div style={{ minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.n}</div><div className="flex gap-1 items-center flex-wrap"><span className="sdx-chip" style={{ background: s.cat.bg, color: s.cat.c }}>{s.cat.ic} {s.cat.l}</span>{s.role === "a" && <span className="sdx-chip" style={{ background: "#ede9fe", color: "#6d28d9" }}>إداري</span>}</div></div>
    <div className="sdx-bar-c"><div className="sdx-bar"><div style={{ width: `${s.pct ?? 0}%`, background: `linear-gradient(90deg,${s.cat.c}cc,${s.cat.c})` }} /></div></div>
    <div style={{ fontWeight: 900, fontSize: 18, color: s.cat.c, textAlign: "center" }}>{s.pct ?? "—"}<small style={{ fontSize: 11 }}>٪</small></div>
    <div className="sdx-cnt sdx-hide"><b style={{ color: s.abs ? "#dc2626" : "#94a3b8" }}>{s.abs}</b><small>غياب</small></div>
    <div className="sdx-cnt sdx-hide"><b style={{ color: s.lateMins ? "#d97706" : "#94a3b8" }}>{s.lateMins}</b><small>د تأخر</small></div>
    <div className="sdx-cnt sdx-hide"><b style={{ color: s.earlyMins ? "#b45309" : "#94a3b8" }}>{s.earlyMins}</b><small>د خروج مبكر</small></div>
    <div className="sdx-hide"><SdxDelta d={s.delta} /></div>
    <a className="sdx-btn wa sm sdx-hide" target="_blank" rel="noreferrer" href={waLink(s, kindOf(s))} onClick={e => e.stopPropagation()} title={ph(s) ? "إرسال إلى " + ph(s) : "لا يوجد رقم محفوظ — اختر جهة الاتصال"}>💬 {kindOf(s) === "alert" ? "تنبيه" : "شكر"}</a>
  </div>;

  const Board = () => {
    if (!R) return null; const T = R.T; const top = R.list.filter(s => s.pct !== null && s.abs === 0).slice(0, 3);
    return <div className="grid gap-3">
      {T.watch.length > 0 && <div className="sdx-card" style={{ background: "linear-gradient(180deg,#fff5f5,#fff)", borderColor: "#fecaca" }}>
        <div className="sdx-h" style={{ color: "#b91c1c" }}>🔴 تنبيه — يحتاجون متابعة ({T.watch.length})</div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>{T.watch.map(s => <div key={s.k} onClick={() => { setSel(s.k); setTab("person"); }} className="flex items-center gap-2" style={{ cursor: "pointer", background: "#fff", border: "1px solid #fee2e2", borderRadius: 14, padding: "8px 10px" }}>
          <b style={{ flex: 1, fontSize: 13.5 }}>{s.n}</b>
          {s.abs > 0 && <span className="sdx-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>{s.abs} غياب</span>}
          {s.lateMins > 0 && <span className="sdx-chip" style={{ background: "#fef3c7", color: "#92400e" }}>{s.lateMins} د تأخر</span>}
          {s.earlyMins > 0 && <span className="sdx-chip" style={{ background: "#ffedd5", color: "#9a3412" }}>{s.earlyMins} د خروج</span>}
          <a className="sdx-btn wa sm" target="_blank" rel="noreferrer" href={waLink(s, "alert")} onClick={e => e.stopPropagation()}>💬</a>
        </div>)}</div>
      </div>}
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="sdx-card" style={{ background: "linear-gradient(180deg,#f0fdf4,#fff)" }}>
          <div className="sdx-h">🏆 الأكثر التزاماً</div>
          {top.length ? <div className="sdx-pod">{[1, 0, 2].filter(i => top[i]).map(i => { const s = top[i]; const mc = ["#c8a24a", "#94a3b8", "#b7774a"][i]; return <div key={s.k} className={"sdx-podc p" + (i + 1)}>
            <div className="sdx-medal" style={{ background: mc, color: mc }}><span style={{ color: "#fff" }}>{i + 1}</span></div>
            <div style={{ fontWeight: 900, fontSize: 14 }}>{s.n}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#0f7b5f" }}>{s.pct}٪</div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b" }}>متوسط الحضور {sdx12(s.avgA)}</div>
            <a className="sdx-btn wa sm" style={{ marginTop: 6 }} target="_blank" rel="noreferrer" href={waLink(s, "thanks")}>💬 شكر وتقدير</a>
          </div>; })}</div> : <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 20 }}>لا يوجد بعد</div>}
        </div>
        <div className="sdx-card">
          <div className="sdx-h">📊 توزيع مستويات الانضباط</div>
          <div className="flex" style={{ height: 34, borderRadius: 12, overflow: "hidden", gap: 2 }}>{T.byCat.filter(c => c.n).map(c => <div key={c.k} title={c.l} style={{ flex: c.n, background: c.c, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{c.n}</div>)}</div>
          <div className="grid gap-1 mt-3">{T.byCat.map(c => <div key={c.k} className="flex items-center gap-2" style={{ fontSize: 13, fontWeight: 800 }}><span style={{ width: 12, height: 12, borderRadius: 4, background: c.c }} /><span style={{ width: 70 }}>{c.ic} {c.l}</span><div className="sdx-bar" style={{ flex: 1 }}><div style={{ width: `${T.people ? 100 * c.n / T.people : 0}%`, background: c.c }} /></div><b style={{ width: 70, textAlign: "left" }}>{c.n} ({T.people ? Math.round(100 * c.n / T.people) : 0}٪)</b></div>)}</div>
          <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, marginTop: 8 }}>متميز ≥98٪ بلا غياب • ممتاز ≥95٪ • جيد ≥85٪ • متوسط ≥75٪ • ضعيف &lt;75٪</div>
        </div>
      </div>
      {T.days > 1 && <div className="sdx-card">
        <div className="sdx-h">📅 نبض الانضباط اليومي</div>
        <div className="flex items-end gap-2" style={{ overflowX: "auto", paddingBottom: 4 }}>{T.daily.map(d => { const mx = Math.max(1, ...T.daily.map(x => x.l + x.e)); return <div key={d.dk} style={{ minWidth: 56, textAlign: "center" }} title={`${sdxDayName(d.dk)} ${d.dk}\nحضور ${d.p} • غياب ${d.a}\nتأخر ${d.l} د • خروج مبكر ${d.e} د`}>
          <div style={{ fontSize: 11, fontWeight: 900, color: d.rate >= 95 ? "#0f7b5f" : d.rate >= 85 ? "#d97706" : "#dc2626" }}>{d.rate}٪</div>
          <div style={{ height: 90, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 2, alignItems: "center" }}>
            <div style={{ width: 22, height: 4 + 70 * d.e / mx, background: "#f59e0b", borderRadius: 6 }} />
            <div style={{ width: 22, height: 4 + 70 * d.l / mx, background: "#ef4444", borderRadius: 6 }} />
          </div>
          <div style={{ fontSize: 10.5, fontWeight: 800, color: "#475569" }}>{sdxDayName(d.dk).slice(0, 3)}<br />{sdxShort(d.dk)}</div>
        </div>; })}</div>
        <div className="flex gap-3" style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}><span>🟥 دقائق التأخر</span><span>🟧 دقائق الخروج المبكر</span><span>٪ نسبة الحضور</span></div>
      </div>}
      {(T.improved.length > 0 || T.declined.length > 0) && <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
        <div className="sdx-card" style={{ background: "linear-gradient(180deg,#ecfdf5,#fff)" }}><div className="sdx-h">📈 المتحسنون مقارنة بالفترة السابقة</div>
          {T.improved.length ? T.improved.map(s => <div key={s.k} className="flex items-center gap-2" style={{ padding: "6px 0", borderBottom: "1px dashed #d1fae5" }}><b style={{ flex: 1, fontSize: 13.5 }}>{s.n}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{s.prev}٪ ← {s.pct}٪</span><SdxDelta d={s.delta} /><a className="sdx-btn wa sm" target="_blank" rel="noreferrer" href={waLink(s, "improve")}>💬 تهنئة</a></div>) : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد</div>}</div>
        <div className="sdx-card" style={{ background: "linear-gradient(180deg,#fef2f2,#fff)" }}><div className="sdx-h" style={{ color: "#b91c1c" }}>📉 المتدنون مقارنة بالفترة السابقة</div>
          {T.declined.length ? T.declined.map(s => <div key={s.k} className="flex items-center gap-2" style={{ padding: "6px 0", borderBottom: "1px dashed #fee2e2" }}><b style={{ flex: 1, fontSize: 13.5 }}>{s.n}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{s.prev}٪ ← {s.pct}٪</span><SdxDelta d={s.delta} /><a className="sdx-btn wa sm" target="_blank" rel="noreferrer" href={waLink(s, "alert")}>💬 تنبيه</a></div>) : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد</div>}</div>
      </div>}
      <div className="sdx-card">
        <div className="flex items-center gap-2 flex-wrap mb-2"><div className="sdx-h" style={{ margin: 0 }}>🏅 الترتيب العام — من الأكثر انضباطاً نزولاً</div><input className="sdx-inp" style={{ marginRight: "auto", width: 220 }} placeholder="🔎 بحث باسم الموظف…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <div className="grid gap-2">{listQ.map(s => <Row key={s.k} s={s} />)}</div>
      </div>
    </div>;
  };

  const Person = () => {
    if (!R) return null;
    const s = selS || R.list[0]; if (!s) return null;
    const kind = kindOf(s);
    return <div className="grid gap-3">
      <div className="sdx-card sdx-noprint flex gap-2 items-center flex-wrap" style={{ padding: 10 }}>
        <select className="sdx-inp" style={{ minWidth: 260 }} value={s.k} onChange={e => setSel(e.target.value)}>{R.list.map(x => <option key={x.k} value={x.k}>{x.rank}. {x.n} — {x.pct ?? "—"}٪</option>)}</select>
        <button className="sdx-btn sm" onClick={() => { const i = R.list.findIndex(x => x.k === s.k); if (i > 0) setSel(R.list[i - 1].k); }}>→ السابق</button>
        <button className="sdx-btn sm" onClick={() => { const i = R.list.findIndex(x => x.k === s.k); if (i < R.list.length - 1) setSel(R.list[i + 1].k); }}>التالي ←</button>
      </div>
      <div className="sdx-card" style={{ borderTop: `5px solid ${s.cat.c}` }}>
        <div className="flex gap-3 items-center flex-wrap">
          <SdxRing pct={s.pct} c={s.cat.c} size={96} sw={10} />
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 22, fontWeight: 900 }}>{s.n}</div>
            <div className="flex gap-1 flex-wrap mt-1"><span className="sdx-chip" style={{ background: s.cat.bg, color: s.cat.c, fontSize: 13 }}>{s.cat.ic} {s.cat.l}</span><span className="sdx-chip" style={{ background: "#f1f5f9", color: "#334155" }}>الترتيب {s.rank} من {R.list.length}</span><SdxDelta d={s.delta} />{s.role === "a" && <span className="sdx-chip" style={{ background: "#ede9fe", color: "#6d28d9" }}>إداري</span>}</div>
            <div style={{ fontSize: 12.5, color: "#64748b", fontWeight: 700, marginTop: 4 }}>{rangeTxt}{s.prev !== null ? ` • الفترة السابقة ${s.prev}٪` : ""}</div>
          </div>
          <div style={{ textAlign: "center" }}><div style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>المنحنى الأسبوعي</div><SdxSpark data={s.trend} c={s.cat.c} w={150} h={40} /></div>
        </div>
        <div className="grid gap-2 mt-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(118px,1fr))" }}>
          {[["📅", "أيام الدوام", s.days, "#0b5d55"], ["✅", "حضور", s.pres, "#0f7b5f"], ["❌", "غياب", s.abs, s.abs ? "#dc2626" : "#94a3b8"], ["📋", "بعذر", s.exc, "#6b5b95"], ["⏰", "دقائق التأخر", s.lateMins, s.lateMins ? "#d97706" : "#94a3b8"], ["🚪", "دقائق الخروج المبكر", s.earlyMins, s.earlyMins ? "#b45309" : "#94a3b8"], ["🖐️", "انصراف بلا بصمة", s.miss, s.miss ? "#7c3aed" : "#94a3b8"], ["🕖", "متوسط الحضور", sdx12(s.avgA), "#0b5d55"], ["🕐", "متوسط الانصراف", sdx12(s.avgD), "#0b5d55"]].map(([ic, l, v, c]) => <div key={l} style={{ background: "#f8fafc", border: "1px solid #eef2f1", borderRadius: 16, padding: "10px 8px", textAlign: "center" }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{ic} {l}</div><div style={{ fontSize: 22, fontWeight: 900, color: c }}>{typeof v === "number" ? <SdxCount v={v} /> : v}</div></div>)}
        </div>
        {(kind === "thanks" || kind === "improve") && <div className="sdx-thx mt-3">{kind === "thanks" ? "🌟 " + sdxPick(SDX_THANKS, s.k) : `📈 ${sdxPick(SDX_IMPROVE, s.k)} (تحسّن بمقدار ${s.delta}٪)`}</div>}
        {kind === "alert" && <div className="mt-3" style={{ borderRadius: 16, padding: "12px 14px", background: "#fff7ed", border: "1px solid #fed7aa", fontSize: 13.5, fontWeight: 700, color: "#7c2d12", lineHeight: 1.8 }}>⚠️ مواطن الخلل: {[s.abs && `غياب ${s.abs} يوم`, s.lateMins && `تأخر ${s.lateMins} دقيقة في ${s.lateDays} يوم`, s.earlyMins && `خروج مبكر ${s.earlyMins} دقيقة في ${s.earlyDays} يوم`, s.miss && `عدم بصمة الانصراف ${s.miss} مرة`].filter(Boolean).join(" • ") || "لا يوجد"}</div>}
        <div className="flex gap-2 flex-wrap mt-3 sdx-noprint">
          <a className="sdx-btn wa" target="_blank" rel="noreferrer" href={waLink(s, "thanks")}>💬 رسالة شكر وتقدير</a>
          {s.improved && <a className="sdx-btn wa" target="_blank" rel="noreferrer" href={waLink(s, "improve")}>💬 تهنئة بالتحسّن</a>}
          <a className="sdx-btn wa" style={{ background: "#f97316" }} target="_blank" rel="noreferrer" href={waLink(s, "alert")}>💬 رسالة تنبيه</a>
          <span style={{ fontSize: 12, fontWeight: 800, color: ph(s) ? "#15803d" : "#b45309", alignSelf: "center" }}>{ph(s) ? `📱 ${ph(s)}` : "📱 لا يوجد رقم — أضفه من «الجوالات»"}</span>
        </div>
      </div>
      <div className="sdx-card" style={{ overflowX: "auto" }}>
        <div className="sdx-h">🗓️ السجل اليومي والاستئذانات</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>سجّل الاستئذان أو العذر لليوم، فلا تُحتسب دقائقه نقصاً في الدوام.</div>
        <table className="sdx-tbl"><thead><tr><th>اليوم</th><th>التاريخ</th><th>الحضور</th><th>الانصراف</th><th>التأخر</th><th>الخروج المبكر</th><th>الحالة</th><th className="sdx-noprint">استئذان / عذر</th></tr></thead>
          <tbody>{[...s.recs].reverse().map(r => <tr key={r.dk}>
            <td>{sdxDayName(r.dk)}</td><td>{sdxShort(r.dk)}</td>
            <td style={{ color: r.late ? "#d97706" : r.exL ? "#6b5b95" : "#0f7b5f" }}>{r.abs || r.exc ? "—" : sdx12(r.a)}</td>
            <td style={{ color: r.early ? "#b45309" : r.miss ? "#7c3aed" : r.exE ? "#6b5b95" : "#0f7b5f" }}>{r.abs || r.exc ? "—" : r.d === null ? "بلا بصمة" : sdx12(r.d)}</td>
            <td>{r.late ? <b style={{ color: "#d97706" }}>{r.late} د</b> : r.exL ? <span style={{ color: "#6b5b95" }}>{r.exL} د (مستأذن)</span> : "—"}</td>
            <td>{r.early ? <b style={{ color: "#b45309" }}>{r.early} د</b> : r.exE ? <span style={{ color: "#6b5b95" }}>{r.exE} د (مستأذن)</span> : "—"}</td>
            <td>{r.exc ? <span className="sdx-chip" style={{ background: "#ece8f4", color: "#6b5b95" }}>بعذر</span> : r.abs ? <span className="sdx-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>غائب</span> : r.late || r.early || r.miss ? <span className="sdx-chip" style={{ background: "#fef3c7", color: "#92400e" }}>ملاحظة</span> : <span className="sdx-chip" style={{ background: "#dcfce7", color: "#15803d" }}>منضبط</span>}</td>
            <td className="sdx-noprint"><select className="sdx-inp" style={{ height: 32, fontSize: 12 }} value={r.p?.t || ""} onChange={e => setP(r.dk, s.k, e.target.value)}><option value="">— لا يوجد —</option>{Object.entries(SDX_PERM).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></td>
          </tr>)}</tbody></table>
      </div>
    </div>;
  };

  const Daily = () => {
    if (!dayKeys.length) return null; const dk = dayK && days[dayK] ? dayK : dayKeys[dayKeys.length - 1];
    const D = sdxCompute({ days, perm, staff, cfg, from: dk, to: dk, role });
    const rows = D.list.slice().sort((a, b) => (a.recs[0]?.a ?? 9999) - (b.recs[0]?.a ?? 9999));
    return <div className="grid gap-3">
      <div className="sdx-card flex gap-2 items-center flex-wrap" style={{ padding: 10 }}>
        <select className="sdx-inp" style={{ minWidth: 240 }} value={dk} onChange={e => setDayK(e.target.value)}>{[...dayKeys].reverse().map(k => <option key={k} value={k}>{sdxDayName(k)} {sdxGreg(k)} — {Object.keys(days[k].rows || {}).length} سجل</option>)}</select>
        <span style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>{sdxHij(dk)} • المصدر: {days[dk]?.src || "—"}</span>
        <button className="sdx-btn red sm" style={{ marginRight: "auto" }} onClick={() => delDay(dk)}>🗑️ حذف هذا اليوم</button>
      </div>
      {HOLS[dk] && <div className="sdx-card" style={{ background: "#fffbeb", borderColor: "#fde68a", color: "#92400e", fontWeight: 800, textAlign: "center" }}>🏖️ هذا اليوم معدود إجازة رسمية ({HOLS[dk]}) ولا يدخل في الاحتساب — يمكن تغييره من الإعدادات.</div>}
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))" }}>{[["حاضرون", D.T.pres, "#0f7b5f"], ["غائبون", D.T.abs, "#dc2626"], ["بعذر", D.T.exc, "#6b5b95"], ["دقائق التأخر", D.T.lateMins, "#d97706"], ["دقائق الخروج المبكر", D.T.earlyMins, "#b45309"], ["بلا بصمة انصراف", D.T.miss, "#7c3aed"]].map(([l, v, c]) => <div key={l} className="sdx-card" style={{ padding: 12, textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{l}</div><div style={{ fontSize: 26, fontWeight: 900, color: c }}><SdxCount v={v} /></div></div>)}</div>
      <div className="sdx-card" style={{ overflowX: "auto" }}>
        <table className="sdx-tbl"><thead><tr><th>#</th><th style={{ textAlign: "right" }}>الموظف</th><th>الحضور</th><th>الانصراف</th><th>التأخر</th><th>الخروج المبكر</th><th>النسبة</th><th className="sdx-noprint">استئذان / عذر</th></tr></thead>
          <tbody>{rows.map((s, i) => { const r = s.recs[0] || {}; return <tr key={s.k}>
            <td>{i + 1}</td><td style={{ textAlign: "right", fontWeight: 900, cursor: "pointer" }} onClick={() => { setSel(s.k); setTab("person"); }}>{s.n}</td>
            <td style={{ color: r.late ? "#d97706" : "#0f7b5f" }}>{r.abs ? <span className="sdx-chip" style={{ background: "#fee2e2", color: "#b91c1c" }}>غائب</span> : r.exc ? <span className="sdx-chip" style={{ background: "#ece8f4", color: "#6b5b95" }}>بعذر</span> : sdx12(r.a)}</td>
            <td style={{ color: r.early ? "#b45309" : r.miss ? "#7c3aed" : "#0f7b5f" }}>{r.abs || r.exc ? "—" : r.d === null ? "بلا بصمة" : sdx12(r.d)}</td>
            <td>{r.late ? <b style={{ color: "#d97706" }}>{r.late} د</b> : r.exL ? <span style={{ color: "#6b5b95" }}>مستأذن</span> : "—"}</td>
            <td>{r.early ? <b style={{ color: "#b45309" }}>{r.early} د</b> : r.exE ? <span style={{ color: "#6b5b95" }}>مستأذن</span> : "—"}</td>
            <td><b style={{ color: s.cat.c }}>{s.pct ?? "—"}٪</b></td>
            <td className="sdx-noprint"><select className="sdx-inp" style={{ height: 32, fontSize: 12 }} value={r.p?.t || ""} onChange={e => setP(dk, s.k, e.target.value)}><option value="">—</option>{Object.entries(SDX_PERM).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></td>
          </tr>; })}</tbody></table>
      </div>
    </div>;
  };

  const Settings = () => {
    const [c, setC] = useState(cfg); const ppl = Object.entries(staff).filter(([, v]) => v && v.n).sort((a, b) => a[1].n.localeCompare(b[1].n, "ar"));
    return <div className="grid gap-3">
      <div className="sdx-card">
        <div className="sdx-h">⏱️ أوقات الدوام وقواعد الاحتساب</div>
        <div className="flex gap-3 flex-wrap items-end">
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>بداية الدوام<br /><input type="time" className="sdx-inp" value={c.s} onChange={e => setC({ ...c, s: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>نهاية الدوام<br /><input type="time" className="sdx-inp" value={c.e} onChange={e => setC({ ...c, e: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>دقائق السماح للتأخر<br /><input type="number" min="0" max="60" className="sdx-inp" style={{ width: 110 }} value={c.g} onChange={e => setC({ ...c, g: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>احتساب «بلا بصمة انصراف» بـ (دقيقة)<br /><input type="number" min="0" max="240" className="sdx-inp" style={{ width: 110 }} value={c.md} onChange={e => setC({ ...c, md: e.target.value })} /></label>
          <button className="sdx-btn pri" onClick={async () => { await saveCfg({ s: c.s, e: c.e, g: +c.g || 0, md: +c.md || 0 }); say("✅ حُفظت الإعدادات وأُعيد الحساب"); }}>💾 حفظ وإعادة الحساب</button>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginTop: 8, lineHeight: 1.9 }}>• نسبة الانضباط = 100٪ − (أيام الغياب × مدة الدوام + دقائق التأخر + دقائق الخروج المبكر) ÷ (أيام الدوام × مدة الدوام).<br />• المستأذن لا تُحسب دقائقه، والغياب بعذر لا يدخل في أيام الدوام.<br />• يُقارن كل موظف بعدد مماثل من أيام الدوام السابقة للفترة المختارة لحساب التحسن أو التدني.</div>
      </div>
      <div className="sdx-card">
        <div className="sdx-h">📂 الأيام المرفوعة ({dayKeys.length})</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>🏖️ اليوم الذي يغيب فيه 80٪ فأكثر من الموظفين (مثل اليوم الوطني) يُعدّ إجازة رسمية تلقائياً ولا يُحتسب. اضغط 🏖️ لجعل أي يوم إجازة، أو ↩️ لإرجاعه يوم دوام.</div>
        {dayKeys.length ? <div className="flex gap-2 flex-wrap">{[...dayKeys].reverse().map(k => { const h = HOLS[k]; return <span key={k} className="sdx-chip" style={{ background: h ? "#fef3c7" : "#f0fdfa", color: h ? "#92400e" : "#0f766e", border: `1px solid ${h ? "#fde68a" : "#ccfbf1"}`, padding: "5px 10px", fontSize: 12.5 }}>{h ? "🏖️ " : ""}{sdxDayName(k)} {k}{h ? ` (إجازة ${h})` : ""} <button title={h ? "اعتباره يوم دوام" : "اعتباره إجازة رسمية"} onClick={() => saveCfg({ ...cfg, hol: { ...(cfg.hol || {}), [k]: !h } })} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 900 }}>{h ? "↩️" : "🏖️"}</button><button onClick={() => delDay(k)} style={{ border: "none", background: "none", cursor: "pointer", color: "#dc2626", fontWeight: 900 }}>✕</button></span>; })}</div> : <div style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد أيام بعد</div>}
      </div>
      <div className="sdx-card">
        <div className="sdx-h">👥 تصنيف الموظفين ({ppl.length})</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8 }}>حدّد الإداريين ليظهروا في فلتر «الإداريون»، واستبعد من لا يلزم متابعته (مثل المنقولين).</div>
        <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}>{ppl.map(([k, v]) => <div key={k} className="flex items-center gap-2" style={{ background: v.x ? "#f8fafc" : "#fff", border: "1px solid #eef2f1", borderRadius: 12, padding: "6px 10px", opacity: v.x ? .55 : 1 }}>
          <b style={{ flex: 1, fontSize: 13 }}>{v.n}</b>
          <button className="sdx-btn sm" style={v.r !== "a" ? { background: "#0b5d55", color: "#fff" } : {}} onClick={() => setStaffF(k, { r: "t" })}>معلم</button>
          <button className="sdx-btn sm" style={v.r === "a" ? { background: "#6d28d9", color: "#fff" } : {}} onClick={() => setStaffF(k, { r: "a" })}>إداري</button>
          <button className="sdx-btn sm" title={v.x ? "إرجاع" : "استبعاد"} onClick={() => setStaffF(k, { x: !v.x })}>{v.x ? "↩️" : "🚫"}</button>
        </div>)}</div>
      </div>
    </div>;
  };

  const Legacy = () => <div className="grid gap-3">
    <div className="sdx-tabs">{[["stats", "📉 إحصائيات الحضور اليدوي"], ["daily", "🧾 كشف غياب المعلمين اليومي"], ["admin", "🏛️ دوام الإداريين (يدوي)"], ["emp", "🗂️ تحليل تقرير موظف"]].map(([k, l]) => <button key={k} className={"sdx-tab" + ((legacy || "stats") === k ? " on" : "")} onClick={() => setLegacy(k)}>{l}</button>)}</div>
    {(legacy || "stats") === "stats" && <AbsenceStatsPage teachers={teachers || []} attendance={attendance || {}} week={week} weekArchive={weekArchive} />}
    {legacy === "daily" && <DailyAttendanceTrackerPage teachers={teachers || []} />}
    {legacy === "admin" && <AdminAttendancePage />}
    {legacy === "emp" && <AttendanceAnalysisPage />}
  </div>;

  const hasData = dayKeys.length > 0;
  return <div className="sdx grid gap-3" dir="rtl" onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); onFiles(e.dataTransfer.files); }}>
    <style>{SDX_CSS}</style>
    <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" multiple hidden onChange={e => { onFiles(e.target.files); e.target.value = ""; }} />
    {Hero()}
    {hasData && Filters()}
    <div className="sdx-tabs sdx-noprint">{[["board", "📊 لوحة الأداء والترتيب"], ["person", "👤 تحليل كل موظف"], ["daily", "📅 السجل اليومي"], ["settings", "⚙️ الإعدادات"], ["legacy", "🧰 الأدوات اليدوية"]].map(([k, l]) => <button key={k} className={"sdx-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
    {loading ? <div className="sdx-card" style={{ textAlign: "center", padding: 40, fontWeight: 900, color: "#0f766e" }}>⏳ جارٍ تحميل السجل التراكمي…</div> : <>
      {!hasData && tab !== "legacy" && tab !== "settings" && <div className={"sdx-drop" + (drag ? " on" : "")}>
        <div style={{ fontSize: 46 }}>📥</div>
        <div style={{ fontSize: 18, fontWeight: 900, color: "#0b5d55" }}>ارفع ملف البصمة (Excel) لتبدأ</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#64748b", margin: "4px 0 12px" }}>يقبل الكشف اليومي لكل الموظفين أو تقرير الموظف الفردي، ويمكن رفع عدة ملفات معاً — كل ملف يُضاف للسجل السابق</div>
        <button className="sdx-btn pri" onClick={() => fileRef.current?.click()}>📂 اختر الملفات</button>
      </div>}
      {hasData && tab === "board" && Board()}
      {hasData && tab === "person" && Person()}
      {hasData && tab === "daily" && Daily()}
      {tab === "settings" && <Settings />}
      {tab === "legacy" && Legacy()}
      {hasData && R && !R.list.length && tab !== "legacy" && tab !== "settings" && <div className="sdx-card" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 900, padding: 30 }}>لا توجد بيانات في الفترة المختارة</div>}
    </>}
    {drag && hasData && <div className="sdx-modal" style={{ pointerEvents: "none" }}><div style={{ textAlign: "center", fontSize: 20, fontWeight: 900, color: "#0b5d55" }}>📥 أفلت الملف هنا لإضافته</div></div>}
    {pending && <div className="sdx-modal" onClick={() => setPending(null)}><div onClick={e => e.stopPropagation()}>
      <div className="sdx-h">📥 تأكيد إضافة البيانات</div>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#334155", lineHeight: 1.9 }}>
        الملفات: <b>{pending.files.join("، ")}</b><br />
        السجلات: <b>{pending.rows.length}</b> • الموظفون: <b>{new Set(pending.rows.map(r => sdxK(r.id, r.n))).size}</b>
        {!pending.noDate && (() => { const ks = [...new Set(pending.rows.map(r => r.dt))].sort(); return <><br />الأيام: <b>{ks.length > 6 ? `${ks.length} يوم دوام — من ${sdxDayName(ks[0])} ${sdxGreg(ks[0])} إلى ${sdxDayName(ks[ks.length - 1])} ${sdxGreg(ks[ks.length - 1])}` : ks.map(k => `${sdxDayName(k)} ${k}`).join("، ")}</b></>; })()}
      </div>
      {pending.noDate && <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800, color: "#0b5d55" }}>📅 تاريخ هذا الكشف {pending.date && <span style={{ color: "#64748b" }}>({sdxDayName(pending.date)} — {sdxHij(pending.date)})</span>}<br /><input type="date" className="sdx-inp" style={{ width: "100%" }} value={pending.date} onChange={e => setPending({ ...pending, date: e.target.value })} /></label>}
      {(() => { const ks = pending.noDate ? [pending.date] : [...new Set(pending.rows.map(r => r.dt))]; const ex = ks.filter(k => days[k]); return ex.length ? <div style={{ marginTop: 10, background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "8px 10px", fontSize: 12.5, fontWeight: 800, color: "#92400e" }}>⚠️ يوجد بيانات سابقة لـ {ex.join("، ")} — ستُحدَّث سجلات نفس الموظفين ويبقى الباقي.</div> : null; })()}
      {pending.warn.length > 0 && <div style={{ marginTop: 8, fontSize: 12, color: "#b45309", fontWeight: 700 }}>{pending.warn.join(" • ")}</div>}
      <div className="flex gap-2 mt-4"><button className="sdx-btn pri" disabled={busy || (pending.noDate && !pending.date)} onClick={commit}>✅ إضافة إلى السجل التراكمي</button><button className="sdx-btn" onClick={() => setPending(null)}>إلغاء</button></div>
    </div></div>}
    {showPB && <><style>{STT_CSS}</style><PhoneBook names={[...new Set(Object.values(staff).filter(v => v && v.n).map(v => v.n))].sort((a, b) => a.localeCompare(b, "ar"))} P={phones} setP={setPhones} onClose={() => setShowPB(false)} /></>}
    {toast && <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 900, background: "#0f172a", color: "#fff", padding: "10px 18px", borderRadius: 14, fontWeight: 800, fontSize: 14, boxShadow: "0 14px 30px -12px rgba(0,0,0,.5)" }}>{toast}</div>}
  </div>;
}

function sdxReportHTML(R, { rangeTxt, from, to, role, cfg }) {
  const T = R.T, L = R.list.filter(s => s.pct !== null); const E = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const roleTxt = role === "t" ? "المعلمون" : role === "a" ? "الإداريون" : "المعلمون والإداريون";
  let logo = "", moe = ""; try { logo = LOGO_URL; } catch {} try { moe = MOE_LOGO; } catch {}
  const pill = c => `<span class="pill" style="color:${c.c};background:${c.bg};border-color:${c.c}44">${c.ic} ${c.l}</span>`;
  const dl = d => d === null ? `<span class="muted">—</span>` : d >= 2 ? `<b style="color:#15803d">▲ ${d}٪</b>` : d <= -2 ? `<b style="color:#b91c1c">▼ ${Math.abs(d)}٪</b>` : `<span class="muted">● ${d}٪</span>`;
  const head = t => `<div class="ph"><div class="pt">${t}</div><div class="pm">${roleTxt} • ${E(rangeTxt)}</div></div>`;
  const pages = [];
  // الغلاف
  pages.push(`<section class="page cover"><div class="pat"></div>
    <div class="ctop"><div>المملكة العربية السعودية<br>وزارة التعليم<br><span>${SDX_SCHOOL}</span></div>${logo ? `<img src="${E(logo)}" class="clogo">` : ""}</div>
    <div class="cmid"><div class="kick">تقرير تحليلي تراكمي</div><h1>متابعة أداء انضباط<br><span>${roleTxt}</span></h1><div class="cline"></div>
    <p>تحليل سجل البصمة: الترتيب من الأكثر انضباطاً نزولاً، والمتميزون والمتحسنون، ودقائق التأخر والخروج المبكر والغياب لكل موظف</p>
    <div class="cdate"><div><small>الفترة</small><b>${E(rangeTxt)}</b></div><div><small>أيام الدوام</small><b>${T.days} يوم</b></div><div><small>الدوام الرسمي</small><b>${sdx12(T.S)} – ${sdx12(T.E)}</b></div></div></div>
    <div class="cst"><div><b>${T.people}</b><small>موظفاً</small></div><div><b>${T.avgPct}٪</b><small>متوسط الانضباط</small></div><div><b>${T.stars.length}</b><small>متميزاً</small></div><div><b>${T.improved.length}</b><small>متحسناً</small></div><div><b>${T.abs}</b><small>يوم غياب</small></div></div>
    <div class="cfoot">صدر من منصة ${SDX_SCHOOL} • ${new Date().toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-latn")}</div></section>`);
  // الملخص
  const catBar = T.byCat.filter(c => c.n).map(c => `<div style="flex:${c.n};background:${c.c}">${c.n}</div>`).join("");
  const top3 = L.filter(s => s.abs === 0).slice(0, 3);
  pages.push(`<section class="page">${head("الملخص التنفيذي")}<div class="pb">
    <h2>الملخص التنفيذي</h2>
    <div class="kpis">
      <div class="kpi"><small>متوسط نسبة الانضباط</small><b>${T.avgPct}٪</b><em>نسبة الحضور ${T.attRate}٪</em></div>
      <div class="kpi red"><small>أيام الغياب</small><b>${T.abs}</b><em>${T.exc} يوم بعذر لم يُحتسب</em></div>
      <div class="kpi amber"><small>دقائق التأخر الصباحي</small><b>${T.lateMins.toLocaleString("en")}</b><em>${T.lateDays} حالة • ${sdxDur(T.lateMins)}</em></div>
      <div class="kpi amber"><small>دقائق الخروج المبكر</small><b>${T.earlyMins.toLocaleString("en")}</b><em>${T.earlyDays} حالة • ${sdxDur(T.earlyMins)}</em></div>
      <div class="kpi"><small>المتميزون / المتحسنون</small><b>${T.stars.length} / ${T.improved.length}</b><em>متدنون ${T.declined.length}</em></div>
      <div class="kpi red"><small>يحتاجون متابعة</small><b>${T.watch.length}</b><em>بلا بصمة انصراف ${T.miss}</em></div>
    </div>
    <h3>توزيع مستويات الانضباط</h3><div class="dist">${catBar}</div>
    <div class="leg">${T.byCat.map(c => `<span><i style="background:${c.c}"></i>${c.l} <b>${c.n}</b></span>`).join("")}</div>
    ${top3.length ? `<h3>منصة التميز</h3><div class="pod">${[1, 0, 2].filter(i => top3[i]).map(i => { const s = top3[i]; return `<div class="podc p${i + 1}"><div class="medal m${i + 1}">${i + 1}</div><b>${E(s.n)}</b><div class="pp">${s.pct}٪</div><small>متوسط الحضور ${sdx12(s.avgA)}</small></div>`; }).join("")}</div>` : ""}
    <div class="grid2">
      <div class="box good"><h4>🏆 قراءة إيجابية</h4><p>${T.stars.length} موظفاً بلغوا مستوى «متميز» (98٪ فأكثر دون غياب)، و${T.byCat[1].n} في مستوى «ممتاز». ${T.improved.length ? `وتحسّن ${T.improved.length} موظفاً مقارنة بالفترة السابقة، أبرزهم ${E(T.improved[0].n)} (+${T.improved[0].delta}٪).` : ""}</p></div>
      <div class="box bad"><h4>⚠️ مواطن الخلل</h4><p>${T.watch.length ? `يحتاج ${T.watch.length} موظفاً إلى متابعة، ومجموع الدقائق المهدرة ${(T.lateMins + T.earlyMins).toLocaleString("en")} دقيقة (${sdxDur(T.lateMins + T.earlyMins)}) بين تأخر وخروج مبكر، إضافة إلى ${T.abs} يوم غياب.` : "لا توجد حالات تستدعي المتابعة في هذه الفترة."}</p></div>
    </div>
    <div class="note">طريقة الاحتساب: نسبة الانضباط = 100٪ − (أيام الغياب × مدة الدوام + دقائق التأخر + دقائق الخروج المبكر${+cfg.md ? ` + ${cfg.md} دقيقة لكل انصراف بلا بصمة` : ""}) ÷ (أيام الدوام × مدة الدوام). لا تُحتسب دقائق المستأذن ولا أيام الغياب بعذر. الدوام الرسمي ${sdx12(T.S)} – ${sdx12(T.E)}${+cfg.g ? ` مع سماح ${cfg.g} دقائق` : ""}.</div>
  </div></section>`);
  // الترتيب العام
  const rowsHTML = L.map(s => `<tr><td><span class="rk" style="background:${s.rank <= 3 ? ["#c8a24a", "#94a3b8", "#b7774a"][s.rank - 1] : s.cat.c}">${s.rank}</span></td><td class="nm">${E(s.n)}</td><td><div class="sbar"><div style="width:${s.pct}%;background:${s.cat.c}"></div></div></td><td><b style="color:${s.cat.c}">${s.pct}٪</b></td><td>${s.days}</td><td class="${s.abs ? "r" : "z"}">${s.abs}</td><td class="${s.lateMins ? "a" : "z"}">${s.lateMins}</td><td class="${s.earlyMins ? "a" : "z"}">${s.earlyMins}</td><td>${sdx12(s.avgA)}</td><td>${dl(s.delta)}</td><td>${pill(s.cat)}</td></tr>`);
  for (let i = 0; i < rowsHTML.length; i += 26) pages.push(`<section class="page">${head("الترتيب العام")}<div class="pb">${i === 0 ? "<h2>الترتيب العام — من الأكثر انضباطاً نزولاً</h2>" : ""}<table class="tbl"><tr><th>#</th><th>الموظف</th><th style="width:22%">النسبة</th><th>٪</th><th>أيام</th><th>غياب</th><th>تأخر (د)</th><th>خروج مبكر (د)</th><th>متوسط الحضور</th><th>التغير</th><th>المستوى</th></tr>${rowsHTML.slice(i, i + 26).join("")}</table></div></section>`);
  // المتميزون والمتحسنون — شكر وتقدير
  const thx = [...T.stars.map(s => ({ s, t: sdxPick(SDX_THANKS, s.k), k: "🏆 متميز" })), ...T.improved.filter(s => s.cat.k !== "star").map(s => ({ s, t: `${sdxPick(SDX_IMPROVE, s.k)} (تحسّن +${s.delta}٪)`, k: "📈 متحسّن" }))];
  for (let i = 0; i < thx.length; i += 8) pages.push(`<section class="page">${head("شكر وتقدير")}<div class="pb">${i === 0 ? "<h2>لوحة الشكر والتقدير</h2><p class='lead'>تقديراً لالتزامهم وحرصهم، تتقدم إدارة المدرسة بالشكر للمتميزين والمتحسنين في الانضباط خلال الفترة.</p>" : ""}<div class="thx">${thx.slice(i, i + 8).map(x => `<div class="tc"><div class="th"><b>${E(x.s.n)}</b><span>${x.k}</span><em>${x.s.pct}٪</em></div><p>${x.t}</p></div>`).join("")}</div></div></section>`);
  // يحتاجون متابعة
  if (T.watch.length) { const W = T.watch.slice().sort((a, b) => a.pct - b.pct); for (let i = 0; i < W.length; i += 22) pages.push(`<section class="page">${head("يحتاجون متابعة")}<div class="pb">${i === 0 ? "<h2>سجل المتابعة — مواطن الخلل</h2>" : ""}<table class="tbl"><tr><th>الموظف</th><th>النسبة</th><th>غياب</th><th>تأخر</th><th>خروج مبكر</th><th>بلا بصمة</th><th>طبيعة الخلل</th><th>الإجراء المقترح</th></tr>${W.slice(i, i + 22).map(s => { const iss = [s.abs && `غياب ${s.abs} يوم`, s.lateDays && `تأخر في ${s.lateDays} يوم`, s.earlyDays && `خروج مبكر في ${s.earlyDays} يوم`].filter(Boolean).join("، "); const act = s.pct < 75 || s.abs >= 3 ? "مساءلة مكتوبة ومتابعة أسبوعية" : s.pct < 85 ? "لفت نظر وتوثيق الأعذار" : "تنبيه ودي"; return `<tr><td class="nm">${E(s.n)}</td><td><b style="color:${s.cat.c}">${s.pct}٪</b></td><td class="${s.abs ? "r" : "z"}">${s.abs}</td><td class="${s.lateMins ? "a" : "z"}">${s.lateMins} د</td><td class="${s.earlyMins ? "a" : "z"}">${s.earlyMins} د</td><td>${s.miss}</td><td class="tx">${iss}</td><td class="tx">${act}</td></tr>`; }).join("")}</table></div></section>`); }
  // بطاقات الموظفين
  const card = s => `<div class="card" style="border-top-color:${s.cat.c}"><div class="ch"><span class="rk" style="background:${s.cat.c}">${s.rank}</span><b>${E(s.n)}</b>${pill(s.cat)}<span class="ring" style="--c:${s.cat.c};--p:${s.pct}">${Math.round(s.pct)}</span></div>
    <div class="cm"><div><small>أيام</small><b>${s.days}</b></div><div class="${s.abs ? "r" : ""}"><small>غياب</small><b>${s.abs}</b></div><div class="${s.lateMins ? "a" : ""}"><small>تأخر</small><b>${s.lateMins} د</b></div><div class="${s.earlyMins ? "a" : ""}"><small>خروج مبكر</small><b>${s.earlyMins} د</b></div><div><small>متوسط الحضور</small><b>${sdx12(s.avgA)}</b></div><div><small>التغير</small><b>${dl(s.delta)}</b></div></div>
    <div class="cdays">${s.recs.map(r => `<i title="${r.dk}" style="background:${r.exc ? "#a78bfa" : r.abs ? "#dc2626" : r.late || r.early ? "#f59e0b" : r.miss ? "#c4b5fd" : "#10b981"}"></i>`).join("")}</div></div>`;
  for (let i = 0; i < L.length; i += 10) pages.push(`<section class="page">${head("البطاقات الفردية")}<div class="pb">${i === 0 ? "<h2>البطاقات الفردية</h2><p class='lead'>شريط الأيام: <i class='lg' style='background:#10b981'></i> منضبط <i class='lg' style='background:#f59e0b'></i> تأخر/خروج مبكر <i class='lg' style='background:#dc2626'></i> غياب <i class='lg' style='background:#a78bfa'></i> بعذر</p>" : ""}<div class="cards">${L.slice(i, i + 10).map(card).join("")}</div></div></section>`);
  // التوقيع
  pages.push(`<section class="page">${head("الاعتماد")}<div class="pb"><h2>التوصيات والاعتماد</h2>
    <div class="rec g"><h4>تعزيز</h4><ul><li>تكريم المتميزين (${T.stars.length}) والمتحسنين (${T.improved.length}) بشهادات شكر ورسائل تقدير.</li><li>إبراز الثلاثة الأوائل في لوحة الشرف واجتماع المعلمين.</li></ul></div>
    <div class="rec a"><h4>متابعة</h4><ul><li>التواصل مع من يحتاجون متابعة (${T.watch.length}) وتوثيق الأعذار والاستئذانات في النظام.</li><li>متابعة حالات عدم تسجيل بصمة الانصراف (${T.miss}) للتأكد من سلامة البيانات.</li></ul></div>
    <div class="rec r"><h4>معالجة</h4><ul><li>تطبيق لائحة الدوام على حالات الغياب أو التأخر المتكرر بلا عذر بعد التحقق.</li><li>مقارنة الفترة القادمة بهذا التقرير لقياس الأثر.</li></ul></div>
    <div class="sign"><div><small>وكيل شؤون المعلمين</small><span></span></div><div><small>مدير المدرسة</small><span></span></div></div></div></section>`);
  const css = `@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Tajawal',sans-serif;color:#16302d;font-size:10.5pt;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#e5e7eb}
  .page{width:210mm;height:297mm;position:relative;overflow:hidden;background:#fff;margin:0 auto 8mm;page-break-after:always}
  @media print{body{background:#fff}.page{margin:0}.bar{display:none}}
  .bar{position:sticky;top:0;z-index:5;background:#0b5d55;color:#fff;text-align:center;padding:10px;font-family:'Cairo'}.bar button{font-family:inherit;font-weight:800;font-size:14px;padding:8px 22px;border-radius:10px;border:0;background:#c8a24a;color:#0b3d38;cursor:pointer}
  .ph{display:flex;justify-content:space-between;align-items:center;height:15mm;padding:0 13mm;background:linear-gradient(90deg,#0b5d55,#0e7468);color:#fff;border-bottom:1.2mm solid #c8a24a}.pt{font-family:'Noto Kufi Arabic';font-weight:700;font-size:11pt}.pm{font-size:8.5pt;opacity:.85}
  .pb{padding:6mm 12mm}h2{font-family:'Noto Kufi Arabic';font-weight:800;font-size:15pt;color:#0b5d55;margin:1mm 0 3mm;display:flex;gap:8px;align-items:center}h2:before{content:"";width:5px;height:20px;background:#c8a24a;border-radius:3px}
  h3{font-family:'Noto Kufi Arabic';font-size:10.5pt;color:#0b5d55;margin:4mm 0 2mm}h4{font-family:'Noto Kufi Arabic';font-size:10pt;margin-bottom:1mm}.lead{color:#5f7471;font-size:9.5pt;margin-bottom:3mm}.muted{color:#94a3b8}
  .cover{background:radial-gradient(120% 80% at 80% 10%,#13897a 0%,#0b5d55 45%,#073d38 100%);color:#fff}.pat{position:absolute;inset:0;background-image:linear-gradient(45deg,rgba(200,162,74,.14) 1px,transparent 1px),linear-gradient(-45deg,rgba(200,162,74,.14) 1px,transparent 1px);background-size:60px 60px}
  .ctop{position:relative;display:flex;justify-content:space-between;align-items:flex-start;padding:16mm 16mm 0;font-family:'Noto Kufi Arabic';font-weight:700;font-size:11pt;line-height:1.8}.ctop span{font-family:'Tajawal';font-weight:500;font-size:10pt;color:#f3d891}.clogo{width:30mm;height:30mm;object-fit:contain;background:#fff;border-radius:50%;padding:2mm}
  .cmid{position:relative;padding:40mm 16mm 0}.kick{display:inline-block;background:#c8a24a;color:#0b3d38;font-weight:800;padding:2px 16px;border-radius:4px;margin-bottom:6mm}.cmid h1{font-family:'Noto Kufi Arabic';font-weight:800;font-size:32pt;line-height:1.45}.cmid h1 span{font-weight:600;font-size:21pt;color:#f3d891}.cline{width:60mm;height:3px;background:linear-gradient(90deg,transparent,#c8a24a);margin:7mm 0 5mm}.cmid p{font-size:12.5pt;opacity:.9;max-width:160mm}
  .cdate{display:flex;margin-top:10mm;border:1px solid rgba(255,255,255,.25);border-radius:10px;width:max-content;max-width:100%;overflow:hidden}.cdate div{padding:3mm 6mm;border-left:1px solid rgba(255,255,255,.2)}.cdate div:last-child{border-left:0}.cdate small{display:block;font-size:8.5pt;opacity:.7}.cdate b{font-size:11.5pt}
  .cst{position:absolute;bottom:28mm;right:16mm;left:16mm;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:14px}.cst div{text-align:center;padding:5mm 2mm;border-left:1px solid rgba(255,255,255,.14)}.cst div:last-child{border-left:0}.cst b{display:block;font-family:'Noto Kufi Arabic';font-size:21pt;color:#f3d891;line-height:1.3}.cst small{font-size:9pt;opacity:.85}.cfoot{position:absolute;bottom:11mm;left:0;right:0;text-align:center;font-size:9pt;opacity:.7}
  .kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3mm}.kpi{background:#f6f8f7;border:1px solid #dfe7e5;border-right:4px solid #0e7468;border-radius:10px;padding:3mm 4mm}.kpi.red{border-right-color:#dc2626}.kpi.amber{border-right-color:#d97706}.kpi small{display:block;color:#5f7471;font-size:8.5pt}.kpi b{display:block;font-family:'Noto Kufi Arabic';font-size:17pt;color:#0b5d55;line-height:1.4}.kpi.red b{color:#dc2626}.kpi.amber b{color:#b45309}.kpi em{font-style:normal;font-size:8pt;color:#5f7471}
  .dist{display:flex;height:9mm;border-radius:6px;overflow:hidden;gap:2px}.dist div{display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800}.leg{display:flex;gap:4mm;flex-wrap:wrap;font-size:8.5pt;color:#5f7471;margin-top:2mm}.leg i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-left:4px}
  .pod{display:flex;justify-content:center;align-items:flex-end;gap:5mm}.podc{width:50mm;text-align:center;background:#f6f8f7;border:1px solid #dfe7e5;border-radius:12px;padding:3mm}.podc.p1{border-color:#c8a24a;background:#fbf6e8;transform:translateY(-3mm)}.podc b{display:block;font-family:'Noto Kufi Arabic';font-size:10pt}.pp{font-family:'Noto Kufi Arabic';font-weight:800;font-size:15pt;color:#0f7b5f}.podc small{font-size:8pt;color:#5f7471}.medal{width:11mm;height:11mm;border-radius:50%;margin:0 auto 1mm;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:13pt}.m1{background:#c8a24a}.m2{background:#94a3b8}.m3{background:#b7774a}
  .grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3mm;margin-top:4mm}.box{border-radius:10px;padding:3mm 4mm;font-size:9.3pt}.box.good{background:#e3f3ec}.box.good h4{color:#0f7b5f}.box.bad{background:#f9e3e1}.box.bad h4{color:#b8322a}
  .note{margin-top:4mm;border:1px dashed #b9c9c6;border-radius:10px;padding:3mm 4mm;font-size:8.6pt;color:#5f7471}
  .tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:8.6pt;border:1px solid #dfe7e5;border-radius:10px;overflow:hidden}.tbl th{background:#0b5d55;color:#fff;padding:1.6mm 1.5mm;font-size:8.3pt}.tbl td{padding:1.05mm 1.5mm;text-align:center;border-bottom:1px solid #edf1f0;white-space:nowrap}.tbl tr:nth-child(even) td{background:#f8faf9}.tbl td.nm{text-align:right;font-weight:700}.tbl td.tx{white-space:normal;text-align:right;font-size:8.2pt}.r{color:#dc2626;font-weight:800}.a{color:#b45309;font-weight:800}.z{color:#b6c2c0}
  .rk{display:inline-flex;width:6mm;height:6mm;border-radius:50%;color:#fff;font-weight:800;font-size:8pt;align-items:center;justify-content:center}.sbar{height:3.4mm;background:#edf1f0;border-radius:3px;overflow:hidden;position:relative}.sbar div{position:absolute;right:0;top:0;bottom:0;border-radius:3px}
  .pill{display:inline-block;border:1px solid;border-radius:20px;padding:0 7px;font-size:7.6pt;font-weight:700;white-space:nowrap}
  .thx{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4mm}.tc{border:1px solid #e9d9a8;background:linear-gradient(180deg,#fffbeb,#fff);border-radius:12px;padding:4mm;min-height:52mm}.th{display:flex;align-items:center;gap:2mm;margin-bottom:2mm}.th b{flex:1;font-family:'Noto Kufi Arabic';font-size:10.5pt;color:#0b5d55}.th span{font-size:8pt;background:#0b5d55;color:#fff;border-radius:10px;padding:0 7px}.th em{font-style:normal;font-family:'Noto Kufi Arabic';font-weight:800;color:#a16207}.tc p{font-size:10pt;line-height:1.9;color:#713f12}
  .cards{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3mm}.card{border:1px solid #dfe7e5;border-top:4px solid;border-radius:10px;padding:2.5mm 3mm}.ch{display:flex;align-items:center;gap:2mm}.ch b{flex:1;font-family:'Noto Kufi Arabic';font-size:9.3pt;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ring{width:10mm;height:10mm;border-radius:50%;background:conic-gradient(var(--c) calc(var(--p)*1%),#e8ecec 0);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:8pt;color:var(--c);position:relative}.ring:before{content:"";position:absolute;inset:1.3mm;background:#fff;border-radius:50%}.ring{isolation:isolate}.ring:before{z-index:-1}
  .cm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1mm;margin:2mm 0}.cm div{background:#f6f8f7;border-radius:6px;text-align:center;padding:.6mm;line-height:1.3}.cm small{display:block;font-size:6.8pt;color:#5f7471}.cm b{font-size:8.2pt;white-space:nowrap}.cm .r{background:#f9e3e1}.cm .a{background:#fbf0dc}
  .cdays{display:flex;flex-wrap:wrap;gap:1px}.cdays i{width:3.2mm;height:2.4mm;border-radius:1px}.lg{display:inline-block;width:10px;height:8px;border-radius:2px;margin:0 6px 0 2px}
  .rec{border-right:5px solid;background:#f6f8f7;border-radius:10px;padding:3mm 5mm;margin-bottom:3.5mm}.rec ul{padding-right:5mm;font-size:10pt}.rec.g{border-color:#0f7b5f}.rec.g h4{color:#0f7b5f}.rec.a{border-color:#d97706}.rec.a h4{color:#b45309}.rec.r{border-color:#dc2626}.rec.r h4{color:#b91c1c}
  .sign{display:flex;justify-content:space-around;margin-top:14mm}.sign div{text-align:center;width:60mm}.sign small{font-family:'Noto Kufi Arabic';font-weight:700;color:#0b5d55;font-size:10.5pt}.sign span{display:block;border-bottom:1px dotted #8aa;height:14mm}
  .pg{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font-size:8pt;color:#5f7471}`;
  return `<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير انضباط ${roleTxt} — ${E(rangeTxt)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&family=Noto+Kufi+Arabic:wght@600;700;800&family=Cairo:wght@700;800&display=swap" rel="stylesheet"><style>${css}</style></head>
  <body><div class="bar"><button onclick="window.print()">🖨️ طباعة / حفظ PDF</button></div>${pages.map((p, i) => i ? p.replace("</section>", `<div class="pg">${i + 1}</div></section>`) : p).join("")}</body></html>`;
}


const PT_SERVICES = [["late", "🌅", "التأخر الصباحي"], ["tt", "🗓️", "متابعة الحصص"], ["asm", "🎺", "حضور الطابور"], ["stats", "📊", "الإحصائية اليومية"], ["weekly", "📈", "الحصر الأسبوعي"], ["clsum", "🏷️", "خلاصة التصنيف"], ["inbox", "📨", "أعذار أولياء الأمور"], ["warn", "🚨", "الإنذار المبكر وملف الطالب"], ["beh", "📝", "الملاحظات السلوكية"], ["conduct", "🚸", "متابعة السلوك اليومي"], ["alrep", "🔁", "تقرير الغياب والتأخر المتكرر"]];

function StaffPermsPanel({ focus }) {
  const [staff, setStaff] = useState(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const [add, setAdd] = useState({ name: "", nid: "", role: "admin", job: "" }); const [inclT, setInclT] = useState(false); const [q, setQ] = useState("");
  const fileRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  useEffect(() => { (async () => { const s = await maGet(PT_STAFF); setStaff(ptVals(s).sort((a, b) => a.name.localeCompare(b.name, "ar"))); })(); }, []);
  const defPerms = () => Object.fromEntries(PT_SERVICES.map(([k]) => [k, focus ? k === focus : true]));
  const put = async (v) => { const ok = await maPut(`${PT_STAFF}/${v.id}`, v); if (!ok) { alert("⚠️ تعذّر الحفظ"); return false; } setStaff(p => { const n = p.filter(y => y.id !== v.id); n.push(v); return n.sort((a, b) => a.name.localeCompare(b.name, "ar")); }); return true; };
  const allP = () => Object.fromEntries(PT_SERVICES.map(([k]) => [k, true]));
  const togglePerm = (x, k) => { const perms = { ...allP(), ...(x.perms || {}) }; perms[k] = !perms[k]; put({ ...x, perms }); };
  const addOne = async () => {
    const n = licNormId(add.nid); if (!add.name.trim() || n.length !== 10) { alert("أدخل الاسم ورقم السجل المدني (١٠ أرقام)"); return; }
    setBusy(true); const h = await licHash(n); const ex = staff.find(y => y.idHash === h);
    const ok = await put({ ...(ex || { id: ptId(), perms: defPerms() }), name: add.name.trim(), idHash: h, id4: n.slice(-4), job: add.job.trim() || ex?.job || PT_ROLE_LBL[add.role], role: add.role });
    setBusy(false); if (ok) { setAdd({ name: "", nid: "", role: "admin", job: "" }); toast("✅ تمت الإضافة"); }
  };
  const onFile = async e => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setBusy(true);
    try {
      const list = await licParseStaffFile(f); let added = 0, upd = 0, skip = 0; const next = [...staff];
      if (!list.length) { alert("لم أجد عمودي «الاسم» و«رقم السجل المدني» في الملف"); setBusy(false); return; }
      for (const x of list) {
        let role = ptGuessRole(x.job); if (role === "teacher") { if (!inclT) { skip++; continue; } role = "admin"; }
        const h = await licHash(x.nid); const ex = next.find(y => y.idHash === h);
        const v = { ...(ex || { id: ptId(), perms: defPerms() }), name: x.name, idHash: h, id4: x.nid.slice(-4), job: x.job || ex?.job || "", role: ex?.role || role };
        await maPut(`${PT_STAFF}/${v.id}`, v); if (ex) { next[next.indexOf(ex)] = v; upd++; } else { next.push(v); added++; }
      }
      setStaff(next.sort((a, b) => a.name.localeCompare(b.name, "ar"))); toast(`✅ أُضيف ${maAr(added)} • حُدّث ${maAr(upd)}${skip ? ` • تُجوهل ${maAr(skip)} معلم` : ""}`);
    } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); }
    setBusy(false);
  };
  const del = async (x) => { if (!window.confirm(`حذف ${x.name} من قائمة الإداريين؟`)) return; try { await fetch(`${FIREBASE_URL}/school/${PT_STAFF}/${x.id}.json`, { method: "DELETE" }); } catch {} setStaff(p => p.filter(y => y.id !== x.id)); };
  if (!staff) return <div className="p-6 text-center font-bold text-gray-400">جاري التحميل…</div>;
  const L = staff.filter(x => !q || x.name.includes(q));
  return (
    <div className="ma-card p-4" dir="rtl">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <div><div style={{ fontWeight: 900, fontSize: 16 }}>🗂️ قائمة الإداريين والمرشد الطلابي ({maAr(staff.length)})</div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>يدخلون برقم السجل المدني • حدّد لكل موظف الخدمات المتاحة له بالضغط عليها</div></div>
        <div className="flex gap-2 items-center flex-wrap">
          <label style={{ fontSize: 12, fontWeight: 800, color: "#64748b", display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" checked={inclT} onChange={e => setInclT(e.target.checked)} />استيراد من مسماه «معلم» أيضاً</label>
          <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" hidden onChange={onFile} />
          <button className="ma-btn grn" disabled={busy} onClick={() => fileRef.current?.click()}>{busy ? "⏳" : "📥 رفع قائمة Excel"}</button>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap mb-3" style={{ background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: 14, padding: 10 }}>
        <input className="ma-inp" style={{ flex: "2 1 200px" }} placeholder="الاسم" value={add.name} onChange={e => setAdd({ ...add, name: e.target.value })} />
        <input className="ma-inp" style={{ flex: "1 1 150px" }} inputMode="numeric" placeholder="رقم السجل المدني" value={add.nid} onChange={e => setAdd({ ...add, nid: licNormId(e.target.value).slice(0, 10) })} />
        <input className="ma-inp" style={{ flex: "1 1 140px" }} placeholder="المسمى (اختياري)" value={add.job} onChange={e => setAdd({ ...add, job: e.target.value })} />
        <select className="ma-inp" style={{ width: 140 }} value={add.role} onChange={e => setAdd({ ...add, role: e.target.value })}>{PT_STAFF_ROLES.map(k => <option key={k} value={k}>{PT_ROLE_LBL[k]}</option>)}</select>
        <button className="ma-btn pri" disabled={busy} onClick={addOne}>＋ إضافة يدوياً</button>
      </div>
      {staff.length > 6 && <input className="ma-inp mb-2" style={{ maxWidth: 260 }} placeholder="🔍 بحث بالاسم" value={q} onChange={e => setQ(e.target.value)} />}
      <div className="grid gap-2">
        {L.map(x => { const perms = { ...allP(), ...(x.perms || {}) }; return (
          <div key={x.id} style={{ border: "1px solid #eef2f6", borderRadius: 16, padding: "10px 12px", background: "#fff" }}>
            <div className="flex items-center gap-2 flex-wrap">
              <div style={{ width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg,#f59e0b,#ea580c)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{(x.name || "؟")[0]}</div>
              <div style={{ flex: "1 1 200px", minWidth: 0 }}><b>{x.name}</b><div style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 700 }}>{x.job || "—"} • الهوية ***{x.id4}</div></div>
              <select className="ma-inp" style={{ width: 130, height: 34 }} value={x.role || "admin"} onChange={e => put({ ...x, role: e.target.value })}>{PT_STAFF_ROLES.map(k => <option key={k} value={k}>{PT_ROLE_LBL[k]}</option>)}</select>
              <button className="ma-btn" style={{ padding: "4px 10px" }} onClick={() => del(x)}>🗑</button>
            </div>
            <div className="flex gap-1 flex-wrap mt-2">{PT_SERVICES.map(([k, ic, l]) => <button key={k} type="button" onClick={() => togglePerm(x, k)} style={{ padding: "5px 11px", borderRadius: 999, border: `1.5px solid ${perms[k] ? "#16a34a" : "#e2e8f0"}`, background: perms[k] ? "#dcfce7" : "#f8fafc", color: perms[k] ? "#15803d" : "#94a3b8", fontFamily: "inherit", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>{perms[k] ? "✓" : "✕"} {ic} {l}</button>)}</div>
          </div>); })}
        {!staff.length && <div style={{ color: "#94a3b8", fontWeight: 800, textAlign: "center", padding: 16 }}>لم يُضف إداريون بعد — ارفع ملف Excel (عمود «الاسم» و«رقم السجل المدني» و«المسمى») أو أضف يدوياً</div>}
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 800, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800 }}>{msg}</div>}
    </div>
  );
}


function StrategiesPage() {
  const [strategies, setStrategies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title:"", category:"", description:"", pdfBase64:"", pdfName:"", bookBase64:"", bookName:"" });
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const fileRef = useRef(null);
  const bookRef = useRef(null);

  const CATEGORIES = ["الكل","التعلم النشط","التعلم التعاوني","التفكير الناقد","الذكاء الاصطناعي","التقنية","التقييم","التحفيز","أخرى"];

  useEffect(() => {
    DB.get("school-strategies", []).then(d => { setStrategies(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  const saveToDB = async (list) => { await DB.set("school-strategies", list); };

  const toB64 = (file) => new Promise((res, rej) => {
    readFileAsync(file, "dataurl").then(res).catch(rej);
  });

  const handleFileUpload = async (e, type) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (!file.type.includes("pdf")) { alert("يُقبل ملفات PDF فقط"); return; }
    if (file.size > 5 * 1024 * 1024) { alert("الحجم الأقصى 5 ميغابايت"); return; }
    const b64 = await toB64(file);
    if (type === "pdf") setForm(f => ({ ...f, pdfBase64: b64, pdfName: file.name }));
    else setForm(f => ({ ...f, bookBase64: b64, bookName: file.name }));
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!form.title.trim()) { alert("أدخل عنوان الاستراتيجية"); return; }
    setSaving(true);
    const newItem = { id: Date.now(), ...form, createdAt: new Date().toLocaleDateString("ar-SA") };
    const updated = [newItem, ...strategies];
    setStrategies(updated);
    await saveToDB(updated);
    setForm({ title:"", category:"", description:"", pdfBase64:"", pdfName:"", bookBase64:"", bookName:"" });
    setShowAdd(false); setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("حذف هذه الاستراتيجية؟")) return;
    const updated = strategies.filter(s => s.id !== id);
    setStrategies(updated); await saveToDB(updated);
  };

  const filtered = strategies.filter(s =>
    (activeCategory === "الكل" || s.category === activeCategory) &&
    (s.title.includes(search) || s.description.includes(search))
  );

  const CAT_COLORS = {
    "التعلم النشط":"bg-teal-100 text-teal-800","التعلم التعاوني":"bg-blue-100 text-blue-800",
    "التفكير الناقد":"bg-purple-100 text-purple-800","الذكاء الاصطناعي":"bg-pink-100 text-pink-800",
    "التقنية":"bg-indigo-100 text-indigo-800","التقييم":"bg-amber-100 text-amber-800",
    "التحفيز":"bg-green-100 text-green-800","أخرى":"bg-gray-100 text-gray-700"
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="text-4xl animate-spin">📚</div></div>;

  return (
    <div className="space-y-5">
      <div className="page-header-bar" style={{background:"linear-gradient(135deg,#7c3aed,#4f46e5)"}}>
        <div className={cx.row}>
          <div>
            <h2 className="text-2xl font-black">📚 استراتيجيات التدريس</h2>
            <p className="opacity-80 text-sm mt-1">مكتبة الاستراتيجيات والنماذج والكتب المرجعية</p>
          </div>
          <button onClick={() => setShowAdd(true)} className="px-5 py-2.5 bg-white text-purple-700 font-black rounded-2xl hover:shadow-lg transition-all">
            + إضافة استراتيجية
          </button>
        </div>
      </div>

      {/* بحث وفلتر */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100 space-y-3">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 ابحث في الاستراتيجيات…"
          className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${activeCategory === c ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-purple-50"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* نموذج الإضافة */}
      {showAdd && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-purple-200 space-y-4">
          <h3 className="font-black text-purple-800 text-lg">إضافة استراتيجية جديدة</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={cx.label}>عنوان الاستراتيجية *</label>
              <input value={form.title} onChange={e => setForm(f => ({...f,title:e.target.value}))}
                placeholder="مثال: التعلم بالمشروع"
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm" />
            </div>
            <div>
              <label className={cx.label}>التصنيف</label>
              <select value={form.category} onChange={e => setForm(f => ({...f,category:e.target.value}))}
                className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm bg-white">
                <option value="">اختر التصنيف</option>
                {CATEGORIES.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={cx.label}>الوصف والخطوات</label>
            <textarea value={form.description} onChange={e => setForm(f => ({...f,description:e.target.value}))}
              placeholder="اشرح خطوات الاستراتيجية وطريقة تطبيقها…"
              rows={4} className="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none text-sm resize-none" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border-2 border-dashed border-purple-200 rounded-xl p-4 text-center hover:border-purple-400 transition-all">
              <div className="text-3xl mb-2">📄</div>
              <p className="text-xs text-gray-500 font-bold mb-2">نموذج / ورقة عمل PDF</p>
              {form.pdfName ? (
                <div className="flex items-center gap-2 justify-center">
                  <span className="text-xs text-green-600 font-bold">✅ {form.pdfName}</span>
                  <button onClick={() => setForm(f => ({...f,pdfBase64:"",pdfName:""}))} className="text-red-400 text-xs">✕</button>
                </div>
              ) : (
                <button onClick={() => fileRef.current?.click()} className="px-3 py-1.5 bg-purple-600 text-white text-xs font-bold rounded-lg hover:bg-purple-700">
                  رفع PDF
                </button>
              )}
              <input ref={fileRef} type="file" accept=".pdf" onChange={e => handleFileUpload(e,"pdf")} className="hidden" />
            </div>
            <div className="border-2 border-dashed border-blue-200 rounded-xl p-4 text-center hover:border-blue-400 transition-all">
              <div className="text-3xl mb-2">📘</div>
              <p className="text-xs text-gray-500 font-bold mb-2">كتاب / مرجع PDF</p>
              {form.bookName ? (
                <div className="flex items-center gap-2 justify-center">
                  <span className="text-xs text-green-600 font-bold">✅ {form.bookName}</span>
                  <button onClick={() => setForm(f => ({...f,bookBase64:"",bookName:""}))} className="text-red-400 text-xs">✕</button>
                </div>
              ) : (
                <button onClick={() => bookRef.current?.click()} className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700">
                  رفع كتاب PDF
                </button>
              )}
              <input ref={bookRef} type="file" accept=".pdf" onChange={e => handleFileUpload(e,"book")} className="hidden" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving} className="px-6 py-2.5 bg-purple-600 text-white font-black rounded-xl hover:bg-purple-700 disabled:opacity-50">
              {saving ? "جاري الحفظ…" : "💾 حفظ الاستراتيجية"}
            </button>
            <button onClick={() => setShowAdd(false)} className="px-6 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200">
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* قائمة الاستراتيجيات */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <div className="text-5xl mb-3">📚</div>
          <p className="font-black text-gray-600">لا توجد استراتيجيات بعد</p>
          <p className="text-sm text-gray-400 mt-1">ابدأ بإضافة أول استراتيجية تدريسية</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map(s => (
            <div key={s.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <h4 className="font-black text-gray-800">{s.title}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{s.createdAt}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {s.category && <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${CAT_COLORS[s.category] || "bg-gray-100 text-gray-700"}`}>{s.category}</span>}
                  <button onClick={() => handleDelete(s.id)} className="text-red-400 hover:text-red-600 text-sm">🗑</button>
                </div>
              </div>
              {s.description && <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-3">{s.description}</p>}
              <div className="flex flex-wrap gap-2">
                {s.pdfBase64 && (
                  <a href={s.pdfBase64} download={s.pdfName || "نموذج.pdf"}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 font-bold text-xs rounded-lg hover:bg-purple-100 transition-all">
                    <span>📄</span> {s.pdfName || "نموذج PDF"}
                  </a>
                )}
                {s.bookBase64 && (
                  <a href={s.bookBase64} download={s.bookName || "كتاب.pdf"}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 font-bold text-xs rounded-lg hover:bg-blue-100 transition-all">
                    <span>📘</span> {s.bookName || "كتاب PDF"}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


function SttBalPanel({ T, dateK, log, isToday, times }) {
  const [L, setL] = useState(null); const [q, setQ] = useState(""); const [open, setOpen] = useState(null);
  const days = sttWkAll(dateK);
  useEffect(() => { let on = true; setL(null); if (!days.length) { setL({}); return; } fbRange(TT_LOG, days[0], days[days.length - 1]).then(r => { if (on) setL(ptObj(r)); }).catch(() => { if (on) setL({}); }); return () => { on = false; }; }, [dateK]);
  if (!days.length) return <div className="ma-card p-6 text-center font-bold text-gray-400">اختر يوم دوام</div>;
  if (!L) return <div className="ma-card p-6 text-center font-bold text-gray-400">⏳ جارٍ حساب الرصيد…</div>;
  const LL = { ...L, [dateK]: log }; const W = sttWkCalc(T, dateK, LL);
  const now = new Date(); const nowM = now.getHours() * 60 + now.getMinutes();
  const ended = isToday ? (times || []).filter(t => mlToMin(t[1]) <= nowM).length : dateK < maKey(now) ? 99 : 0;
  const diT = W.per[dateK] ? W.per[dateK].di : -1;
  const R = T.T.map((n, t) => { const dd = W.days.map(ds => ({ ds, sl: W.per[ds].sl[t] || 0, cs: W.per[ds].cons[t] || 0, off: W.per[ds].off })); const quota = dd.reduce((a, x) => a + x.sl, 0), done = dd.reduce((a, x) => a + x.cs, 0);
    const tdCons = W.per[dateK] ? W.per[dateK].cons[t] || 0 : 0; const carry = Math.max(0, (W.base[t] || 0) + sttSlotsOn(T, diT, t, ended) - tdCons);
    return { t, n: ttClean(n), dd, quota, done, carry, rem: Math.max(0, quota - done), over: Math.max(0, done - quota) }; }).filter(r => r.quota || r.done).sort((a, b) => b.carry - a.carry || b.rem - a.rem || a.n.localeCompare(b.n, "ar"));
  const F = R.filter(r => !q.trim() || r.n.includes(q.trim()));
  const tot = R.reduce((a, r) => ({ q: a.q + r.quota, d: a.d + r.done, c: a.c + r.carry, r: a.r + r.rem }), { q: 0, d: 0, c: 0, r: 0 });
  const dLbl = ds => `${maDay(maDate(ds))}`;
  const print = () => { const w = window.open("", "_blank"); if (!w) return; w.document.write(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كشف رصيد الاحتياط</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:9mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,Arial;font-size:11.5px;color:#0f172a}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #c9a227;padding-bottom:6px;margin-bottom:8px}.hd img{height:54px}h1{color:#0b2545;font-size:17px;margin:0;text-align:center}table{width:100%;border-collapse:collapse}th{background:#0b2545;color:#fff;padding:5px;border:1px solid #0b2545}td{border:1px solid #94a3b8;padding:4px 6px;text-align:center}td.n{text-align:right;font-weight:800}.c{background:#ffe4e6;color:#be123c;font-weight:800}.ok{color:#15803d;font-weight:800}.off{background:#f1f5f9;color:#94a3b8}.ft{margin-top:8px;font-size:10.5px;color:#475569;line-height:1.8}</style></head><body><div class="hd"><div style="font-weight:800;font-size:10.5px;line-height:1.6">المملكة العربية السعودية<br>وزارة التعليم<br>${ptEsc(NQ_SCHOOL)}</div><div><h1>كشف رصيد الاحتياط الأسبوعي</h1><div style="text-align:center;font-weight:700;color:#c9a227">الأسبوع من ${ptEsc(dLbl(W.days[0]))} ${ptEsc(asmHij(maDate(W.days[0])))} إلى ${ptEsc(dLbl(W.days[W.days.length - 1]))} ${ptEsc(asmHij(maDate(W.days[W.days.length - 1])))}</div></div><img src="${MOE_LOGO}"></div><table><thead><tr><th>م</th><th>المعلم</th><th>النصاب</th>${W.days.map(ds => `<th>${ptEsc(dLbl(ds))}<br><small>احتياط / أُسند</small></th>`).join("")}<th>المنفّذ</th><th>المرحّل حتى الآن</th><th>المتبقي للأسبوع</th></tr></thead><tbody>${R.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="n">${ptEsc(r.n)}</td><td>${maAr(r.quota)}</td>${r.dd.map(x => x.off ? `<td class="off">—</td>` : `<td>${maAr(x.sl)} / ${maAr(x.cs)}</td>`).join("")}<td class="ok">${maAr(r.done)}${r.over ? ` (+${maAr(r.over)})` : ""}</td><td class="${r.carry ? "c" : ""}">${maAr(r.carry)}</td><td>${maAr(r.rem)}</td></tr>`).join("")}</tbody></table><div class="ft">النصاب = حصص الاحتياط (١/٢/٣) في جدول المعلم لأيام الدوام • المنفّذ = الحصص التي أُسندت له فعلياً • المرحّل = حصص احتياط مضت ولم يُسند له ما يقابلها، ويُستدعى بها احتياطاً رابعاً وخامساً عند زيادة الغياب • يسقط الرصيد بنهاية الأسبوع.</div><div style="display:flex;justify-content:space-around;margin-top:22px;font-weight:800"><div>وكيل الشؤون التعليمية<br><br>..................</div><div>مدير المدرسة<br><br>..................</div></div><script>onload=()=>setTimeout(()=>print(),600)<\/script></body></html>`); w.document.close(); };
  const card = (ic, l, v, c) => <div style={{ flex: "1 1 120px", background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 16, padding: "10px 12px", borderTop: `4px solid ${c}` }}><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{ic} {l}</div><b style={{ fontSize: 22, color: c }}>{maAr(v)}</b></div>;
  return <div className="grid gap-3">
    <div style={{ background: "linear-gradient(135deg,#0b2545,#1e3a8a 60%,#0f766e)", color: "#fff", borderRadius: 20, padding: "14px 16px", borderBottom: "4px solid #c9a227" }}><b style={{ fontSize: 18 }}>⚖️ رصيد الاحتياط الأسبوعي</b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .92, lineHeight: 1.8, marginTop: 4 }}>حصة الاحتياط لا تُحسب منفّذة إلا إذا أُسندت للمعلم فعلاً. ما مضى من احتياطه دون إسناد — ولو كان غائباً — يُرحَّل رصيداً، ويُستدعى به احتياطاً رابعاً وخامساً (الأعلى رصيداً أولاً) عند زيادة الغياب عن الاحتياط ١ و٢ و٣، ويظهر في «توزيع الاحتياط» لاعتماد الوكيل ثم يُنبَّه المعلم. يسقط الرصيد بنهاية الأسبوع.</div></div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{card("📋", "نصاب الأسبوع", tot.q, "#0b2545")}{card("✅", "المنفّذ", tot.d, "#15803d")}{card("⚖️", "المرحّل الآن", tot.c, "#be123c")}{card("⏳", "المتبقي للأسبوع", tot.r, "#c9a227")}</div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><input className="ma-inp" style={{ flex: 1, minWidth: 180 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث باسم المعلم" /><button className="ma-btn" onClick={print}>🖨 طباعة الكشف</button></div>
    <div className="grid gap-2">{F.map(r => { const o = open === r.t; return <div key={r.t} style={{ background: "#fff", border: `1.5px solid ${r.carry ? "#fda4af" : "#e2e8f0"}`, borderRadius: 16, overflow: "hidden" }}>
      <button type="button" onClick={() => setOpen(o ? null : r.t)} style={{ width: "100%", border: "none", background: "transparent", fontFamily: "inherit", cursor: "pointer", padding: "10px 12px", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", textAlign: "right" }}>
        <b style={{ flex: "1 1 160px", fontSize: 14.5 }}>{r.n}</b>
        <span className="stt-lv" style={{ background: "#eef2ff", color: "#3730a3" }}>النصاب {maAr(r.quota)}</span>
        <span className="stt-lv" style={{ background: "#dcfce7", color: "#15803d" }}>أُسند {maAr(r.done)}{r.over ? ` (+${maAr(r.over)})` : ""}</span>
        <span className="stt-lv" style={{ background: r.carry ? "#be123c" : "#f1f5f9", color: r.carry ? "#fff" : "#64748b" }}>مرحّل {maAr(r.carry)}</span>
        <span className="stt-lv" style={{ background: "#fef3c7", color: "#92400e" }}>متبقٍ {maAr(r.rem)}</span><span>{o ? "▲" : "▼"}</span></button>
      {o && <div style={{ display: "grid", gridTemplateColumns: `repeat(${r.dd.length},1fr)`, gap: 4, padding: "0 10px 10px" }}>{r.dd.map(x => <div key={x.ds} style={{ textAlign: "center", borderRadius: 10, padding: "6px 2px", background: x.off ? "#f1f5f9" : x.ds === dateK ? "#eef2ff" : "#f8fafc", border: "1px solid #e2e8f0" }}><div style={{ fontSize: 11.5, fontWeight: 900, color: "#334155" }}>{dLbl(x.ds)}</div>{x.off ? <small style={{ color: "#94a3b8", fontWeight: 800 }}>إجازة</small> : <><div style={{ fontSize: 12, fontWeight: 800, color: "#3730a3" }}>احتياط {maAr(x.sl)}</div><div style={{ fontSize: 12, fontWeight: 800, color: x.cs ? "#15803d" : "#94a3b8" }}>أُسند {maAr(x.cs)}</div></>}</div>)}</div>}
    </div>; })}{!F.length && <div className="ma-card p-6 text-center font-bold text-gray-400">لا توجد بيانات</div>}</div>
  </div>;
}


const CMP_COL = ["#1e3a8a", "#0f766e", "#9d174d", "#b45309"];

function sttDayInfo(T, times, ti, d) {
  const cells = times.map((_, p) => { const ck = sttClassOf(T, d, p, ti); if (ck) return { k: "c", ck, si: T.C[ck][d][p][0] }; const lv = sttRes(T, d, p).indexOf(ti) + 1; return lv ? { k: "r", lv } : { k: "f" }; });
  const tch = cells.map((c, p) => c.k === "c" ? p : -1).filter(p => p >= 0); const any = cells.map((c, p) => c.k !== "f" ? p : -1).filter(p => p >= 0);
  return { cells, n: tch.length, r: cells.filter(c => c.k === "r").length, first: tch.length ? tch[0] : -1, last: tch.length ? tch[tch.length - 1] : -1, lastAny: any.length ? any[any.length - 1] : -1 };
}

function SttCompare({ T, times, init = [], d0 = 0, subName, sc, onClose }) {
  const [ids, setIds] = useState(init.slice(0, 4)); const [day, setDay] = useState(d0 >= 0 && d0 < T.D.length ? d0 : 0); const [wk, setWk] = useState(init.length <= 1); const [add, setAdd] = useState(false); const [q, setQ] = useState("");
  const tl = T.T.map((n, i) => ({ i, n: ttClean(n) })).filter(x => x.n).sort((a, b) => a.n.localeCompare(b.n, "ar"));
  const nm = i => ttClean(T.T[i]); const tf = m => mlFmtT(m);
  const exitTxt = (inf) => inf.last < 0 ? (inf.lastAny >= 0 ? `لا حصص تدريس — احتياط حتى ${tf(times[inf.lastAny][1])}` : "لا حصص") : `${tf(times[inf.last][1])}${inf.lastAny > inf.last ? ` (احتياط حتى ${tf(times[inf.lastAny][1])})` : ""}`;
  const Cell = ({ c, small }) => c.k === "c" ? <div style={{ background: sc(c.si) + "1a", borderTop: `3px solid ${sc(c.si)}`, borderRadius: 9, padding: small ? "4px 2px" : "6px 4px", textAlign: "center", minHeight: small ? 40 : 46 }}><div style={{ fontWeight: 900, fontSize: small ? 11.5 : 13, color: "#0f172a" }}>{small ? sttCk(c.ck) : maClassName(c.ck)}</div><div style={{ fontSize: small ? 10 : 11, fontWeight: 800, color: sc(c.si) }}>{subName(c.si)}</div></div>
    : c.k === "r" ? <div style={{ background: `repeating-linear-gradient(135deg,${TT_LVC[c.lv].bg},${TT_LVC[c.lv].bg} 6px,#fff 6px,#fff 10px)`, border: `1px solid ${TT_LVC[c.lv].c}55`, borderRadius: 9, padding: "4px 2px", textAlign: "center", minHeight: small ? 40 : 46, display: "grid", placeItems: "center" }}><b style={{ fontSize: small ? 10.5 : 12, color: TT_LVC[c.lv].c }}>🛡️ {TT_LVC[c.lv].l}</b></div>
    : <div style={{ borderRadius: 9, minHeight: small ? 40 : 46, background: "#f0fdf4", border: "1px dashed #bbf7d0", display: "grid", placeItems: "center", fontSize: 10.5, color: "#16a34a", fontWeight: 800 }}>فراغ</div>;
  const infos = ids.map(i => T.D.map((_, d) => sttDayInfo(T, times, i, d)));
  const common = times.map((_, p) => ids.length > 1 && ids.every((_, j) => infos[j][day].cells[p].k !== "c"));
  const chip = (on, c = "#1e1b4b") => ({ fontFamily: "inherit", fontWeight: 800, fontSize: 12.5, padding: "6px 12px", borderRadius: 999, border: `1.5px solid ${on ? c : "#e2e8f0"}`, background: on ? c : "#fff", color: on ? "#fff" : "#334155", cursor: "pointer", whiteSpace: "nowrap" });
  const printIt = () => {
    const e = ptEsc; const css = `@page{size:A4 landscape;margin:8mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Tajawal,sans-serif;margin:0}h2{margin:0 0 6px;color:#0f2557;text-align:center}.g{display:grid;grid-template-columns:repeat(${Math.min(ids.length, 2)},1fr);gap:10px}.b{border:1px solid #e2e8f0;border-radius:10px;padding:6px;break-inside:avoid}table{width:100%;border-collapse:collapse;font-size:10px}th{background:#0f2557;color:#fff;padding:3px}td{border:1px solid #e2e8f0;padding:2px;text-align:center;height:30px}td.dh{background:#eef2ff;font-weight:900}.x{font-weight:900;color:#b91c1c}`;
    const cellH = c => c.k === "c" ? `<b>${e(sttCk(c.ck))}</b><br><span style="color:${sc(c.si)}">${e(subName(c.si))}</span>` : c.k === "r" ? `<span style="color:${TT_LVC[c.lv].c};font-weight:800">${e(TT_LVC[c.lv].l)}</span>` : "";
    const box = (i, j) => `<div class="b" style="border-top:4px solid ${CMP_COL[j]}"><b style="color:${CMP_COL[j]};font-size:14px">${e(nm(i))}</b><table><tr><th>اليوم</th>${times.map((t, p) => `<th>${p + 1}</th>`).join("")}<th>الخروج</th></tr>${T.D.map((dn, d) => `<tr><td class="dh">${dn}</td>${infos[j][d].cells.map((c, p) => `<td style="background:${c.k === "r" ? TT_LVC[c.lv].bg : c.k === "f" ? "#f0fdf4" : "#fff"}">${cellH(c)}</td>`).join("")}<td class="x">${e(exitTxt(infos[j][d]))}</td></tr>`).join("")}</table></div>`;
    printWindow(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>مقارنة الجداول</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet"><style>${css}</style></head><body><h2>${ids.length > 1 ? "مقارنة جداول المعلمين" : "جدول المعلم"} — ${e(SP.name)}</h2><div class="g">${ids.map(box).join("")}</div><script>setTimeout(()=>print(),600)</script></body></html>`);
  };
  return <div className="stt-sheet" onClick={onClose} style={{ alignItems: "stretch" }}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ padding: 14, maxWidth: 1250, width: "100%", maxHeight: "94vh", overflow: "auto", margin: "auto" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", background: "linear-gradient(135deg,#0f2557,#1e3a8a)", color: "#fff", borderRadius: 16, padding: "10px 14px", borderBottom: "4px solid #c9a227" }}>
      <b style={{ fontSize: 17, flex: 1 }}>{ids.length > 1 ? "🆚 مقارنة الجداول" : "👤 جدول المعلم ووقت خروجه"}</b>
      <button style={chip(false)} onClick={printIt}>🖨 طباعة</button><button style={chip(false)} onClick={onClose}>✕ إغلاق</button>
    </div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", margin: "10px 0" }}>
      {ids.map((i, j) => <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: CMP_COL[j], color: "#fff", borderRadius: 999, padding: "5px 6px 5px 12px", fontWeight: 900, fontSize: 13 }}>{nm(i)}<button onClick={() => setIds(ids.filter(x => x !== i))} style={{ border: "none", background: "rgba(255,255,255,.25)", color: "#fff", borderRadius: 99, width: 22, height: 22, cursor: "pointer" }}>✕</button></span>)}
      {ids.length < 4 && <button style={chip(add, "#c9a227")} onClick={() => setAdd(!add)}>➕ {ids.length ? "أضف معلماً للمقارنة" : "اختر معلماً"} ({maAr(ids.length)}/٤)</button>}
    </div>
    {add && <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 10, marginBottom: 10 }}><input className="ma-inp" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث بالاسم…" />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8, maxHeight: 180, overflow: "auto" }}>{tl.filter(x => !ids.includes(x.i) && (!q || sttNorm(x.n).includes(sttNorm(q)))).map(x => <button key={x.i} style={chip(false)} onClick={() => { const n = [...ids, x.i]; setIds(n); setQ(""); if (n.length >= 4) setAdd(false); if (n.length > 1) setWk(false); }}>{x.n}</button>)}</div></div>}
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
      <button style={chip(wk)} onClick={() => setWk(true)}>🗓️ الأسبوع كاملاً</button>
      {T.D.map((dn, d) => <button key={d} style={chip(!wk && day === d, "#0f766e")} onClick={() => { setWk(false); setDay(d); }}>{dn}{d === d0 ? " • اليوم" : ""}</button>)}
    </div>
    {!ids.length ? <div style={{ textAlign: "center", padding: 30, color: "#64748b", fontWeight: 800 }}>اختر معلماً لعرض جدوله</div>
    : !wk ? <div style={{ overflow: "auto", background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0" }}><table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 4, minWidth: 140 + ids.length * 150 }}>
        <thead><tr><th style={{ width: 92, fontSize: 12, color: "#475569" }}>{T.D[day]}</th>{ids.map((i, j) => <th key={i} style={{ background: CMP_COL[j], color: "#fff", borderRadius: 10, padding: 8, fontSize: 13.5 }}>{nm(i)}</th>)}{ids.length > 1 && <th style={{ width: 70, fontSize: 11, color: "#15803d" }}>فراغ مشترك</th>}</tr></thead>
        <tbody>{times.map((t, p) => <tr key={p} style={{ background: common[p] ? "#f0fdf4" : undefined }}><td style={{ textAlign: "center", fontWeight: 900, fontSize: 12, color: "#1e1b4b" }}>{TT_ORD[p]}<div style={{ fontSize: 10.5, color: "#64748b", fontWeight: 700 }}>{tf(t[0])} – {tf(t[1])}</div></td>{ids.map((i, j) => <td key={i}><Cell c={infos[j][day].cells[p]} /></td>)}{ids.length > 1 && <td style={{ textAlign: "center", fontSize: 18 }}>{common[p] ? "✅" : ""}</td>}</tr>)}
          <tr><td style={{ textAlign: "center", fontWeight: 900, fontSize: 12, color: "#b91c1c" }}>🚪 الخروج</td>{ids.map((i, j) => { const inf = infos[j][day]; return <td key={i} style={{ textAlign: "center", background: "#fef2f2", borderRadius: 10, padding: 8 }}><div style={{ fontSize: 18, fontWeight: 900, color: "#b91c1c" }}>{inf.last >= 0 ? tf(times[inf.last][1]) : "—"}</div><div style={{ fontSize: 11, fontWeight: 800, color: "#475569" }}>{inf.last >= 0 ? `بعد الحصة ${TT_ORD[inf.last]}` : "لا حصص تدريس"}{inf.lastAny > inf.last ? ` • احتياط حتى ${tf(times[inf.lastAny][1])}` : ""}</div><div style={{ fontSize: 11, color: "#64748b", fontWeight: 700, marginTop: 2 }}>📚 {maAr(inf.n)} حصة • 🛡️ {maAr(inf.r)} احتياط</div></td>; })}{ids.length > 1 && <td />}</tr>
        </tbody></table>
        {ids.length > 1 && <div style={{ padding: "6px 12px 10px", fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ الحصص الفارغة للجميع (بدون تدريس): {common.some(Boolean) ? common.map((c, p) => c ? TT_ORD[p] : null).filter(Boolean).join("، ") : "لا توجد"}</div>}
      </div>
    : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,540px),1fr))", gap: 10 }}>{ids.map((i, j) => { const tot = infos[j].reduce((a, x) => a + x.n, 0), rt = infos[j].reduce((a, x) => a + x.r, 0);
        return <div key={i} style={{ background: "#fff", border: "1px solid #e2e8f0", borderTop: `5px solid ${CMP_COL[j]}`, borderRadius: 16, padding: 10, overflow: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}><b style={{ fontSize: 15, color: CMP_COL[j], flex: 1 }}>{nm(i)}</b><span style={{ fontSize: 11.5, fontWeight: 800, color: "#475569" }}>📚 {maAr(tot)} • 🛡️ {maAr(rt)}</span></div>
          <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 3, minWidth: 360 }}><thead><tr><th style={{ fontSize: 11 }}></th>{times.map((_, p) => <th key={p} style={{ fontSize: 11, color: "#1e1b4b" }}>{maAr(p + 1)}</th>)}<th style={{ fontSize: 11, color: "#b91c1c" }}>🚪 الخروج</th></tr></thead>
            <tbody>{T.D.map((dn, d) => <tr key={d} style={{ outline: d === d0 ? "2px solid #c9a227" : undefined, borderRadius: 8 }}><td style={{ fontSize: 11.5, fontWeight: 900, color: "#1e1b4b", whiteSpace: "nowrap" }}>{dn}</td>{infos[j][d].cells.map((c, p) => <td key={p}><Cell c={c} small /></td>)}<td style={{ textAlign: "center", fontWeight: 900, fontSize: 12.5, color: "#b91c1c", whiteSpace: "nowrap", background: "#fef2f2", borderRadius: 8, padding: "0 4px" }}>{infos[j][d].last >= 0 ? tf(times[infos[j][d].last][1]) : "—"}{infos[j][d].lastAny > infos[j][d].last ? <div style={{ fontSize: 9.5, color: "#0284c7" }}>احتياط {tf(times[infos[j][d].lastAny][1])}</div> : null}</td></tr>)}</tbody></table>
        </div>; })}</div>}
    <div style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700, marginTop: 8, textAlign: "center" }}>وقت الخروج = نهاية آخر حصة تدريس في اليوم • يُذكر الاحتياط إن كان بعدها</div>
  </div></div>;
}


function SttLogPanel({ T, times, by, subName }) {
  const today = maKey(new Date());
  const [rng, setRng] = useState("week"); const [f, setF] = useState(today); const [t, setT] = useState(today);
  const [rows, setRows] = useState(null); const [fl, setFl] = useState("all"); const [ck, setCk] = useState(""); const [tq, setTq] = useState(""); const [rt, setRt] = useState(""); const [acks, setAcks] = useState({});
  useEffect(() => { (async () => setAcks(ptObj(await maGet(TT_ACK))))(); }, []);
  const bounds = () => { const d0 = new Date(); if (rng === "day") return [today, today]; if (rng === "week") { const s = new Date(d0); s.setDate(d0.getDate() - d0.getDay()); return [maKey(s), today]; } if (rng === "month") { const s = new Date(d0); s.setDate(d0.getDate() - 29); return [maKey(s), today]; } if (rng === "term") { const y = d0.getMonth() >= 7 ? d0.getFullYear() : d0.getFullYear() - 1; return [`${y}-08-01`, today]; } return [f <= t ? f : t, f <= t ? t : f]; };
  const [F0, T0] = bounds();
  useEffect(() => { let on = true; setRows(null); (async () => { const L = await fbRange(TT_LOG, F0, T0); if (!on) return; const out = []; Object.entries(ptObj(L)).forEach(([dk, day]) => Object.entries(ptObj(day)).forEach(([k, v]) => { if (!v || typeof v !== "object") return; const [d, p, c] = k.split("_"); out.push({ dk, d: +d, p: +p, ck: c, ...v }); })); out.sort((a, b) => b.dk.localeCompare(a.dk) || a.p - b.p || String(a.ck).localeCompare(String(b.ck))); setRows(out); })(); return () => { on = false; }; }, [F0, T0]);
  const kindOf = r => ttKindR(r);
  const R = (rows || []).filter(r => (fl === "all" || kindOf(r) === fl || (fl === "cn" && r.cn)) && (!ck || r.ck === ck) && (!tq || ttClean(T.T[r.ti] || "").includes(tq) || (r.sub != null && ttClean(T.T[r.sub] || "").includes(tq))));
  const cnt = k => (rows || []).filter(r => k === "cn" ? r.cn : kindOf(r) === k).length;
  const lateMin = (rows || []).filter(r => r.st === "late").reduce((a, r) => a + (+r.mins || 0), 0);
  const tops = (() => { const m = {}; (rows || []).forEach(r => { if (r.st === "late" || r.st === "early") { const k = r.ti; m[k] = m[k] || { n: 0, mins: 0 }; m[k].n++; m[k].mins += +r.mins || +r.out || 0; } }); return Object.entries(m).sort((a, b) => b[1].n - a[1].n).slice(0, 5); })();
  const detail = r => { const x = []; if (r.st === "late") x.push(`تأخر ${maAr(r.mins)} د${r.tm ? ` — دخل ${mlFmtT(r.tm)}` : ""}`); if (r.st === "early") x.push(`خرج قبل النهاية بـ ${maAr(r.out)} د${r.tm ? ` — الساعة ${mlFmtT(r.tm)}` : ""}`); if (r.st === "sub") x.push(`${r.pm ? "استأذن — أمّن الحصة" : "البديل"}: ${ttClean(T.T[r.sub] || "")}${TT_LVC[r.lvl] ? ` (${TT_LVC[r.lvl].l})` : ""}`); if (r.st === "absent") x.push("بدون بديل"); if (r.st === "perm") x.push("استأذن — بدون تأمين"); if (r.rsn) x.push(`السبب: ${r.rsn}`); if (r.note) x.push(r.note); return x.join(" • "); };
  const cnTxt = r => r.cn ? `${r.cn.c || ""}${r.cn.c && r.cn.t ? " — " : ""}${r.cn.t || ""}` : "";
  const stOf = r => ST2[kindOf(r)] || { l: r.st, ic: "•", c: "#475569", bg: "#f1f5f9" };
  const print = () => {
    const body = R.map((r, i) => { const s = stOf(r); const [si] = (T.C[r.ck] && T.C[r.ck][r.d] && T.C[r.ck][r.d][r.p]) || [r.si]; return `<tr><td>${maAr(i + 1)}</td><td>${maDay(maDate(r.dk))}<br><small>${asmHij(maDate(r.dk))}</small></td><td>${TT_ORD[r.p] || maAr(r.p + 1)}</td><td>${maClassName(r.ck)}</td><td>${ptEsc(subName(r.si != null ? r.si : si))}</td><td class="r"><b>${ptEsc(ttClean(T.T[r.ti] || ""))}</b></td><td><span class="lv" style="background:${s.bg};color:${s.c}">${s.ic} ${s.l}</span></td><td class="r" style="font-size:9.5px">${ptEsc(detail(r))}</td><td class="r" style="font-size:9.5px">${ptEsc(cnTxt(r))}</td><td style="font-size:9.5px">${r.at ? sttAtT(r.at) : ""}<br>${ptEsc(r.by || "")}</td></tr>`; }).join("");
    inOpen(`<section class="pg">${inHdr("سجل متابعة سير الحصص الدراسية", `من ${asmHij(maDate(F0))}<br>إلى ${asmHij(maDate(T0))}`)}
      <div class="kp" style="grid-template-columns:repeat(5,1fr)"><div><b>${maAr(cnt("late"))}</b>⏰ تأخر عن الحصة<br><small>${maAr(lateMin)} دقيقة</small></div><div><b>${maAr(cnt("early"))}</b>🚪 خروج قبل النهاية</div><div><b>${maAr(cnt("absent"))}</b>❌ غياب / احتياط</div><div><b>${maAr(cnt("cn"))}</b>📝 ملاحظات على الفصول</div><div><b>${maAr(cnt("ok"))}</b>✅ حضر</div></div>
      ${tops.length ? `<div class="lgd">${tops.map(([k, v]) => `<span style="background:#fff7ed;color:#9a3412">${ptEsc(ttClean(T.T[k] || ""))}: ${maAr(v.n)} مرة (${maAr(v.mins)} د)</span>`).join("")}</div>` : ""}
      <table><thead><tr><th>م</th><th>اليوم والتاريخ</th><th>الحصة</th><th>الفصل</th><th>المادة</th><th class="r">المعلم</th><th>الحالة</th><th class="r">التفاصيل</th><th class="r">ملاحظة على الفصل</th><th>وقت الرصد</th></tr></thead><tbody>${body || `<tr><td colspan="10">لا توجد سجلات في هذه الفترة</td></tr>`}</tbody></table>
      ${inSig(by, "وكيل الشؤون التعليمية")}</section>`, "سجل متابعة الحصص", `@page{size:A4 landscape;margin:8mm}.pg{border-color:#1e1b4b}.pg::before{background:linear-gradient(90deg,#1e1b4b,#4f46e5,#fbbf24)}.tt span{background:linear-gradient(135deg,#4f46e5,#1e1b4b)}th{background:#312e81}.kp b{color:#4338ca}.lgd{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.lgd span{border-radius:999px;padding:2px 10px;font-size:10px;font-weight:800}tr{break-inside:avoid}tr:nth-child(even) td{background:#fafafa}`);
  };
  const cks = Object.keys(T.C).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  return <div className="grid gap-3">
    <div className="ma-card p-3 grid gap-2">
      <div className="flex gap-2 flex-wrap items-center"><b style={{ fontSize: 15 }}>📒 سجل متابعة سير الحصص</b><div className="stt-seg" style={{ flex: "1 1 360px" }}>{[["day", "اليوم"], ["week", "الأسبوع"], ["month", "٣٠ يوماً"], ["term", "العام"], ["custom", "فترة محددة"]].map(([k, l]) => <button key={k} className={rng === k ? "on" : ""} onClick={() => setRng(k)}>{l}</button>)}</div></div>
      {rng === "custom" && <div className="flex gap-2 flex-wrap items-center" style={{ fontSize: 13, fontWeight: 800 }}>من <input type="date" className="ma-inp" style={{ width: 160, height: 38 }} value={f} max={today} onChange={e => e.target.value && setF(e.target.value)} /> إلى <input type="date" className="ma-inp" style={{ width: 160, height: 38 }} value={t} max={today} onChange={e => e.target.value && setT(e.target.value)} /></div>}
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>📅 {maDay(maDate(F0))} {asmHij(maDate(F0))} ← {maDay(maDate(T0))} {asmHij(maDate(T0))}</div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8 }}>{[["late", "⏰ تأخر", "#c2410c", "#ffedd5", `${maAr(lateMin)} د`], ["early", "🚪 خروج", "#7c3aed", "#ede9fe"], ["absent", "❌ غياب/احتياط", "#b91c1c", "#fee2e2"], ["cn", "📝 ملاحظات الفصول", "#0369a1", "#e0f2fe"], ["ok", "✅ حضر", "#15803d", "#dcfce7"]].map(([k, l, c, bg, s]) => <button key={k} onClick={() => setFl(fl === k ? "all" : k)} style={{ background: bg, color: c, border: `2px solid ${fl === k ? c : "transparent"}`, borderRadius: 16, padding: "10px 8px", fontFamily: "inherit", cursor: "pointer", textAlign: "center" }}><div style={{ fontSize: 12.5, fontWeight: 900 }}>{l}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{rows ? maAr(cnt(k)) : "…"}</div>{s && <small style={{ fontWeight: 800 }}>{s}</small>}</button>)}</div>
    {tops.length > 0 && <div className="ma-card p-3" style={{ fontSize: 12.5, fontWeight: 800 }}><b>📌 الأكثر تأخراً / خروجاً في الفترة: </b>{tops.map(([k, v]) => <span key={k} className="stt-lv" style={{ background: "#fff7ed", color: "#9a3412", margin: 3, display: "inline-block" }}>{ttClean(T.T[k] || "")} — {maAr(v.n)} مرة ({maAr(v.mins)} د)</span>)}</div>}
    <div className="ma-card p-3 grid gap-2">
      <div className="flex gap-2 flex-wrap items-center"><select className="ma-inp" style={{ width: "auto", height: 38 }} value={ck} onChange={e => setCk(e.target.value)}><option value="">كل الفصول</option>{cks.map(k => <option key={k} value={k}>{maClassName(k)}</option>)}</select><input className="ma-inp" style={{ flex: "1 1 160px", height: 38 }} value={tq} onChange={e => setTq(e.target.value)} placeholder="🔍 بحث باسم المعلم" /><button className="ma-btn pri" onClick={print} disabled={!rows}>🖨 طباعة السجل ({maAr(R.length)})</button></div>
      <div className="flex gap-2 flex-wrap items-center" style={{ background: "linear-gradient(90deg,#eef2ff,#fff7ed)", borderRadius: 14, padding: "8px 10px" }}><b style={{ fontSize: 13, color: "#312e81" }}>🎨 تقرير ملون للمعلمين:</b><select className="ma-inp" style={{ width: "auto", minWidth: 180, height: 38 }} value={rt} onChange={e => setRt(e.target.value)}><option value="">كل المعلمين الذين لديهم ملاحظات</option>{T.T.map((n, i) => ({ i, n: ttClean(n) })).sort((a, b) => a.n.localeCompare(b.n, "ar")).map(x => <option key={x.i} value={x.i}>{x.n}</option>)}</select><button className="ma-btn" style={{ background: "linear-gradient(135deg,#4f46e5,#c2410c)", color: "#fff", border: "none" }} disabled={!rows} onClick={() => { const tis = rt !== "" ? [+rt] : [...new Set((rows || []).filter(r => r.st !== "ok" || r.note || r.cn).map(r => +r.ti))].filter(i => i >= 0 && T.T[i]).sort((a, b) => ttClean(T.T[a]).localeCompare(ttClean(T.T[b]), "ar")); if (!tis.length) { alert("لا توجد ملاحظات في هذه الفترة"); return; } ttPrintTeachers(T, rows || [], tis, F0, T0, subName, by, acks); }}>🖨 {rt !== "" ? "تقرير المعلم" : "تقارير المعلمين + الملخص"}</button></div>
      {rows === null ? <div style={{ textAlign: "center", color: "#94a3b8", padding: 20 }}>⏳</div> : !R.length ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 20 }}>لا توجد سجلات</div> :
        <div className="grid gap-2">{R.slice(0, 300).map((r, i) => { const s = stOf(r); return <div key={i} style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr) auto", gap: 10, alignItems: "center", padding: "9px 12px", borderRadius: 14, background: "#fff", border: "1px solid #eef2f7", borderRight: `5px solid ${s.c}` }}>
          <div style={{ textAlign: "center", minWidth: 62 }}><div style={{ fontSize: 11, fontWeight: 900, color: "#64748b" }}>{maDay(maDate(r.dk))}</div><div style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8" }}>{asmHij(maDate(r.dk))}</div><div style={{ fontSize: 12, fontWeight: 900, color: "#1e1b4b" }}>ح {maAr(r.p + 1)}</div></div>
          <div style={{ minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 14 }}>{ttClean(T.T[r.ti] || "")} <small style={{ color: "#64748b", fontWeight: 800 }}>• {maClassName(r.ck)} • {subName(r.si)}</small></div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}><span className="stt-lv" style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}</span> {detail(r)}</div>
            {r.cn && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0369a1", marginTop: 2 }}>📝 {cnTxt(r)}</div>}</div>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textAlign: "left" }}>🕒 {r.at ? sttAtT(r.at) : ""}<br />{r.by || ""}{r.ti != null && ptObj(acks[ttTKey(T, +r.ti)])[ttRk(r)] ? <><br /><span style={{ color: "#15803d" }}>👁 اطّلع المعلم</span></> : null}</div>
        </div>; })}</div>}
    </div>
  </div>;
}


const TT_LRS = ["انشغال بعمل إداري", "تأخر انتهاء الحصة السابقة", "ظرف طارئ", "استئذان مسبق", "بدون عذر"];

const TT_CNS = ["فوضى وضعف انضباط", "عدم إحضار الكتب والأدوات", "نظافة الفصل", "تأخر طلاب عن الحصة", "تميّز وانضباط الفصل", "عطل في الفصل (تكييف/إضاءة/سبورة)", "أخرى"];

const TT_SO_ACT = ["تنبيه شفهي", "توجيه كتابي", "إشعار مدير المدرسة", "تكليف بديل آخر", "عذر مقبول"];

function SttSheet({ T, d, p, ck, cur, times, plan, abs, log, isToday, ro, onSave, onClear, onClose, subName, wk }) {
  const [si, ti] = T.C[ck][d][p];
  const st0 = cur.st === "sub" ? (cur.pm ? "perm" : "absent") : (cur.st || (abs.includes(ti) ? "absent" : ""));
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const s0 = mlToMin(times[p]?.[0]), e0 = mlToMin(times[p]?.[1]);
  const inP = isToday && s0 != null && e0 != null && nowM >= s0 && nowM < e0;
  const autoLate = inP ? Math.max(1, nowM - s0) : 5;
  const autoOut = inP ? Math.max(1, e0 - nowM) : 10;
  const pk = plan[ttK(d, p, ck)];
  const [f, setF] = useState({ st: st0, mins: cur.mins || autoLate, out: cur.out || autoOut, sub: cur.sub != null ? cur.sub : (pk && pk.sub != null ? pk.sub : ""), lvl: cur.lvl || (pk ? pk.lvl : 0), note: cur.note || "", rsn: cur.rsn || "", cnc: (cur.cn && cur.cn.c) || "", cnt: (cur.cn && cur.cn.t) || "", so: cur.so || "", som: cur.som || 5, act: cur.act || "", prs: cur.pm || cur.st === "perm" ? cur.rsn || "" : "" });
  const res = sttRes(T, d, p); const busy = sttBusy(T, d, p);
  const usedBy = {}; Object.entries(log).forEach(([k, v]) => { if (!v || v.st !== "sub" || v.sub == null) return; const [dd, pp, c2] = k.split("_"); if (+dd === d && +pp === p && c2 !== ck) usedBy[v.sub] = c2; });
  Object.values(plan).forEach(x => { if (x.p === p && x.ck !== ck && x.sub != null && usedBy[x.sub] == null) usedBy[x.sub] = x.ck; });
  const cover = {}; Object.values(log).forEach(v => { if (v && v.st === "sub" && v.sub != null) cover[v.sub] = (cover[v.sub] || 0) + 1; });
  const free0 = T.T.map((_, i) => i).filter(i => !busy.has(i) && !res.includes(i) && !abs.includes(i)).sort((a, b) => (cover[a] || 0) - (cover[b] || 0));
  const capOf = i => !wk || ((wk.done[i] || 0) + (cover[i] || 0)) < (wk.quota[i] || 0);
  const balOf = i => wk && capOf(i) ? (wk.base[i] || 0) + sttSlotsOn(T, d, i, p) - (cover[i] || 0) : 0;
  const capWhy = i => wk && !capOf(i) ? `استوفى نصابه الأسبوعي (${maAr(wk.quota[i] || 0)})` : "";
  const carryL = wk ? free0.filter(i => balOf(i) > 0).sort((a, b) => balOf(b) - balOf(a) || (cover[a] || 0) - (cover[b] || 0)) : [];
  const free = free0.filter(i => !carryL.includes(i));
  const s = ST2[f.st];
  const save = () => {
    const hasCn = f.cnc || f.cnt.trim();
    if (!f.st && !hasCn && !f.note.trim()) { alert("اختر حالة الحصة أو اكتب ملاحظة"); return; }
    const v = { st: f.st || "note", ti, si, dt: maKey(new Date()) };
    if (f.st === "note" && !hasCn && !f.note.trim()) { alert("اكتب الملاحظة"); return; }
    if (hasCn) v.cn = { c: f.cnc || "", t: f.cnt.trim() };
    if (f.st === "late" && f.rsn) v.rsn = f.rsn;
    if (f.st === "late") { v.mins = +f.mins || 0; v.tm = sttHM(s0 + v.mins); }
    if (f.st === "early") { v.out = +f.out || 0; v.tm = sttHM(e0 - v.out); }
    if (f.st === "perm" && f.prs) v.rsn = f.prs;
    if ((f.st === "absent" || f.st === "perm") && f.sub !== "" && f.sub != null) { if (f.st === "perm") v.pm = 1; v.st = "sub"; v.sub = +f.sub; v.lvl = f.lvl || 0; if (f.so) { v.so = f.so; if (f.so === "late") v.som = +f.som || 0; if (f.act.trim()) v.act = f.act.trim(); v.soAt = Date.now(); } }
    if (f.note.trim()) v.note = f.note.trim();
    onSave(v, v.st === "sub" && f.mv ? f.mv : "", f.sw && f.prev != null ? f.prev : null);
  };
  // المشغول (يغطي فصلاً آخر أو لديه حصة) يمكن اختياره بعد التأكيد لتصحيح الأخطاء؛ الغائب فقط لا يُختار
  const Cand = ({ i, lvl, dis, why, hard, mv }) => { const L = TT_LVC[lvl]; return (
    <button type="button" disabled={!!hard} className={`stt-cand ${+f.sub === i && f.sub !== "" ? "on" : ""}`} style={{ "--lc": L.c, "--lb": L.bg, opacity: 1, borderStyle: dis && !hard ? "dashed" : undefined }} onClick={() => {
      if (hard) return; const nm = ttClean(T.T[i]);
      const prev = f.sub !== "" && f.sub != null && +f.sub !== i ? +f.sub : null; let sw = 0;
      if (dis && mv != null && prev != null && window.confirm(`⇄ تبديل بين المعلمَين؟\n\nأ. ${nm} ← يغطي هذا الفصل\nأ. ${ttClean(T.T[prev])} ← يغطي ${maClassName(mv)} بدلاً منه\n\n(موافق = تبديل • إلغاء = خيارات أخرى)`)) sw = 1;
      else if (dis && !window.confirm(mv != null ? `أ. ${nm} مكلّف بتغطية ${maClassName(mv)} في نفس الحصة.\n\nنقله إلى هذا الفصل؟ يُلغى تكليفه هناك ويُعاد اقتراح بديل لتلك الحصة.` : (String(why).startsWith("استوفى") ? `أ. ${nm} ${why}، والإسناد له يتجاوز نصابه.\n\nاختياره بديلاً رغم ذلك؟` : `أ. ${nm}: ${why} في هذا الوقت حسب الجدول.\n\nاختياره بديلاً رغم ذلك؟`))) return;
      setF({ ...f, sub: i, lvl, mv: dis && mv != null ? mv : "", sw, prev }); }}>
      <i>{L.l}</i>
      <span style={{ flex: 1, minWidth: 0 }}><b style={{ display: "block", fontSize: 14.5, fontWeight: 900, color: "#0f172a" }}>{ttClean(T.T[i])}</b><small style={{ fontSize: 11.5, fontWeight: 800, color: dis ? "#b91c1c" : "#64748b" }}>{why || (lvl === 5 ? `⚖️ رصيده المرحّل ${maAr(balOf(i))} حصة${cover[i] ? ` • غطّى اليوم ${maAr(cover[i])}` : ""}` : cover[i] ? `غطّى اليوم ${maAr(cover[i])} حصة` : "متاح الآن ✓")}</small></span>
      {+f.sub === i && f.sub !== "" ? <span style={{ fontSize: 20 }}>✔️</span> : dis && !hard ? <span style={{ fontSize: 12, fontWeight: 900, color: "#fff", background: mv != null ? "#7c3aed" : "#b45309", borderRadius: 999, padding: "4px 10px", whiteSpace: "nowrap" }}>{mv != null ? "↪️ اضغط لنقله هنا" : "اضغط لاختياره"}</span> : null}
    </button>); };
  return (
    <div className="stt-sheet" onClick={onClose}><div onClick={e => e.stopPropagation()} dir="rtl">
      <div style={{ padding: "16px 18px 14px", background: `linear-gradient(135deg,${TT_SUBC[si % TT_SUBC.length]},#1e1b4b)`, color: "#fff", position: "relative" }}>
        <div style={{ width: 44, height: 5, borderRadius: 9, background: "rgba(255,255,255,.5)", margin: "-6px auto 10px" }} />
        <div style={{ fontSize: 12.5, fontWeight: 800, opacity: .9 }}>{T.D[d]} • الحصة {TT_ORD[p]} • {mlFmtT(times[p]?.[0])} إلى {mlFmtT(times[p]?.[1])}</div>
        <div style={{ fontSize: 21, fontWeight: 900, marginTop: 2 }}>{subName(si)} — {maClassName(ck)}</div>
        <div style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>👤 {ttClean(T.T[ti])}{abs.includes(ti) ? " • 🚫 غائب اليوم" : ""}</div>
        {inP && <div style={{ marginTop: 8 }}><TtClock times={times} only={p} compact /></div>}
        {cur.rt ? <div style={{ marginTop: 6, fontSize: 12.5, fontWeight: 900, background: "rgba(255,255,255,.18)", borderRadius: 10, padding: "4px 10px", display: "inline-block" }}>🕒 {ttStampTxt(cur)}</div> : isToday && !ro ? <div style={{ marginTop: 6, fontSize: 12, fontWeight: 800, opacity: .9 }}>🕒 سيُسجَّل وقت الرصد تلقائيًا عند الحفظ: الساعة {mlFmtT(ttHMnow())}{inP ? ` — الدقيقة ${maAr(nowM - s0 + 1)} من الحصة` : ""}</div> : null}
      </div>
      {ro ? <div className="p-4 grid gap-3">
        {cur.st ? (() => { const x = ST2[ttKindR(cur)] || ST2.note; return <div style={{ padding: "12px 14px", borderRadius: 16, background: x.bg, color: x.c, fontWeight: 900, fontSize: 15 }}>{x.ic} {x.l}{cur.st === "late" ? ` — ${maAr(cur.mins)} دقيقة` : cur.st === "early" ? ` — قبل النهاية بـ ${maAr(cur.out)} دقيقة` : ""}{cur.st === "sub" ? <div style={{ fontSize: 13.5, marginTop: 4 }}>{cur.pm ? "🛡️ أمّن الحصة" : "🔄 البديل"}: {ttClean(T.T[cur.sub])}{cur.so && TT_SO[cur.so] ? <div style={{ marginTop: 4 }}>{TT_SO[cur.so].ic} {ttSoTxt(cur)}</div> : null}</div> : null}</div>; })() : <div style={{ padding: 12, borderRadius: 14, background: "#f1f5f9", fontWeight: 800, color: "#64748b", textAlign: "center" }}>لا توجد متابعة مسجلة لهذه الحصة</div>}
        <div style={{ background: "#f8fafc", borderRadius: 14, padding: "10px 12px" }}><div style={{ fontSize: 12, fontWeight: 900, color: "#64748b", marginBottom: 6 }}>🛡️ الاحتياط في هذه الحصة</div><div className="flex gap-1 flex-wrap">{res.map((t, i) => <span key={i} className="stt-lv" style={{ background: TT_LVC[i + 1].bg, color: TT_LVC[i + 1].c }}>{TT_LVC[i + 1].l}: {ttClean(T.T[t])}</span>)}</div></div>
        <button className="ma-btn" onClick={onClose}>إغلاق</button>
      </div> : <div className="p-4 grid gap-3">
        <div className="stt-sts">{Object.entries(ST2).map(([k, x]) => <button key={k} type="button" onClick={() => setF({ ...f, st: k })} style={f.st === k ? { background: x.bg, borderColor: x.c, color: x.c } : null}><span>{x.ic}</span>{x.l}</button>)}</div>
        {f.st === "late" && <div style={{ background: "#fff7ed", border: "1.5px solid #fed7aa", borderRadius: 18, padding: 12 }} className="grid gap-2">
          <div style={{ fontSize: 13, fontWeight: 900, color: "#9a3412" }}>⏰ {inP ? "حُسب التأخر تلقائياً من بداية الحصة حتى الآن" : "حدّد مدة التأخر"}</div>
          <div className="stt-step" style={{ justifyContent: "center" }}><button onClick={() => setF({ ...f, mins: Math.max(1, (+f.mins || 0) - 1) })}>−</button><b style={{ color: "#c2410c" }}>{maAr(f.mins)}<small style={{ fontSize: 13 }}> د</small></b><button onClick={() => setF({ ...f, mins: (+f.mins || 0) + 1 })}>+</button></div>
          <div className="flex gap-1 flex-wrap justify-center">{[5, 10, 15, 20, 30].map(m => <button key={m} className={`stt-chip ${+f.mins === m ? "on" : ""}`} style={{ "--cc": "#c2410c", padding: "5px 11px" }} onClick={() => setF({ ...f, mins: m })}>{maAr(m)} د</button>)}</div>
          <div style={{ textAlign: "center", fontSize: 13, fontWeight: 800, color: "#7c2d12" }}>دخل الفصل الساعة <b>{mlFmtT(sttHM(s0 + (+f.mins || 0)))}</b></div>
          <div style={{ fontSize: 12.5, fontWeight: 900, color: "#9a3412" }}>📌 سبب التأخر</div>
          <div className="flex gap-1 flex-wrap">{TT_LRS.map(r => <button key={r} className={`stt-chip ${f.rsn === r ? "on" : ""}`} style={{ "--cc": "#c2410c", padding: "5px 10px", fontSize: 12 }} onClick={() => setF({ ...f, rsn: f.rsn === r ? "" : r })}>{r}</button>)}</div>
        </div>}
        {f.st === "early" && <div style={{ background: "#f5f3ff", border: "1.5px solid #ddd6fe", borderRadius: 18, padding: 12 }} className="grid gap-2">
          <div style={{ fontSize: 13, fontWeight: 900, color: "#5b21b6" }}>🚪 {inP ? "حُسب الوقت المتبقي من الحصة تلقائياً من الآن" : "حدّد كم دقيقة قبل نهاية الحصة"}</div>
          <div className="stt-step" style={{ justifyContent: "center" }}><button onClick={() => setF({ ...f, out: Math.max(1, (+f.out || 0) - 1) })}>−</button><b style={{ color: "#7c3aed" }}>{maAr(f.out)}<small style={{ fontSize: 13 }}> د</small></b><button onClick={() => setF({ ...f, out: (+f.out || 0) + 1 })}>+</button></div>
          <div style={{ textAlign: "center", fontSize: 13, fontWeight: 800, color: "#4c1d95" }}>خرج الساعة <b>{mlFmtT(sttHM(e0 - (+f.out || 0)))}</b> — قبل نهاية الحصة بـ {maAr(f.out)} دقيقة</div>
        </div>}
        {f.st === "perm" && <div style={{ background: "#ecfeff", border: "1.5px solid #a5f3fc", borderRadius: 18, padding: 12 }} className="grid gap-2">
          <div style={{ fontSize: 13, fontWeight: 900, color: "#155e75" }}>🙋 استئذان المعلم من الحصة — لا يُحسب غيابًا، ويُسجَّل المعلم الذي أمّن الحصة</div>
          <div className="flex gap-1 flex-wrap">{["ظرف طارئ", "مراجعة صحية", "مهمة رسمية", "اجتماع أو تكليف إداري", "استئذان مسبق"].map(r => <button key={r} className={`stt-chip ${f.prs === r ? "on" : ""}`} style={{ "--cc": "#0e7490", padding: "5px 10px", fontSize: 12 }} onClick={() => setF({ ...f, prs: f.prs === r ? "" : r })}>{r}</button>)}</div>
        </div>}
        {(f.st === "absent" || f.st === "perm") && <div className="grid gap-2">
          <div style={{ fontSize: 13, fontWeight: 900, color: "#1e1b4b" }}>{f.st === "perm" ? "🛡️ تأمين الحصة: اختر المعلم الذي أمّن الحصة" : "🔄 اختر البديل من الاحتياط"}</div>
          {res.map((t, i) => { const why = abs.includes(t) ? "🚫 غائب اليوم" : usedBy[t] != null ? `يغطي ${maClassName(usedBy[t])}` : busy.has(t) ? "لديه حصة" : capWhy(t); return <Cand key={i} i={t} lvl={i + 1} dis={!!why} why={why} hard={abs.includes(t)} mv={usedBy[t]} />; })}
          {carryL.length > 0 && <div className="grid gap-2"><div style={{ fontSize: 12.5, fontWeight: 900, color: "#be123c", padding: "4px 2px 0" }}>⚖️ احتياط مرحّل — عليهم حصص احتياط لم تُسند لهم هذا الأسبوع (الأعلى رصيداً أولاً)</div>{carryL.map(i => <Cand key={"c" + i} i={i} lvl={5} mv={usedBy[i]} dis={usedBy[i] != null} why={usedBy[i] != null ? `يغطي ${maClassName(usedBy[i])}` : ""} />)}</div>}
          {free.length > 0 && <details open={f.st === "perm" || undefined}><summary style={{ cursor: "pointer", fontSize: 12.5, fontWeight: 900, color: "#0f766e", padding: "6px 2px" }}>🟢 معلمون متفرّغون في هذه الحصة ({maAr(free.length)})</summary><div className="grid gap-2 mt-2">{free.map(i => <Cand key={i} i={i} lvl={4} mv={usedBy[i]} dis={usedBy[i] != null || !!capWhy(i)} why={usedBy[i] != null ? `يغطي ${maClassName(usedBy[i])}` : capWhy(i)} />)}</div></details>}
          {f.st === "perm" && (() => { const others = T.T.map((_, i) => i).filter(i => i !== ti && !res.includes(i) && !free.includes(i)); return others.length ? <details><summary style={{ cursor: "pointer", fontSize: 12.5, fontWeight: 900, color: "#475569", padding: "6px 2px" }}>👥 بقية المعلمين ({maAr(others.length)}) — لديهم حصة أو غائبون</summary><div className="grid gap-2 mt-2">{others.map(i => <Cand key={i} i={i} lvl={4} dis={abs.includes(i) || usedBy[i] != null} why={abs.includes(i) ? "🚫 غائب اليوم" : usedBy[i] != null ? `يغطي ${maClassName(usedBy[i])}` : busy.has(i) ? "لديه حصة الآن (دمج/تأمين)" : ""} />)}</div></details> : null; })()}
          <button type="button" className={`stt-chip ${f.sub === "" ? "on" : ""}`} style={{ "--cc": "#b91c1c", justifySelf: "start" }} onClick={() => setF({ ...f, sub: "", lvl: 0 })}>{f.st === "perm" ? "بدون تأمين" : "بدون بديل"}</button>
          {f.sub !== "" && f.sub != null && <div className="grid gap-2" style={{ background: "#f8fafc", border: "1.5px solid #c7d2fe", borderRadius: 18, padding: 12 }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: "#312e81" }}>🛡️ متابعة حصة الانتظار — أ. {ttClean(T.T[+f.sub])}</div>
            <div className="flex gap-1 flex-wrap">{Object.entries(TT_SO).map(([k, x]) => <button key={k} type="button" className="stt-chip" style={f.so === k ? { background: x.c, color: "#fff", borderColor: x.c, padding: "6px 11px" } : { "--cc": x.c, padding: "6px 11px" }} onClick={() => setF({ ...f, so: f.so === k ? "" : k })}>{x.ic} {x.l}</button>)}</div>
            {f.so === "late" && <div className="flex gap-1 flex-wrap items-center"><small style={{ fontWeight: 900, color: "#9a3412" }}>تأخر</small>{[3, 5, 10, 15, 20].map(m => <button key={m} className={`stt-chip ${+f.som === m ? "on" : ""}`} style={{ "--cc": "#c2410c", padding: "4px 10px" }} onClick={() => setF({ ...f, som: m })}>{maAr(m)} د</button>)}</div>}
            {f.so && f.so !== "ok" && <><div className="flex gap-1 flex-wrap items-center"><small style={{ fontWeight: 900, color: "#334155" }}>الإجراء:</small>{TT_SO_ACT.map(a => <button key={a} className={`stt-chip ${f.act === a ? "on" : ""}`} style={{ "--cc": "#334155", padding: "4px 10px", fontSize: 12 }} onClick={() => setF({ ...f, act: f.act === a ? "" : a })}>{a}</button>)}</div>
              <input className="ma-inp" value={f.act} onChange={e => setF({ ...f, act: e.target.value })} placeholder="✍️ اكتب الإجراء المتخذ…" /></>}
            <small style={{ fontWeight: 700, color: "#64748b" }}>تظهر نتيجة المتابعة والإجراء لمعلم الانتظار في صفحته «ملاحظات حصصي».</small>
          </div>}
        </div>}
        <div className="flex gap-1 flex-wrap">{TT_TQ.map(q => <button key={q} type="button" className={`stt-chip ${f.note === q ? "on" : ""}`} style={{ "--cc": "#0369a1", padding: "5px 10px", fontSize: 12 }} onClick={() => setF({ ...f, note: f.note === q ? "" : q, st: f.st || "note" })}>{q}</button>)}</div>
        <input className="ma-inp" value={f.note} onChange={e => setF({ ...f, note: e.target.value })} placeholder={f.st === "late" ? "✍️ سبب آخر / ملاحظة على التأخر… (تظهر للمعلم)" : "✍️ ملاحظة على المعلم أو الحصة — تظهر للمعلم في صفحته"} />
        <div style={{ background: "#f0f9ff", border: "1.5px solid #bae6fd", borderRadius: 16, padding: 10 }} className="grid gap-2">
          <div style={{ fontSize: 13, fontWeight: 900, color: "#0369a1" }}>📝 ملاحظة على الفصل {f.st !== "note" && <small style={{ color: "#64748b", fontWeight: 700 }}>(اختياري — تُحفظ مع وقت الرصد)</small>}</div>
          <div className="flex gap-1 flex-wrap">{TT_CNS.map(r => <button key={r} className={`stt-chip ${f.cnc === r ? "on" : ""}`} style={{ "--cc": "#0369a1", padding: "5px 10px", fontSize: 12 }} onClick={() => setF({ ...f, cnc: f.cnc === r ? "" : r })}>{r}</button>)}</div>
          <input className="ma-inp" value={f.cnt} onChange={e => setF({ ...f, cnt: e.target.value })} placeholder="تفاصيل الملاحظة على الفصل…" />
        </div>
        <div style={{ fontSize: 11.5, fontWeight: 800, color: "#94a3b8", textAlign: "center" }}>🕒 يُسجَّل الرصد بتاريخ اليوم {asmHij(new Date())} والساعة {sttAtT(Date.now())}{cur.at ? ` • آخر رصد: ${sttAtT(cur.at)}${cur.by ? " — " + cur.by : ""}` : ""}</div>
        <div className="flex gap-2 justify-between flex-wrap">
          {cur.st ? <button className="ma-btn" style={{ color: "#b91c1c" }} onClick={onClear}>🗑 مسح</button> : <span />}
          <div className="flex gap-2"><button className="ma-btn" onClick={onClose}>إلغاء</button><button className="ma-btn pri" style={{ padding: "10px 26px", background: s ? s.c : undefined, borderColor: s ? s.c : undefined }} onClick={save}>💾 حفظ</button></div>
        </div>
      </div>}
    </div></div>);
}


const saApi = () => ({ maGet, maPut, signs: () => actSignLoad(true), school: NQ_SCHOOL, logo: SCHOOL_LOGO, moeLogo: MOE_LOGO, loadStaff: () => dpApi().loadStaff() });

const SAH_TABS = [["docs", "🗂️", "ملفات النشاط الإبداعية", "الخطط والسجلات • الشواهد • التواقيع • طباعة السجل"], ["lsp", "🕒", "خطة الفترات اللاصفية", "١٦ أسبوعاً • التنفيذ • الشواهد • التقارير"], ["occ", "🇸🇦", "الأيام الوطنية والمناسبات", "٥ مناسبات • التوثيق والطباعة"], ["tk", "📝", "قرارات التكليف", "تكليف المعلمين بحصة النشاط • طباعة"], ["health", "🩺", "البرامج الصحية المدرسية", "الخطة المشتركة ١٤٤٨هـ"], ["follow", "📋", "بطاقة متابعة النشاط", "استمارة المشرف • التنفيذ والشواهد"], ["cards", "🏆", "بطاقات تنفيذ المسابقات والبرامج", "النموذج الوزاري • طباعة"], ["acts", "🎯", "الأنشطة المدرسية", "سجل الأنشطة والفعاليات"]];

function ActLeadBar() {
  const [names, setNames] = useState(null); const [all, setAll] = useState([]); const [v, setV] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { (async () => { const c = ptObj(await maGet(ACT_LEAD)); setNames(maArr(c.names).filter(Boolean)); try { setAll(await achApi().names()); } catch {} })(); }, []);
  const save = async L => { setNames(L); setMsg("⏳"); const ok = await maPut(ACT_LEAD, { names: L, at: Date.now() }); setMsg(ok === false ? "⚠️ تعذّر الحفظ" : "✅ حُفظ"); setTimeout(() => setMsg(""), 2000); };
  if (!names) return null;
  return <div style={{ margin: "10px 10px 0", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 16, padding: "10px 14px", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
    <b style={{ color: "#92400e" }}>👤 رائد النشاط:</b>
    {names.map(n => <span key={n} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#0b2d5c", color: "#fff", borderRadius: 999, padding: "4px 6px 4px 12px", fontWeight: 800, fontSize: 13 }}>{n}<button onClick={() => save(names.filter(x => x !== n))} style={{ border: "none", background: "rgba(255,255,255,.25)", color: "#fff", borderRadius: 99, width: 20, height: 20, cursor: "pointer" }}>✕</button></span>)}
    <input className="ma-inp" list="actlead-names" style={{ width: 210 }} value={v} onChange={e => setV(e.target.value)} placeholder="اكتب الاسم كما في بوابة الدخول…" /><datalist id="actlead-names">{all.map(n => <option key={n} value={n} />)}</datalist>
    <button className="ma-btn" style={{ background: "#0b2d5c", color: "#fff", borderColor: "#0b2d5c" }} onClick={() => { const n = v.trim(); if (n && !names.includes(n)) save([...names, n]); setV(""); }}>➕ إضافة</button>
    <span style={{ fontSize: 12, color: "#92400e", fontWeight: 700, flexBasis: "100%" }}>من يُضاف هنا تظهر له بطاقة «🏅 النشاط الطلابي» بأقسامها الثلاثة عند دخوله البوابة (بوابة المعلمين أو الإداريين) {msg}</span>
  </div>;
}

function StuActHub({ tab0, user, activities, setActivities, saveActivities, adm }) {
  const [tab, setTab] = useState(tab0 || "lsp");
  useEffect(() => { if (tab0) setTab(tab0); }, [tab0]);
  const W = <div style={{ padding: 30, textAlign: "center", fontWeight: 800, color: "#64748b" }}>⏳ جارٍ التحميل…</div>;
  return <div dir="rtl" style={{ fontFamily: "Tajawal,system-ui,sans-serif" }}>
    <div style={{ margin: "10px 10px 0", borderRadius: 22, padding: "16px 18px", color: "#fff", background: "radial-gradient(circle at 10% 10%,rgba(201,162,39,.38),transparent 40%),linear-gradient(135deg,#0b2d5c,#1e3a8a 60%,#0b3d36)", borderBottom: "4px solid #c9a227" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: 34 }}>🏅</span><div><b style={{ fontSize: 22, display: "block" }}>النشاط الطلابي</b><small style={{ fontWeight: 700, opacity: .9 }}>متابعة ملاحظات المشرف وتنفيذها • بطاقات تنفيذ المسابقات والبرامج • الأنشطة المدرسية</small></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 8, marginTop: 12 }}>{SAH_TABS.map(([k, ic, t, d]) => <button key={k} type="button" onClick={() => setTab(k)} style={{ fontFamily: "inherit", cursor: "pointer", textAlign: "right", borderRadius: 14, padding: "9px 12px", border: tab === k ? "2px solid #c9a227" : "1px solid rgba(255,255,255,.28)", background: tab === k ? "#fff" : "rgba(255,255,255,.1)", color: tab === k ? "#0b2d5c" : "#fff", display: "flex", gap: 8, alignItems: "center" }}><span style={{ fontSize: 22 }}>{ic}</span><span><b style={{ display: "block", fontSize: 14.5 }}>{t}</b><small style={{ fontWeight: 700, opacity: .8 }}>{d}</small></span></button>)}</div>
    </div>
    {adm && <ActLeadBar />}
    {tab === "docs" && <div className="px-2 md:px-6 py-4"><React.Suspense fallback={W}><ActDocs api={adApi()} me={user} canEdit /></React.Suspense></div>}
    {(tab === "lsp" || tab === "occ" || tab === "tk") && <div className="px-2 md:px-6 py-4"><React.Suspense fallback={W}><ActPlans api={apApi()} me={user} canEdit plan0={tab} /></React.Suspense></div>}
    {tab === "health" && <div className="px-2 md:px-6 py-4"><React.Suspense fallback={W}><HealthPlan me={{ name: user?.name || "الإدارة" }} api={hpApi()} canEdit={true} /></React.Suspense></div>}
    {tab === "follow" && <div className="px-2 md:px-6 py-4"><React.Suspense fallback={W}><StudentActivity api={saApi()} by={user?.name || "مدير المدرسة"} /></React.Suspense></div>}
    {tab === "cards" && <React.Suspense fallback={W}><ActCards api={actApi()} me={{ name: user?.name || "الإدارة", role: "principal" }} admin /></React.Suspense>}
    {tab === "acts" && <ActivitiesPage activities={activities} setActivities={setActivities} saveActivities={saveActivities} />}
  </div>;
}


function StudentAbsencePage() {
  const MADAR_URL = "https://app.mobile.net.sa";
  const FB_KEY    = "student-absence";
  const PERIODS_T   = ["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة"];
  const LATE_REASONS = [
    "لم يُحدَّد السبب",
    "بُعد السكن",
    "تأخر الأسرة في إيصاله",
    "تأخر الباص المدرسي",
    "الذهاب للمحلات القريبة",
    "الاستيقاظ المتأخر",
    "ازدحام مروري",
    "عذر صحي",
    "سبب آخر",
  ];
  const STATUSES  = [
    { key:"حاضر",       label:"حاضر",        icon:"✅", color:"emerald" },
    { key:"غائب",       label:"غائب",         icon:"❌", color:"red"    },
    { key:"تأخر صباحي", label:"تأخر صباحي",  icon:"🌅", color:"amber"  },
    { key:"تأخر حصص",  label:"تأخر حصص",    icon:"⏰", color:"orange" },
  ];

  const [students,    setStudents]    = useState([]);
  const [attendance,  setAttendance]  = useState({});
  const [date,        setDate]        = useState(() => new Date().toISOString().split("T")[0]);
  const [search,      setSearch]      = useState("");
  const [saving,      setSaving]      = useState(false);
  const [saved,       setSaved]       = useState(false);
  const [showAdd,     setShowAdd]     = useState(false);
  const [newName,     setNewName]     = useState("");
  const [newPhone,    setNewPhone]    = useState("");
  const [newId,       setNewId]       = useState("");
  const [modal,       setModal]       = useState(null);   // { stu, msg }
  const [copied,      setCopied]      = useState(false);
  const [className,   setClassName]   = useState("الصف الأول / أ");
  const [editId,      setEditId]      = useState(null);
  const [editData,    setEditData]    = useState({});
  const xlsRef = useRef();

  /* - load - */
  useEffect(() => {
    DB.get(FB_KEY + "-students", []).then(d => d?.length && setStudents(d));
    DB.get(FB_KEY + "-class", "الصف الأول / أ").then(d => d && setClassName(d));
  }, []);

  useEffect(() => {
    DB.get(FB_KEY + "-" + date, {}).then(d => setAttendance(d || {}));
  }, [date]);

  /* - save - */
  const persist = async (sts, att, cn) => {
    setSaving(true);
    await DB.set(FB_KEY + "-students", sts);
    await DB.set(FB_KEY + "-" + date,  att);
    if (cn !== undefined) await DB.set(FB_KEY + "-class", cn);
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  /* - helpers - */
  const getAtt = sid => attendance[sid] || { status: "حاضر", periods: [] };

  const setStatus = (sid, status) => {
    const cur = getAtt(sid);
    const upd = { ...attendance, [sid]: { ...cur, status, periods: status === "تأخر حصص" ? (cur.periods || []) : [] }};
    setAttendance(upd);
    persist(students, upd);
  };

  const togglePeriod = (sid, pi) => {
    const cur = getAtt(sid);
    const ps  = cur.periods || [];
    const upd = { ...attendance, [sid]: { ...cur, status:"تأخر حصص", periods: ps.includes(pi) ? ps.filter(x=>x!==pi) : [...ps,pi] }};
    setAttendance(upd);
    persist(students, upd);
  };

  const setLateReason = (sid, reason) => {
    const cur = getAtt(sid);
    const upd = { ...attendance, [sid]: { ...cur, lateReason: reason }};
    setAttendance(upd);
    persist(students, upd);
  };

  /* - add student - */
  const addStudent = () => {
    if (!newName.trim()) return;
    const stu = { id: Date.now().toString(), name: newName.trim(), phone: newPhone.trim(), nationalId: newId.trim() };
    const upd = [...students, stu];
    setStudents(upd); persist(upd, attendance);
    setNewName(""); setNewPhone(""); setNewId(""); setShowAdd(false);
  };

  /* - remove - */
  const removeStudent = sid => {
    if (!window.confirm("حذف الطالب؟")) return;
    const upd = students.filter(s => s.id !== sid);
    const att = { ...attendance }; delete att[sid];
    setStudents(upd); setAttendance(att); persist(upd, att);
  };

  /* - edit - */
  const startEdit = stu => { setEditId(stu.id); setEditData({ name: stu.name, phone: stu.phone||"", nationalId: stu.nationalId||"" }); };
  const saveEdit  = () => {
    const upd = students.map(s => s.id === editId ? { ...s, ...editData } : s);
    setStudents(upd); persist(upd, attendance); setEditId(null);
  };

  /* - excel - */
  // ── دالة مساعدة: تكشف ما إذا كان الصف يحتوي على بيانات طالب من تنسيق نور ──
  const _isNoorStudentRow = (row) => {
    const name = String(row[5] || "").trim();
    const nid  = String(row[15] || "").trim();
    return name.length > 3 && /\d{5,}/.test(nid) && name !== "الاسم";
  };

  const handleExcel = e => {
    const file = e.target.files[0]; if (!file) return;
    file.arrayBuffer().then(async ev => {
      try {
        await loadXLSX();
        const XLSX = window.XLSX;
        const wb   = XLSX.read(ev, { type:"array" });
        const incoming = [];
        let detectedClass = "";

        // ── فحص هل هو تنسيق نور (متعدد الشيتات، بيانات وصفية) ──
        const isNoor = wb.SheetNames.length >= 1 && (() => {
          const ws0 = wb.Sheets[wb.SheetNames[0]];
          const rows0 = XLSX.utils.sheet_to_json(ws0, { header:1 });
          return rows0.some(r => _isNoorStudentRow(r));
        })();

        if (isNoor) {
          // ── استيراد تنسيق نور: كل شيت فصل، البيانات في أعمدة 5 و 15 ──
          wb.SheetNames.forEach(sheetName => {
            const ws   = wb.Sheets[sheetName];
            const rows = XLSX.utils.sheet_to_json(ws, { header:1 });
            // استخرج اسم الصف والفصل من الميتاداتا
            let grade = "", section = "";
            rows.forEach((row, ri) => {
              if (ri === 1 && row[1]) grade   = String(row[1]).trim();
              if (ri === 7 && row[1]) section = String(row[1]).trim();
            });
            if (!detectedClass && grade) detectedClass = grade + (section ? " / فصل " + section : "");
            rows.forEach((row, ri) => {
              if (!_isNoorStudentRow(row)) return;
              const name       = String(row[5]  || "").trim();
              const nationalId = String(row[15] || "").trim().replace(/[^0-9]/g, "");
              if (name && !incoming.find(s => s.name === name)) {
                incoming.push({ id: Date.now().toString() + ri + Math.random(), name, nationalId, phone:"", grade, section });
              }
            });
          });
        } else {
          // ── التنسيق البسيط القديم: عمود 0=الاسم، 1=هاتف، 2=هوية ──
          const ws   = wb.Sheets[wb.SheetNames[0]];
          const rows = XLSX.utils.sheet_to_json(ws, { header:1 });
          rows.forEach((row, i) => {
            if (i === 0) return;
            const name = String(row[0] || "").trim();
            const phone = String(row[1] || "").trim();
            const nationalId = String(row[2] || "").trim();
            if (name) incoming.push({ id: Date.now().toString() + i, name, phone, nationalId });
          });
        }

        if (incoming.length) {
          const merged = [...students];
          incoming.forEach(ns => { if (!merged.find(s => s.name === ns.name)) merged.push(ns); });
          if (detectedClass && !className) { setClassName(detectedClass); }
          setStudents(merged); persist(merged, attendance, detectedClass || undefined);
          window.alert("✅ تم استيراد " + incoming.length + " طالب" + (detectedClass ? "\nالفصل: " + detectedClass : ""));
        } else {
          window.alert("⚠️ لم يتم العثور على بيانات طلاب في الملف");
        }
      } catch(err) { window.alert("خطأ في قراءة الملف: " + err.message); }
    });
    e.target.value = "";
  };

  /* - madar modal - */
  const openModal = stu => {
    const att    = getAtt(stu.id);
    const dateAr = new Date(date).toLocaleDateString("ar-SA", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
    let msg = "";
    if (att.status === "غائب")
      msg = `السلام عليكم ورحمة الله وبركاته\nنُفيدكم بأن ابنكم الطالب / ${stu.name}\nغاب عن المدرسة بتاريخ ${dateAr}\nنرجو التواصل مع الإدارة لمعرفة السبب.\nمع تحيات إدارة ${SP.name}`;
    else if (att.status === "تأخر صباحي")
      msg = `السلام عليكم ورحمة الله وبركاته\nنُفيدكم بأن ابنكم الطالب / ${stu.name}\nتأخّر عن الحضور الصباحي بتاريخ ${dateAr}${att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? `\nالسبب المُسجَّل: ${att.lateReason}` : ""}\nنرجو الحرص على الالتزام بالحضور في وقته.\nمع تحيات إدارة ${SP.name}`;
    else if (att.status === "تأخر حصص") {
      const perNames = (att.periods||[]).sort((a,b)=>a-b).map(p => "الحصة " + PERIODS_T[p]).join("، ");
      msg = `السلام عليكم ورحمة الله وبركاته\nنُفيدكم بأن ابنكم الطالب / ${stu.name}\nتأخّر عن ${perNames} بتاريخ ${dateAr}\nنرجو متابعة الأمر.\nمع تحيات إدارة ${SP.name}`;
    }
    setModal({ stu, msg }); setCopied(false);
  };

  const copyMsg = () => {
    if (!modal?.msg) return;
    navigator.clipboard.writeText(modal.msg).catch(()=>{});
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  /* - print - */
  const printReport = () => {
    const dateAr = new Date(date).toLocaleDateString("ar-SA", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
    const rows = students.map((s,i) => {
      const att = getAtt(s.id);
      const perTxt = att.status === "تأخر حصص" && att.periods?.length
        ? (att.periods||[]).sort((a,b)=>a-b).map(p=>PERIODS_T[p]).join("، ") : "—";
      const statusColor = { حاضر:"#059669", غائب:"#dc2626", "تأخر صباحي":"#d97706", "تأخر حصص":"#ea580c" }[att.status]||"#374151";
      return `<tr style="border-bottom:1px solid #e5e7eb; background:${i%2?"#f9fafb":"#fff"}">
        <td style="padding:8px 12px; text-align:center; color:#6b7280; font-size:12px">${i+1}</td>
        <td style="padding:8px 12px; font-weight:bold; font-size:13px">${s.name}</td>
        <td style="padding:8px 12px; color:#6b7280; font-size:12px">${s.nationalId||"—"}</td>
        <td style="padding:8px 12px; text-align:center; font-weight:bold; color:${statusColor}; font-size:12px">${att.status}</td>
        <td style="padding:8px 12px; text-align:center; color:#6b7280; font-size:12px">${perTxt}</td>
        <td style="padding:8px 12px; text-align:center; color:#92400e; font-size:11px; font-weight:600">${att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? att.lateReason : "—"}</td>
      </tr>`;
    }).join("");
    const stats = STATUSES.map(s => `<span style="background:${{"emerald":"#d1fae5","red":"#fee2e2","amber":"#fef3c7","orange":"#ffedd5"}[s.color]||"#f3f4f6"}; padding:6px 14px; border-radius:20px; font-weight:bold; font-size:13px; color:${{"emerald":"#065f46","red":"#991b1b","amber":"#92400e","orange":"#9a3412"}[s.color]||"#374151"}; margin:3px">${s.icon} ${s.label}: ${students.filter(st=>getAtt(st.id).status===s.key).length}</span>`).join("");
    printWindow(`<!DOCTYPE html><html dir="rtl"><head><meta charset="UTF-8"><title>كشف الغياب</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Cairo',sans-serif;direction:rtl;color:#1e293b;background:#fff;padding:20px}
    @media print{button{display:none!important}.no-print{display:none!important}}</style></head><body>
    <div style="max-width:800px;margin:0 auto">
      <div style="background:linear-gradient(135deg,#7f1d1d,#991b1b);color:white;padding:20px 24px;border-radius:12px 12px 0 0">
        <div style="font-size:18px;font-weight:900">📋 كشف الغياب والتأخر اليومي</div>
        <div style="font-size:13px;opacity:.85;margin-top:6px">${className} &nbsp;|&nbsp; ${dateAr}</div>
        <div style="font-size:12px;opacity:.75;margin-top:3px">${SP.name} — جدة</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:none;padding:14px 20px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">${stats}</div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-top:none">
        <thead><tr style="background:#1e293b;color:white;font-size:12px">
          <th style="padding:10px 12px;text-align:center">#</th>
          <th style="padding:10px 12px;text-align:right">اسم الطالب</th>
          <th style="padding:10px 12px;text-align:center">رقم الهوية</th>
          <th style="padding:10px 12px;text-align:center">الحالة</th>
          <th style="padding:10px 12px;text-align:center">الحصص</th>
          <th style="padding:10px 12px;text-align:center">سبب التأخر</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:30px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;text-align:center">
        ${["مشرف الدور","الوكيل","مدير المدرسة"].map(t=>`<div><div style="font-weight:bold;font-size:13px;margin-bottom:30px">${t}:</div><div style="border-top:1px solid #374151;padding-top:6px;color:#6b7280;font-size:11px">التوقيع</div></div>`).join("")}
      </div>
      <div class="no-print" style="margin-top:20px;text-align:center">
        <button onclick="window.print()" style="background:#991b1b;color:white;border:none;padding:10px 30px;border-radius:8px;font-family:'Cairo';font-size:14px;font-weight:bold;cursor:pointer">🖨 طباعة</button>
      </div>
    </div></body></html>`);
  };

  /* - derived - */
  const filtered = students.filter(s => !search || s.name.includes(search) || (s.nationalId||"").includes(search));
  const counts   = STATUSES.reduce((acc,s) => { acc[s.key] = students.filter(st => getAtt(st.id).status === s.key).length; return acc; }, {});

  const statusBadge = s => ({
    حاضر:       "bg-emerald-100 text-emerald-700 border-emerald-300",
    غائب:       "bg-red-100 text-red-700 border-red-300",
    "تأخر صباحي":"bg-amber-100 text-amber-700 border-amber-300",
    "تأخر حصص": "bg-orange-100 text-orange-700 border-orange-300",
  }[s] || "bg-gray-100 text-gray-500 border-gray-200");

  /* - JSX - */
  return (
    <div className="space-y-4">

      {/* - Header - */}
      <div className="bg-gradient-to-l from-rose-900 to-red-800 p-5 text-white shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black flex items-center gap-2">
              <span className="text-2xl">📋</span> غياب وتأخر الطلاب
            </h2>
            <p className="text-xs opacity-70 mt-1">رصد الغياب والتأخر الصباحي والتأخر عن الحصص</p>
            <div className="flex items-center gap-2 mt-2">
              <input value={className} onChange={e => { setClassName(e.target.value); persist(students, attendance, e.target.value); }}
                className="bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg px-2 py-1 text-sm font-bold focus:outline-none text-white w-36"
                placeholder="اسم الفصل" />
              <span className="text-xs opacity-60">الفصل الدراسي</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="bg-white bg-opacity-20 border border-white border-opacity-30 rounded-xl px-3 py-2 text-sm font-bold focus:outline-none text-white" />
            <button onClick={() => xlsRef.current?.click()}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 border border-white border-opacity-30 rounded-xl px-3 py-2 text-sm font-bold flex items-center gap-1">
              📥 استيراد من نور
            </button>
            <input ref={xlsRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleExcel} />
            <button onClick={printReport}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 border border-white border-opacity-30 rounded-xl px-3 py-2 text-sm font-bold">
              🖨 طباعة
            </button>
            <button onClick={() => setShowAdd(v => !v)}
              className="bg-white text-rose-800 hover:bg-rose-50 rounded-xl px-4 py-2 text-sm font-bold shadow-sm">
              ➕ إضافة طالب
            </button>
            <button onClick={() => {
              if (!window.confirm("⚠️ سيتم مسح جميع بيانات الطلاب وسجلات الغياب بشكل نهائي. هل أنت متأكد؟")) return;
              DB.set(FB_KEY + "-students", []);
              DB.set(FB_KEY + "-" + date, {});
              setStudents([]); setAttendance({});
              alert("✅ تم مسح جميع البيانات");
            }}
              className="bg-red-700 bg-opacity-70 hover:bg-opacity-90 text-white rounded-xl px-3 py-2 text-sm font-bold border border-red-400 border-opacity-50">
              🗑️ مسح البيانات
            </button>
          </div>
        </div>
        {(saving || saved) && (
          <div className={`mt-2 text-xs font-bold ${saved ? "text-emerald-300" : "text-white opacity-60"}`}>
            {saving ? "⏳ جاري الحفظ…" : "✅ تم الحفظ"}
          </div>
        )}
      </div>

      {/* - Stats - */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATUSES.map(s => (
          <div key={s.key} className={`bg-white rounded-2xl p-4 text-center shadow-sm border-b-4 ${
            { emerald:"border-emerald-400", red:"border-red-400", amber:"border-amber-400", orange:"border-orange-400" }[s.color]
          }`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className={`text-3xl font-black ${{ emerald:"text-emerald-600", red:"text-red-600", amber:"text-amber-600", orange:"text-orange-600" }[s.color]}`}>
              {counts[s.key] || 0}
            </div>
            <div className="text-xs font-bold text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* - Excel Hint - */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5 text-xs text-blue-700 flex items-start gap-2">
        <span className="text-base mt-0.5">📌</span>
        <div><span className="font-bold">تنسيق Excel:</span> عمود أ: اسم الطالب | عمود ب: جوال ولي الأمر | عمود ج: رقم الهوية — السطر الأول يُتجاهل تلقائياً</div>
      </div>

      {/* - Add Form - */}
      {showAdd && (
        <div className="bg-white rounded-2xl shadow-md border border-rose-100 p-5">
          <h3 className="font-bold text-gray-700 mb-4 text-sm">➕ إضافة طالب جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="اسم الطالب *"
              className="border-2 border-gray-200 focus:border-rose-400 rounded-xl px-3 py-2 text-sm focus:outline-none" />
            <input value={newId} onChange={e => setNewId(e.target.value)} placeholder="رقم الهوية"
              className="border-2 border-gray-200 focus:border-rose-400 rounded-xl px-3 py-2 text-sm focus:outline-none" />
            <input value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="جوال ولي الأمر (05xxxxxxxx)"
              className="border-2 border-gray-200 focus:border-rose-400 rounded-xl px-3 py-2 text-sm focus:outline-none" />
          </div>
          <div className="flex gap-2">
            <button onClick={addStudent} className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl px-6 py-2 text-sm font-bold">حفظ</button>
            <button onClick={() => setShowAdd(false)} className="bg-gray-100 text-gray-600 rounded-xl px-5 py-2 text-sm font-bold">إلغاء</button>
          </div>
        </div>
      )}

      {/* - Search - */}
      <input value={search} onChange={e => setSearch(e.target.value)}
        placeholder="🔍 بحث باسم الطالب أو رقم الهوية…"
        className="w-full border-2 border-gray-200 focus:border-rose-400 rounded-2xl px-4 py-3 text-sm focus:outline-none" />

      {/* - Table - */}
      {students.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="text-5xl mb-3">👨‍🎓</div>
          <p className="font-bold text-gray-400 text-sm">لا يوجد طلاب — أضف طالباً أو استورد ملف Excel</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">

          {/* Desktop */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-l from-rose-900 to-red-800 text-white text-xs">
                  <th className="px-3 py-3 text-center w-10">#</th>
                  <th className="px-3 py-3 text-right min-w-48">الطالب</th>
                  <th className="px-3 py-3 text-center min-w-64">الحالة</th>
                  <th className="px-3 py-3 text-center min-w-64">الحصص المتأخر عنها</th>
                  <th className="px-3 py-3 text-center min-w-40">سبب التأخر</th>
                  <th className="px-3 py-3 text-center w-24">المدار / إبلاغ</th>
                  <th className="px-3 py-3 text-center w-20">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((stu, idx) => {
                  const att = getAtt(stu.id);
                  const isEdit = editId === stu.id;
                  return (
                    <tr key={stu.id} className={`border-b border-gray-50 hover:bg-rose-50/30 transition-colors ${idx%2===0?"bg-white":"bg-gray-50/20"}`}>

                      {/* رقم */}
                      <td className="px-3 py-3 text-center text-gray-400 text-xs font-bold">{idx+1}</td>

                      {/* اسم */}
                      <td className="px-3 py-3">
                        {isEdit ? (
                          <div className="space-y-1">
                            <input value={editData.name} onChange={e=>setEditData(p=>({...p,name:e.target.value}))}
                              className="border border-gray-300 rounded-lg px-2 py-1 text-xs w-full focus:outline-none focus:border-rose-400" placeholder="الاسم" />
                            <input value={editData.nationalId} onChange={e=>setEditData(p=>({...p,nationalId:e.target.value}))}
                              className="border border-gray-300 rounded-lg px-2 py-1 text-xs w-full focus:outline-none focus:border-rose-400" placeholder="رقم الهوية" />
                            <input value={editData.phone} onChange={e=>setEditData(p=>({...p,phone:e.target.value}))}
                              className="border border-gray-300 rounded-lg px-2 py-1 text-xs w-full focus:outline-none focus:border-rose-400" placeholder="الجوال" />
                            <div className="flex gap-1 pt-1">
                              <button onClick={saveEdit} className="bg-rose-600 text-white rounded-lg px-3 py-1 text-xs font-bold">حفظ</button>
                              <button onClick={()=>setEditId(null)} className="bg-gray-100 text-gray-600 rounded-lg px-3 py-1 text-xs">إلغاء</button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="font-bold text-gray-800">{stu.name}</div>
                            {stu.nationalId && <div className="text-xs text-gray-400 mt-0.5">🪪 {stu.nationalId}</div>}
                            {stu.phone      && <div className="text-xs text-gray-400">📞 {stu.phone}</div>}
                          </>
                        )}
                      </td>

                      {/* حالة */}
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap justify-center gap-1">
                          {STATUSES.map(s => (
                            <button key={s.key} onClick={() => setStatus(stu.id, s.key)}
                              className={`px-2 py-1 rounded-lg text-xs font-bold border transition-all ${att.status===s.key ? statusBadge(s.key) + " shadow-sm" : "bg-white text-gray-400 border-gray-200 hover:border-gray-400 hover:text-gray-600"}`}>
                              {s.icon} {s.label}
                            </button>
                          ))}
                        </div>
                      </td>

                      {/* حصص */}
                      <td className="px-3 py-3">
                        <div className="flex justify-center gap-1 flex-wrap">
                          {PERIODS_T.map((p, pi) => {
                            const active   = att.status === "تأخر حصص";
                            const selected = active && (att.periods||[]).includes(pi);
                            return (
                              <button key={pi}
                                onClick={() => active && togglePeriod(stu.id, pi)}
                                title={`الحصة ${p}`}
                                className={`w-8 h-8 rounded-xl text-xs font-bold border transition-all
                                  ${selected  ? "bg-orange-500 text-white border-orange-500 shadow-md scale-110"
                                  : active    ? "bg-white text-gray-600 border-gray-300 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50"
                                              : "bg-gray-100 text-gray-300 border-gray-100 cursor-default"}`}>
                                {pi+1}
                              </button>
                            );
                          })}
                        </div>
                        {att.status === "تأخر حصص" && (att.periods||[]).length > 0 && (
                          <div className="text-center text-xs text-orange-600 font-bold mt-1.5">
                            {(att.periods||[]).sort((a,b)=>a-b).map(p=>PERIODS_T[p]).join(" ، ")}
                          </div>
                        )}
                      </td>

                      {/* سبب التأخر */}
                      <td className="px-3 py-3 text-center">
                        {(att.status === "تأخر صباحي" || att.status === "تأخر حصص") ? (
                          <select
                            value={att.lateReason || "لم يُحدَّد السبب"}
                            onChange={e => setLateReason(stu.id, e.target.value)}
                            className="w-full px-2 py-1.5 rounded-xl border-2 text-xs font-bold focus:outline-none text-center"
                            style={{
                              borderColor: att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#d97706" : "#e5e7eb",
                              background:  att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#fffbeb" : "#f9fafb",
                              color:       att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#92400e" : "#9ca3af",
                              fontFamily:"inherit",
                            }}>
                            {LATE_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                        ) : (
                          <span className="text-gray-200 text-lg">—</span>
                        )}
                      </td>

                      {/* إبلاغ */}
                      <td className="px-3 py-3 text-center">
                        {att.status !== "حاضر" ? (
                          <button onClick={() => openModal(stu)}
                            className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-3 py-1.5 text-xs font-bold shadow-sm mx-auto flex items-center gap-1 whitespace-nowrap">
                            📲 إبلاغ
                          </button>
                        ) : (
                          <span className="text-gray-200 text-lg">—</span>
                        )}
                      </td>

                      {/* حذف/تعديل */}
                      <td className="px-3 py-3">
                        <div className="flex justify-center gap-1">
                          <button onClick={() => startEdit(stu)}
                            className="text-blue-300 hover:text-blue-500 text-sm p-1.5 rounded-lg hover:bg-blue-50 transition-colors" title="تعديل">✏️</button>
                          <button onClick={() => removeStudent(stu.id)}
                            className="text-red-300 hover:text-red-500 text-sm p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="حذف">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y divide-gray-100">
            {filtered.map((stu, idx) => {
              const att = getAtt(stu.id);
              return (
                <div key={stu.id} className="p-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs text-gray-400 ml-1">{idx+1}.</span>
                      <span className="font-bold text-gray-800 text-sm">{stu.name}</span>
                      {stu.nationalId && <div className="text-xs text-gray-400 mt-0.5">🪪 {stu.nationalId}</div>}
                      {stu.phone      && <div className="text-xs text-gray-400">📞 {stu.phone}</div>}
                    </div>
                    <div className="flex gap-1.5 flex-shrink-0">
                      {att.status !== "حاضر" && (
                        <button onClick={() => openModal(stu)}
                          className="bg-teal-600 text-white rounded-xl px-2.5 py-1.5 text-xs font-bold">📲</button>
                      )}
                      <button onClick={() => startEdit(stu)} className="bg-blue-50 text-blue-500 rounded-xl px-2 py-1.5 text-xs">✏️</button>
                      <button onClick={() => removeStudent(stu.id)} className="bg-red-50 text-red-400 rounded-xl px-2 py-1.5 text-xs">🗑️</button>
                    </div>
                  </div>
                  {/* Edit */}
                  {editId === stu.id && (
                    <div className="bg-gray-50 rounded-xl p-3 space-y-2">
                      <input value={editData.name} onChange={e=>setEditData(p=>({...p,name:e.target.value}))}
                        className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs w-full focus:outline-none" placeholder="الاسم" />
                      <input value={editData.nationalId} onChange={e=>setEditData(p=>({...p,nationalId:e.target.value}))}
                        className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs w-full focus:outline-none" placeholder="رقم الهوية" />
                      <input value={editData.phone} onChange={e=>setEditData(p=>({...p,phone:e.target.value}))}
                        className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs w-full focus:outline-none" placeholder="الجوال" />
                      <div className="flex gap-2">
                        <button onClick={saveEdit} className="bg-rose-600 text-white rounded-lg px-4 py-1.5 text-xs font-bold">حفظ</button>
                        <button onClick={()=>setEditId(null)} className="bg-gray-200 text-gray-600 rounded-lg px-4 py-1.5 text-xs">إلغاء</button>
                      </div>
                    </div>
                  )}
                  {/* Status */}
                  <div className="flex flex-wrap gap-1.5">
                    {STATUSES.map(s => (
                      <button key={s.key} onClick={() => setStatus(stu.id, s.key)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${att.status===s.key ? statusBadge(s.key) : "bg-white text-gray-400 border-gray-200"}`}>
                        {s.icon} {s.label}
                      </button>
                    ))}
                  </div>
                  {/* Periods */}
                  {att.status === "تأخر حصص" && (
                    <div>
                      <div className="text-xs text-gray-500 font-bold mb-1.5">اختر الحصص المتأخر عنها:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {PERIODS_T.map((p, pi) => (
                          <button key={pi} onClick={() => togglePeriod(stu.id, pi)}
                            className={`w-10 h-10 rounded-xl text-xs font-bold border transition-all ${(att.periods||[]).includes(pi) ? "bg-orange-500 text-white border-orange-500 shadow-md" : "bg-white text-gray-600 border-gray-300 hover:border-orange-400"}`}>
                            {pi+1}
                          </button>
                        ))}
                      </div>
                      {(att.periods||[]).length > 0 && (
                        <div className="text-xs text-orange-600 font-bold mt-1.5">
                          {(att.periods||[]).sort((a,b)=>a-b).map(p=>PERIODS_T[p]).join(" ، ")}
                        </div>
                      )}
                    </div>
                  )}
                  {/* سبب التأخر */}
                  {(att.status === "تأخر صباحي" || att.status === "تأخر حصص") && (
                    <div>
                      <div className="text-xs text-amber-700 font-bold mb-1.5">🕐 سبب التأخر:</div>
                      <select
                        value={att.lateReason || "لم يُحدَّد السبب"}
                        onChange={e => setLateReason(stu.id, e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border-2 text-xs font-bold focus:outline-none"
                        style={{
                          borderColor: att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#d97706" : "#e5e7eb",
                          background:  att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#fffbeb" : "#f9fafb",
                          color:       att.lateReason && att.lateReason !== "لم يُحدَّد السبب" ? "#92400e" : "#9ca3af",
                          fontFamily:"inherit",
                        }}>
                        {LATE_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* - Madar Modal - */}
      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="bg-gradient-to-l from-teal-800 to-teal-600 rounded-t-2xl p-5 text-white">
              <h3 className="font-black text-lg flex items-center gap-2">📲 إبلاغ ولي الأمر</h3>
              <p className="text-sm opacity-80 mt-1 font-bold">{modal.stu.name}</p>
              {modal.stu.phone && <p className="text-xs opacity-60 mt-0.5">{modal.stu.phone}</p>}
            </div>
            <div className="p-5 space-y-4">
              {/* رسالة */}
              <div>
                <div className="text-xs font-bold text-gray-500 mb-2">✉️ نص الرسالة المقترح:</div>
                <div dir="rtl" className="bg-gray-50 border-2 border-gray-100 rounded-xl p-3.5 text-sm text-gray-700 leading-relaxed whitespace-pre-line font-medium">
                  {modal.msg}
                </div>
              </div>
              {/* أزرار */}
              <div className="space-y-2">
                <button onClick={copyMsg}
                  className={`w-full py-3 rounded-xl text-sm font-bold transition-all shadow-sm ${copied ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}>
                  {copied ? "✅ تم نسخ الرسالة!" : "📋 نسخ الرسالة"}
                </button>
                <a href={MADAR_URL} target="_blank" rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl text-sm font-bold bg-teal-600 hover:bg-teal-700 text-white text-center block shadow-md transition-colors">
                  🌐 فتح المدار التقني وإرسال الرسالة
                </a>
                {modal.stu.phone && (
                  <a href={`https://wa.me/966${modal.stu.phone.replace(/^0/,"")}?text=${encodeURIComponent(modal.msg)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl text-sm font-bold bg-green-500 hover:bg-green-600 text-white text-center block shadow-md transition-colors">
                    💬 إرسال عبر واتساب
                  </a>
                )}
              </div>
              <p className="text-xs text-gray-400 text-center">انسخ الرسالة أولاً ثم افتح المدار وأرسلها</p>
            </div>
            <div className="px-5 pb-5">
              <button onClick={() => setModal(null)} className="w-full py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100">إغلاق</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}


const SC_CMQ = ["يمتلك قدرات جيدة ويحتاج إلى تركيز أكبر داخل الحصة", "يواجه صعوبة في المهارات الأساسية للمادة", "لا يُحضر الواجبات والأدوات بانتظام", "كثير الانشغال بالحديث الجانبي", "تأخره وغيابه يؤثران على تحصيله", "تحسّن ملحوظ مقارنة بالفترة السابقة", "متعاون ومشارك بفاعلية"];

const scEsc = t => String(t || "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

const scCmHTML = cms => cms.map(c => `<div class="cm"><div class="cmh"><b>💬 أ. ${scEsc(c.teacher)}</b>${c.subject ? `<i>${scEsc(c.subject)}</i>` : ""}</div>${c.text ? `<div class="cmt">${scEsc(c.text)}</div>` : ""}${c.ac.length ? `<div class="acs">${c.ac.map(k => SC_ACM[k] ? `<span style="background:${SC_ACM[k][3]};color:${SC_ACM[k][2]}">${SC_ACM[k][0]} ${SC_ACM[k][1]}</span>` : "").join("")}</div>` : ""}</div>`).join("");

const scFmtD = (iso, cal) => { if (!iso) return ""; const d = maDate(iso); return cal === "g" ? maGreg(d) : maHijri(d); };

function StudentClassifyPage({ mode = "admin", onBack, viewOnly = false }) {
  const isT = mode === "teacher";
  const [tab, setTab] = useState(isT ? "cls" : "sum");
  const [pm, setPm] = useState("term"); const [pDate, setPDate] = useState(maKey(new Date())); const [spf, setSpf] = useState("all");
  const [counts, setCounts] = useState([6, 4, 4]);
  const [rosters, setRosters] = useState({});
  const [data, setData] = useState({});             // ck -> {tk: rec}
  const [me, setMe] = useState(null);
  const [nidIn, setNidIn] = useState(""); const [loginErr, setLoginErr] = useState("");
  const [ck, setCk] = useState(null);
  const [draft, setDraft] = useState({});           // sid -> {a,b,t}
  const [subject, setSubject] = useState("");
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [flt, setFlt] = useState({ d: "any", i: -1, ck: "" });
  const [openCk, setOpenCk] = useState(null);
  const [imp, setImp] = useState(null);
  const [per, setPer] = useState({ from: "", to: "", cal: "h", principal: `${SP.principalShort}` });
  const [perEd, setPerEd] = useState(null);
  const fileRef = useRef(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const classes = maClasses(counts);
  const periodTxt = per.from && per.to ? `من ${scFmtD(per.from, per.cal)} إلى ${scFmtD(per.to, per.cal)}` : per.from ? `من ${scFmtD(per.from, per.cal)}` : "";
  const savePer = async () => { const v = { ...perEd, principal: (perEd.principal || "").trim() || `${SP.principalShort}` }; if (v.from && v.to && v.to < v.from) { alert("تاريخ النهاية قبل تاريخ البداية"); return; } setBusy(true); const ok = await maPut(SC_META, v); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ"); return; } setPer(v); setPerEd(null); toast("✅ تم حفظ فترة التصنيف"); };
  const studentsOf = k => maArr(rosters[k] && rosters[k].students).filter(x => x && x.id && x.name);
  const tKey = isT ? (me ? me.hash.slice(0, 16) : "") : "admin";
  const tName = isT ? (me ? me.name : "") : "الإدارة";
  const sIdx = SC_SUBJECTS.indexOf(subject);
  const pk = pm === "day" ? pDate : pm === "week" ? wkStart(pDate) : "";
  const pSuf = pm === "term" ? "" : `__${pm === "day" ? "d" : "w"}${pk}`;
  const recKey0 = isT ? (tKey && sIdx >= 0 ? `${tKey}_${sIdx}` : "") : (sIdx >= 0 ? `admin_${sIdx}` : "admin");
  const recKey = recKey0 ? recKey0 + pSuf : "";

  const loadAll = async () => {
    const [meta, ros, sc, pm] = await Promise.all([maGet(MA_META), maGet(MA_ROSTER), maGet(SC_NODE), maGet(SC_META)]);
    if (pm && typeof pm === "object") setPer(p => ({ ...p, ...pm, principal: pm.principal || `${SP.principalShort}` }));
    if (meta && Array.isArray(meta.counts)) setCounts(meta.counts.map(n => +n || 0));
    setRosters(ros && typeof ros === "object" ? ros : {});
    const d = {}; if (sc && typeof sc === "object") Object.entries(sc).forEach(([k, v]) => { d[k] = {}; if (v && typeof v === "object") Object.entries(v).forEach(([tk, r]) => { if (r && typeof r === "object") d[k][tk] = { ...r, items: r.items && typeof r.items === "object" ? r.items : {} }; }); });
    setData(d);
  };
  useEffect(() => {
    (async () => {
      await loadAll();
      try { const m = JSON.parse(localStorage.getItem("sc-me") || "null"); if (m && m.day === maKey(new Date()) && m.name) setMe(m); } catch {}
      setLoading(false);
    })();
  }, []);
  // عند اختيار فصل: تحميل تصنيف المعلم نفسه لهذا الفصل
  useEffect(() => {
    if (!ck || !recKey) { setDraft({}); setDirty(false); return; }
    const r = data[ck] && data[ck][recKey];
    setDraft(r ? JSON.parse(JSON.stringify(r.items || {})) : {}); setDirty(false);
  }, [ck, recKey]);
  const isMine = (k) => !!(data[k] && Object.keys(data[k]).some(x => isT ? x.startsWith(tKey + "_") : x.startsWith("admin")));
  const changeSubject = (v) => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة، هل تريد تركها؟")) return; setSubject(v); };
  const [cmOpen, setCmOpen] = useState({});
  const setCm = (sid, txt) => { setDraft(p => ({ ...p, [sid]: { ...(p[sid] || {}), cm: txt } })); setDirty(true); };
  const addCm = (sid, t) => { setDraft(p => { const cur = p[sid] || {}; const o = String(cur.cm || "").trim(); return { ...p, [sid]: { ...cur, cm: o ? (o.includes(t) ? o : o.replace(/[.،]$/, "") + "، و" + t) : t } }; }); setDirty(true); };
  const togAc = (sid, k) => { setDraft(p => { const cur = p[sid] || {}; const a = maArr(cur.ac); return { ...p, [sid]: { ...cur, ac: a.includes(k) ? a.filter(x => x !== k) : [...a, k] } }; }); setDirty(true); };
  const setNote = (sid, dk, txt) => { setDraft(p => ({ ...p, [sid]: { ...(p[sid] || {}), [SC_NK[dk]]: txt } })); setDirty(true); };

  const login = async () => {
    const n = licNormId(nidIn);
    if (n.length !== 10) { setLoginErr("أدخل رقم السجل المدني كاملاً (١٠ أرقام)"); return; }
    setBusy(true); setLoginErr("");
    const h = await licHash(n); const lic = await maGet(LIC_NODE);
    const r = lic && typeof lic === "object" ? Object.values(lic).find(x => x && x.idHash === h) : null;
    setBusy(false);
    if (!r) { setLoginErr("رقم السجل المدني غير مسجّل — يرجى مراجعة الإدارة"); return; }
    const m = { name: r.name, hash: h, day: maKey(new Date()) }; setMe(m); setNidIn("");
    try { localStorage.setItem("sc-me", JSON.stringify(m)); } catch {}
  };
  const setVal = (sid, dk, i) => { setDraft(p => { const cur = p[sid] || {}; const n = { ...cur, [dk]: cur[dk] === i ? undefined : i }; return { ...p, [sid]: n }; }); setDirty(true); };
  const setAll = (dk, i) => { const st = studentsOf(ck); setDraft(p => { const o = { ...p }; st.forEach(s => { o[s.id] = { ...(o[s.id] || {}), [dk]: i }; }); return o; }); setDirty(true); };
  const save = async () => {
    const st = studentsOf(ck);
    const items = {}; st.forEach(s => { const v = draft[s.id]; if (v) { const o = {}; ["a", "b", "t"].forEach(k => { if (v[k] != null) o[k] = v[k]; const nt = String(v[SC_NK[k]] || "").trim(); if (nt) o[SC_NK[k]] = nt.slice(0, 300); }); const cm = String(v.cm || "").trim(); if (cm) o.cm = cm.slice(0, 800); const ac = maArr(v.ac).filter(k => SC_ACM[k]); if (ac.length) o.ac = ac; if (Object.keys(o).length) items[s.id] = o; } });
    if (!recKey) { alert("اختر المادة أولاً"); return; }
    setBusy(true);
    const rec = { teacher: tName, subject: subject, at: Date.now(), items, pm, pk };
    const ok = await maPut(`${SC_NODE}/${ck}/${recKey}`, rec);
    setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; }
    setData(p => ({ ...p, [ck]: { ...(p[ck] || {}), [recKey]: rec } })); setDirty(false);
    toast(`✅ تم حفظ تصنيف ${maClassName(ck)}${subject ? " — " + subject : ""} (${maAr(Object.keys(items).length)} طالب)`);
  };

  // ── استيراد كشوف الفصول (نفس كشوف التحضير)
  const onFiles = async (e) => {
    const files = [...(e.target.files || [])]; e.target.value = ""; if (!files.length) return;
    setBusy(true); const out = await ptReadRosters(files);
    setBusy(false); setImp(out);
  };
  const doImport = async () => {
    if (imp.some(x => x.names.length && !x.ck)) { alert("حدّد الفصل لكل ملف"); return; }
    setBusy(true);
    // سجل موحّد: يُحفظ معرّف الطالب (وغيابه وتأخره) حتى لو انتقل لفصل آخر
    const plan = await rosPlan(rosters, rosItems(imp)); const { done } = await rosApply(rosters, plan, trWho() || "الإدارة"); setRosters(p => ({ ...p, ...done }));
    setBusy(false); setImp(null); toast("📌 تم تثبيت الفصول — " + rosSum(plan.rep));
  };

  // ── الخلاصة
  const spPass = r => { if (spf === "all") return true; if (spf === "term") return !r.pm || r.pm === "term"; if (spf === "week") return r.pm === "week" && r.pk === wkStart(maKey(new Date())); if (spf === "today") return r.pm === "day" && r.pk === maKey(new Date()); if (spf === "lastweek") { const d = new Date(); d.setDate(d.getDate() - 7); return (r.pm === "week" && r.pk === wkStart(maKey(d))); } return true; };
  const sumOf = (k, sid) => { const recs = Object.values(data[k] || {}).filter(spPass); const o = { n: 0, by: [] }; SC_DIMS.forEach(d => { const vals = recs.map(r => r.items && r.items[sid] ? r.items[sid][d.k] : undefined).filter(v => v != null).map(Number); o[d.k] = scSummary(vals); }); o.notes = []; o.cms = []; recs.forEach(r => { const it = r.items && r.items[sid]; if (it) { o.n++; o.by.push(r); if (it.cm || maArr(it.ac).length) o.cms.push({ text: String(it.cm || ""), ac: maArr(it.ac), teacher: r.teacher || "", subject: r.subject || "", at: r.at }); SC_DIMS.forEach(d => { const t = it[SC_NK[d.k]]; if (t) o.notes.push({ dk: d.k, text: String(t), by: r.subject || r.teacher }); }); } }); return o; };
  const cmJSX = (r) => r.sum.cms.length ? <div className="sc-cms">{r.sum.cms.map((c, i) => <div key={i} className="sc-cmc"><div className="sc-cmc-h"><span className="av">{String(c.teacher || "؟").trim().charAt(0)}</span><b>أ. {c.teacher}</b>{c.subject && <em>{c.subject}</em>}{c.at && <small>{maHijri(new Date(c.at))}</small>}</div>{c.text && <p>«{c.text}»</p>}{c.ac.length > 0 && <div className="sc-cmc-ac">{c.ac.map(k => SC_ACM[k] ? <span key={k} style={{ background: SC_ACM[k][3], color: SC_ACM[k][2] }}>{SC_ACM[k][0]} {SC_ACM[k][1]}</span> : null)}</div>}</div>)}</div> : null;
  const notesJSX = (r) => (r.sum.notes.length || r.sum.cms.length) ? <div className="mt-1">{r.sum.notes.map((n, i) => <div key={i} className="sc-nt">{SC_DIMS.find(d => d.k === n.dk).ic} {n.text} <span style={{ color: "#94a3b8" }}>— {n.by}</span></div>)}{cmJSX(r)}</div> : null;
  const notesHTML = (r) => r.sum.notes.map(n => `<div class="nt">${SC_DIMS.find(d => d.k === n.dk).ic} ${String(n.text).replace(/</g, "&lt;")} <i>(${n.by})</i></div>`).join("") + scCmHTML(r.sum.cms);
  const allRows = classes.flatMap(c => studentsOf(c.ck).map(s => ({ ...s, ck: c.ck, lv: c.lv, sum: sumOf(c.ck, s.id) })));
  const isFlag = (r) => (r.sum.a != null && r.sum.a >= 2) || (r.sum.b != null && r.sum.b >= 2) || (r.sum.t != null && r.sum.t >= 1);
  const badge = (dk, i) => { const D = SC_DIMS.find(d => d.k === dk) || {}; const T = <small style={{ fontWeight: 800, opacity: .75, marginInlineEnd: 4 }}>{D.ic} {dk === "a" ? "دراسياً" : D.t}:</small>; if (i == null) return <span className="sc-badge" title={D.t + ": لم يُصنَّف بعد"} style={{ background: "#f1f5f9", color: "#94a3b8" }}>{T}لم يُصنَّف</span>; const [l, c, bg] = scLv(dk, i); return <span className="sc-badge" title={D.t + ": " + l} style={{ background: bg, color: c }}>{T}{l}</span>; };

  // ── الطباعة
  const header = (title) => hdr(title) + (periodTxt ? `<div class="per">🗓️ فترة التصنيف: ${periodTxt}</div>` : "");
  const sigP = () => `<div>مدير المدرسة<br><b class="pn">${per.principal || `${SP.principalShort}`}</b><span>............</span></div>`;
  const hdr = (title) => `<div class="hd"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم<br>${SP.region}<br><b>${SP.name}</b></div><div class="c">${typeof SCHOOL_LOGO !== "undefined" ? `<img src="${SCHOOL_LOGO}" class="lg">` : ""}</div><div class="l">${maDay(new Date())}<br>${maHijri(new Date())}<br>${maGreg(new Date())}</div></div><div class="tt"><span>${title}</span></div>`;
  const pb = (dk, i) => { if (i == null) return `<span class="b" style="background:#f1f5f9;color:#94a3b8">—</span>`; const [l, c, bg] = scLv(dk, i); return `<span class="b" style="background:${bg};color:${c}">${l}</span>`; };
  const css = `@page{size:A4;margin:9mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#0f172a}
.pg{page-break-after:always;border:2px solid #0f766e;border-radius:16px;padding:14px 16px;position:relative}.pg:last-child{page-break-after:auto}
.pg::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;border-radius:14px 14px 0 0;background:linear-gradient(90deg,#0f766e,#14b8a6,#d4a017)}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:12px;line-height:1.85;padding:8px 0 10px;border-bottom:2px solid #e2e8f0}.hd .l{text-align:left}.lg{width:66px;height:66px}
.tt{text-align:center;margin:10px 0}.tt span{display:inline-block;background:linear-gradient(135deg,#0f766e,#115e59);color:#fff;font-weight:900;font-size:16px;padding:8px 24px;border-radius:999px}
table{width:100%;border-collapse:collapse;font-size:11.5px}th{background:#0f766e;color:#fff;padding:6px;font-weight:900}td{border-bottom:1px solid #cbd5e1;padding:5px 6px;text-align:center}tr:nth-child(even) td{background:#f8fafc}.nm{text-align:right;font-weight:800}
.ntc{text-align:right;max-width:220px}.nt{font-size:9.5px;font-weight:700;color:#334155;line-height:1.5}.nt i{color:#94a3b8;font-style:normal}
.b{display:inline-block;padding:2px 9px;border-radius:999px;font-weight:900;font-size:10.5px;white-space:nowrap}
.lg2{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;font-size:10.5px;margin:6px 0 10px}
.sg{display:flex;justify-content:space-around;margin-top:22px;font-weight:800;font-size:12.5px;text-align:center}.sg span{display:block;margin-top:14px;color:#94a3b8}.sg .pn{display:block;margin-top:4px;color:#0f766e;font-size:13.5px}
.per{text-align:center;font-weight:900;font-size:12px;color:#6d28d9;margin:-4px 0 8px}
.inf{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 10px}.inf div{border:1.5px solid #e2e8f0;border-radius:12px;padding:6px 10px;font-size:11px;color:#64748b;font-weight:700}.inf b{display:block;color:#0f172a;font-size:13px;font-weight:900}
.st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}.st>div{border-radius:12px;padding:7px 9px;border:1.5px solid #e2e8f0}.st h4{margin:0 0 5px;font-size:11.5px;font-weight:900}.st .r{display:flex;gap:4px;flex-wrap:wrap}
.by{font-size:9.5px;color:#475569;font-weight:700;line-height:1.5}
.cm{margin-top:4px;background:#faf5ff;border:1px solid #e9d5ff;border-right:3px solid #7c3aed;border-radius:8px;padding:4px 7px;text-align:right}.cmh{font-size:9.5px;color:#4c1d95}.cmh i{font-style:normal;background:#ede9fe;color:#6d28d9;border-radius:99px;padding:0 6px;margin-right:4px;font-weight:900}.cmt{font-size:10px;font-weight:700;color:#1e293b;line-height:1.6}
.acs{display:flex;gap:3px;flex-wrap:wrap;margin-top:2px}.acs span{border-radius:99px;padding:0 6px;font-size:8.8px;font-weight:900}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}.card{border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 10px;break-inside:avoid;background:#fff}.card h5{margin:0;font-size:12.5px;font-weight:900}.card .bs{display:flex;gap:4px;flex-wrap:wrap;margin:5px 0}
.cls-h{margin:10px 0 6px;font-weight:900;font-size:13px;color:#0f766e;border-bottom:2px solid #ccfbf1;padding-bottom:3px}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:4px 0 10px}.kp div{border-radius:12px;padding:6px 8px;text-align:center;font-size:10.5px;font-weight:800;border:1.5px solid #e2e8f0}.kp b{display:block;font-size:17px;font-weight:900}`;
  const open = (body, title) => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>${body}<script>setTimeout(()=>print(),800)</script></body></html>`);
  const legend = () => `<div class="lg2">${SC_DIMS.map(d => `<b>${d.t}:</b>${d.lv.map((l, i) => pb(d.k, i)).join("")}`).join(" &nbsp; ")}</div>`;
  const classTable = (k) => { const rows = allRows.filter(r => r.ck === k); return `<table><thead><tr><th style="width:32px">م</th><th>اسم الطالب</th><th>📚 المستوى الدراسي</th><th>🤝 السلوك</th><th>🕒 الحضور</th><th>📝 الملاحظات</th><th>👤 المصنِّفون</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="nm">${r.name}</td><td>${pb("a", r.sum.a)}</td><td>${pb("b", r.sum.b)}</td><td>${pb("t", r.sum.t)}</td><td class="ntc">${notesHTML(r)}</td><td class="by">${r.sum.by.map(x => x.teacher + (x.subject ? " – " + x.subject : "")).join("<br>") || "—"}</td></tr>`).join("")}</tbody></table>`; };
  const printClass = (k) => { const tchs = Object.values(data[k] || {}).map(r => r.teacher + (r.subject ? ` (${r.subject})` : "")).join("، "); open(`<section class="pg">${header(`تصنيف طلاب ${maClassName(k)}`)}${legend()}${classTable(k)}<div style="font-size:11px;margin-top:8px;color:#475569"><b>المعلمون المصنِّفون:</b> ${tchs || "—"}</div><div class="sg"><div>رائد الفصل<br><span>............</span></div><div>الموجه الطلابي<br><span>............</span></div>${sigP()}</div></section>`, "تصنيف " + maClassName(k)); };
  const printMine = () => {
    const st = studentsOf(ck); const val = (sid, k) => { const v = draft[sid]; return v && v[k] != null ? v[k] : null; };
    const stats = SC_DIMS.map(d => `<div style="border-color:${d.ac}33;background:${d.soft}"><h4 style="color:${d.ac}">${d.ic} ${d.t}</h4><div class="r">${d.lv.map((l, i) => { const n = st.filter(x => val(x.id, d.k) === i).length; return `<span class="b" style="background:${l[2]};color:${l[1]}">${l[0]}: ${maAr(n)}</span>`; }).join("")}</div></div>`).join("");
    const esc = t => String(t || "").replace(/</g, "&lt;");
    const rows = st.map((x, i) => { const v = draft[x.id] || {}; const nts = SC_DIMS.map(d => v[SC_NK[d.k]] ? `<div class="nt">${d.ic} ${esc(v[SC_NK[d.k]])}</div>` : "").join("") + ((v.cm || maArr(v.ac).length) ? scCmHTML([{ text: String(v.cm || "").trim(), ac: maArr(v.ac), teacher: tName, subject }]) : ""); return `<tr><td>${maAr(i + 1)}</td><td class="nm">${x.name}</td><td>${pb("a", val(x.id, "a"))}</td><td>${pb("b", val(x.id, "b"))}</td><td>${pb("t", val(x.id, "t"))}</td><td class="ntc">${nts}</td></tr>`; }).join("");
    open(`<section class="pg">${header("نموذج تصنيف الطلاب — " + pLabel(pm, pk).replace(/^\S+\s/, ""))}
      <div class="inf"><div>الفصل<b>${maClassName(ck)}</b></div><div>المادة<b>${subject || "—"}</b></div><div>المعلم المصنِّف<b>${isT ? "أ. " : ""}${tName}</b></div><div>عدد الطلاب<b>${maAr(st.length)}</b></div></div>
      <div class="st">${stats}</div>
      <table><thead><tr><th style="width:32px">م</th><th>اسم الطالب</th><th>📚 المستوى الدراسي</th><th>🤝 السلوك</th><th>🕒 الحضور</th><th>📝 الملاحظات</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="sg"><div>معلم المادة<br><b class="pn">${isT ? "أ. " : ""}${tName}</b><span>............</span></div>${sigP()}</div></section>`, "نموذج تصنيف " + maClassName(ck));
  };
  // 🖨 تقرير تعليقات المعلمين وشروح التصنيف — بطاقات مرتبة حسب الفصل
  const printComments = () => {
    const rows = allRows.filter(r => r.sum.cms.length && (!flt.ck || r.ck === flt.ck)); if (!rows.length) { alert("لا توجد تعليقات من المعلمين بعد"); return; }
    const acCount = {}; rows.forEach(r => r.sum.cms.forEach(c => c.ac.forEach(k => { acCount[k] = (acCount[k] || 0) + 1; })));
    const kp = `<div class="kp"><div><b>${maAr(rows.length)}</b>طالباً عليهم تعليقات</div><div><b>${maAr(rows.reduce((a, r) => a + r.sum.cms.length, 0))}</b>تعليقاً من المعلمين</div><div style="background:#dbeafe"><b>${maAr(acCount.p || 0)}</b>📞 تواصل مع ولي الأمر</div><div style="background:#ccfbf1"><b>${maAr(acCount.g || 0)}</b>🧭 تحويل للموجه</div></div>`;
    const byC = classes.filter(c => rows.some(r => r.ck === c.ck)).map(c => `<div class="cls-h">🏫 ${maClassName(c.ck)} — ${maAr(rows.filter(r => r.ck === c.ck).length)} طالب</div><div class="cards">${rows.filter(r => r.ck === c.ck).map(r => `<div class="card"><h5>${scEsc(r.name)}</h5><div class="bs">${SC_DIMS.map(d => pb(d.k, r.sum[d.k]).replace('">', `">${d.ic} `)).join("")}</div>${scCmHTML(r.sum.cms)}</div>`).join("")}</div>`).join("");
    open(`<section class="pg">${header("تعليقات المعلمين وشروح تصنيف الطلاب")}${kp}${legend()}${byC}<div class="sg"><div>الموجه الطلابي<br><span>............</span></div><div>وكيل شؤون الطلاب<br><span>............</span></div>${sigP()}</div></section>`, "تعليقات المعلمين على تصنيف الطلاب");
  };
  const printAll = () => {
    const flagged = allRows.filter(isFlag);
    const sumRows = classes.filter(c => studentsOf(c.ck).length).map(c => { const rows = allRows.filter(r => r.ck === c.ck); const cnt = (dk, i) => rows.filter(r => r.sum[dk] === i).length; return `<tr><td class="nm">${maClassName(c.ck)}</td><td>${maAr(rows.length)}</td><td>${maAr(rows.filter(r => r.sum.n).length)}</td>${SC_DIMS.map(d => d.lv.map((l, i) => `<td style="background:${cnt(d.k, i) ? l[2] : "#fff"};color:${l[1]};font-weight:900">${cnt(d.k, i) ? maAr(cnt(d.k, i)) : "·"}</td>`).join("")).join("")}</tr>`; }).join("");
    const head2 = SC_DIMS.map(d => d.lv.map(l => `<th style="background:${l[1]};font-size:9.5px">${l[0]}</th>`).join("")).join("");
    open(`<section class="pg">${header("خلاصة تصنيف الطلاب — جميع الفصول")}
      <table><thead><tr><th rowspan="2">الفصل</th><th rowspan="2">الطلاب</th><th rowspan="2">المصنَّفون</th>${SC_DIMS.map(d => `<th colspan="${d.lv.length}">${d.ic} ${d.t}</th>`).join("")}</tr><tr>${head2}</tr></thead><tbody>${sumRows}</tbody></table>
      <div class="tt"><span style="font-size:14px;background:linear-gradient(135deg,#dc2626,#991b1b)">الطلاب الذين يحتاجون متابعة (${maAr(flagged.length)})</span></div>
      <table><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>📚 المستوى</th><th>🤝 السلوك</th><th>🕒 الحضور</th><th>📝 الملاحظات</th></tr></thead><tbody>${flagged.map((r, i) => `<tr><td>${maAr(i + 1)}</td><td class="nm">${r.name}</td><td>${maClassName(r.ck)}</td><td>${pb("a", r.sum.a)}</td><td>${pb("b", r.sum.b)}</td><td>${pb("t", r.sum.t)}</td><td class="ntc">${notesHTML(r)}</td></tr>`).join("") || `<tr><td colspan="7">لا يوجد</td></tr>`}</tbody></table>
      <div class="sg"><div>الموجه الطلابي<br><span>............</span></div><div>وكيل شؤون الطلاب<br><span>............</span></div>${sigP()}</div></section>
      ${classes.filter(c => studentsOf(c.ck).length).map(c => `<section class="pg">${header(`تصنيف طلاب ${maClassName(c.ck)}`)}${legend()}${classTable(c.ck)}<div class="sg"><div>رائد الفصل<br><span>............</span></div>${sigP()}</div></section>`).join("")}`, "خلاصة تصنيف الطلاب");
  };

  if (loading) return <div className="ma p-10 text-center font-bold text-gray-400">جاري التحميل…</div>;

  // شاشة دخول المعلم
  if (isT && !me) return (
    <div className="ma px-3 py-6" dir="rtl" style={{ minHeight: "100vh", background: "radial-gradient(900px 400px at 90% -10%,rgba(167,139,250,.35),transparent 60%),linear-gradient(160deg,#1e1b4b,#3730a3 50%,#6d28d9)" }}>
      <style>{MA_CSS + scCSS}</style>
      <div style={{ maxWidth: 460, margin: "0 auto" }}>
        <div style={{ textAlign: "center", color: "#fff", marginBottom: 16 }}>
          <img src={SCHOOL_LOGO} alt="" style={{ width: 84, height: 84, borderRadius: "50%", background: "#fff", padding: 4, boxShadow: "0 0 0 3px #fbbf24", margin: "0 auto" }} />
          <div style={{ fontSize: 20, fontWeight: 900, marginTop: 8 }}>{SP.name}</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: "#fde68a" }}>🏷️ تصنيف الطلاب</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .85 }}>المستوى الدراسي • السلوك • الحضور</div>
        </div>
        <div className="ma-card" style={{ padding: 24, textAlign: "center" }}>
          <div style={{ fontSize: 44 }}>🔐</div>
          <div style={{ fontSize: 18, fontWeight: 900, margin: "4px 0" }}>دخول المعلم</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#64748b", marginBottom: 14 }}>أدخل رقم سجلك المدني</div>
          <input className="ma-inp" inputMode="numeric" maxLength={10} value={nidIn} onChange={e => { setNidIn(licNormId(e.target.value).slice(0, 10)); setLoginErr(""); }} onKeyDown={e => e.key === "Enter" && login()} placeholder="رقم السجل المدني (١٠ أرقام)" style={{ textAlign: "center", fontSize: 20, letterSpacing: 3, height: 52 }} />
          {loginErr && <div style={{ color: "#b91c1c", fontWeight: 800, fontSize: 13, marginTop: 10 }}>{loginErr}</div>}
          <button className="ma-btn" onClick={login} disabled={busy} style={{ marginTop: 16, padding: "12px", fontSize: 15, width: "100%", justifyContent: "center", background: "linear-gradient(135deg,#7c3aed,#4c1d95)", color: "#fff", border: "none" }}>{busy ? "⏳ جاري التحقق…" : "دخول ←"}</button>
          {onBack && <button className="ma-btn" style={{ marginTop: 10 }} onClick={onBack}>← الرئيسية</button>}
        </div>
      </div>
    </div>
  );

  const cur = ck ? studentsOf(ck) : [];
  const doneN = cur.filter(s => draft[s.id] && ["a", "b", "t"].every(k => draft[s.id][k] != null)).length;
  const portal = window.location.origin + window.location.pathname + "#classify";
  const flagged = allRows.filter(isFlag);
  const filtered = allRows.filter(r => (!flt.ck || r.ck === flt.ck) && (flt.d === "any" ? isFlag(r) : flt.i < 0 ? r.sum[flt.d] != null : r.sum[flt.d] === flt.i));

  return (
    <div className="ma px-3 md:px-6 py-4" dir="rtl" style={isT ? { minHeight: "100vh", background: "linear-gradient(160deg,#f5f3ff,#f8fafc)" } : undefined}>
      <style>{MA_CSS + scCSS}</style>

      {!isT && !viewOnly && (
        <div className="ma-card mb-3" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", background: "linear-gradient(90deg,#f5f3ff,#fff)", borderColor: "#c4b5fd" }}>
          <span style={{ fontWeight: 900, fontSize: 13.5, color: "#5b21b6" }}>🔗 رابط التصنيف للمعلمين (الدخول بالسجل المدني):</span>
          <span dir="ltr" style={{ flex: "1 1 220px", minWidth: 0, background: "#fff", border: "1px solid #ddd6fe", borderRadius: 10, padding: "6px 10px", fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", userSelect: "all" }}>{portal}</span>
          <button className="ma-btn" style={{ padding: "6px 12px" }} onClick={() => { try { navigator.clipboard.writeText(portal); toast("✅ تم نسخ الرابط"); } catch {} }}>📋 نسخ</button>
          <a className="ma-btn" style={{ padding: "6px 12px", background: "linear-gradient(135deg,#7c3aed,#4c1d95)", color: "#fff", border: "none" }} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent("🏷️ نأمل تصنيف طلاب فصولكم (المستوى الدراسي • السلوك • الحضور) عبر الرابط التالي — الدخول برقم السجل المدني:\n" + portal)}`}>💬 إرسال للمعلمين</a>
        </div>
      )}

      {/* الرأس */}
      <div className="ma-card mb-4" style={{ overflow: "hidden" }}>
        <div style={{ color: "#fff", padding: "20px 24px", background: "radial-gradient(700px 260px at 90% -20%,rgba(196,181,253,.45),transparent 60%),linear-gradient(135deg,#1e1b4b,#3730a3 55%,#6d28d9)" }}>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <img src={SCHOOL_LOGO} alt="" style={{ width: 56, height: 56, borderRadius: "50%", background: "#fff", padding: 3, boxShadow: "0 0 0 3px #fbbf24" }} />
              <div><div style={{ fontSize: 22, fontWeight: 900 }}>🏷️ تصنيف الطلاب</div><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .85 }}>المستوى الدراسي • السلوك • الحضور</div></div>
            </div>
            <div style={{ textAlign: "left", fontSize: 12.5, fontWeight: 800 }}>
              {isT ? <>👤 أ. {me.name} <button onClick={() => { setMe(null); setCk(null); try { localStorage.removeItem("sc-me"); } catch {} }} style={{ marginRight: 6, background: "rgba(255,255,255,.18)", color: "#fff", border: "1px solid rgba(255,255,255,.35)", borderRadius: 999, padding: "1px 10px", fontFamily: "inherit", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>خروج</button></> : <>👥 {maAr(allRows.length)} طالب • مصنَّف {maAr(allRows.filter(r => r.sum.n).length)}</>}
              <div style={{ opacity: .8 }}>{maDay(new Date())} • {maHijri(new Date())}</div>
            </div>
          </div>
        </div>
        {!isT && <div className="p-3"><div className="ma-tabs">{(viewOnly ? [["sum", "📊 الخلاصة"]] : [["sum", "📊 الخلاصة"], ["cls", "🏷️ التصنيف"], ["rost", "👥 الفصول"]]).map(([k, l]) => <button key={k} className={`ma-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div></div>}
      </div>

      {/* ═══ التصنيف ═══ */}
      {tab === "cls" && (
        <div className="grid gap-4">
          <div className="ma-card" style={{ overflow: "hidden" }}>
            <div className="sc-pick-h">🚪 اختر الفصل <small>اضغط على الفصل لبدء التصنيف</small></div>
            <div className="sc-stages">
              {MA_LV.map((L, li) => { if (!(counts[li] > 0)) return null; const cl = classes.filter(c => c.lv === li); const tot = cl.reduce((a, c) => a + studentsOf(c.ck).length, 0); const dn = cl.filter(c => isMine(c.ck)).length; return (
                <div key={li} className="sc-stage" style={{ "--c": L.c, "--soft": L.soft }}>
                  <div className="sc-stage-h"><div className="sc-stage-n">{maAr(li + 1)}</div><div style={{ minWidth: 0 }}><b>الصف {L.n}</b><small>{maAr(cl.length)} فصول • {maAr(tot)} طالب</small></div><div className="sc-stage-p">✓ {maAr(dn)} / {maAr(cl.length)}</div></div>
                  <div className="sc-tiles">
                    {cl.map(c => { const n = studentsOf(c.ck).length; const mine = isMine(c.ck); const on = ck === c.ck; return (
                      <button key={c.ck} type="button" className={`sc-tile ${on ? "on" : ""} ${n ? "" : "empty"}`} onClick={() => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة، هل تريد تركها؟")) return; setCk(c.ck); }}>
                        <span className="sc-tile-sec">{maAr(c.sec)}</span>
                        <span className="sc-tile-t">{L.s} / {maAr(c.sec)}</span>
                        <span className="sc-tile-c">👥 {maAr(n)} طالب</span>
                        <span className={`sc-tile-st ${mine ? "ok" : ""}`}>{mine ? "✓ صُنِّف" : n ? "لم يُصنَّف" : "لا يوجد طلاب"}</span>
                      </button>); })}
                  </div>
                </div>); })}
            </div>
          </div>

          {ck && (
            <div className="ma-card" style={{ overflow: "hidden" }}>
              <div className="p-4" style={{ borderBottom: "1px solid #eef2f6", background: "#faf5ff" }}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div><div style={{ fontSize: 12, fontWeight: 900, color: "#7c3aed" }}>🏷️ نموذج تصنيف الطلاب</div><div style={{ fontSize: 19, fontWeight: 900 }}>الصف {maClassName(ck)} <small style={{ fontSize: 12.5, color: "#7c3aed" }}>— أكملت {maAr(doneN)} من {maAr(cur.length)}</small></div></div>
                  <select className="ma-inp" style={{ maxWidth: 240, borderColor: !subject && isT ? "#f59e0b" : undefined, fontWeight: 800 }} value={subject} onChange={e => changeSubject(e.target.value)}>
                    <option value="">{isT ? "📚 اختر المادة…" : "📚 المادة (اختياري)"}</option>
                    {SC_SUBJECTS.map((x, i) => <option key={x} value={x}>{x}{data[ck] && data[ck][(isT ? tKey : "admin") + "_" + i + pSuf] ? " ✓" : ""}</option>)}
                  </select>
                </div>
                <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 16, background: "#fff", border: "1px dashed #c4b5fd" }}><div style={{ fontSize: 12, fontWeight: 900, color: "#6d28d9", marginBottom: 6 }}>⏱️ نوع التصنيف: عام للفصل الدراسي، أو ملاحظة يومية، أو أسبوعية</div><PeriodPicker pm={pm} setPm={v => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة، هل تريد تركها؟")) return; setPm(v); }} dateK={pDate} setDateK={v => { if (dirty && !window.confirm("لديك تغييرات غير محفوظة، هل تريد تركها؟")) return; setPDate(v); }} /></div>
                <div className="sc-info">
                  <span>⏱️ <b>{pLabel(pm, pk)}</b></span>
                  <span>👤 المعلم المصنِّف: <b>{isT ? "أ. " + tName : tName}</b></span>
                  {subject && <span>📚 المادة: <b>{subject}</b></span>}
                  <span>🗓️ الفترة: <b>{periodTxt || "لم تُحدَّد"}</b></span>
                  <button className="ma-btn gold" style={{ padding: "6px 14px" }} disabled={!recKey || !cur.length} onClick={printMine}>🖨 طباعة النموذج</button>
                </div>
                <div style={{ height: 8, background: "#ede9fe", borderRadius: 8, overflow: "hidden", marginTop: 10 }}><div style={{ width: `${cur.length ? doneN / cur.length * 100 : 0}%`, height: "100%", background: "linear-gradient(90deg,#8b5cf6,#6d28d9)", transition: "width .3s" }} /></div>
                <div className="sc-allbar"><span style={{ fontSize: 12, fontWeight: 900, color: "#64748b" }}>⚡ تطبيق على الجميع:</span>
                  {SC_DIMS.map(d => <button key={d.k} className="sc-all" style={{ "--ac": d.ac, "--soft": d.soft }} onClick={() => setAll(d.k, 0)}>{d.ic} {d.lv[0][0]}</button>)}
                </div>
              </div>
              {!recKey ? <div style={{ padding: 34, textAlign: "center", color: "#b45309", fontWeight: 900, fontSize: 15 }}>📚 اختر المادة من القائمة أعلاه لبدء التصنيف</div> :
              <div className="p-3 grid gap-3">
                {cur.map((s, idx) => { const v = draft[s.id] || {}; const done = ["a", "b", "t"].every(k => v[k] != null); return (
                  <div key={s.id} className={`sc-stu ${done ? "done" : ""}`}>
                    <div className="sc-head">
                      <div className="sc-av">{done ? "✓" : maAr(idx + 1)}</div>
                      <div className="sc-name">{s.name}<div style={{ fontSize: 11.5, fontWeight: 800, color: done ? "#0d9488" : "#94a3b8", marginTop: 2 }}>{done ? "اكتمل التصنيف" : `${maAr(["a", "b", "t"].filter(k => v[k] != null).length)} من ٣ تصنيفات`}</div></div>
                      <div className="sc-sum">{SC_DIMS.map(d => { const i = v[d.k]; if (i == null) return <span key={d.k} className="sc-chip" style={{ background: "#f8fafc", color: "#94a3b8", borderColor: "#eef2f6" }}>{d.ic} —</span>; const [l, c, bg] = d.lv[i]; return <span key={d.k} className="sc-chip" style={{ background: bg, color: c }}>{d.ic} {l}</span>; })}</div>
                    </div>
                    <div className="sc-dims">
                      {SC_DIMS.map(d => (
                        <div key={d.k} className="sc-dim" style={{ "--ac": d.ac, "--ac2": d.ac2, "--soft": d.soft }}>
                          <div className="sc-dt"><i>{d.ic}</i>{d.t}</div>
                          <div className={`sc-opts n${d.lv.length}`}>
                            {d.lv.map(([l, c], i) => <button key={l} type="button" title={l} className={`sc-opt ${v[d.k] === i ? "on" : ""}`} style={{ "--c": c }} onClick={() => setVal(s.id, d.k, i)}><b className="dt" /><span>{l}</span></button>)}
                          </div>
                          <input className={`sc-note ${v[SC_NK[d.k]] ? "has" : ""}`} placeholder={`📝 ملاحظة على ${d.t}…`} value={v[SC_NK[d.k]] || ""} maxLength={300} onChange={e => setNote(s.id, d.k, e.target.value)} />
                        </div>))}
                    </div>
                    {cmOpen[s.id] || v.cm || maArr(v.ac).length ? <div className="sc-cm">
                      <div className="sc-cm-h"><i>💬</i><b>تعليق المعلم وشرح التصنيف</b><small>يظهر للإدارة والموجه الطلابي في الخلاصة والطباعة — ولا يظهر لولي الأمر</small></div>
                      <div className="sc-cm-q">{SC_CMQ.map(t => <button key={t} type="button" onClick={() => addCm(s.id, t)}>＋ {t}</button>)}</div>
                      <textarea className="sc-cm-t" maxLength={800} placeholder="اشرح سبب التصنيف: ما الذي لاحظته على الطالب؟ وما الذي يحتاجه ليتحسّن؟" value={v.cm || ""} onChange={e => setCm(s.id, e.target.value)} />
                      <div className="sc-cm-ac"><span>🎯 الإجراء المقترح:</span>{SC_AC.map(([k, ic, l, c]) => { const on = maArr(v.ac).includes(k); return <button key={k} type="button" className={on ? "on" : ""} style={on ? { background: c } : null} onClick={() => togAc(s.id, k)}>{ic} {l}</button>; })}</div>
                    </div> : <button type="button" className="sc-cm-add" onClick={() => setCmOpen(o => ({ ...o, [s.id]: 1 }))}>💬 إضافة تعليق وشرح للتصنيف</button>}
                  </div>); })}
                {!cur.length && <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا الفصل — تواصل مع الإدارة</div>}
              </div>}
              <div style={{ position: "sticky", bottom: 0, padding: 12, background: "rgba(255,255,255,.95)", borderTop: "1px solid #eef2f6", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", backdropFilter: "blur(6px)" }}>
                <div style={{ flex: 1, fontSize: 12.5, fontWeight: 800, color: dirty ? "#b45309" : "#15803d" }}>{dirty ? "● تغييرات غير محفوظة" : data[ck]?.[recKey] ? `✅ محفوظ باسم ${tName}${subject ? " — " + subject : ""}` : ""}</div>
                <button className="ma-btn" style={{ padding: "12px 26px", fontSize: 15, background: "linear-gradient(135deg,#7c3aed,#4c1d95)", color: "#fff", border: "none" }} disabled={busy || !cur.length || !recKey} onClick={save}>{busy ? "⏳ جاري الحفظ…" : "💾 حفظ التصنيف"}</button>
              </div>
            </div>
          )}
          {isT && onBack && <div className="text-center"><button className="ma-btn" onClick={onBack}>← الرئيسية</button></div>}
        </div>
      )}

      {/* ═══ الخلاصة (الإدارة) ═══ */}
      {tab === "sum" && !isT && (
        <div className="grid gap-4">
          <div className="ma-card p-3 flex gap-2 items-center flex-wrap"><b style={{ fontSize: 13.5 }}>⏱️ الخلاصة حسب:</b>{[["all", "الكل"], ["term", "📌 العام/الفصلي"], ["week", "🗓️ هذا الأسبوع"], ["lastweek", "الأسبوع الماضي"], ["today", "📅 اليوم"]].map(([k, l]) => <button key={k} className={`ma-tab ${spf === k ? "on" : ""}`} onClick={() => setSpf(k)}>{l}</button>)}</div>
          <div className="ma-card p-4" style={{ background: "linear-gradient(90deg,#faf5ff,#fff)", borderColor: "#ddd6fe" }}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div><div style={{ fontWeight: 900, fontSize: 15 }}>🗓️ نموذج تصنيف الطلاب — الفترة</div><div style={{ fontSize: 13, fontWeight: 800, color: "#6d28d9", marginTop: 2 }}>{periodTxt || "لم تُحدَّد الفترة بعد"} • مدير المدرسة: {per.principal}</div></div>
              {!perEd && !viewOnly && <button className="ma-btn" onClick={() => setPerEd({ ...per })}>✏️ تحديد الفترة</button>}
            </div>
            {perEd && (
              <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", alignItems: "end" }}>
                <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>من تاريخ<input type="date" className="ma-inp" value={perEd.from || ""} onChange={e => setPerEd({ ...perEd, from: e.target.value })} /><small style={{ color: "#7c3aed" }}>{scFmtD(perEd.from, perEd.cal)}</small></label>
                <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>إلى تاريخ<input type="date" className="ma-inp" value={perEd.to || ""} onChange={e => setPerEd({ ...perEd, to: e.target.value })} /><small style={{ color: "#7c3aed" }}>{scFmtD(perEd.to, perEd.cal)}</small></label>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>التقويم<div className="ma-tabs" style={{ marginTop: 4 }}>{[["h", "هجري"], ["g", "ميلادي"]].map(([k, l]) => <button key={k} type="button" className={`ma-tab ${perEd.cal === k ? "on" : ""}`} onClick={() => setPerEd({ ...perEd, cal: k })}>{l}</button>)}</div></div>
                <label style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>اسم مدير المدرسة<input className="ma-inp" value={perEd.principal || ""} onChange={e => setPerEd({ ...perEd, principal: e.target.value })} /></label>
                <div className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={savePer}>💾 حفظ</button><button className="ma-btn" onClick={() => setPerEd(null)}>إلغاء</button></div>
              </div>)}
          </div>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#8b5cf6,#4c1d95)" }}><b>{maAr(allRows.filter(r => r.sum.n).length)}/{maAr(allRows.length)}</b><small>طلاب مصنَّفون</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#f87171,#b91c1c)" }}><b>{maAr(flagged.length)}</b><small>يحتاجون متابعة</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#fb923c,#c2410c)" }}><b>{maAr(allRows.filter(r => r.sum.a === 3 || r.sum.b === 3).length)}</b><small>حالات عاجلة</small></div>
            <div className="ma-kpi" style={{ background: "linear-gradient(135deg,#4ade80,#15803d)" }}><b>{maAr(allRows.filter(r => r.sum.a === 0).length)}</b><small>مميزون دراسياً</small></div>
          </div>

          {/* توزيع كل بُعد */}
          <div className="ma-card p-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div style={{ fontWeight: 900, fontSize: 15 }}>📊 توزيع التصنيف في المدرسة</div>
              <button className="ma-btn gold" onClick={printAll}>🖨 طباعة الخلاصة وكل الفصول</button>
            </div>
            {SC_DIMS.map(d => { const tot = allRows.filter(r => r.sum[d.k] != null).length; return (
              <div key={d.k} style={{ marginBottom: 14 }}>
                <div style={{ fontWeight: 900, fontSize: 13.5, marginBottom: 6 }}>{d.ic} {d.t}</div>
                <div className="sc-stack">{d.lv.map(([l, c], i) => { const n = allRows.filter(r => r.sum[d.k] === i).length; return n ? <div key={l} title={l} style={{ width: `${n / Math.max(1, tot) * 100}%`, background: c }} /> : null; })}</div>
                <div className="flex gap-2 flex-wrap mt-2">{d.lv.map(([l, c, bg], i) => { const n = allRows.filter(r => r.sum[d.k] === i).length; return <button key={l} onClick={() => setFlt({ d: d.k, i, ck: "" })} className="sc-badge" style={{ background: bg, color: c, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, padding: "5px 12px" }}>{l}: {maAr(n)}</button>; })}</div>
              </div>); })}
          </div>

          {/* الفصول */}
          <div className="ma-card p-4">
            <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 10 }}>🚪 الخلاصة حسب الفصل</div>
            <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
              {classes.map(c => { const rows = allRows.filter(r => r.ck === c.ck); if (!rows.length) return null; const L = MA_LV[c.lv]; const nT = Object.keys(data[c.ck] || {}).length; return (
                <div key={c.ck} style={{ border: `1.5px solid ${openCk === c.ck ? L.c : "#eef2f6"}`, borderRadius: 18, padding: 12, background: "#fff" }}>
                  <div className="flex items-center justify-between"><b style={{ color: L.c, fontSize: 15 }}>{maClassName(c.ck)}</b><span style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>مصنَّف {maAr(rows.filter(r => r.sum.n).length)} من {maAr(rows.length)} | {maAr(nT)} تصنيف</span></div>
                  {nT > 0 && <div className="flex gap-1 flex-wrap mt-2">{Object.values(data[c.ck]).map((r, i) => <span key={i} className="sc-badge" style={{ background: "#f5f3ff", color: "#6d28d9", fontSize: 10.5 }}>👤 {r.teacher}{r.subject ? " – " + r.subject : ""}</span>)}</div>}
                  {SC_DIMS.map(d => <div key={d.k} className="flex items-center gap-2 mt-2"><span style={{ width: 20 }}>{d.ic}</span><div className="sc-stack" style={{ flex: 1, height: 10 }}>{d.lv.map(([l, col], i) => { const n = rows.filter(r => r.sum[d.k] === i).length; return n ? <div key={l} style={{ width: `${n / rows.length * 100}%`, background: col }} /> : null; })}</div><span style={{ fontSize: 11, fontWeight: 900, color: "#b91c1c", minWidth: 18 }}>{maAr(rows.filter(r => r.sum[d.k] != null && r.sum[d.k] >= (d.k === "t" ? 1 : 2)).length) || ""}</span></div>)}
                  <div className="flex gap-2 mt-3">
                    <button className="ma-btn" style={{ padding: "5px 10px", fontSize: 12, flex: 1, justifyContent: "center" }} onClick={() => setOpenCk(openCk === c.ck ? null : c.ck)}>{openCk === c.ck ? "▲ إخفاء" : "👁 الأسماء"}</button>
                    <button className="ma-btn" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => printClass(c.ck)}>🖨</button>
                  </div>
                  {openCk === c.ck && <div style={{ marginTop: 10, maxHeight: 320, overflowY: "auto" }}>{rows.map(r => (
                    <div key={r.id} style={{ padding: "7px 0", borderTop: "1px solid #f1f5f9" }}>
                      <div style={{ fontWeight: 900, fontSize: 13 }}>{r.name}</div>
                      <div className="flex gap-1 flex-wrap mt-1">{badge("a", r.sum.a)}{badge("b", r.sum.b)}{badge("t", r.sum.t)}</div>
                      {notesJSX(r)}
                      {r.sum.by.length > 0 && <div style={{ fontSize: 11, fontWeight: 800, color: "#6d28d9", marginTop: 3 }}>👤 {r.sum.by.map(x => x.teacher + (x.subject ? ` (${x.subject})` : "")).join("، ")}</div>}
                    </div>))}</div>}
                </div>); })}
            </div>
          </div>

          {/* قائمة التصفية */}
          <div className="ma-card p-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <div style={{ fontWeight: 900, fontSize: 15 }}>🎯 {flt.d === "any" ? `الطلاب الذين يحتاجون متابعة (${maAr(filtered.length)})` : `${SC_DIMS.find(d => d.k === flt.d).t}: ${flt.i >= 0 ? scLv(flt.d, flt.i)[0] : "الكل"} (${maAr(filtered.length)})`}</div>
              <div className="flex gap-2 flex-wrap">
                <select className="ma-inp" style={{ width: 170, height: 36 }} value={flt.ck} onChange={e => setFlt({ ...flt, ck: e.target.value })}><option value="">كل الفصول</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select>
                {flt.d !== "any" && <button className="ma-btn" style={{ padding: "6px 12px" }} onClick={() => setFlt({ d: "any", i: -1, ck: flt.ck })}>↺ المحتاجون للمتابعة</button>}
                <button className="ma-btn" style={{ padding: "6px 12px", background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", border: 0 }} onClick={printComments}>🖨 طباعة تعليقات المعلمين ({maAr(allRows.filter(r => r.sum.cms.length && (!flt.ck || r.ck === flt.ck)).length)})</button>
              </div>
            </div>
            {filtered.length ? filtered.map(r => (
              <div key={r.ck + r.id} className="flex items-center gap-3 flex-wrap" style={{ padding: "9px 4px", borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ flex: "1 1 180px", minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 14 }}>{r.name}</div><div style={{ fontSize: 11.5, fontWeight: 700, color: MA_LV[r.lv].c }}>{maClassName(r.ck)} • 👤 {r.sum.by.map(x => x.teacher + (x.subject ? ` (${x.subject})` : "")).join("، ")}</div>{notesJSX(r)}</div>
                <div className="flex gap-1 flex-wrap">{badge("a", r.sum.a)}{badge("b", r.sum.b)}{badge("t", r.sum.t)}</div>
              </div>)) : <div style={{ padding: 20, textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد طلاب في هذا التصنيف</div>}
          </div>
        </div>
      )}

      {/* ═══ الفصول (الإدارة) ═══ */}
      {tab === "rost" && !isT && (
        <div className="ma-card p-4">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
            <div><div style={{ fontWeight: 900, fontSize: 15 }}>📥 تثبيت كشوف الفصول من نور</div><div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>هي نفس كشوف صفحة الغياب — استيرادها هنا أو هناك يكفي. يُتعرّف على الفصل من الكشف تلقائياً.</div></div>
            <input ref={fileRef} type="file" multiple accept=".xlsx,.xls,.csv" hidden onChange={onFiles} />
            <button className="ma-btn grn" disabled={busy} onClick={() => fileRef.current?.click()}>{busy ? "⏳" : "📥 استيراد ملفات Excel"}</button>
          </div>
          <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))" }}>
            {classes.map(c => { const n = studentsOf(c.ck).length; const L = MA_LV[c.lv]; return <div key={c.ck} style={{ border: "1.5px solid #eef2f6", borderRadius: 14, padding: "10px 12px" }}><b style={{ color: L.c }}>{maClassName(c.ck)}</b><div style={{ fontSize: 12, fontWeight: 800, color: n ? "#15803d" : "#dc2626" }}>{n ? `👥 ${maAr(n)} طالب` : "لم يُثبّت"}</div></div>; })}
          </div>
          <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginTop: 12 }}>👤 دخول المعلمين بالسجل المدني يعتمد على قائمة المعلمين المستوردة في «سجل الرخصة المهنية» أو «غياب الطلاب».</div>
        </div>
      )}

      {imp && (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(15,23,42,.5)", display: "grid", placeItems: "center", padding: 16 }} onClick={() => !busy && setImp(null)}>
          <div className="ma-card" style={{ width: "min(600px,100%)", maxHeight: "86vh", overflow: "auto", padding: 22 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontWeight: 900, fontSize: 18, marginBottom: 10 }}>📥 تثبيت الفصول ({maAr(imp.length)} ملف)</h3>
            {imp.map((x, i) => (
              <div key={i} className="flex items-center gap-3 flex-wrap" style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "10px 12px", marginBottom: 8 }}>
                <div style={{ flex: "1 1 200px", minWidth: 0 }}><div style={{ fontWeight: 800, fontSize: 12.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>📄 {x.file}</div><div style={{ fontSize: 12, fontWeight: 800, color: x.names.length ? "#15803d" : "#b91c1c" }}>{x.names.length ? `👥 ${maAr(x.names.length)} طالب` : "لم أجد أسماء"}</div></div>
                <select className="ma-inp" style={{ width: 170 }} value={x.ck} disabled={!x.names.length} onChange={e => setImp(imp.map((y, j) => j === i ? { ...y, ck: e.target.value } : y))}><option value="">— الفصل —</option>{classes.map(c => <option key={c.ck} value={c.ck}>{maClassName(c.ck)}</option>)}</select>
              </div>))}
            <div className="flex gap-2 justify-end mt-3"><button className="ma-btn" onClick={() => setImp(null)} disabled={busy}>إلغاء</button><button className="ma-btn pri" onClick={doImport} disabled={busy}>{busy ? "⏳" : "📌 تثبيت"}</button></div>
          </div>
        </div>
      )}
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
    </div>
  );
}


export { SchoolTimetablePage, SettingsPage, SigReqs, SingleAnnouncementPage, SmartTimetableFrame, StaffDisciplinePage, StaffPermsPanel, StrategiesPage, SttBalPanel, SttCompare, SttLogPanel, SttSheet, StuActHub, StudentAbsencePage, StudentClassifyPage };
