// ⚙️ صفحات مُستخرجة من App.jsx تُحمَّل عند فتحها فقط (تخفيف الموقع)
import React, { useEffect, useRef, useState } from "react";
const XtBannerG = React.lazy(() => import("../XTable.jsx").then(m => ({ default: m.XtBanner })));
import { StuHome, StuAlerts, useStuHome } from "../StuHome.jsx";
const XtSeatG = React.lazy(() => import("../XTable.jsx").then(m => ({ default: m.XtSeat })));
import { HyHome } from "../HfYear.jsx";
const HfYearL = React.lazy(() => import("../HfYear.jsx").then(m => ({ default: m.HfYear })));
import { useVoice, VoiceBoard, WeekCert } from "../StuVoice.jsx";
let _vpi = null; const VPI = () => _vpi || (_vpi = vApi());
const ExamBoardL = React.lazy(() => import("../StuAnal.jsx").then(m => ({ default: m.ExamBoard })));
const HdProL = React.lazy(() => import("../HdPro.jsx"));
const DwTeacherL = React.lazy(() => import("../HdYear.jsx").then(m => ({ default: m.DwTeacher })));
import { inCertOpen, vApi, nqSubs, hdYr, dwApi, meetApi, EXC_TYPES, ExcRules, ExcProofHint, AnnAckBox, AnnAckPick, AnnAckGuardian, annAckApi, AL_A, AL_L, ANN_DEFY, ANN_HTML_CSS, ASM_CFG, ASM_NODE, AgendaBoard, AnnT, AsmRank, AttInsights, BN_CFG, BN_DEF, BN_NODE, CV_PLAN, DB, DG_CSS, DG_LV, DG_MAX, DG_SUB, DG_TIP, DU_AT, DU_CSS, DU_REP, DU_SIG, DU_TY, DgGrowthStudent, DgItemsStudent, DgRing, DuDayPanel, ExwBanner, FG_LEVELS, GD_ABS_SUMMON, GD_CSS, GD_LATE_WARN, GD_PENDING, GdIco, GdSummons, GdThread, GuardianDossier, HDR_DEF, HDR_MGR, HDR_PCSS, HD_ACK, HD_CFG, HD_CSS, HD_DEF, HD_FARIS, HD_FIXP, HD_FT, HD_FXL, HD_KIND, HD_NODE, HD_OBJ, HD_OBK, HD_REM_S, HD_SEASON, HD_SEEN, HD_T, HD_UP, HFX_CFG, HFX_CM, HFX_CMK, HFX_CSS, HFX_DEL, HFX_F, HFX_NODE, HFX_SCHOOL, HFX_ST, HFX_TP, HUB_GROUPS, HdAbsTeacher, HdRemCard, HdUpReminder, HfxCmThread, HfxInputs, HfxSheet, HfxSigButtons, HfxSigPad, IN_CSS, IN_DEF, IN_LV, InBar, LIC_NODE, LeadDash, MA_ATT, MA_CSS, MA_LATE, MA_LV, MA_META, MA_ROSTER, ML_DAY, MadrasatiAlert, NAV_TOOL_DESC, NQ_CSS, NQ_EX, NQ_RES, NQ_STU, NoticeBanner, NqResult, PH_NODE, PNX_CSS, PT_COMM, PT_CSS, PT_EXC, PT_NOTES, PT_PREP, ParentWeekly, PeriodStudent, PtLoginCard, PushBell, QuranStudent, RD_WAIT, RemStudent, SCHOOL_LOGO, SC_DIMS, SC_META, SC_NK, SC_NODE, SD_COL, SD_CR, SD_PC, SIDX, SIDX_META, SP, SPX_CSS, SPX_SEC, ST2, STT_CSS, StudentMarks, TT_ABS, TT_CFG, TT_DEF_TIMES, TT_LOG, TT_NODE, TT_ORD, TT_PDF, TT_ST, TalentStudent, TtNowBoard, UAL_NODE, UAL_RD, UniformGuardian, VoiceGuardian, WaBtn, absExcSet, alSvgTrend, alSvgWeek, annDefyAlert, annFit, annLoadAll, asmCut, asmDP, asmDays, asmEff, asmHij, asmK, asmLateM, asmMine, attDkOf, attEff, attHdMap, attHdUp, bk2Auto, bnCat, cvCls, cvDayMap, cvFixRow, cvMatch, cvNorm, cvTm, cx, dgHas, dgLoad, dgLv, dgMatch, dgPrintCards, dgTot, dgTotPost, duAckOk, duAst, duDue, duEq, duG, duHM, duLink, duLoad, duMsg, duSigOf, excDaysOf, excDupCheck, fbPatch, fbRange, gdLvl, hdAbsList, hdAddAsm, hdAgg, hdDay, hdDays, hdDur, hdEff, hdFarisMark, hdFindAsm, hdHM, hdK, hdMin, hdParse, hdPctC, hdRange, hdRem, hdRemDay, hdRemSet, hdRepCalc, hdRepIssues, hdRepOf, hdRepPrintTeacher, hdSvgBars, hdTtSync, hdWeekDays, hdWeekLbl, hdWeekOf, hdWeekStars, hdrDayTxt, hdrDays, hdrNote, hdrPC, hdrPct, hdrR1, hdrRules, hdrStatus, hfxCmList, hfxFix, hfxHijTxt, hfxIds, hfxIdsSet, hfxNid, hfxPgs, hfxPrint, hubMc, hubShade, impApi, inBadges, inCertHTML, inCompute, inHdr, inLoad, inOpen, inPct, inPeriod, inSig, licCompressImage, licHash, licNormId, loadXLSX, maAr, maArr, maClassName, maClasses, maDate, maDay, maGet, maGreg, maHijri, maKey, maNormDay, maOff, maOffName, maPut, maWorkDay, mdrApi, mlDur, mlFmtT, mlToMin, nqAllow, nqGrade, nqIssues, nqPct, nqSetG, pLabel, perApi, phNorm, phOf, pnxCompute, pnxLoad, pnxRT, pnxStudentHTML, printWindow, ptEsc, ptId, ptIdxSet, ptLinkLegacy, ptObj, ptVals, ptWhen, pushSend, qrnApi, rdApi, remApi, scCSS, scLv, scSummary, sdIn, sdPL, sdRange, sdxShort, sidxRebuild, spxCN, spxCompute, spxEvLv, spxLoad, spxMsg, spxRange, spxRangeTxt, spxStudentHTML, sttCk, sttFindMe, sttPlan, sttWkLoad, stuHash, stuLoginLog, talentApi, ttAbsRng, ttClean, ttDayIdx, ttFixTimes, ttFresh, ttK, ttLoadRows, ttStOf, ttTimesOn, ualDay, ufApi, voiceApi, vsLoad, waUrl, wkEnd, wkStart, MOE_LOGO , PlanViews, planHit, TermPlanPublic} from "../App.jsx";
const WplanPubL = React.lazy(() => import("./p14.jsx").then(m => ({ default: m.WeeklyPlanPublic })));
const StdStudentL = React.lazy(() => import("../StdTests.jsx").then(m => ({ default: m.StdStudent })));
const CxStudentL = React.lazy(() => import("../CentralX.jsx").then(m => ({ default: m.CxStudent })));
const UniformAlertL = React.lazy(() => import("../Uniform.jsx").then(m => ({ default: m.UniformAlert })));

function GuardianPerf({ me }) {
  const today = maKey(new Date());
  const [per, setPer] = useState("all"); const [X, setX] = useState(null); const [busy, setBusy] = useState(false); const [rk, setRk] = useState(0);
  const [f, t] = spxRange(per, today, today);
  useEffect(() => { let on = true; setBusy(true); setX(null); spxLoad(f, t, me.ck).then(r => { if (on) { setX(spxCompute(r)); setBusy(false); } }).catch(() => { if (on) setBusy(false); }); return () => { on = false; }; }, [f, t, me.ck, rk]);
  const s = X && X.list.find(x => x.sid === me.sid); const c = X && X.classes.find(x => x.ck === me.ck);
  const avgAbs = c && c.n ? (c.L.filter(x => x.inRos).reduce((a, x) => a + x.abs, 0) / c.n).toFixed(1) : "—";
  return <div className="spx grid gap-3" dir="rtl"><style>{SPX_CSS}</style>
    <div className="flex gap-1 flex-wrap">{[["all", "منذ بداية العام"], ["month", "هذا الشهر"], ["week", "هذا الأسبوع"]].map(([k, l]) => <button key={k} className="spx-btn sm" style={per === k ? { background: "#0f172a", color: "#fff" } : {}} onClick={() => setPer(k)}>{l}</button>)}<button className="spx-btn sm" style={{ marginRight: "auto" }} onClick={() => setRk(x => x + 1)}>🔄 تحديث</button></div>
    {busy || !X ? <div className="spx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900 }}>⏳ جارٍ إعداد تقريرك…</div> : !s ? <div className="spx-card" style={{ textAlign: "center", padding: 24, fontWeight: 800, color: "#94a3b8" }}>لا توجد بيانات في هذه الفترة</div> : <>
      <div className="spx-card" style={{ background: "linear-gradient(135deg,#0f172a,#1e1b4b 60%,#3b0764)", color: "#fff" }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#fde68a" }}>{spxRangeTxt(X)}</div><div style={{ fontSize: 21, fontWeight: 900 }}>{s.name}</div><div style={{ fontSize: 13, fontWeight: 700, opacity: .85 }}>{spxCN(s.ck)} • ترتيب الانضباط في الفصل {s.rD} من {s.cn}</div>
        <div className="mt-2" style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, padding: "8px 12px", fontWeight: 800, fontSize: 13.5 }}>{s.perfect ? "🌟 " : "💪 "}{spxMsg(s)}</div>
      </div>
      {[["att", [["الغياب", s.abs], ["التأخر", s.late], ["دقائق", s.lateMins], ["الحضور", (s.attPct ?? "—") + "٪"]], `متوسط غياب الفصل ${avgAbs} يوم`], ["beh", [["ملاحظات", s.neg], ["إيجابية", s.pos]], s.neg ? "" : "🌟 لا ملاحظات سلوكية"], ["ev", [...SD_CR.map(cr => [cr.t, s.evPer[cr.k] ?? "—"]), ["الإجمالي", s.ev === null ? "—" : s.ev + "٪"]], spxEvLv(s.ev).l]].map(([k, items, sub]) => { const Z = SPX_SEC[k]; return <div key={k} className="spx-card" style={{ borderRight: `6px solid ${Z.c}`, background: `linear-gradient(90deg,${Z.soft},#fff)` }}><div className="flex items-center justify-between"><b style={{ color: Z.c2, fontSize: 15 }}>{Z.ic} {Z.t}</b><small style={{ fontWeight: 800, color: Z.c }}>{sub}</small></div><div className="grid gap-2 mt-2" style={{ gridTemplateColumns: `repeat(${items.length},minmax(0,1fr))` }}>{items.map(([l, v]) => <div key={l} style={{ background: "#fff", borderRadius: 12, textAlign: "center", padding: "6px 2px", border: "1px solid #eef2f6" }}><div style={{ fontSize: 10.5, fontWeight: 800, color: "#64748b" }}>{l}</div><div style={{ fontSize: 19, fontWeight: 900, color: Z.c2 }}>{v}</div></div>)}</div></div>; })}
      <button className="spx-btn pri" style={{ width: "100%", justifyContent: "center", fontSize: 15, padding: 12 }} onClick={() => printWindow(spxStudentHTML([s], X))}>📥 تحميل تقريري (PDF)</button>
    </>}
  </div>;
}

function GuardianPeriodNotes({ me }) {
  const [per, setPer] = useState("all"); const [raw, setRaw] = useState(null); const [rk, setRk] = useState(0);
  const [f, t] = spxRange(per, maKey(new Date()), maKey(new Date()));
  useEffect(() => { let on = true; setRaw(null); pnxLoad(f, t, { noRos: true, ack: false }).then(r => { if (on) setRaw(r); }); return () => { on = false; }; }, [f, t, rk]);
  const X = raw ? pnxCompute(raw) : null; const s = X && (X.stu.find(x => x.sid === me.sid) || X.stu.find(x => x.ck === me.ck && cvNorm(x.name) === cvNorm(me.name))); const c = X && X.cls.find(x => x.ck === me.ck);
  return <div className="pnx grid gap-3" dir="rtl"><style>{PNX_CSS}</style>
    <div className="flex gap-1 flex-wrap">{[["all", "منذ بداية العام"], ["month", "هذا الشهر"], ["week", "هذا الأسبوع"]].map(([k, l]) => <button key={k} className="pnx-btn sm" style={per === k ? { background: "#0f172a", color: "#fff" } : {}} onClick={() => setPer(k)}>{l}</button>)}<button className="pnx-btn sm" style={{ marginRight: "auto" }} onClick={() => setRk(x => x + 1)}>🔄 تحديث</button></div>
    {!X ? <div className="pnx-card" style={{ textAlign: "center", padding: 30, fontWeight: 900 }}>⏳</div> : <>
      <div className="pnx-hero st"><div style={{ fontSize: 12.5, fontWeight: 800, color: "#a5f3fc" }}>ملاحظات المعلمين داخل الحصص • {pnxRT(X)}</div><div style={{ fontSize: 21, fontWeight: 900 }}>{me.name}</div>
        <div className="pnx-kpis"><div className="pnx-kpi"><small>📝 ملاحظات عليّ</small><b>{s ? s.n : 0}</b><em>{s && s.n ? s.top.slice(0, 2).map(x => x.t).join("، ") : "🌟 لا ملاحظات"}</em></div><div className="pnx-kpi"><small>⏰ تأخر عن الحصة</small><b>{s ? s.lateP : 0}</b><em>رصد المعلمين</em></div><div className="pnx-kpi"><small>🏫 ملاحظات على فصلي</small><b>{c ? c.cls.length + c.cn.length : 0}</b><em>نظافة وترتيب وانضباط</em></div></div></div>
      {s && s.n ? <div className="grid gap-1">{s.ev.map((e, i) => <div key={i} className="flex items-center gap-2" style={{ padding: "8px 10px", borderRadius: 12, background: "#fff", border: "1px solid #eef2f6", borderRight: `5px solid ${e.c.c}`, fontSize: 13, fontWeight: 700 }}><span style={{ fontSize: 18 }}>{e.c.ic}</span><div style={{ flex: 1 }}><b style={{ color: e.c.c }}>{e.c.t}</b>{e.note && <div style={{ color: "#475569", fontSize: 12.5 }}>{e.note}</div>}</div><small style={{ color: "#64748b", textAlign: "left" }}>{maDay(maDate(String(e.dk).slice(0, 10)))} {sdxShort(String(e.dk).slice(0, 10))}<br />{e.per}</small></div>)}</div> : <div className="pnx-card" style={{ textAlign: "center", padding: 24, fontWeight: 900, color: "#15803d" }}>🌟 لا توجد ملاحظات عليك داخل الحصص — أحسنت، استمر!</div>}
      <button className="pnx-btn pri" style={{ justifyContent: "center", padding: 12, fontSize: 15 }} onClick={() => printWindow(pnxStudentHTML(s || { sid: me.sid, name: me.name, ck: me.ck, ev: [], n: 0, top: [], lateP: 0 }, X))}>📥 تحميل التقرير (PDF)</button>
    </>}
  </div>;
}

function DiagStudent({ me }) {
  const [D, setD] = useState(null);
  useEffect(() => { dgLoad().then(setD).catch(() => setD({ err: 1 })); }, []);
  if (!D) return <div className="ma-card p-6 text-center font-bold" style={{ color: "#94a3b8" }}>⏳ جارٍ تحميل نتيجتك…</div>;
  const s = !D.err && (D.S.find(x => me.sid && x.sid === me.sid && x.ck === me.ck) || D.S.find(x => me.nh && x.nh === me.nh) || D.S.find(x => dgMatch(me.name, [{ name: x.n }]) && (!x.ck || x.ck === me.ck)));
  if (!s) return <div className="dg"><style>{DG_CSS}</style><div className="dg-st"><div style={{ fontSize: 40 }}>🧪</div><b style={{ fontSize: 18 }}>الاختبارات التشخيصية</b><p style={{ fontWeight: 700, opacity: .9 }}>لا توجد لك نتيجة في الاختبار التشخيصي بعد. إن كنت من طلاب الثالث فراجع الموجّه الطلابي.</p></div></div>;
  const T = dgTot(s.pre), TP = dgTotPost(s); const has = dgHas(D, s); const lv = T ? DG_LV.find(x => T.pct >= x.min) : null;
  const better = T ? Math.round(D.S.filter(x => dgTot(x.pre) && dgTot(x.pre).pct < T.pct).length / D.S.filter(x => dgTot(x.pre)).length * 100) : 0;
  const best = DG_SUB.filter(x => s.pre[x.k] != null).sort((a, b) => s.pre[b.k] - s.pre[a.k])[0];
  return <div className="dg grid gap-3"><style>{DG_CSS}</style>
    <div className="dg-st"><div className="dg-row"><div style={{ flex: "1 1 240px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🧪 الاختبار التشخيصي {has ? "القبلي والبعدي" : "القبلي"} • الصف الثالث المتوسط</div><div style={{ fontSize: 23, fontWeight: 900, marginTop: 2 }}>{s.n}</div>
      <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{s.ck ? maClassName(s.ck) : ""}</div>
      {T && <div className="dg-jr"><b>{lv.gi} {lv.l}</b><i>أداؤك أفضل من {maAr(better)}٪ من زملائك</i></div>}
      {best && <div style={{ marginTop: 8, fontSize: 13, fontWeight: 800 }}>🌟 نقطة قوتك: {best.l} ({maAr(s.pre[best.k])}/٢٠) — واصل التميز!</div>}</div>
      <DgRing v={T ? T.pct : null} size={132} c="#d4b16a" track="rgba(255,255,255,.18)" txt="#fff" label={T ? `${maAr(T.sum)}` : "—"} sub={T ? `من ${maAr(T.n * DG_MAX)}` : ""} />
      {TP && <DgRing v={TP.pct} size={112} c="#34d399" track="rgba(255,255,255,.18)" txt="#fff" label={maAr(TP.sum)} sub="البعدي" />}</div></div>
    <div className="dg-sring">{DG_SUB.map(x => { const v = s.pre[x.k], p = s.post[x.k], l = dgLv(v), d = v != null && p != null ? p - v : null; return <div key={x.k} className="dg-scard" style={{ "--c": x.c }}>
      <b style={{ color: x.c, fontSize: 14 }}>{x.ic} {x.l}</b><DgRing v={v == null ? null : v / DG_MAX * 100} c={x.c} label={v == null ? "—" : maAr(v)} sub="من ٢٠" size={96} />
      {l ? <span className="dg-chip" style={{ background: l.bg, color: l.c }}>{l.l}</span> : <span className="dg-chip" style={{ background: "#f1f5f9", color: "#64748b" }}>لم تُرصد</span>}
      {p != null && <div style={{ fontWeight: 900, fontSize: 13 }}>البعدي: {maAr(p)} <span className={d >= 0 ? "dg-up" : "dg-dn"}>{d > 0 ? `▲ +${maAr(d)}` : d < 0 ? `▼ ${maAr(-d)}` : "•"}</span></div>}
      {l && <div style={{ fontSize: 11.5, fontWeight: 700, color: "#475569", lineHeight: 1.7 }}>💡 {DG_TIP[x.k][l.k === "hi" ? 2 : l.k === "md" ? 1 : 0]}</div>}</div>; })}</div>
    <div className="dg-card" style={{ fontSize: 13, fontWeight: 700, color: "#334155", lineHeight: 2 }}>📌 الاختبار التشخيصي ليس اختباراً للدرجات، بل خريطة تساعد معلميك على معرفة ما تحتاجه. {has ? <>وهذه نتيجة اختبارك <b>البعدي</b> مقارنةً بالقبلي — كل سهم أخضر هو ثمرة جهدك. 🌱</> : <>سيُجرى اختبار <b>بعدي</b> لقياس تقدّمك — استعد له بالتدرّب على النصائح أعلاه، ونحن على ثقة بأنك ستتحسّن. 🌱</>}</div>
    <React.Suspense fallback={null}><DgGrowthStudent D={D} s={s} subs={DG_SUB} /></React.Suspense>
    <React.Suspense fallback={null}><DgItemsStudent D={D} s={s} /></React.Suspense>
    <div><button className="ma-btn gold" onClick={() => dgPrintCards(D, [s], s.n)}>🖨 طباعة بطاقتي</button></div>
  </div>;
}

const GD_TH = 3;

const gdSeenK = sid => "pam-gd-seen-" + sid;

const gdBeep = () => { try { const C = new (window.AudioContext || window.webkitAudioContext)(); [0, .28].forEach((t0, i) => { const o = C.createOscillator(), g = C.createGain(); o.type = "sine"; o.frequency.value = i ? 660 : 880; g.gain.setValueAtTime(.0001, C.currentTime + t0); g.gain.exponentialRampToValueAtTime(.35, C.currentTime + t0 + .03); g.gain.exponentialRampToValueAtTime(.0001, C.currentTime + t0 + .25); o.connect(g); g.connect(C.destination); o.start(C.currentTime + t0); o.stop(C.currentTime + t0 + .27); }); } catch {} };

function gdEvents(d) { if (!d) return []; const E = []; d.abs.forEach(k => E.push({ id: "a" + k, k, ic: "🚫", t: "غياب", c: "#b91c1c" })); d.lat.forEach(x => E.push({ id: "l" + x.dk, k: x.dk, ic: "⏰", t: `تأخر صباحي${x.mins ? ` ${maAr(x.mins)} د` : ""}`, c: "#c2410c" })); maArr(d.bn).forEach(r => E.push({ id: "b" + (r.id || r.at), k: r.dk || maKey(new Date(r.at || 0)), ic: r.neg ? "📝" : "🌟", t: `${r.neg ? "ملاحظة سلوكية" : "سلوك إيجابي"}: ${r.ct}${r.note ? ` — ${r.note}` : ""}`, c: r.neg ? "#be123c" : "#15803d" })); return E.sort((a, b) => b.k.localeCompare(a.k)); }

const shX = { maGet, pending: r => GD_PENDING(r), excSet: (sx, exc) => absExcSet(sx, maArr(exc).filter(x => x)), className: ck => maClassName(ck), dayTxt: k => { try { return `${maDay(maDate(k))} ${maHijri(maDate(k))}`; } catch { return k; } }, short: k => { const [m, d] = shHij(k); return `${maAr(d)}/${maAr(m)}`; }, month: k => { const [m, , y] = shHij(k); return { id: `${y}-${String(m).padStart(2, "0")}`, l: ["محرم", "صفر", "ربيع ١", "ربيع ٢", "جمادى ١", "جمادى ٢", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"][m - 1] }; }, print: h => printWindow(h), get moeLogo() { return MOE_LOGO; }, get school() { return SP.name; }, get principal() { return SP.principal || ""; } };
const shHF = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", month: "numeric", day: "numeric" });
const shHij = k => { const p = Object.fromEntries(shHF.formatToParts(maDate(k)).map(x => [x.type, x.value])); return [+p.month, +p.day, parseInt(p.year)]; };
function GuardianPortal({ onBack }) {
  const [me, setMe] = useState(() => { try { const m = JSON.parse(localStorage.getItem("pam-parent") || "null"); return m && m.nh ? m : null; } catch { return null; } });
  const [d, setD] = useState(null);
  const [tab, setTab] = useState("home");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [openAnn, setOpenAnn] = useState(null);
  const [cm, setCm] = useState("");
  const [exc, setExc] = useState({ from: maKey(new Date()), to: maKey(new Date()), type: "إجازة مرضية", text: "", img: "" });
  const [note, setNote] = useState("");
  const [dayExc, setDayExc] = useState(null); const [thr, setThr] = useState(""); const [vUn, setVUn] = useState(0); const [remOn, setRemOn] = useState(false); const dfyX = useUalDefy(me, d); const acX = useAcadRisk(me, d);
  useEffect(() => { if (!me) return; let a = true; import("../Remedial.jsx").then(m => m.remHas(remApi(), { sid: me.sid, ck: me.ck, name: me.name })).then(v => { if (a) setRemOn(!!v); }).catch(() => {}); return () => { a = false; }; }, [me && (me.sid || me.name)]);
  useEffect(() => { if (!me) return; const sid = me.sid || (me.name ? "n" + asmK(me.name) : ""); if (!sid) return; let a = true; import("../Voice.jsx").then(m => m.voiceUnread(voiceApi(), sid)).then(n => { if (a) setVUn(n || 0); }).catch(() => {}); return () => { a = false; }; }, [me && (me.sid || me.name), tab === "voice"]);
  useEffect(() => { const el = document.querySelector(".gd-tabs .on"); if (el && el.scrollIntoView) el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }, [tab]);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  const grad = "linear-gradient(160deg,#1e3a8a,#2563eb 50%,#38bdf8)";
  const findStudent = async (h) => {
    const ros = await maGet(MA_ROSTER);
    for (const [ck, r] of Object.entries(ptObj(ros))) { const s = maArr(r && r.students).find(x => x && x.nh === h); if (s) return { ck, sid: s.id, name: s.name, nh: h }; }
    return null;
  };
  const login = async (v) => {
    const n = licNormId(v); if (n.length !== 10) return "أدخل رقم السجل المدني للطالب كاملاً (١٠ أرقام)";
    let s = await findStudent(await stuHash(n));
    if (!s) { const ros = await maGet(MA_ROSTER); s = await ptLinkLegacy(n, ros); }
    if (!s) return "لم يُعثر على الطالب — تأكد من رقم هوية الطالب أو راجع المدرسة";
    setMe(s); try { localStorage.setItem("pam-parent", JSON.stringify(s)); } catch {} stuLoginLog({ ...s, n4: n.slice(-4) }, "parent"); return "";
  };
  const load = async () => {
    if (!me) return;
    // تحديث بيانات الطالب من الكشوف المشتركة (الاسم/الفصل) عند أي تغيير
    const fresh = await findStudent(me.nh);
    if (!fresh) { alert("لم يعد رقم الهوية مرتبطاً بطالب في كشوف المدرسة — يرجى الدخول مجدداً أو مراجعة المدرسة"); setMe(null); setD(null); try { localStorage.removeItem("pam-parent"); } catch {} return; }
    if (fresh.ck !== me.ck || fresh.sid !== me.sid || fresh.name !== me.name) { setMe(fresh); try { localStorage.setItem("pam-parent", JSON.stringify(fresh)); } catch {} return; }
    const [sc, ixm, ix, annA, comm, ex, nt, pm, prep, bnR, bnC] = await Promise.all([maGet(`${SC_NODE}/${me.ck}`), maGet(SIDX_META), maGet(`${SIDX}/${me.sid}`), annLoadAll(), maGet(PT_COMM), maGet(PT_EXC), maGet(PT_NOTES), maGet(SC_META), maGet(PT_PREP), fbRange(BN_NODE, maKey(new Date(Date.now() - 200 * 864e5)), maKey(new Date())).catch(() => ({})), maGet(BN_CFG)]);
    const bcats = bnC && Array.isArray(bnC.cats) && bnC.cats.length ? bnC.cats : BN_DEF;
    const bn = []; Object.entries(ptObj(bnR)).forEach(([dk, day]) => Object.values(ptObj(day)).forEach(r => { if (r && r.sid === me.sid) { const c = bnCat(bcats, r.cat); bn.push({ ...r, dk, ct: (c.ic ? c.ic + " " : "") + c.t, neg: !c.pos }); } })); bn.sort((a, b) => b.dk.localeCompare(a.dk) || (b.at || 0) - (a.at || 0));
    const ann = Object.fromEntries(maArr(annA).filter(x => x && x.id != null).map(x => [String(x.id), x]));
    // ✅ مصدر واحد دقيق لكل الأرقام: السجلات الأصلية لكشوف الحضور اليومية وسجل التأخر الصباحي (بالهوية أو بالاسم في الفصل)
    //    — وهو الحساب نفسه في «تقريري» وتقارير المدرسة، فلا يختلف رقم أعلى الصفحة عن أسفلها
    const X = await spxLoad("2000-01-01", maKey(new Date()), me.ck).then(spxCompute).catch(() => null);
    const sx = X ? X.list.find(x => x.sid === me.sid) || null : null;
    const cls = ptVals(sc).filter(r => r.items && r.items[me.sid]).map(r => ({ ...r, it: r.items[me.sid] })).sort((a, b) => (b.at || 0) - (a.at || 0));
    const abs = sx ? [...sx.absD].reverse() : []; const exL = ptVals(ex).filter(x => x.nh === me.nh); const exS = absExcSet(sx, exL.filter(x => !x.sid || x.sid === me.sid)); const absU = abs.filter(k => !exS.has(k));
    const lat = sx ? [...sx.lateL].reverse().map(x => ({ dk: x.dk, time: x.time, mins: x.mins, reason: x.reason, note: x.note, p1: x.p1 })) : [];
    if (sx) sx.dc.forEach(x => bn.push({ dk: x.dk, ct: `${x.c.ic ? x.c.ic + " " : ""}${x.c.t}`, note: x.note, by: x.by, neg: true, dc: 1 }));
    bn.sort((a, b) => b.dk.localeCompare(a.dk));
    const anns = ptVals(ann).filter(a => a.title).sort((a, b) => String(b.date || b.createdAt || b.id).localeCompare(String(a.date || a.createdAt || a.id)));
    setD({ X, sx, bn, cls, abs, absU, lat, anns, comm: ptObj(comm), exc: ptVals(ex).filter(x => x.nh === me.nh).sort((a, b) => b.at - a.at), notes: ptVals(nt).filter(x => x.nh === me.nh).sort((a, b) => b.at - a.at), per: pm || {}, reps: ptVals(prep).filter(x => x.nh === me.nh).sort((a, b) => b.at - a.at) });
  };
  const SH = useStuHome({ api: shX, me, d, defy: dfyX.days });
  const VC = useVoice({ api: VPI(), me: d ? me : null, bn: d ? d.bn : null });
  const WX = React.useMemo(() => d && d.sx ? { days: maArr(d.sx.calDays), abs: maArr(d.sx.absD), exc: [...absExcSet(d.sx, maArr(d.exc).filter(x => !x.sid || x.sid === (me && me.sid)))], late: d.lat } : null, [d]);
  useEffect(() => { load(); }, [me]);
  useEffect(() => { if (!me) return; const iv = setInterval(() => { if (document.visibilityState === "visible") load(); }, 180000); return () => clearInterval(iv); }, [me]);
  const [bell, setBell] = useState(false); const [seen, setSeen] = useState(() => { try { return JSON.parse(localStorage.getItem(gdSeenK(me && me.sid)) || "[]"); } catch { return []; } });
  const [bnAck, setBnAck] = useState({}); useEffect(() => { if (!me || !me.sid) return; maGet(`${BN_ACK}/${me.sid}`).then(v => setBnAck(ptObj(v))).catch(() => {}); }, [me && me.sid]);
  useEffect(() => { if (!me) return; try { setSeen(JSON.parse(localStorage.getItem(gdSeenK(me.sid)) || "[]")); } catch { setSeen([]); } }, [me && me.sid]);
  const EV = gdEvents(d); const fresh = EV.filter(e => !seen.includes(e.id));
  const notified = useRef("");
  useEffect(() => { if (!d || !me) return; const ids = fresh.map(e => e.id).join(","); if (!ids || notified.current === ids) return; const first = notified.current === "" && !localStorage.getItem(gdSeenK(me.sid)); notified.current = ids;
    if (first) { const keep = EV.slice(3).map(e => e.id); setSeen(keep); try { localStorage.setItem(gdSeenK(me.sid), JSON.stringify(keep)); } catch {} notified.current = EV.slice(0, 3).map(e => e.id).join(","); }
    gdBeep(); try { if (typeof Notification !== "undefined" && Notification.permission === "granted") new Notification(`🔔 ${me.name}`, { body: fresh.slice(0, 3).map(e => `${e.ic} ${e.t} — ${maDay(maDate(e.k))}`).join("\n"), icon: SCHOOL_LOGO, tag: "pam-gd" }); } catch {} }, [d]);
  const [stdOn, setStdOn] = useState(false); useEffect(() => { if (!me || !me.sid) return; maGet(`school-std/idx/${me.sid}`).then(x => setStdOn(!!(x && Object.keys(x).length))).catch(() => {}); }, [me && me.sid]);
  const [meAdd, setMeAdd] = useState(""); useEffect(() => { if (!me || !me.ck) return; maGet(`${MA_ROSTER}/${me.ck}`).then(r => { const s = maArr(r && r.students).find(x => x && String(x.id) === String(me.sid)); setMeAdd((s && s.add) || ""); }).catch(() => {}); }, [me && me.sid]);
  const markSeen = () => { const v = EV.map(e => e.id); setSeen(v); try { localStorage.setItem(gdSeenK(me.sid), JSON.stringify(v)); } catch {} };
  if (!me) return <PtLoginCard title="بوابة الطالب وولي الأمر" sub="الملف الشامل • نسب الحضور والتأخر • تقييم المعلمين • الملاحظات • الاستدعاءات" icon="👪" grad={grad} onLogin={login} onBack={onBack} hint="أدخل رقم السجل المدني (الهوية) للطالب" placeholder="رقم هوية الطالب (١٠ أرقام)" />;
  const logout = () => { setMe(null); setD(null); try { localStorage.removeItem("pam-parent"); } catch {} };
  const first = String(me.name || "").split(" ")[0];
  // الخلاصة (الأكثر تكراراً، والأشد عند التساوي)
  const summ = d ? SC_DIMS.map(dm => ({ dm, v: scSummary(d.cls.map(r => r.it[dm.k]).filter(v => v != null).map(Number)) })) : [];
  const badge = (dk, i) => { const D = SC_DIMS.find(d => d.k === dk) || {}; const T = <small style={{ fontWeight: 800, opacity: .75, marginInlineEnd: 4 }}>{D.ic} {dk === "a" ? "دراسياً" : D.t}:</small>; if (i == null) return <span className="sc-badge" title={D.t + ": لم يُصنَّف بعد"} style={{ background: "#f1f5f9", color: "#94a3b8" }}>{T}لم يُصنَّف</span>; const [l, c, bg] = scLv(dk, i); return <span className="sc-badge" title={D.t + ": " + l} style={{ background: bg, color: c }}>{T}{l}</span>; };
  const addComment = async (a) => {
    const t = cm.trim(); if (!t) return; setBusy(true);
    const id = ptId(); const v = { id, text: t.slice(0, 600), by: `ولي أمر الطالب ${first}`, sname: me.name, ck: me.ck, nh: me.nh, at: Date.now() };
    const ok = await maPut(`${PT_COMM}/${a.id}/${id}`, v); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الإرسال"); return; }
    setD(p => ({ ...p, comm: { ...p.comm, [a.id]: { ...ptObj(p.comm[a.id]), [id]: v } } })); setCm(""); toast("✅ تم إرسال تعليقك");
  };
  const sendExc = async () => {
    if (!exc.text.trim() && exc.type === "أخرى") { alert("اكتب تفاصيل العذر"); return; }
    if (exc.to < exc.from) { alert("تاريخ النهاية قبل البداية"); return; }
    setBusy(true); const dupM = await excDupCheck(me.sid, me.name, excDaysOf(exc.from, exc.to)).catch(() => ""); if (dupM) { setBusy(false); alert("⚠️ " + dupM); return; } const id = ptId();
    const v = { id, nh: me.nh, sname: me.name, ck: me.ck, sid: me.sid, from: exc.from, to: exc.to, type: exc.type, text: exc.text.trim().slice(0, 800), img: exc.img || "", status: "new", at: Date.now() };
    const ok = await maPut(`${PT_EXC}/${id}`, v); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الإرسال — قد يكون المرفق كبيراً"); return; }
    ptIdxSet("exc", v); setD(p => ({ ...p, exc: [v, ...p.exc] })); setExc({ from: maKey(new Date()), to: maKey(new Date()), type: "إجازة مرضية", text: "", img: "" }); toast("✅ تم رفع العذر للمدرسة");
  };
  const sendNote = async () => {
    const t = note.trim(); if (!t) return; setBusy(true); const id = ptId();
    const v = { id, nh: me.nh, sname: me.name, ck: me.ck, text: t.slice(0, 1000), at: Date.now() };
    const ok = await maPut(`${PT_NOTES}/${id}`, v); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الإرسال"); return; }
    ptIdxSet("note", v); setD(p => ({ ...p, notes: [v, ...p.notes] })); setNote(""); toast("✅ وصلت ملاحظتك للمدرسة");
  };
  // رفع عذر ليوم غياب بعينه من قائمة الغياب
  const sendDayExc = async () => {
    const f = dayExc; if (!f) return; if (!f.text.trim() && f.type === "أخرى") { alert("اكتب تفاصيل العذر"); return; }
    setBusy(true); const dupM = await excDupCheck(me.sid, me.name, [f.dk]).catch(() => ""); if (dupM) { setBusy(false); alert("⚠️ " + dupM); return; } const id = ptId(); const now = Date.now();
    const v = { id, nh: me.nh, sname: me.name, ck: me.ck, sid: me.sid, from: f.dk, to: f.dk, type: f.type, text: f.text.trim().slice(0, 800), img: f.img || "", status: "new", src: "day", at: now, pAt: now };
    const ok = await maPut(`${PT_EXC}/${id}`, v); setBusy(false);
    if (!ok) { alert("⚠️ تعذّر الإرسال — قد يكون المرفق كبيراً"); return; }
    ptIdxSet("exc", v); setD(p => ({ ...p, exc: [v, ...p.exc] })); setDayExc(null); setThr(id); toast("✅ وصل العذر للمدرسة — تظهر حالته أمام اليوم");
  };
  const updExc = nx => setD(p => ({ ...p, exc: p.exc.map(y => y.id === nx.id ? nx : y) }));
  const updNote = nx => setD(p => ({ ...p, notes: p.notes.map(y => y.id === nx.id ? nx : y) }));
  const excSt = s => s === "ok" ? ["✅ مقبول", "#dcfce7", "#15803d"] : s === "no" ? ["❌ مرفوض", "#fee2e2", "#b91c1c"] : ["⏳ قيد المراجعة", "#fef3c7", "#b45309"];
  const disc = tab === "home" ? null : gdDisc(d);
  const tabs = [["home", "🏠 لوحتي"], ...(remOn ? [["rem", "📐 أسئلتي العلاجية"]] : []), ...(/^3-/.test(String(me.ck || "")) ? [["central", "🎯 الاختبارات المركزية"]] : []), ...(stdOn ? [["std", "📏 الاختبارات المعيارية"]] : []), ["wplan", "🗓️ الخطة الأسبوعية"], ["tplan", "📚 الخطة الفصلية"], ["file", "🧾 الملف الشامل"], ["grades", "🎓 نتائجي واختباراتي"], ["attx", "📈 مؤشرات المواظبة"], ["uniform", "👔 الزي المدرسي"], ["wk", "📬 ملخص الأسبوع"], ["qrn", "📖 حلقة القرآن"], ["tt", "🗓️ جدولي"], ["perf", "📈 تقريري"], ["pnotes", "📒 ملاحظات الحصص"], ["level", "🗣️ ماذا قال المعلمون"], ["week", "🏅 الأسبوع والأوسمة"], ["abs", `🚫 الغياب${d ? ` (${maAr(d.abs.length)})` : ""}`], ["late", `⏰ التأخر${d ? ` (${maAr(d.lat.length)})` : ""}`], ["beh", `📝 السلوك${d && d.bn ? ` (${maAr(d.bn.length)})` : ""}`], ["alerts", `📨 التنبيهات والدعوات${d && d.reps && d.reps.filter(GD_PENDING).length ? ` (${maAr(d.reps.filter(GD_PENDING).length)} جديد)` : ""}`], ["daily", "📒 المتابعة اليومية"], ["ann", "📣 الإعلانات"], ["exc", "📝 الأعذار"], ["note", "💬 ملاحظة للمدرسة"], ["voice", `🗣️ صوتك مسموع${vUn && tab !== "voice" ? ` 🔴 ${maAr(vUn)} رد جديد` : ""}`], ["talent", "🌟 اكتشف موهبتك"]];
  return (
    <div className="ma pt px-3 md:px-6 py-5" dir="rtl" style={{ minHeight: "100vh", background: disc ? disc.b.bg : "linear-gradient(180deg,#eff6ff,#f8fafc)", transition: "background .6s" }}>
      <style>{MA_CSS + PT_CSS + GD_CSS + (typeof scCSS !== "undefined" ? scCSS : "") + (disc ? `.gd-hero{box-shadow:0 0 0 3px ${disc.b.c2},0 24px 50px -30px ${disc.b.c}!important}.gd-tabs .on{background:${disc.b.c}!important;border-color:${disc.b.c}!important}` : "")}</style>
      {disc && <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 60, height: 5, background: `linear-gradient(90deg,${disc.b.c},${disc.b.c2})`, pointerEvents: "none" }} />}
      <div style={{ maxWidth: 980, margin: "0 auto" }} className="grid gap-4">
        {tab !== "home" && <GdDiscBar x={disc} />}
        {tab !== "home" && (() => { const excS = d ? absExcSet(d.sx, d.exc) : new Set(); const excN = d ? d.abs.filter(k => excS.has(k)).length : 0; const negN = d ? maArr(d.bn).filter(r => r.neg).length : 0; const posN = d ? maArr(d.bn).filter(r => !r.neg).length : 0; const sx = d && d.sx;
          const go = h => { window.location.hash = h; window.location.reload(); };
          return <div className="gd-hero">
          <div className="gd-hero-top">
            <div className="gd-av">{String(me.name || "؟").trim()[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="gd-eyebrow"><GdIco n="users" s={14} /> بوابة الطالب وولي الأمر</div>
              <div className="gd-name">{me.name}{meAdd && <span style={{ marginInlineStart: 8, fontSize: 12, fontWeight: 900, color: "#0e7490", background: "#cffafe", borderRadius: 999, padding: "2px 10px", verticalAlign: "middle", whiteSpace: "nowrap" }}>🆕 طالب جديد — أُضيف {(() => { try { return maHijri(maDate(meAdd)); } catch { return meAdd; } })()}</span>}</div>
              <div className="gd-sub">{maClassName(me.ck)} • {SP.name}</div>
            </div>
          </div>
          <div className="gd-acts">
            {String(me.ck).startsWith("3-") && <button className="gd-act" onClick={() => { try { localStorage.setItem("nafsbook-stu-v1", JSON.stringify({ id: me.sid, name: me.name, ck: me.ck, nh: me.nh, until: Date.now() + 30 * 864e5 })); } catch {} go("marji"); }}><GdIco n="book" s={16} /> مراجع نافس</button>}
            <button className="gd-act" onClick={() => { try { localStorage.setItem("rd-stu-v1", JSON.stringify({ id: me.sid, name: me.name, ck: me.ck, nh: me.nh, until: Date.now() + 30 * 864e5 })); } catch {} go("qiraa"); }}><GdIco n="book" s={16} /> اختبار القراءة</button>
            <button className="gd-act" onClick={() => { try { localStorage.setItem("zy-stu-v1", JSON.stringify({ sid: me.sid, name: me.name, ck: me.ck, until: Date.now() + 30 * 864e5 })); } catch {} go("zyara"); }}>👣 زياراتي</button>
            <button className="gd-act" onClick={() => { setTab("tt"); setTimeout(() => { const e = document.querySelector(".gtt"); if (e) e.scrollIntoView({ behavior: "smooth", block: "start" }); }, 250); }}>🗓️ جدولي</button><button className="gd-act" onClick={() => go("weekly")}><GdIco n="calendar" s={16} /> الخطة الأسبوعية</button>
            <button className="gd-act" onClick={() => go("termplan")}><GdIco n="layers" s={16} /> الخطة الفصلية</button>
            {onBack && <button className="gd-act" onClick={onBack}><GdIco n="home" s={16} /> الرئيسية</button>}
            <button className="gd-act out" onClick={logout}><GdIco n="logout" s={16} /> خروج</button>
          </div>
          {d && <div className="gd-kpis">
            {[["att", "check", sx && sx.attPct != null ? maAr(sx.attPct) + "٪" : "—", "نسبة الحضور", sx && sx.days ? `من ${maAr(sx.days)} يوم دراسي مرصود` : "", "file", sx && sx.attPct != null && sx.attPct < 90 ? "#dc2626" : "#16a34a"],
              ["abs", "ban", maAr(d.abs.length), "أيام الغياب", d.abs.length ? (excN ? `${maAr(excN)} بعذر • ${maAr(d.abs.length - excN)} بدون عذر` : "بدون عذر مقبول") : "لا غياب", "abs", d.abs.length >= GD_ABS_SUMMON ? "#b91c1c" : d.abs.length >= 3 ? "#c2410c" : "#0f766e"],
              ["late", "clock", maAr(d.lat.length), "مرات التأخر", sx && sx.lateMins ? `${maAr(sx.lateMins)} دقيقة إجمالًا` : d.lat.length ? "" : "لا تأخر", "late", d.lat.length >= GD_LATE_WARN ? "#b91c1c" : d.lat.length ? "#ea580c" : "#0f766e"],
              ["beh", "shield", maAr(negN), "ملاحظات سلوكية", posN ? `و${maAr(posN)} إيجابية` : negN ? "" : "سجل نظيف", "beh", negN >= GD_TH ? "#be123c" : negN ? "#d97706" : "#0f766e"]].map(([k, ic, v, l, sub, t, c]) => <button key={k} className="gd-kpi" style={{ "--c": c }} onClick={() => setTab(t)}><span className="i"><GdIco n={ic} s={18} /></span><b>{v}</b><small>{l}</small>{sub && <em>{sub}</em>}</button>)}
          </div>}
          {d && summ.some(x => x.v != null) && <div className="gd-lv">{summ.map(({ dm, v }) => <span key={dm.k}>{dm.t} {badge(dm.k, v)}</span>)}</div>}
        </div>; })()}
        <div className="gd-tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}><GdIco n={GD_TABI[k] || "file"} s={16} />{String(l).replace(/^[^؀-ۿ]+/, "")}</button>)}</div>
        {tab === "home" && d && <StuHome api={shX} me={me} d={d} H={SH} setTab={k => { setTab(k); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 40); }} acts={<>
          <button className="sh-b" onClick={() => setTab("tt")}>🗓️ جدولي</button><button className="sh-b" onClick={() => setTab("wplan")}>📚 الخطة الأسبوعية</button>
          {String(me.ck).startsWith("3-") && <button className="sh-b" onClick={() => { try { localStorage.setItem("nafsbook-stu-v1", JSON.stringify({ id: me.sid, name: me.name, ck: me.ck, nh: me.nh, until: Date.now() + 30 * 864e5 })); } catch {} window.location.hash = "marji"; window.location.reload(); }}>📖 مراجع نافس</button>}
          {String(me.ck).startsWith("2-") && <button className="sh-b" onClick={() => { window.location.hash = "mr2"; window.location.reload(); }}>📘 مراجعة الرياضيات</button>}
          {onBack && <button className="sh-b" onClick={onBack}>الرئيسية</button>}<button className="sh-b" onClick={logout}>خروج</button></>}>
        {d && me && me.sid && <GdCpLetter me={me} />}
        {me.sid && <React.Suspense fallback={null}><MadrasatiAlert api={mdrApi()} me={{ sid: me.sid, name: me.name }} /></React.Suspense>}
        {me.sid && <ExwBanner sid={me.sid} />}
        {d && me && me.sid && d.anns && <React.Suspense fallback={null}><AnnAckGuardian api={annAckApi()} me={{ sid: String(me.sid), name: me.name, ck: me.ck }} anns={d.anns} onOpen={a => { setTab("ann"); setOpenAnn(a.id); }} /></React.Suspense>}
        {d && me && me.sid && <GdNotesSign me={me} d={d} ack={bnAck} setAck={setBnAck} setTab={setTab} noPop />}
        {d && me && acX && !acX.ack && <GdAcad me={me} X={acX} setTab={setTab} noPop />}
        {d && me && dfyX.L.some(x => !dfyX.ack[x.dk]) && <GdDefy me={me} X={dfyX} />}
        {d && d.reps && d.reps.some(GD_PENDING) && (() => { const P = d.reps.filter(GD_PENDING); const inv = P.filter(r => r.type === "invite"); return <button type="button" onClick={() => setTab("alerts")} style={{ border: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "right", borderRadius: 20, padding: "12px 16px", color: "#fff", display: "flex", alignItems: "center", gap: 12, background: inv.length ? "linear-gradient(135deg,#4c1d95,#7c3aed)" : "linear-gradient(135deg,#7f1d1d,#dc2626)", boxShadow: "0 14px 28px -18px rgba(124,58,237,.8)" }}>
          <span style={{ width: 46, height: 46, flex: "none", borderRadius: 14, display: "grid", placeItems: "center", background: "rgba(255,255,255,.18)" }}><GdIco n={inv.length ? "mail" : "bell"} s={24} /></span><span><b style={{ fontSize: 16 }}>{inv.length ? `دعوة من المدرسة لحضوركم${inv[0].date ? ` يوم ${maDay(maDate(inv[0].date))} ${mlFmtT(inv[0].time)}` : ""}` : `لديكم ${maAr(P.length)} تنبيه من المدرسة`}</b><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .92 }}>اضغط للاطلاع والرد — غياب ابنكم {d.abs.length ? `${maAr(d.abs.length)} يوم` : "لا يوجد"} • تأخره {d.lat.length ? `${maAr(d.lat.length)} مرة` : "لا يوجد"}</div></span></button>; })()}
        </StuHome>}
        {tab === "home" && d && me.sid && <><WeekCert api={VPI()} V={VC} me={me} X={WX} /><VoiceBoard api={VPI()} V={VC} me={me} compact onMore={() => { setTab("level"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 40); }} /></>}
        {tab === "home" && d && me.sid && <PushBell who={{ uid: "s_" + me.sid, n: me.name, r: "s", ck: me.ck }} />}
        {tab === "home" && d && <div className="pt-item grid gap-2"><b style={{ fontSize: 17, color: "#0b2d4a" }}>كل أقسام الحساب</b><div className="flex gap-2 flex-wrap">{tabs.filter(([k]) => k !== "home").map(([k, l]) => <button key={k} className="ma-btn" style={{ display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => { setTab(k); window.scrollTo({ top: 0 }); }}><GdIco n={GD_TABI[k] || "file"} s={16} />{String(l).replace(/^[^؀-ۿ]+/, "")}</button>)}</div></div>}
        {tab === "ann" && SH && <StuAlerts L={SH.L} setTab={setTab} max={12} />}
        {tab === "ann" && <>
        {d && (() => { const negN = maArr(d.bn).filter(r => r.neg).length; const L = gdLvl(d.abs.length);
          const msgs = [L && `الغياب ${maAr(d.abs.length)} أيام — ${L.t}`, d.lat.length >= GD_LATE_WARN && `التأخر الصباحي ${maAr(d.lat.length)} مرات — تأخر متكرر`, negN >= GD_TH && `${maAr(negN)} ملاحظات سلوكية`].filter(Boolean);
          return <div className="grid gap-2">
          <div className="flex gap-2 flex-wrap items-stretch">
            {msgs.length ? <div className="gd-warn" style={{ flex: "1 1 260px" }}><GdIco n="alert" s={24} /><div><b>تنبيه لولي الأمر</b>{msgs.join(" • ")}. نأمل المتابعة والتواصل مع المدرسة.</div></div>
              : <div className="gd-ok" style={{ flex: "1 1 260px" }}><GdIco n="star" s={24} /><div><b>وضع منتظم — بارك الله فيه</b>لا توجد تنبيهات على الغياب أو التأخر أو السلوك</div></div>}
            <button type="button" className={"gd-bell" + (fresh.length ? " on" : "")} onClick={() => { setBell(!bell); if (!bell) markSeen(); }}><GdIco n="bell" s={24} /><span>{fresh.length ? `${maAr(fresh.length)} جديد` : "آخر المستجدات"}</span></button>
          </div>
          {me.sid && <React.Suspense fallback={null}><MadrasatiAlert api={mdrApi()} me={{ sid: me.sid, name: me.name }} /></React.Suspense>}
          {me.sid && <ExwBanner sid={me.sid} />}
          {me.sid && <PushBell who={{ uid: "s_" + me.sid, n: me.name, r: "s", ck: me.ck }} />}
          {typeof Notification !== "undefined" && Notification.permission === "default" && <button type="button" className="ma-btn" style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 6 }} onClick={() => Notification.requestPermission().then(() => setBell(b => b))}><GdIco n="bell" s={16} /> تفعيل الإشعارات على الجهاز</button>}
          {bell && <div className="pt-item" style={{ border: "1.5px solid #e2e8f0" }}><div className="flex items-center gap-2"><b style={{ fontSize: 15, flex: 1, display: "flex", alignItems: "center", gap: 8 }}><GdIco n="bell" s={18} /> آخر ما سُجّل لابنكم</b><button className="ma-btn" onClick={() => setBell(false)}>إغلاق</button></div>{EV.length ? <div className="grid gap-1 mt-2">{EV.slice(0, 25).map(e => <div key={e.id} className="gd-row" style={{ borderRight: `4px solid ${e.c}` }}><span className="gd-tli" style={{ "--c": e.c }}><GdIco n={e.ic === "🚫" ? "ban" : e.ic === "⏰" ? "clock" : "shield"} s={16} /></span><b style={{ flex: 1, color: e.c, fontSize: 13.5 }}>{e.t}</b><span className="h">{maDay(maDate(e.k))} {asmHij(maDate(e.k), false)}</span>{!seen.includes(e.id) && fresh.some(f => f.id === e.id) && <span className="gd-tag" style={{ background: "#dc2626", color: "#fff" }}>جديد</span>}</div>)}</div> : <div style={{ color: "#15803d", fontWeight: 900, marginTop: 6 }}>لا يوجد غياب أو تأخر أو ملاحظات</div>}</div>}
        </div>; })()}
        {d && me && me.sid && <GdCpLetter me={me} />}
        {d && me && me.sid && d.anns && <React.Suspense fallback={null}><AnnAckGuardian api={annAckApi()} me={{ sid: String(me.sid), name: me.name, ck: me.ck }} anns={d.anns} onOpen={a => { setTab("ann"); setOpenAnn(a.id); }} /></React.Suspense>}
        {d && me && me.sid && <React.Suspense fallback={null}><UniformAlertL api={ufApi()} me={{ sid: String(me.sid), ck: me.ck, name: me.name }} onOpen={() => { setTab("uniform"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); }} /></React.Suspense>}
        {d && me && me.sid && <GdNotesSign me={me} d={d} ack={bnAck} setAck={setBnAck} setTab={setTab} />}
        {d && me && <GdAcad me={me} X={acX} setTab={setTab} />}
        {me && <React.Suspense fallback={null}><XtBannerG grade={String(me.ck || "")[0]} name={me.name} /></React.Suspense>}
        {me && String(me.ck || "")[0] === "2" && <a href="#mr2" onClick={e => { e.preventDefault(); window.location.hash = "mr2"; window.location.reload(); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 16, background: "linear-gradient(135deg,#fffbeb,#fff)", border: "1.5px solid #e2c56b", color: "#0b2d4a", fontWeight: 900, textDecoration: "none" }}><span style={{ fontSize: 24 }}>📘</span><span style={{ flex: 1 }}>مراجعة الرياضيات استعداداً للاختبار المركزي<br /><small style={{ fontWeight: 700, color: "#64748b" }}>١٢٠ سؤالاً مع الحل والشرح</small></span><span>←</span></a>}
        {me && <React.Suspense fallback={null}><XtSeatG load={() => maGet("school-xplan/lj")} sid={me.sid} name={me.name} /></React.Suspense>}
        {d && me && <GdDefy me={me} X={dfyX} />}
        {d && d.reps && d.reps.some(GD_PENDING) && (() => { const P = d.reps.filter(GD_PENDING); const inv = P.filter(r => r.type === "invite"); return <button type="button" onClick={() => setTab("alerts")} style={{ border: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "right", borderRadius: 20, padding: "12px 16px", color: "#fff", display: "flex", alignItems: "center", gap: 12, background: inv.length ? "linear-gradient(135deg,#4c1d95,#7c3aed)" : "linear-gradient(135deg,#7f1d1d,#dc2626)", boxShadow: "0 14px 28px -18px rgba(124,58,237,.8)" }}>
          <span style={{ width: 46, height: 46, flex: "none", borderRadius: 14, display: "grid", placeItems: "center", background: "rgba(255,255,255,.18)" }}><GdIco n={inv.length ? "mail" : "bell"} s={24} /></span><span><b style={{ fontSize: 16 }}>{inv.length ? `دعوة من المدرسة لحضوركم${inv[0].date ? ` يوم ${maDay(maDate(inv[0].date))} ${mlFmtT(inv[0].time)}` : ""}` : `لديكم ${maAr(P.length)} تنبيه من المدرسة`}</b><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .92 }}>اضغط للاطلاع والرد — غياب ابنكم {d.abs.length ? `${maAr(d.abs.length)} يوم` : "لا يوجد"} • تأخره {d.lat.length ? `${maAr(d.lat.length)} مرة` : "لا يوجد"}</div></span></button>; })()}
        {d && tab !== "file" && <GdSummons me={me} d={d} compact onRep={v => setD(x => ({ ...x, reps: [v, ...maArr(x.reps)] }))} />}
        {tab !== "talent" && Date.now() < new Date("2026-12-28T23:59:00+03:00").getTime() && (() => { let off = false; try { off = localStorage.getItem("tl-ban") === "1"; } catch {} return off ? null : <div style={{ display: "flex", alignItems: "center", gap: 12, borderRadius: 18, padding: "10px 14px", color: "#fff", background: "linear-gradient(135deg,#1e1b4b,#312e81 60%,#6d28d9)", borderBottom: "3px solid #c9a227" }}><span style={{ fontSize: 30 }}>🌟</span><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>اكتشف <span style={{ color: "#fcd34d" }}>موهبتك</span> — مقياس موهبة ١٤٤٨</b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .92 }}>يغلق التسجيل خلال {maAr(Math.max(0, Math.ceil((new Date("2026-12-28T23:59:00+03:00").getTime() - Date.now()) / 864e5)))} يوماً — تعرّف على البرنامج وسجّل رغبتك لترشحك المدرسة</div></div><button onClick={() => setTab("talent")} style={{ fontFamily: "inherit", fontWeight: 900, border: "none", borderRadius: 12, padding: "8px 14px", background: "#c9a227", color: "#1e1b4b", cursor: "pointer" }}>اكتشف الآن</button><button aria-label="إخفاء" onClick={e => { try { localStorage.setItem("tl-ban", "1"); } catch {} e.currentTarget.parentElement.style.display = "none"; }} style={{ background: "none", border: "none", color: "#fff", opacity: .7, cursor: "pointer", fontSize: 16 }}>✕</button></div>; })()}
        {tab !== "voice" && (() => { let off = false; try { off = localStorage.getItem("vc-ban") === "1"; } catch {} return off ? null : <div style={{ display: "flex", alignItems: "center", gap: 12, borderRadius: 18, padding: "10px 14px", color: "#fff", background: "linear-gradient(135deg,#0b2545,#1e3a8a)", borderBottom: "3px solid #c9a227", boxShadow: "0 10px 24px -16px #0b2545" }}><span style={{ fontSize: 30 }}>🗣️</span><div style={{ flex: 1 }}><b style={{ fontSize: 16 }}>صوتك <span style={{ color: "#f5d77a" }}>مسموع</span></b><div style={{ fontSize: 12.5, fontWeight: 700, opacity: .92 }}>شاركنا متطلباتك وملاحظاتك ومقترحاتك، وقيّم جودة عمل المدرسة</div></div><button onClick={() => setTab("voice")} style={{ fontFamily: "inherit", fontWeight: 900, border: "none", borderRadius: 12, padding: "8px 14px", background: "#c9a227", color: "#0b2545", cursor: "pointer" }}>شارك الآن</button><button aria-label="إخفاء" onClick={e => { try { localStorage.setItem("vc-ban", "1"); } catch {} e.currentTarget.parentElement.style.display = "none"; }} style={{ background: "none", border: "none", color: "#fff", opacity: .7, cursor: "pointer", fontSize: 16 }}>✕</button></div>; })()}
        </>}
        {!d ? <div className="p-10 text-center font-bold text-gray-400">جاري التحميل…</div> : (
          <div className="grid gap-3">
            {tab === "file" && <GuardianDossier me={me} d={d} setTab={setTab} onRep={v => setD(x => ({ ...x, reps: [v, ...maArr(x.reps)] }))} />}{tab === "qrn" && <React.Suspense fallback={RD_WAIT}><QuranStudent api={qrnApi()} me={me} /></React.Suspense>}{tab === "perf" && <GuardianPerf me={me} />}{tab === "pnotes" && <GuardianPeriodNotes me={me} />}
            {tab === "level" && <VoiceBoard api={VPI()} V={VC} me={me} />}
            {tab === "alerts" && <GdAlerts reps={d.reps} onResp={(id, v) => setD(x => ({ ...x, reps: x.reps.map(r => r.id === id ? { ...r, resp: v } : r) }))} />}
            {tab === "daily" && <GuardianDaily me={me} />}
            {tab === "tt" && <GuardianTT me={me} />}
            {tab === "week" && <WeekCert api={VPI()} V={VC} me={me} X={WX} showLog />}{tab === "week" && <GuardianWeek me={me} reps={d.reps} />}
            {tab === "talent" && <React.Suspense fallback={RD_WAIT}><TalentStudent api={talentApi()} me={{ sid: me.sid || "n" + asmK(me.name), name: me.name, ck: me.ck }} /></React.Suspense>}
            {tab === "attx" && <React.Suspense fallback={RD_WAIT}>{d && d.sx ? <AttInsights s={d.sx} defy={dfyX.days} name={me.name} hijri={dk => maHijri(maDate(dk))} /> : <div className="pt-item text-center" style={{ fontWeight: 800, color: "#64748b" }}>لا توجد سجلات حضور كافية بعد.</div>}</React.Suspense>}
            {tab === "uniform" && <React.Suspense fallback={RD_WAIT}><UniformGuardian api={ufApi()} me={{ sid: String(me.sid), ck: me.ck, name: me.name }} /></React.Suspense>}
            {tab === "rem" && <React.Suspense fallback={RD_WAIT}><RemStudent api={remApi()} me={{ sid: me.sid, ck: me.ck, name: me.name }} /></React.Suspense>}
            {tab === "voice" && <React.Suspense fallback={RD_WAIT}><VoiceGuardian api={voiceApi()} me={{ sid: me.sid || "n" + asmK(me.name), name: me.name, ck: me.ck }} /></React.Suspense>}
            {(tab === "wplan" || tab === "tplan") && <PvWho key={tab} k={tab === "wplan" ? "w" : "t"} sid={me.sid} render={who => tab === "wplan" ? <React.Suspense fallback={RD_WAIT}><div style={{ margin: "0 -8px", borderRadius: 18, overflow: "hidden" }}><WplanPubL embedded who={who} /></div></React.Suspense> : <TermPlanPublic who={who} />} />}
            {tab === "std" && <React.Suspense fallback={RD_WAIT}><StdStudentL api={meetApi()} me={{ sid: String(me.sid) }} /></React.Suspense>}
            {tab === "central" && <React.Suspense fallback={RD_WAIT}><div style={{ margin: "0 -8px" }}><CxStudentL api={meetApi()} me={{ sid: String(me.sid), name: me.name, ck: me.ck }} /></div></React.Suspense>}
            {tab === "wk" && <React.Suspense fallback={RD_WAIT}><ParentWeekly api={impApi()} me={{ ...me, sid: me.sid || "n" + asmK(me.name) }} /></React.Suspense>}{(tab === "grades" || tab === "diag" || tab === "nafes" || tab === "p1") && <StuAllResults me={me} />}
            {tab === "abs" && <><NoticeBanner k="exc" rules={false} /><ExcRules compact /></>}
            {tab === "abs" && (() => { const excS = absExcSet(d.sx, d.exc); const n = d.abs.length, en = d.abs.filter(k => excS.has(k)).length; const sx = d.sx; return <div className="pt-item grid gap-2">
              <div className="flex items-center gap-2 flex-wrap"><span className="gd-ch" style={{ background: "#fee2e2", color: "#b91c1c" }}><GdIco n="ban" /></span><b style={{ fontSize: 16 }}>الغياب: {maAr(n)} {n === 1 ? "يوم" : "أيام"}</b>{sx && sx.days ? <span className="gd-tag" style={{ background: "#f1f5f9", color: "#334155" }}>{maAr(Math.round(1000 * n / sx.days) / 10)}٪ من {maAr(sx.days)} يوم دراسي مرصود</span> : null}{en > 0 && <span className="gd-tag" style={{ background: "#dcfce7", color: "#15803d" }}>بعذر مقبول: {maAr(en)}</span>}{n - en > 0 && <span className="gd-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>بدون عذر: {maAr(n - en)}</span>}</div>
              {n ? d.abs.map((k, i) => { const ex = d.exc.filter(x => x.from <= k && (x.to || x.from) >= k).sort((a, b) => b.at - a.at)[0]; const st = ex ? (ex.status || "new") : ""; const ok = st === "ok";
                const xs = excS.has(k); const tag = xs && !ok ? ["بعذر (اعتمدته المدرسة)", "#dcfce7", "#15803d"] : ok && !xs ? ["بدون عذر (قرار المدرسة)", "#fef2f2", "#b91c1c"] : ok ? ["بعذر مقبول", "#dcfce7", "#15803d"] : st === "new" ? ["العذر قيد المراجعة", "#fef3c7", "#92400e"] : st === "no" ? ["لم يُقبل العذر", "#fee2e2", "#b91c1c"] : ["بدون عذر", "#fef2f2", "#b91c1c"];
                const nM = ex ? (() => { const M = Object.values(ptObj(ex.msgs)); return M.length + (ex.reply && !M.some(m => m && m.who === "s" && m.t === ex.reply) ? 1 : 0); })() : 0; const canUp = !ex || st === "no";
                return <div key={k} className="grid gap-2"><div className="gd-row" style={{ borderRight: `4px solid ${tag[2]}` }}><span className="h" style={{ minWidth: 18 }}>{maAr(n - i)}</span><span className="d">{maDay(maDate(k))}</span><span className="h">{maHijri(maDate(k))} • {maGreg(maDate(k))}</span>
                  <span className="flex gap-2 flex-wrap items-center" style={{ marginInlineStart: "auto" }}><span className="gd-tag" style={{ background: tag[1], color: tag[2] }}>{tag[0]}</span>
                    {ex && <button className="gd-btn" onClick={() => setThr(thr === ex.id ? "" : ex.id)}><GdIco n="msg" s={14} /> {nM ? `التعليقات (${maAr(nM)})` : "تعليق"}</button>}
                    {canUp && <button className="gd-btn pri" onClick={() => setDayExc(dayExc && dayExc.dk === k ? null : { dk: k, type: "إجازة مرضية", text: "", img: "" })}><GdIco n="pen" s={14} /> {st === "no" ? "رفع عذر آخر" : "رفع عذر"}</button>}</span></div>
                  {dayExc && dayExc.dk === k && <div className="gd-dexc">
                    <b style={{ fontSize: 13.5, display: "flex", alignItems: "center", gap: 6 }}><GdIco n="doc" s={16} /> عذر غياب يوم {maDay(maDate(k))} {maHijri(maDate(k))}</b>
                    <div className="flex gap-2 flex-wrap">{EXC_TYPES.map(t => <button key={t} className={`gd-chip ${dayExc.type === t ? "on" : ""}`} onClick={() => setDayExc({ ...dayExc, type: t })}>{t}</button>)}</div>
                    <ExcProofHint type={dayExc.type} />
                    <textarea className="ma-inp" style={{ minHeight: 64, padding: 10 }} value={dayExc.text} maxLength={800} onChange={e => setDayExc({ ...dayExc, text: e.target.value })} placeholder={dayExc.type === "أخرى" ? "اكتب سبب الغياب…" : "تفاصيل إضافية (اختياري)"} />
                    <div className="flex gap-2 flex-wrap items-center"><label className="gd-btn" style={{ cursor: "pointer" }}><GdIco n="file" s={14} /> إرفاق تقرير أو صورة<input type="file" accept="image/*" hidden onChange={async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; const u = await licCompressImage(f); setDayExc(x => ({ ...x, img: u })); }} /></label>{dayExc.img && <img src={dayExc.img} alt="" style={{ height: 44, borderRadius: 8, border: "1px solid #e2e8f0" }} />}
                      <span style={{ marginInlineStart: "auto" }} className="flex gap-2"><button className="ma-btn pri" disabled={busy} onClick={sendDayExc}>{busy ? "⏳" : "إرسال العذر للمدرسة"}</button><button className="ma-btn" onClick={() => setDayExc(null)}>إلغاء</button></span></div>
                  </div>}
                  {ex && ex.reply && st !== "new" && thr !== ex.id && <div style={{ marginInlineStart: 14, background: ok ? "#f0fdf4" : "#fef2f2", border: `1px dashed ${ok ? "#86efac" : "#fca5a5"}`, borderRadius: 10, padding: "6px 10px", fontSize: 13, fontWeight: 800, color: ok ? "#14532d" : "#7f1d1d" }}>💬 رد الإدارة: {ex.reply}{ex.replyBy ? <small style={{ color: "#64748b", fontWeight: 700 }}> — {ex.replyBy}</small> : null}</div>}
                  {ex && thr === ex.id && <div style={{ paddingInlineStart: 14 }}><div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>عذر: {ex.type}{ex.text ? ` — ${ex.text}` : ""}</div><GdThread x={ex} path={`${PT_EXC}/${ex.id}`} who="p" by={`ولي أمر ${String(me.name).split(" ")[0]}`} k="exc" onUpd={updExc} /></div>}
                </div>; }) : <div className="gd-ok"><GdIco n="star" s={22} /><div><b>لا يوجد غياب مسجّل</b>بارك الله فيه</div></div>}
              <div className="gd-how">المصدر: كشف الحضور اليومي لفصل الطالب كما رصده المعلم أو وكيل شؤون الطلاب. يمكنكم رفع عذر لأي يوم من أمامه مباشرة، فيصل لإدارة المدرسة فورًا، وتظهر حالته هنا (قيد المراجعة / مقبول / لم يُقبل) مع ردود المدرسة وتعليقاتكم.</div>
            </div>; })()}
            {tab === "late" && d.reps && d.reps.filter(r => r.type !== "week" && r.type !== "warn").map(r => <div key={r.id} className="pt-item" style={{ borderRight: "4px solid #ea580c", background: "linear-gradient(90deg,#fff7ed,#fff)" }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14.5 }}>📄 {r.title}</b><span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{ptWhen(r.at)}</span></div><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap", marginTop: 6 }}>{r.text}</div><div className="flex gap-2 mt-2"><span className="pt-st" style={{ background: "#ffedd5", color: "#9a3412" }}>⏰ {maAr(r.n)} مرة</span><span className="pt-st" style={{ background: "#ffedd5", color: "#9a3412" }}>⏱ {maAr(r.m)} دقيقة</span></div></div>)}
            {tab === "beh" && <div className="pt-item">{maArr(d.bn).length ? <div className="grid gap-2">{d.bn.map((x, i) => <div key={i} className="flex items-center gap-3 flex-wrap" style={{ padding: "8px 10px", borderRadius: 12, background: x.neg ? "#fff1f2" : "#f0fdf4", borderRight: `4px solid ${x.neg ? "#be123c" : "#15803d"}` }}><b style={{ fontSize: 14 }}>{maDay(maDate(x.dk))} {maHijri(maDate(x.dk))}</b><span style={{ fontSize: 13.5, fontWeight: 800, color: x.neg ? "#be123c" : "#15803d" }}>{x.ct}</span>{x.note && <span style={{ fontSize: 12.5, color: "#475569", fontWeight: 700 }}>{x.note}</span>}{x.by && <small style={{ color: "#94a3b8", fontWeight: 700 }}>({x.by})</small>}{x.id && (bnAck[x.id] ? <span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 900, color: "#15803d", background: "#dcfce7", borderRadius: 999, padding: "2px 9px" }}>✍️ وقّعتم {maHijri(new Date(bnAck[x.id].at))}</span> : bnNeedSign(x) ? <span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 900, color: "#b45309", background: "#fef3c7", borderRadius: 999, padding: "2px 9px" }}>⏳ بانتظار توقيعكم</span> : null)}</div>)}</div> : <div className="text-center" style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا توجد ملاحظات سلوكية مسجّلة</div>}</div>}
            {tab === "late" && <NoticeBanner k="late" />}
            {tab === "late" && (() => { const sx = d.sx; const n = d.lat.length; return <div className="pt-item grid gap-2">
              <div className="flex items-center gap-2 flex-wrap"><span className="gd-ch" style={{ background: "#ffedd5", color: "#c2410c" }}><GdIco n="clock" /></span><b style={{ fontSize: 16 }}>التأخر الصباحي: {maAr(n)} {n === 1 ? "مرة" : "مرات"}</b>{sx && sx.lateMins ? <span className="gd-tag" style={{ background: "#fff7ed", color: "#c2410c" }}>{maAr(sx.lateMins)} دقيقة إجمالًا • المتوسط {maAr(sx.lateAvg)} د</span> : null}{sx && sx.lateP1 ? <span className="gd-tag" style={{ background: "#fee2e2", color: "#b91c1c" }}>بعد بداية الحصة الأولى: {maAr(sx.lateP1)}</span> : null}</div>
              {n ? d.lat.map((x, i) => <div key={i} className="gd-row" style={{ borderRight: `4px solid ${x.p1 ? "#dc2626" : "#f59e0b"}` }}><span className="h" style={{ minWidth: 18 }}>{maAr(n - i)}</span><span className="d">{maDay(maDate(x.dk))}</span><span className="h">{maHijri(maDate(x.dk))}</span><span className="gd-tag" style={{ background: "#fff7ed", color: "#c2410c" }}>وصل {x.time ? maAr(x.time) : "—"}{x.mins ? ` • ${maAr(x.mins)} دقيقة` : ""}</span>{x.reason && <span className="h" style={{ marginInlineStart: "auto" }}>السبب: {x.reason}</span>}</div>) : <div className="gd-ok"><GdIco n="star" s={22} /><div><b>لا يوجد تأخر مسجّل</b>حضور في الموعد دائمًا</div></div>}
              <div className="gd-how">المصدر: سجل التأخر الصباحي. الدقائق محسوبة من وقت بداية الطابور الصباحي إلى وقت وصول الطالب المسجّل.</div>
            </div>; })()}
            {tab === "ann" && (d.anns.length ? d.anns.map(a => { const cs = ptVals(d.comm[a.id]).sort((x, y) => x.at - y.at); const on = openAnn === a.id; return (
              <div key={a.id} className="pt-item">
                <button type="button" onClick={() => { setOpenAnn(on ? null : a.id); setCm(""); }} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%" }}>
                  <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15, flex: 1 }}>📣 <AnnT a={a} /></b>{a.priority === "عاجل" && <span className="pt-st" style={{ background: "#fee2e2", color: "#b91c1c" }}>عاجل</span>}<span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{a.date || ""} • 💬 {maAr(cs.length)}</span></div>
                </button>
                {on && <div style={{ marginTop: 10 }}>
                  <style>{ANN_HTML_CSS}</style><div style={{ fontSize: 14, lineHeight: 1.9, overflowWrap: "anywhere" }} className="ann-body annhtml" dangerouslySetInnerHTML={{ __html: annFit(a.content || "") }} />
                  {a.ack ? <React.Suspense fallback={null}><AnnAckBox api={annAckApi()} ann={a} me={me} /></React.Suspense> : null}
                  <div style={{ borderTop: "1px solid #eef2f6", marginTop: 12, paddingTop: 10 }} className="grid gap-2">
                    {cs.map(c => <div key={c.id} style={{ background: "#f8fafc", borderRadius: 12, padding: "8px 12px" }}><div style={{ fontSize: 12, fontWeight: 900, color: "#2563eb" }}>{c.by} <span style={{ color: "#94a3b8", fontWeight: 700 }}>{ptWhen(c.at)}</span></div><div style={{ fontSize: 13.5, fontWeight: 700 }}>{c.text}</div>{c.reply && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e", marginTop: 4 }}>↩ المدرسة: {c.reply}</div>}</div>)}
                    <div className="flex gap-2"><input className="ma-inp" value={cm} maxLength={600} onChange={e => setCm(e.target.value)} placeholder="✍️ اكتب تعليقك…" onKeyDown={e => e.key === "Enter" && addComment(a)} /><button className="ma-btn pri" disabled={busy || !cm.trim()} onClick={() => addComment(a)}>إرسال</button></div>
                  </div>
                </div>}
              </div>); }) : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد إعلانات</div>)}
            {tab === "exc" && <>
              <NoticeBanner k="exc" rules={false} />
              <ExcRules onPick={t => setExc(x => ({ ...x, type: t }))} picked={exc.type} />
              <div className="pt-item grid gap-3">
                <b style={{ fontSize: 15 }}>📝 رفع عذر غياب</b>
                <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))" }}>
                  <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>من تاريخ<input type="date" className="ma-inp" value={exc.from} onChange={e => setExc({ ...exc, from: e.target.value, to: exc.to < e.target.value ? e.target.value : exc.to })} /><small style={{ color: "#2563eb" }}>{exc.from ? maHijri(maDate(exc.from)) : ""}</small></label>
                  <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>إلى تاريخ<input type="date" className="ma-inp" value={exc.to} onChange={e => setExc({ ...exc, to: e.target.value })} /><small style={{ color: "#2563eb" }}>{exc.to ? maHijri(maDate(exc.to)) : ""}</small></label>
                  <label style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>نوع العذر<select className="ma-inp" value={exc.type} onChange={e => setExc({ ...exc, type: e.target.value })}>{EXC_TYPES.map(x => <option key={x}>{x}</option>)}</select></label>
                </div>
                <ExcProofHint type={exc.type} />
                <textarea className="ma-inp" rows={3} style={{ height: "auto", padding: 10 }} maxLength={800} value={exc.text} onChange={e => setExc({ ...exc, text: e.target.value })} placeholder="تفاصيل العذر (اختياري)…" />
                <div className="flex items-center gap-3 flex-wrap">
                  <label className="ma-btn" style={{ cursor: "pointer" }}>📎 إرفاق صورة (تقرير طبي…)<input type="file" accept="image/*" hidden onChange={async e => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; const u = await licCompressImage(f); setExc(x => ({ ...x, img: u })); }} /></label>
                  {exc.img && <><img src={exc.img} alt="" style={{ height: 56, borderRadius: 10, border: "1px solid #e2e8f0" }} /><button className="ma-btn" onClick={() => setExc({ ...exc, img: "" })}>✕</button></>}
                  <button className="ma-btn pri" style={{ marginRight: "auto", padding: "10px 22px" }} disabled={busy} onClick={sendExc}>{busy ? "⏳" : "📤 رفع العذر"}</button>
                </div>
              </div>
              {d.exc.map(x => { const [l, bg, c] = excSt(x.status); return <div key={x.id} className="pt-item"><div className="flex items-center gap-2 flex-wrap"><b>📝 {x.type}</b><span style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{maHijri(maDate(x.from))}{x.to !== x.from ? " — " + maHijri(maDate(x.to)) : ""}</span><span className="pt-st" style={{ background: bg, color: c, marginRight: "auto" }}>{l}</span></div>{x.text && <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>{x.text}</div>}<GdThread x={x} path={`${PT_EXC}/${x.id}`} who="p" by={`ولي أمر ${String(me.name).split(" ")[0]}`} k="exc" onUpd={updExc} /></div>; })}
            </>}
            {tab === "note" && <>
              <div className="pt-item grid gap-3">
                <b style={{ fontSize: 15 }}>💬 ملاحظة أو استفسار للمدرسة</b>
                <textarea className="ma-inp" rows={4} style={{ height: "auto", padding: 10 }} maxLength={1000} value={note} onChange={e => setNote(e.target.value)} placeholder="اكتب ملاحظتك أو استفسارك عن الطالب…" />
                <div><button className="ma-btn pri" style={{ padding: "10px 22px" }} disabled={busy || !note.trim()} onClick={sendNote}>📤 إرسال</button></div>
              </div>
              {d.notes.map(x => <div key={x.id} className="pt-item"><div style={{ fontSize: 12, fontWeight: 800, color: "#94a3b8" }}>{ptWhen(x.at)}</div><div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 4 }}>{x.text}</div>{!x.reply && !Object.values(ptObj(x.msgs)).some(m => m && m.who === "s") && <div style={{ fontSize: 12, fontWeight: 800, color: "#b45309", marginTop: 6 }}>⏳ بانتظار الرد</div>}<GdThread x={x} path={`${PT_NOTES}/${x.id}`} who="p" by={`ولي أمر ${String(me.name).split(" ")[0]}`} k="note" onUpd={updNote} /></div>)}
            </>}
          </div>
        )}
      </div>
      {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, fontSize: 13.5 }}>{msg}</div>}
    </div>
  );
}

function GuardianDaily({ me }) {
  const [d, setD] = useState(null); const [pc, setPc] = useState([]); const [open, setOpen] = useState(null); const [txt, setTxt] = useState(""); const [busy, setBusy] = useState(false); const [days, setDays] = useState(30);
  const load = async () => { const t = new Date(); const s = new Date(t); s.setDate(t.getDate() - days); const [r, p] = await Promise.all([sdRange(me.ck, maKey(s), maKey(t)), maGet(SD_PC)]); const rows = []; Object.entries(r || {}).forEach(([dk, recs]) => Object.entries(recs || {}).forEach(([tk, rec]) => { const v = rec && rec.items && rec.items[me.sid]; if (v) rows.push({ dk, tk, subject: rec.subject, by: rec.by, ...v }); })); rows.sort((a, b) => b.dk.localeCompare(a.dk)); setD(rows); setPc(ptVals(p).filter(x => x.nh === me.nh)); };
  useEffect(() => { load(); }, [days]);
  const send = async (r) => { const t = txt.trim(); if (!t) return; setBusy(true); const id = ptId(); const v = { id, nh: me.nh, sname: me.name, ck: me.ck, sid: me.sid, date: r.dk, subject: r.subject, tkey: r.tk, text: t.slice(0, 600), at: Date.now(), status: "new" }; const ok = await maPut(`${SD_PC}/${id}`, v); setBusy(false); if (!ok) { alert("⚠️ تعذّر الإرسال"); return; } setPc(p => [v, ...p]); setTxt(""); setOpen(null); };
  const chip = (c, i) => { const l = c.lv[i]; return l ? <span key={c.k} className="sc-badge" style={{ background: l[2], color: l[1] }}>{l[3]} {c.t}: {l[0]}</span> : null; };
  if (!d) return <div className="p-10 text-center font-bold text-gray-400">جاري التحميل…</div>;
  const tot = d.length, hw = d.filter(r => r.h != null), hwOk = hw.filter(r => r.h === 0).length;
  return (
    <div className="grid gap-3">
      <div className="pt-kpis">
        <div className="pt-kpi" style={{ "--c": "#0f766e", cursor: "default" }}><b>{maAr(tot)}</b><small>متابعة خلال {maAr(days)} يوماً</small></div>
        <div className="pt-kpi" style={{ "--c": "#15803d", cursor: "default" }}><b>{hw.length ? maAr(Math.round(hwOk / hw.length * 100)) + "٪" : "—"}</b><small>📚 إنجاز الواجبات</small></div>
        <div className="pt-kpi" style={{ "--c": "#2563eb", cursor: "default" }}><b>{maAr(d.filter(r => r.p === 0).length)}</b><small>🙋 مشاركة ممتازة</small></div>
        <div className="pt-kpi" style={{ "--c": "#b91c1c", cursor: "default" }}><b>{maAr(d.filter(r => r.b === 2).length)}</b><small>🤝 يحتاج متابعة</small></div>
      </div>
      <div className="flex gap-2">{[7, 30, 90].map(n => <button key={n} className={`ma-tab ${days === n ? "on" : ""}`} onClick={() => setDays(n)}>آخر {maAr(n)} يوماً</button>)}</div>
      {d.map((r, i) => { const mine = pc.filter(x => x.date === r.dk && x.tkey === r.tk); const k = r.dk + r.tk; return (
        <div key={k} className="pt-item">
          <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14 }}>📚 {r.subject}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{sdPL(r.dk)} • 👤 {r.by}</span></div>
          <div className="flex gap-1 flex-wrap mt-2">{SD_CR.map(c => r[c.k] != null ? chip(c, r[c.k]) : null)}</div>
          {SD_CR.filter(c => r[c.k + "n"]).map(c => <div key={c.k} style={{ fontSize: 13, fontWeight: 800, marginTop: 6, background: c.soft, borderRight: `3px solid ${c.ac}`, borderRadius: 10, padding: "6px 10px" }}><span style={{ color: c.ac }}>{c.ic} {c.t}:</span> <span style={{ color: SD_COL[+r[c.k + "c"] || 0] }}>{r[c.k + "n"]}</span></div>)}
          {r.n && <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 6, background: "#fffbeb", borderRadius: 10, padding: "6px 10px" }}>📝 {r.n}</div>}
          {mine.map(x => <div key={x.id} style={{ marginTop: 6, fontSize: 13, fontWeight: 700, background: "#f0f9ff", borderRadius: 10, padding: "6px 10px" }}>💬 {x.text} <span style={{ color: x.status === "ok" ? "#15803d" : "#b45309", fontWeight: 900 }}>— {x.status === "ok" ? "✅ تم قبول ملاحظتك" : "⏳ بانتظار الاطلاع"}</span>{x.reply && <div style={{ color: "#0f766e", fontWeight: 800 }}>↩ {x.reply}</div>}</div>)}
          {open === k ? <div className="flex gap-2 mt-2"><input className="ma-inp" autoFocus value={txt} maxLength={600} onChange={e => setTxt(e.target.value)} placeholder="✍️ ملاحظتك للمعلم…" /><button className="ma-btn pri" disabled={busy || !txt.trim()} onClick={() => send(r)}>إرسال</button></div> : <button className="ma-btn" style={{ marginTop: 8, padding: "4px 12px", fontSize: 12 }} onClick={() => { setOpen(k); setTxt(""); }}>💬 إضافة ملاحظة</button>}
        </div>); })}
      {!d.length && <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد متابعات مسجّلة في هذه الفترة</div>}
    </div>
  );
}

function fgCalcPublic(sheet, st) {
  const num = v => { const n = parseFloat(String(v ?? "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))); return isNaN(n) ? null : n; };
  const nE = c => Math.max(1, Math.min(10, parseInt(c.entries) || 1)); const keys = c => nE(c) > 1 ? Array.from({ length: nE(c) }, (_, k) => `${c.id}#${k}`) : [c.id];
  const em = c => (+c.max || 0) / nE(c); const w = c => (+c.weight > 0 ? +c.weight : 1);
  const raw = c => { const v = keys(c).map(k => num(st.scores?.[k])).filter(n => n != null).map(n => Math.min(Math.max(n, 0), em(c))); return v.length ? Math.min(v.reduce((a, b) => a + b, 0), +c.max || 0) : null; };
  const cols = maArr(sheet.cols).map(c => ({ c, v: raw(c) }));
  const groups = maArr(sheet.groups).map(g => { const cs = cols.filter(x => x.c.groupId === g.id); const got = cs.reduce((a, x) => a + (x.v == null ? 0 : x.v * w(x.c)), 0); const max = cs.reduce((a, x) => a + (+x.c.max || 0) * w(x.c), 0); return { g, cs, got: Math.round(got * 100) / 100, max: Math.round(max * 100) / 100, any: cs.some(x => x.v != null) }; });
  const total = Math.round(groups.reduce((a, x) => a + x.got, 0) * 100) / 100, max = Math.round(groups.reduce((a, x) => a + x.max, 0) * 100) / 100;
  return { groups, total, max, any: groups.some(x => x.any) };
}

// ══════════ 🎓 نتائجي واختباراتي — صفحة واحدة تجمع كل ما يخص الطالب أكاديمياً (لولي الأمر وللمدرسة عند البحث بالهوية) ══════════
const SAR_BK = [["math", "📐", "الرياضيات", "#4338ca"], ["sci", "🔬", "العلوم", "#0e7490"], ["ar", "📖", "لغتي", "#15803d"]];
const sarKey = sid => String(sid || "").replace(/[.#$[\]/]/g, "");
function SarNafsTrain({ me, X }) {
  if (!X) return <div className="pt-item text-center" style={{ color: "#94a3b8" }}>⏳</div>;
  const any = SAR_BK.some(([b]) => X.pre[b] || X.qr[b]);
  if (!any) return <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>📭 لم يبدأ الطالب التدريب في مراجع نافس بعد</div>;
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>{SAR_BK.map(([b, ic, t, c]) => { const pr = X.pre[b], q = X.qr[b]; const acc = q && q.g ? Math.round(q.c / q.g * 100) : null;
    return <div key={b} style={{ background: "#fff", borderRadius: 18, border: "1px solid #e2e8f0", borderTop: `5px solid ${c}`, padding: 12, display: "grid", gap: 8 }}>
      <b style={{ color: c, fontSize: 15 }}>{ic} {t}</b>
      <div style={{ display: "flex", gap: 6 }}>
        <div style={{ flex: 1, textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "6px 2px" }}><b style={{ display: "block", fontSize: 20, color: pr != null ? c : "#94a3b8" }}>{pr != null ? maAr(pr) + "٪" : "—"}</b><small style={{ fontWeight: 800, color: "#64748b", fontSize: 11 }}>الاختبار القبلي</small></div>
        <div style={{ flex: 1, textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "6px 2px" }}><b style={{ display: "block", fontSize: 20, color: q ? c : "#94a3b8" }}>{q ? maAr(q.pages) : "٠"}</b><small style={{ fontWeight: 800, color: "#64748b", fontSize: 11 }}>صفحة تدرّب عليها</small></div>
        <div style={{ flex: 1, textAlign: "center", background: "#f8fafc", borderRadius: 12, padding: "6px 2px" }}><b style={{ display: "block", fontSize: 20, color: acc == null ? "#94a3b8" : acc >= 70 ? "#15803d" : acc >= 50 ? "#d97706" : "#dc2626" }}>{acc == null ? "—" : maAr(acc) + "٪"}</b><small style={{ fontWeight: 800, color: "#64748b", fontSize: 11 }}>دقة الإجابات</small></div></div>
      {q && <div style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>✅ {maAr(q.c)} إجابة صحيحة من {maAr(q.g)} سؤالاً{q.last ? ` • آخر تدريب ${maHijri(new Date(q.last))}` : ""}</div>}
      {q && <div style={{ height: 8, background: "#eef2f7", borderRadius: 9, overflow: "hidden" }}><div style={{ width: `${acc || 0}%`, height: "100%", background: c, borderRadius: 9 }} /></div>}
    </div>; })}</div>;
}
export function StuAllResults({ me, school }) {
  const sid = me.sid || (me.name ? "n" + asmK(me.name) : ""); const M = { ...me, sid };
  const [X, setX] = useState(null); const gr = +String(me.ck || "")[0] || 0, g3 = gr === 3; const [op, setOp] = useState({ per: 1, marks: 0, diag: 1, nq: 1, nb: 1, form: 0 });
  useEffect(() => { let on = true; (async () => {
    const [mk, qr, ...pre] = await Promise.all([maGet(`school-grades-stu/${me.ck}/${sarKey(sid)}`).catch(() => null), maGet(`school-nafsbook-qr/${sid}`).catch(() => null), ...SAR_BK.map(([b]) => maGet(`school-nafsbook-pre/${b}/${sid}`).catch(() => null))]);
    const L = Object.values(ptObj(mk)).filter(x => x && x.s); const num = L.filter(x => typeof x.v === "number" && +x.mx > 0); const by = {}; L.forEach(x => { by[x.ty || "اختبار"] = (by[x.ty || "اختبار"] || 0) + 1; });
    const P = {}, Q = {}; SAR_BK.forEach(([b], i) => { const v = pre[i]; if (v && v.of) P[b] = Math.round(v.sc / v.of * 100); const pg = ptObj(ptObj(qr)[b]); let c = 0, g = 0, n = 0, last = 0; Object.values(pg).forEach(x => { if (!x) return; c += +x.c || 0; g += +x.g || 0; n++; last = Math.max(last, +x.at || +x.t || 0); }); if (n) Q[b] = { c, g, pages: n, last }; });
    on && setX({ n: L.length, avg: num.length ? Math.round(num.reduce((a, x) => a + x.v / x.mx * 100, 0) / num.length) : null, by, pre: P, qr: Q });
  })(); return () => { on = false; }; }, [sid, me.ck]);
  const nbPages = X ? Object.values(X.qr).reduce((a, q) => a + q.pages, 0) : 0; const preAvg = X && Object.keys(X.pre).length ? Math.round(Object.values(X.pre).reduce((a, v) => a + v, 0) / Object.keys(X.pre).length) : null;
  const SEC = [["nq", "🎯", g3 ? "اختبارات نافس والمركزية التدريبية" : "الاختبارات التدريبية", "#c2410c"], ["per", "🎓", "⭐ نتائج الفترتين الأولى والثانية — مع المقارنة", "#0b2545"], ["marks", "📝", "الاختبارات المصححة والقراءة", "#1d4ed8"], ...(g3 ? [["diag", "🧪", "الاختبار التشخيصي القبلي والبعدي", "#7c3aed"], ["nb", "📚", "التدريب في مراجع نافس والإنجاز", "#0f766e"]] : []), ["form", "📘", "التقويم التكويني", "#a16207"]];
  const go = k => { setOp(o => ({ ...o, [k]: 1 })); setTimeout(() => { const e = document.getElementById("sar-" + k); if (e) e.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); };
  const tile = (ic, l, v, sub, c) => <div style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 16, padding: "10px 8px", textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 800, color: "#e2e8f0" }}>{ic} {l}</div><b style={{ display: "block", fontSize: 24, color: c || "#fde68a" }}>{v}</b>{sub ? <small style={{ fontSize: 11, fontWeight: 700, color: "#cbd5e1" }}>{sub}</small> : null}</div>;
  return <div dir="rtl" style={{ display: "grid", gap: 12 }}>
    <div style={{ borderRadius: 24, padding: 16, color: "#fff", background: "radial-gradient(circle at 85% 10%,rgba(201,162,39,.35),transparent 45%),linear-gradient(135deg,#0b2545,#13315c 60%,#1e4b8f)", boxShadow: "0 18px 36px -20px rgba(11,37,69,.9)", display: "grid", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 50, height: 50, borderRadius: 16, background: "linear-gradient(135deg,#fde68a,#c9a227)", color: "#0b2545", display: "grid", placeItems: "center", fontSize: 24, fontWeight: 900 }}>🎓</span>
        <div style={{ flex: 1 }}><b style={{ fontSize: 19, color: "#fff" }}>{school ? "النتائج والاختبارات" : "نتائجي واختباراتي"}</b><div style={{ fontSize: 12.5, fontWeight: 700, color: "#cbd5e1" }}>{me.name}{me.ck ? ` • ${maClassName(me.ck)}` : ""} — كل اختبارات الطالب وتدريبه في صفحة واحدة</div></div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8 }}>
        {(g3 || (X && X.n > 0)) && tile("📝", "اختبارات مرصودة", X ? maAr(X.n) : "…", X && X.avg != null ? `المتوسط ${maAr(X.avg)}٪` : "")}
        {g3 && tile("🎯", "نافس القبلي", preAvg != null ? maAr(preAvg) + "٪" : "—", "متوسط المراجع")}
        {g3 && tile("📚", "صفحات التدريب", X ? maAr(nbPages) : "…", "في مراجع نافس")}
        {X && Object.entries(X.by).slice(0, 3).map(([k, v]) => <React.Fragment key={k}>{tile("🗂️", k, maAr(v), "اختبار")}</React.Fragment>)}
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{SEC.map(([k, ic, t]) => <button key={k} type="button" onClick={() => go(k)} style={{ fontFamily: "inherit", cursor: "pointer", border: "1px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.12)", color: "#fff", borderRadius: 999, padding: "5px 12px", fontWeight: 800, fontSize: 12.5 }}>{ic} {t}</button>)}</div>
    </div>
    {SEC.map(([k, ic, t, c]) => <section key={k} id={"sar-" + k} style={{ background: "#fff", borderRadius: 22, border: "1px solid #e2e8f0", boxShadow: "0 10px 26px -22px rgba(11,37,69,.7)", overflow: "hidden", scrollMarginTop: 12 }}>
      <button type="button" onClick={() => setOp(o => ({ ...o, [k]: !o[k] }))} style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRight: `6px solid ${c}`, background: op[k] ? "#fafbfd" : "#fff" }}>
        <span style={{ width: 38, height: 38, borderRadius: 12, background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 19 }}>{ic}</span><b style={{ flex: 1, fontSize: 16, color: "#0b2545" }}>{t}</b><span style={{ fontWeight: 900, color: c }}>{op[k] ? "▲" : "▼"}</span></button>
      {op[k] ? <div style={{ padding: 12 }}>
        {k === "per" && (me.nh ? <React.Suspense fallback={RD_WAIT}><PeriodStudent key={me.nh} api={perApi()} me={{ nh: me.nh, name: me.name, ck: me.ck }} /></React.Suspense> : <div className="pt-item" style={{ color: "#94a3b8", fontWeight: 800 }}>الطالب غير مربوط برقم الهوية — اربطه من كشوف الفصول لتظهر نتائج الفترة</div>)}
        {k === "marks" && <React.Suspense fallback={RD_WAIT}><StudentMarks api={rdApi()} me={M} /></React.Suspense>}
        {k === "diag" && <DiagStudent me={M} />}
        {k === "nq" && <NqStudentResults me={M} school={school} />}
        {k === "nb" && <SarNafsTrain me={M} X={X} />}
        {k === "form" && <GuardianGrades me={M} />}
      </div> : null}
    </section>)}
  </div>;
}

function StuGradesHub({ me, sub0 = "marks" }) {
  const [s, setS] = useState(sub0); useEffect(() => setS(sub0), [sub0]);
  const T = [["marks", "📝 الاختبارات المصححة"], ...(String(me.ck || "")[0] === "3" ? [["diag", "🧪 التشخيصي"]] : []), ["nq", "🎯 الاختبارات التدريبية"], ["form", "📘 التقويم التكويني"]];
  return <div className="grid gap-3"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{T.map(([k, l]) => <button key={k} type="button" onClick={() => setS(k)} style={{ fontFamily: "inherit", fontWeight: 900, fontSize: 13.5, cursor: "pointer", borderRadius: 999, padding: "7px 14px", border: s === k ? "2px solid #c9a227" : "1.5px solid #cbd5e1", background: s === k ? "#0b2545" : "#fff", color: s === k ? "#fff" : "#0b2545" }}>{l}</button>)}</div>
    {s === "marks" && <React.Suspense fallback={RD_WAIT}><StudentMarks api={rdApi()} me={{ ...me, sid: me.sid || "n" + asmK(me.name) }} /></React.Suspense>}
    {s === "diag" && <DiagStudent me={me} />}{s === "nq" && <NqStudentResults me={me} />}{s === "form" && <GuardianGrades me={me} />}</div>;
}

function GuardianGrades({ me }) {
  const [L, setL] = useState(null);
  useEffect(() => { (async () => { const all = maArr(await maGet("formative-sheets")); const nn = s => String(s || "").replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
    const out = []; all.forEach(sh => { if (!sh || !sh.pub) return; const ck = sh.ck || `${FG_LEVELS.indexOf(sh.level) + 1}-${sh.section}`; const st = maArr(sh.students).find(x => x && (x.sid === me.sid || (!x.sid && ck === me.ck && nn(x.name) === nn(me.name)))); if (st) out.push({ sh, r: fgCalcPublic(sh, st) }); }); setL(out); })(); }, [me.sid]);
  if (!L) return <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>⏳</div>;
  if (!L.length) return <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لم ينشر المعلمون درجات التقويم بعد</div>;
  return <div className="grid gap-3"><style>{IN_CSS}</style>{L.map(({ sh, r }) => (
    <div key={sh.id} className="pt-item">
      <div className="flex items-center justify-between flex-wrap gap-2"><b style={{ fontSize: 15 }}>📘 {sh.subject || "مادة"}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>👤 {sh.teacher || ""} • {sh.semester || ""}</span></div>
      <div className="flex items-center gap-3 mt-2"><div style={{ fontSize: 30, fontWeight: 900, color: "#1d4ed8" }}>{r.any ? maAr(r.total) : "—"}<small style={{ fontSize: 14, color: "#64748b" }}> / {maAr(r.max)}</small></div><div style={{ flex: 1 }}><InBar v={r.total} max={r.max} c="linear-gradient(90deg,#38bdf8,#1d4ed8)" /></div></div>
      <div className="grid gap-2 mt-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>{r.groups.map(x => <div key={x.g.id} style={{ borderRadius: 14, padding: "8px 10px", background: "#f8fafc", borderRight: `4px solid ${x.g.color || "#0d9488"}` }}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 900 }}><span>{x.g.label}</span><span>{x.any ? maAr(x.got) : "—"} / {maAr(x.max)}</span></div>{x.cs.map(y => <div key={y.c.id} className="flex justify-between" style={{ fontSize: 11.5, fontWeight: 700, color: "#475569" }}><span>{y.c.label}</span><span>{y.v == null ? "—" : maAr(Math.round(y.v * 100) / 100)} / {maAr(+y.c.max || 0)}</span></div>)}</div>)}</div>
    </div>))}</div>;
}

// مستوى النتيجة: اختبارات قياس المستوى لها تدريجها الخاص (متقدم/متمكن/أساسي) كما في صفحة النتيجة، والبقية بالتقدير المعتاد
const nqLvl = (x, v) => x && (x.kind === "place" || nqSubs(x).some(s => s.questions.some(q => q.ls))) ? (v >= 90 ? { label: "متقدم", color: "#166534", bg: "#dcfce7" } : v >= 70 ? { label: "متمكن", color: "#1e40af", bg: "#dbeafe" } : v >= 50 ? { label: "أساسي", color: "#92400e", bg: "#fef3c7" } : { label: "يحتاج إلى دعم", color: "#991b1b", bg: "#fee2e2" }) : nqGrade(v);
const nqHref = id => { try { return location.origin + location.pathname + "#nafes-" + id; } catch { return "#nafes-" + id; } };
function NqStudentResults({ me, school }) {
  const [L, setL] = useState(null); const [sel, setSel] = useState(null); const [tr, setTr] = useState(0); const g = +String(me.ck || "")[0] || 0;
  useEffect(() => { let on = true; (async () => { const [e, gs] = await Promise.all([maGet(NQ_EX), maGet(NQ_STU)]); if (!e) { if (on) setL(false); return; } nqSetG(gs); const X = ptVals(e).filter(x => !nqIssues(x).none).sort((a, b) => (b.at || 0) - (a.at || 0));
    const R = await Promise.all(X.map(async x => { const AL = nqAllow(x); let a = me.nh ? AL.find(y => y.nh === me.nh) : null; if (!a && AL.length && me.name) { const q = AL.filter(y => String(y.ck || "") === String(me.ck) && cvNorm(y.name || "") === cvNorm(me.name)); if (q.length === 1) a = q[0]; } // هوية القائمة تخالف كشف الفصل: يُطابق بالاسم الكامل في الفصل نفسه إن كان وحيداً
      const tgt = nqAllow(x).length ? !!a : maArr(x.cls).includes(me.ck); const keys = [...new Set([a ? asmK(a.ck + "_" + a.sid) : "", a && a.ck0 ? asmK(a.ck0 + "_" + a.sid) : "", asmK(me.ck + "_" + (me.sid || me.name))].filter(Boolean))]; let r = null; for (const k of keys) { r = await maGet(`${NQ_RES}/${x.id}/${k}`).catch(() => null); if (r && r.res) break; r = null; } return r || (tgt && x.open !== 0) ? { x, r } : null; }));
    if (on) setL(R.filter(Boolean)); })(); return () => { on = false; }; }, [me.nh, me.ck, me.sid, tr]);
  if (sel) return <div className="nq"><style>{NQ_CSS}</style><NqResult rec={sel.r} exam={sel.x} onBack={() => setSel(null)} /></div>;
  if (L === false) return <div className="pt-item" style={{ textAlign: "center", color: "#92400e", fontWeight: 800 }}>تعذّر تحميل الاختبارات. <button type="button" className="ma-btn" onClick={() => { setL(null); setTr(tr + 1); }}>إعادة المحاولة</button></div>;
  if (L === null) return <div className="pt-item" style={{ textAlign: "center", color: "#64748b" }}>⏳ جارٍ تحميل الاختبارات…</div>;
  return <React.Suspense fallback={RD_WAIT}><ExamBoardL L={L} g={g} school={school} name={me.name} onOpen={setSel} api={{ pct: nqPct, grade: nqLvl, link: nqHref, subs: nqSubs, maHijri }} /></React.Suspense>;
}

const GD_TABI = { wk: "calendar", qrn: "notebook", p1: "grad", diag: "target", file: "file", tt: "calendar", perf: "trend", nafes: "target", pnotes: "notebook", level: "bars", week: "medal", grades: "grad", abs: "ban", late: "clock", beh: "shield", alerts: "mail", daily: "clipboard", ann: "megaphone", exc: "doc", note: "msg", voice: "msg", talent: "medal" };

function GdAlerts({ reps, onResp }) {
  const L = (reps || []).filter(r => r.type === "warn" || r.type === "invite" || r.type === "sign").sort((a, b) => (GD_PENDING(b) - GD_PENDING(a)) || ((b.type === "invite") - (a.type === "invite")) || (b.at || 0) - (a.at || 0));
  const [other, setOther] = useState(null); const [busy, setBusy] = useState(""); const [sdoc, setSdoc] = useState(null);
  const answer = async (r, resp) => { setBusy(r.id); const v = { ...resp, at: Date.now() }; const ok = await fbPatch({ [`${PT_PREP}/${r.id}/resp`]: v }); setBusy(""); if (ok) onResp(r.id, v); else alert("تعذّر الإرسال — تحقق من الاتصال"); };
  if (!L.length) return <div className="pt-item text-center" style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا توجد تنبيهات أو دعوات من المدرسة</div>;
  return <div className="grid gap-3">{L.map(r => { const inv = r.type === "invite"; const pend = GD_PENDING(r); const R = r.resp || {};
    if (r.type === "sign") return <div key={r.id} className="pt-item" style={{ borderRight: "5px solid #0b2545", background: pend ? "linear-gradient(90deg,#eef4ff,#fff)" : "#fff" }}>
      <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15 }}>{r.title || "✍️ نموذج للتوقيع"}</b>{pend && <span className="pt-st" style={{ background: "#0b2545", color: "#fff" }}>بانتظار توقيعكم</span>}<span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{ptWhen(r.at)}</span></div>
      <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap", marginTop: 6 }}>{r.text}</div>
      <div className="flex gap-2 flex-wrap items-center mt-2"><button className="ma-btn pri" onClick={() => setSdoc(r)}>📄 {pend ? "عرض النموذج والتوقيع" : "عرض النموذج الموقّع"}</button>{R.st === "signed" ? <span style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ تم التوقيع {ptWhen(R.at)}</span> : R.st === "part" ? <span style={{ fontSize: 12.5, fontWeight: 800, color: "#b45309" }}>✍️ توقيع جزئي — أكملوا التوقيع</span> : null}</div></div>;
    return <div key={r.id} className="pt-item" style={{ borderRight: `5px solid ${inv ? "#7c3aed" : "#dc2626"}`, background: pend ? (inv ? "linear-gradient(90deg,#f5f3ff,#fff)" : "linear-gradient(90deg,#fef2f2,#fff)") : "#fff" }}>
      <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15 }}>{inv ? "📩 دعوة لحضور ولي الأمر" : (r.title || "🔔 تنبيه من المدرسة")}</b>{pend && <span className="pt-st" style={{ background: inv ? "#7c3aed" : "#dc2626", color: "#fff" }}>جديد</span>}<span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{ptWhen(r.at)}</span></div>
      {inv && <div className="flex gap-2 flex-wrap mt-2">{r.date && <span className="pt-st" style={{ background: "#ede9fe", color: "#6d28d9", fontSize: 13 }}>📅 {maDay(maDate(r.date))} {maHijri(maDate(r.date))}</span>}{r.time && <span className="pt-st" style={{ background: "#ede9fe", color: "#6d28d9", fontSize: 13 }}>🕘 {mlFmtT(r.time)}</span>}{r.place && <span className="pt-st" style={{ background: "#f1f5f9", color: "#334155", fontSize: 13 }}>📍 {r.place}</span>}</div>}
      <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap", marginTop: 6 }}>{r.text}</div>
      {inv ? (R.st ? <div className="pt-st" style={{ marginTop: 8, background: R.st === "ok" ? "#dcfce7" : "#fef3c7", color: R.st === "ok" ? "#15803d" : "#92400e", fontSize: 13 }}>{R.st === "ok" ? "✅ أكّدتم الحضور في الموعد" : `📅 طلبتم موعداً آخر${R.note ? `: ${R.note}` : ""}`}{r.reply ? ` • ردّ المدرسة: ${r.reply}` : ""}</div>
        : <div className="flex gap-2 flex-wrap mt-2"><button className="ma-btn pri" disabled={busy === r.id} onClick={() => answer(r, { st: "ok" })}>✅ سأحضر في الموعد</button><button className="ma-btn" disabled={busy === r.id} onClick={() => setOther({ r, note: "" })}>📅 أطلب موعداً آخر</button></div>)
        : (R.at ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d", marginTop: 6 }}>✓ اطّلعتم على التنبيه</div> : <button className="ma-btn pri" style={{ marginTop: 8 }} disabled={busy === r.id} onClick={() => answer(r, { st: "seen" })}>✅ اطّلعت على التنبيه</button>)}
    </div>; })}
    {sdoc && <GdSignDoc r={sdoc} onClose={() => setSdoc(null)} onSigned={onResp} />}
    {other && <div style={{ position: "fixed", inset: 0, zIndex: 700, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 12 }} onClick={() => setOther(null)}><div className="ma-card p-4 grid gap-2" style={{ width: "min(480px,100%)" }} onClick={e => e.stopPropagation()}>
      <b>📅 طلب موعد آخر</b><textarea className="ma-inp" style={{ minHeight: 80, padding: 10 }} value={other.note} onChange={e => setOther({ ...other, note: e.target.value })} placeholder="اذكر اليوم والوقت المناسب لكم…" />
      <div className="flex gap-2"><button className="ma-btn pri" disabled={!other.note.trim()} onClick={() => { answer(other.r, { st: "other", note: other.note.trim() }); setOther(null); }}>إرسال</button><button className="ma-btn" onClick={() => setOther(null)}>إلغاء</button></div></div></div>}
  </div>;
}

const UAL_ACK = "school-alerts-ack";

const ualDefyMsg = n => n >= 2 ? `تكرّر غياب ابنكم (${maAr(n)} أيام) رغم تنبيهكم المسبق؛ فعلى وليّ الأمر تحمّل مسؤولية الإجراءات المتخذة بحق الطالب وفق لائحة السلوك والمواظبة.` : "غاب ابنكم رغم تنبيهكم المسبق بأهمية الحضور؛ وتكرار ذلك يُحمّل وليّ الأمر مسؤولية الإجراءات المتخذة بحق الطالب وفق لائحة السلوك والمواظبة.";

function useUalDefy(me, d) {
  const [A, setA] = useState([]); const [rd, setRd] = useState({}); const [ack, setAck] = useState({}); const sid = me && me.sid;
  useEffect(() => { if (!sid) return; let ok = true; Promise.all([maGet(UAL_NODE).catch(() => null), maGet(ANN_DEFY).catch(() => null)]).then(([v, w]) => { if (ok) setA([...maArr(v).filter(a => a && a.id), ...Object.entries(ptObj(w)).filter(([, x]) => x && x.day).map(([id, x]) => annDefyAlert(id, x))].filter(a => ualDay(a))); }); maGet(`${UAL_ACK}/${sid}`).then(v => { if (ok) setAck(ptObj(v)); }).catch(() => {}); return () => { ok = false; }; }, [sid]);
  const L = React.useMemo(() => { if (!d || !A.length) return []; const ex = absExcSet(d.sx, d.exc); const by = {}; A.forEach(a => { const k = ualDay(a); (by[k] = by[k] || []).push(a); });
    return [...new Set(maArr(d.abs))].filter(k => !ex.has(k) && by[k]).sort().map(dk => ({ dk, al: by[dk] })); }, [A, d]);
  const ids = L.flatMap(x => x.al.map(a => a.id)).join(",");
  useEffect(() => { if (!sid || !ids) return; let ok = true; const I = ids.split(","); Promise.all(I.map(id => maGet(`${UAL_RD}/${id}/${sid}`).catch(() => null))).then(r => { if (ok) setRd(Object.fromEntries(I.map((id, i) => [id, r[i]]))); }); return () => { ok = false; }; }, [sid, ids]);
  return { L, rd, ack, setAck, days: L.map(x => x.dk) }; }

function GdDefy({ me, X }) { const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false);
  if (!X || !X.L.length) return null; const { L, rd, ack } = X; const n = L.length; const pend = L.filter(x => !ack[x.dk]);
  const tm = t => { try { const d = new Date(+t); return `${maDay(d)} ${maHijri(d)} — ${d.toLocaleTimeString("ar-SA", { hour: "numeric", minute: "2-digit" })}`; } catch { return ""; } };
  const doAck = async () => { if (!me.sid || !pend.length) return; setBusy(true); const v = { at: Date.now(), n: me.name || "" }; const P = {}; pend.forEach(x => { P[`${UAL_ACK}/${me.sid}/${x.dk}`] = v; }); const ok = await fbPatch(P); setBusy(false); if (ok) X.setAck(a => ({ ...a, ...Object.fromEntries(pend.map(x => [x.dk, v])) })); };
  return <div dir="rtl" style={{ borderRadius: 24, overflow: "hidden", border: "2px solid #dc2626", boxShadow: "0 22px 44px -26px #7f1d1d", background: "#fff" }}>
    <style>{`@keyframes dfyRing{0%,100%{transform:rotate(0)}15%{transform:rotate(-14deg)}30%{transform:rotate(12deg)}45%{transform:rotate(-8deg)}60%{transform:rotate(5deg)}}@keyframes dfyPulse{0%,100%{box-shadow:0 0 0 0 #ef4444aa}50%{box-shadow:0 0 0 9px #ef444400}}`}</style>
    <button type="button" onClick={() => setOpen(!open)} style={{ all: "unset", cursor: "pointer", display: "flex", gap: 14, alignItems: "center", padding: "14px 16px", width: "calc(100% - 32px)", color: "#fff", background: "radial-gradient(500px 160px at 0% -40%,rgba(201,162,39,.35),transparent 60%),linear-gradient(135deg,#111827,#450a0a 55%,#991b1b)" }}>
      <span style={{ position: "relative", flex: "none", width: 58, height: 58, borderRadius: 18, display: "grid", placeItems: "center", background: "linear-gradient(135deg,#ef4444,#991b1b)", border: "2px solid #c9a227", animation: "dfyPulse 1.8s infinite" }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" style={{ animation: "dfyRing 2.4s infinite" }}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /><line x1="3" y1="3" x2="21" y2="21" stroke="#fde68a" strokeWidth="2.6" /></svg>
        <b style={{ position: "absolute", top: -8, left: -8, minWidth: 24, height: 24, borderRadius: 99, background: "#c9a227", color: "#111827", fontSize: 13, display: "grid", placeItems: "center", border: "2px solid #fff", padding: "0 4px" }}>{maAr(n)}</b></span>
      <span style={{ flex: 1, minWidth: 0, display: "grid", gap: 2 }}><span style={{ fontSize: 12, fontWeight: 800, color: "#fde68a" }}>⛔ تنبيه مسؤولية لولي الأمر</span><b style={{ fontSize: 18 }}>غياب رغم التنبيه — {maAr(n)} {n === 1 ? "يوم" : n === 2 ? "يومان" : "أيام"}</b><span style={{ fontSize: 13, fontWeight: 700, opacity: .92, lineHeight: 1.7 }}>{ualDefyMsg(n)}</span></span>
      <span style={{ fontSize: 13, fontWeight: 900, color: "#fde68a", flex: "none" }}>{open ? "▲" : "▼ الحصر"}</span></button>
    {open && <div style={{ padding: "12px 14px", display: "grid", gap: 8 }}>
      {L.map(({ dk, al }, i) => { const r = al.map(a => rd[a.id]).find(Boolean); return <div key={dk} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 16, background: "#fef2f2", border: "1px solid #fecaca", borderRight: "5px solid #111827" }}>
        <span style={{ flex: "none", width: 34, height: 34, borderRadius: 11, background: "#111827", color: "#fde68a", display: "grid", placeItems: "center", fontWeight: 900 }}>{maAr(i + 1)}</span>
        <div style={{ flex: 1, display: "grid", gap: 3, fontSize: 13, fontWeight: 700, color: "#334155" }}><b style={{ fontSize: 14.5, color: "#7f1d1d" }}>🚫 غياب يوم {maDay(maDate(dk))} {maHijri(maDate(dk))}</b>
          <span>📢 سبقه تنبيه: «{al.map(a => a.title || "تنبيه").join("» و«")}»{al[0].from ? ` — نُشر ${tm(new Date(al[0].from).getTime())}` : ""}</span>
          <span style={{ color: r ? "#b91c1c" : "#64748b", fontWeight: 800 }}>{r ? `👁️ اطّلعتم على التنبيه: ${tm(r)}` : al.some(a => a.src === "ann") ? "📢 نُشر التنبيه في إعلانات المدرسة لأولياء الأمور" : "📲 وصل التنبيه عبر بوابة الطالب وإشعارات الجوال"}</span>
          {ack[dk] && <span style={{ color: "#15803d", fontWeight: 800 }}>✍️ أقرّ ولي الأمر بالاطلاع: {tm(ack[dk].at)}</span>}</div></div>; })}
      <div style={{ borderRadius: 16, padding: "10px 12px", background: "#fffbeb", border: "1.5px solid #c9a227", fontSize: 13, fontWeight: 800, color: "#78350f", lineHeight: 1.9 }}>⚖️ تُحتسب هذه الأيام غياباً بدون عذر، وتُطبَّق بشأنها إجراءات المواظبة المتدرجة الواردة في لائحة السلوك والمواظبة. للاستفسار أو تقديم عذر مقبول يُرجى التواصل مع إدارة المدرسة.</div>
      {pend.length ? <button type="button" className="ma-btn" disabled={busy} onClick={doAck} style={{ justifySelf: "start", background: "linear-gradient(135deg,#111827,#7f1d1d)", color: "#fff", border: "none", fontWeight: 900 }}>{busy ? "⏳" : "✍️ اطّلعت على ذلك وأتعهد بمتابعة انتظام ابني"}</button>
        : <div style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ تم الإقرار بالاطلاع على جميع الأيام</div>}
    </div>}</div>; }

const ACAD_ACK = "school-acad-ack";

const ACAD_SUB = { ar: "اللغة العربية", ma: "الرياضيات", sc: "العلوم", en: "اللغة الإنجليزية", is: "الدراسات الإسلامية", so: "الدراسات الاجتماعية", dg: "المهارات الرقمية", cr: "التفكير الناقد" };

function useAcadRisk(me, d) {
  const [per, setPer] = useState(null); const [ack, setAck] = useState(null); const [dg, setDg] = useState(null); const sid = me && me.sid, nh = me && me.nh;
  useEffect(() => { if (!me || String(me.ck)[0] !== "3") return; let ok = true; dgLoad().then(D => { const x = D.S.find(y => sid && y.sid === sid) || D.S.find(y => nh && y.nh === nh); if (ok) setDg(x || false); }).catch(() => {}); return () => { ok = false; }; }, [sid, nh]);
  useEffect(() => { if (!nh) return; let ok = true; (async () => { try { const idx = ptObj(await maGet("school-per/idx")); const L = Object.entries(idx).filter(([, v]) => v && v.pub !== 0).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)).slice(0, 4);
    for (const [k, v] of L) { const r = await maGet(`school-per/d/${k}/${nh}`); if (r && r.S) { if (ok) setPer({ k, M: v, r }); return; } } if (ok) setPer(false); } catch { if (ok) setPer(false); } })();
    if (sid) maGet(`${ACAD_ACK}/${sid}`).then(v => { if (ok) setAck(v || false); }).catch(() => {}); return () => { ok = false; }; }, [nh, sid]);
  const R = React.useMemo(() => { if (!d) return null; const it = [];
    if (per && per.r) Object.entries(ACAD_SUB).forEach(([k, t]) => { const x = ptObj(per.r.S)[k]; if (!x || !(x.s >= 0) || !x.m) return; const p = Math.round(100 * x.s / x.m); if (p < 65) it.push({ sev: p < 50 ? 2 : 1, src: "نتائج " + (per.M.perT || per.M.t || "الفترة"), sub: t, lv: p < 50 ? "ضعيف" : "مقبول", v: `${maAr(x.s)} من ${maAr(x.m)} (${maAr(p)}٪)` }); });
    if (dg) DG_SUB.forEach(x => { const po = dg.post[x.k] != null, v = po ? dg.post[x.k] : dg.pre[x.k]; if (v == null) return; const p = Math.round(v / DG_MAX * 100); if (p < 50) { const L = dgLv(v); it.push({ sev: p < 30 ? 2 : 1, src: po ? "الاختبار التشخيصي البعدي" : "الاختبار التشخيصي القبلي", sub: x.l, lv: (L && L.l) || "منخفض", v: `${maAr(v)} من ${maAr(DG_MAX)} (${maAr(p)}٪)` }); } });
    const seen = new Set(); maArr(d.cls).forEach(r => { const sb = r.subject || "تقييم عام"; if (seen.has(sb)) return; seen.add(sb); const i = r.it && r.it.a != null && r.it.a !== "" ? +r.it.a : -1; if (i >= 2) it.push({ sev: i >= 3 ? 2 : 1, src: "تقييم المعلم", sub: sb, lv: (scLv("a", i) || [])[0] || "", v: r.teacher ? `أ. ${r.teacher}` : "", note: r.it.na || "" }); });
    if (!it.length) return { lvl: 0, it };
    const ex = absExcSet(d.sx, d.exc); const u = maArr(d.abs).filter(k => !ex.has(k)).length, l = maArr(d.lat).length;
    const lvl = it.some(x => x.sev === 2) || it.length >= 3 ? 2 : 1; const h = (lvl + "|" + it.map(x => x.sub + x.lv).sort().join(",")).slice(0, 300);
    return { lvl, it: it.sort((a, b) => b.sev - a.sev), u, l, absC: u >= 2, h }; }, [d, per, dg]);
  return R && R.lvl ? { ...R, ack: ack && ack.h === R.h ? ack : null, setAck } : null; }

const ACAD_TH = { 1: { c: "#c2410c", c2: "#f97316", bg: "#fff7ed", t: "المستوى الدراسي يحتاج متابعة واهتمام", st: "يحتاج متابعة" }, 2: { c: "#b91c1c", c2: "#ef4444", bg: "#fef2f2", t: "المستوى الدراسي يحتاج متابعة عاجلة ومراجعة المدرسة", st: "متابعة عاجلة" } };

function AcadSticker({ lvl, size = 96 }) { const T = ACAD_TH[lvl]; return <svg width={size} height={size} viewBox="0 0 120 120" style={{ transform: "rotate(-10deg)", flex: "none", filter: `drop-shadow(0 6px 10px ${T.c}55)` }}>
  <defs><path id={"acp" + lvl} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
  <circle cx="60" cy="60" r="56" fill="#fff" stroke={T.c} strokeWidth="4" /><circle cx="60" cy="60" r="38" fill={T.c} /><circle cx="60" cy="60" r="50" fill="none" stroke={T.c} strokeWidth="1.5" strokeDasharray="3 3" />
  <text fontSize="11.5" fontWeight="900" fill={T.c} fontFamily="Cairo,Tahoma"><textPath href={"#acp" + lvl} startOffset="50%" textAnchor="middle">★ مراجعة المدرسة ★ متابعة ولي الأمر ★</textPath></text>
  <text x="60" y="58" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff" fontFamily="Cairo,Tahoma">!</text><text x="60" y="80" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fff" fontFamily="Cairo,Tahoma">{T.st}</text></svg>; }

function AcadBody({ X, me }) { const T = ACAD_TH[X.lvl]; return <div style={{ display: "grid", gap: 8 }}>
  {X.it.map((x, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "8px 10px", borderRadius: 14, background: "#fff", border: `1px solid ${x.sev === 2 ? "#fecaca" : "#fed7aa"}`, borderRight: `5px solid ${x.sev === 2 ? "#dc2626" : "#f97316"}` }}>
    <span style={{ fontSize: 20 }}>{x.sev === 2 ? "🔻" : "⚠️"}</span><div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: "#334155", lineHeight: 1.7 }}><b style={{ fontSize: 14.5, color: "#0f172a" }}>{x.sub}</b> <span style={{ background: x.sev === 2 ? "#dc2626" : "#f97316", color: "#fff", borderRadius: 999, padding: "0 8px", fontSize: 11.5, fontWeight: 900 }}>{x.lv}</span><div>{x.src}{x.v ? ` • ${x.v}` : ""}</div>{x.note && <div style={{ color: "#7c2d12" }}>📝 {x.note}</div>}</div></div>)}
  {X.absC && <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "9px 12px", borderRadius: 14, background: "#111827", color: "#fff", fontSize: 13, fontWeight: 800, lineHeight: 1.7 }}><span style={{ fontSize: 22 }}>🚫</span><span>الغياب أحد أسباب تراجع المستوى: <b style={{ color: "#fca5a5" }}>{maAr(X.u)} {X.u > 10 ? "يوماً" : "أيام"} غياب بدون عذر</b>{X.l ? ` و${maAr(X.l)} مرات تأخر` : ""} — الانتظام في الحضور أساس التحصيل.</span></div>}
  <div style={{ borderRadius: 14, padding: "10px 12px", background: T.bg, border: `1.5px solid ${T.c2}`, color: T.c, fontSize: 13.5, fontWeight: 900, lineHeight: 1.9 }}>📌 نأمل من وليّ الأمر متابعة ابنه {me.name ? `«${me.name.split(" ")[0]}» ` : ""}ومراجعة المدرسة للتنسيق مع المعلمين ووضع خطة علاجية ترفع مستواه{X.absC ? "، مع الحرص على انتظامه في الحضور" : ""}.</div></div>; }

function GdAcad({ me, X, setTab, noPop }) { const [pop, setPop] = useState(false); const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false);
  const pk = X ? `acad-pop-${me.sid}-${X.h}` : "";
  useEffect(() => { if (!X || X.ack || noPop) return; let seen = false; try { seen = !!sessionStorage.getItem(pk); } catch {} if (!seen) { const t = setTimeout(() => setPop(true), 900); return () => clearTimeout(t); } }, [pk, !!(X && X.ack)]);
  if (!X) return null; const T = ACAD_TH[X.lvl];
  const close = () => { try { sessionStorage.setItem(pk, "1"); } catch {} setPop(false); };
  const doAck = async () => { setBusy(true); const v = { h: X.h, at: Date.now(), n: me.name || "", lvl: X.lvl }; const ok = await fbPatch({ [`${ACAD_ACK}/${me.sid}`]: v }); setBusy(false); if (ok) X.setAck(v); close(); };
  const ackBtn = X.ack ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#15803d" }}>✅ اطّلع ولي الأمر في {maDay(new Date(X.ack.at))} {maHijri(new Date(X.ack.at))}</div>
    : <button type="button" className="ma-btn" disabled={busy} onClick={doAck} style={{ background: `linear-gradient(135deg,${T.c2},${T.c})`, color: "#fff", border: "none", fontWeight: 900 }}>{busy ? "⏳" : "✍️ اطّلعت وسأراجع المدرسة"}</button>;
  return <>
    <style>{`@keyframes acIn{from{transform:translateY(30px) scale(.94);opacity:0}to{transform:none;opacity:1}}@keyframes acGl{0%,100%{box-shadow:0 0 0 0 ${T.c2}66}50%{box-shadow:0 0 0 8px ${T.c2}00}}`}</style>
    <div dir="rtl" style={{ borderRadius: 24, overflow: "hidden", border: `2px solid ${T.c2}`, background: T.bg, animation: X.ack ? undefined : "acGl 2s infinite" }}>
      <button type="button" onClick={() => setOpen(!open)} style={{ all: "unset", cursor: "pointer", display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", width: "calc(100% - 28px)", background: `linear-gradient(135deg,${T.c},${T.c2})`, color: "#fff" }}>
        <AcadSticker lvl={X.lvl} size={74} />
        <span style={{ flex: 1, display: "grid", gap: 2 }}><span style={{ fontSize: 12, fontWeight: 800, color: "#fde68a" }}>📚 تنبيه المستوى الدراسي — يُحدَّث تلقائياً من النتائج</span><b style={{ fontSize: 17, lineHeight: 1.5 }}>{T.t}</b><span style={{ fontSize: 12.5, fontWeight: 700, opacity: .95 }}>{maAr(X.it.length)} {X.it.length > 2 ? "ملاحظات" : "ملاحظة"} على المستوى{X.absC ? ` • الغياب ${maAr(X.u)} أيام أحد الأسباب` : ""}</span></span>
        <span style={{ fontWeight: 900, color: "#fde68a", fontSize: 13 }}>{open ? "▲" : "▼ التفاصيل"}</span></button>
      {open && <div style={{ padding: 12, display: "grid", gap: 8 }}><AcadBody X={X} me={me} /><div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>{ackBtn}{setTab && <button type="button" className="ma-btn" onClick={() => setTab("level")}>📚 تفاصيل تقييم المعلمين</button>}{setTab && <button type="button" className="ma-btn" onClick={() => setTab("p1")}>🎓 نتائج الفترة</button>}</div></div>}
    </div>
    {pop && <div dir="rtl" onClick={e => { if (e.target === e.currentTarget) close(); }} style={{ position: "fixed", inset: 0, zIndex: 9998, background: "rgba(15,23,42,.72)", backdropFilter: "blur(3px)", display: "grid", placeItems: "center", padding: 14, overflow: "auto" }}>
      <div style={{ width: "min(560px,100%)", background: "#fff", borderRadius: 26, overflow: "hidden", border: `3px solid ${T.c2}`, animation: "acIn .45s", maxHeight: "92vh", display: "flex", flexDirection: "column" }}>
        <div style={{ position: "relative", padding: "18px 18px 14px", background: `radial-gradient(400px 160px at 100% -20%,rgba(255,255,255,.25),transparent 60%),linear-gradient(135deg,${T.c},${T.c2})`, color: "#fff", display: "flex", gap: 12, alignItems: "center" }}>
          <AcadSticker lvl={X.lvl} size={92} /><div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 800, color: "#fde68a" }}>تنبيه من إدارة المدرسة لولي الأمر</div><b style={{ fontSize: 20, lineHeight: 1.5 }}>{T.t}</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .95 }}>{me.name}</div></div></div>
        <div style={{ padding: 14, overflow: "auto", background: T.bg }}><AcadBody X={X} me={me} /></div>
        <div style={{ padding: "10px 14px", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", borderTop: "1px solid #eef2f6" }}>{ackBtn}<span style={{ flex: 1 }} /><button type="button" className="ma-btn" onClick={close}>لاحقاً</button></div>
      </div></div>}
  </>; }

const GD_BANDS = [
  { min: 90, k: "ex", t: "ملتزم ومنضبط — أحسنت", ic: "🌟", c: "#15803d", c2: "#22c55e", bg: "linear-gradient(180deg,#dcfce7,#f0fdf4 320px,#f8fafc)", msg: "انضباط ممتاز في الحضور والسلوك — استمر على هذا التميّز" },
  { min: 75, k: "gd", t: "ملتزم", ic: "✅", c: "#4d7c0f", c2: "#84cc16", bg: "linear-gradient(180deg,#ecfccb,#f7fee7 320px,#f8fafc)", msg: "مستوى التزام جيد — حافظ على الحضور المبكر وتجنّب الغياب" },
  { min: 60, k: "yl", t: "يحتاج انتباهاً", ic: "⚠️", c: "#a16207", c2: "#eab308", bg: "linear-gradient(180deg,#fef9c3,#fefce8 320px,#f8fafc)", msg: "بدأ الغياب أو التأخر يؤثر على مستواه — نأمل متابعة ولي الأمر" },
  { min: 40, k: "or", t: "تحت المتابعة", ic: "🔶", c: "#c2410c", c2: "#f97316", bg: "linear-gradient(180deg,#ffedd5,#fff7ed 320px,#f8fafc)", msg: "الغياب أو التأخر أو الملاحظات تجاوزت الحد — يلزم التواصل مع المدرسة" },
  { min: -1, k: "rd", t: "في خطر", ic: "🚨", c: "#b91c1c", c2: "#ef4444", bg: "linear-gradient(180deg,#fee2e2,#fef2f2 320px,#f8fafc)", msg: "وضع الطالب يستدعي تدخلاً عاجلاً — يرجى مراجعة المدرسة في أقرب وقت" }];

function gdDisc(d) { if (!d) return null; const excS = absExcSet(d.sx, d.exc); const u = maArr(d.absU).length, e = maArr(d.abs).filter(k => excS.has(k)).length, l = maArr(d.lat).length; const neg = maArr(d.bn).filter(r => r.neg).length, pos = maArr(d.bn).filter(r => !r.neg).length;
  let s = 100 - 6 * u - e - 2 * l - 4 * neg + Math.min(10, 2 * pos); s = Math.max(0, Math.min(100, Math.round(s)));
  const cap = u >= 10 ? 39 : u >= 5 ? 59 : u >= 3 ? 74 : 100; const sc = Math.min(s, cap); const b = GD_BANDS.find(x => sc >= x.min) || GD_BANDS[4];
  return { s: sc, b, u, e, l, neg, pos, capped: sc < s }; }

function GdDiscBar({ x }) { if (!x) return null; const { b } = x;
  return <div style={{ borderRadius: 22, padding: "12px 14px", background: "#fff", border: `2px solid ${b.c2}`, boxShadow: `0 16px 30px -22px ${b.c}`, display: "grid", gap: 9 }}>
    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(135deg,${b.c2},${b.c})`, display: "grid", placeItems: "center", fontSize: 26, flex: "none", boxShadow: `0 8px 18px -8px ${b.c}` }}>{b.ic}</div>
      <div style={{ flex: "1 1 220px" }}><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>🚦 مؤشر الانضباط والالتزام — لون الصفحة يعكس حالة الطالب</div><b style={{ fontSize: 18, color: b.c }}>{b.t}</b><div style={{ fontSize: 13, fontWeight: 700, color: "#334155", lineHeight: 1.7 }}>{b.msg}</div></div>
      <div style={{ textAlign: "center", minWidth: 74 }}><b style={{ fontSize: 30, color: b.c, lineHeight: 1 }}>{maAr(x.s)}</b><div style={{ fontSize: 11, fontWeight: 800, color: "#64748b" }}>من ١٠٠</div></div></div>
    <div style={{ position: "relative", paddingTop: 6 }}><div style={{ height: 14, borderRadius: 99, background: "linear-gradient(90deg,#b91c1c 0%,#ef4444 20%,#f97316 40%,#eab308 60%,#84cc16 78%,#16a34a 92%,#15803d 100%)", direction: "ltr", boxShadow: "inset 0 1px 3px rgba(0,0,0,.2)" }} />
      <div style={{ position: "absolute", top: 0, left: `calc(${x.s}% - 11px)`, width: 22, height: 26, display: "grid", placeItems: "center" }}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", border: `4px solid ${b.c}`, boxShadow: "0 3px 8px rgba(0,0,0,.35)" }} /></div>
      <div style={{ display: "flex", justifyContent: "space-between", direction: "ltr", fontSize: 10.5, fontWeight: 800, marginTop: 5 }}>{[...GD_BANDS].reverse().map(z => <span key={z.k} style={{ color: z.c, opacity: z.k === b.k ? 1 : .6, textDecoration: z.k === b.k ? "underline" : "none" }}>{z.ic} {z.t.split(" — ")[0]}</span>)}</div></div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", fontSize: 12, fontWeight: 800 }}>{[["🚫", "غياب بدون عذر", x.u, x.u ? "#b91c1c" : "#15803d"], ["📄", "غياب بعذر", x.e, "#475569"], ["⏰", "تأخر صباحي", x.l, x.l ? "#c2410c" : "#15803d"], ["📝", "ملاحظات سلبية", x.neg, x.neg ? "#b91c1c" : "#15803d"], ["⭐", "ملاحظات إيجابية", x.pos, "#15803d"]].map(([ic, l, n, c]) => <span key={l} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "3px 9px", color: c }}>{ic} {l}: {maAr(n)}</span>)}
      {x.capped && <span style={{ background: "#fef2f2", borderRadius: 10, padding: "3px 9px", color: "#b91c1c" }}>⚖️ حُدِّد المستوى وفق المادة (٣٤): {maAr(x.u)} أيام غياب بدون عذر</span>}</div>
  </div>; }

function GdSignDoc({ r, onClose, onSigned }) {
  const [M, setM] = useState(null); const [D, setD] = useState(undefined); const [mImg, setMImg] = useState(""); const [pad, setPad] = useState(null); const [gn, setGn] = useState(""); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  useEffect(() => { import("../AbsRef.jsx").then(setM).catch(() => setMsg("⚠️ تعذّر تحميل النموذج")); maGet(r.doc).then(d => { setD(d || null); setGn((d && d.g && d.g.n) || ""); }); vsLoad().then(v => setMImg((v && v.mgr && v.mgr.sig) || "")).catch(() => {}); }, []);
  const sign = async (who, img) => { setPad(null); setBusy(true); const nx = M.mfSign(D, who, img, who === "g" ? gn.trim() : ""); const done = !M.mfPending(nx, "g") && !M.mfPending(nx, "s"); const resp = { st: done ? "signed" : "part", at: Date.now() };
    const P = { [r.doc]: nx, [`${PT_PREP}/${r.id}/resp`]: resp };
    if (nx.t === "plg" && who === "g" && nx.sid) { const ex = await maGet(`school-absproc/${nx.sid}/s3p`).catch(() => null); if (!ex) P[`school-absproc/${nx.sid}/s3p`] = { dk: maKey(new Date()), by: "ولي الأمر (توقيع إلكتروني)", at: Date.now(), plg: nx.id }; }
    const ok = await fbPatch(P); setBusy(false); if (!ok) { setMsg("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); return; }
    setD(nx); onSigned && onSigned(r.id, resp); setMsg(done ? "✅ اكتمل التوقيع — شكراً لتعاونكم" : "✍️ حُفظ التوقيع — بقي توقيع " + (M.mfPending(nx, "g") ? "ولي الأمر" : "الطالب"));
    if (done && r.by) pushSend({ to: { names: [r.by] }, title: "✅ وقّع ولي الأمر إلكترونياً", body: `${nx.name} — ${nx.t === "p74" ? "نموذج إجراءات الغياب بدون عذر" : "تعهد الالتزام بالحضور"}`, url: "/#staff:absref", tag: "sgd-" + r.id }).catch(() => {}); };
  const pg = D && M.mfPending(D, "g"), ps = D && M.mfPending(D, "s"), plg = D && D.t === "plg";
  return <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(15,23,42,.6)", overflow: "auto", padding: 10 }} onClick={onClose}><div className="ma-card p-3 grid gap-3" style={{ width: "min(640px,100%)", margin: "10px auto" }} onClick={e => e.stopPropagation()} dir="rtl">
    <div className="flex items-center gap-2"><b style={{ fontSize: 16 }}>{r.title || "✍️ نموذج للتوقيع"}</b><button className="ma-btn" style={{ marginRight: "auto" }} onClick={onClose}>✕</button></div>
    {msg && <div style={{ background: /⚠️/.test(msg) ? "#fef2f2" : "#f0fdf4", color: /⚠️/.test(msg) ? "#b91c1c" : "#15803d", borderRadius: 12, padding: 8, fontWeight: 800, textAlign: "center" }}>{msg}</div>}
    {D === undefined || !M ? <div style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800, padding: 20 }}>⏳ جارٍ تحميل النموذج…</div> : !D ? <div style={{ textAlign: "center", color: "#b91c1c", fontWeight: 800, padding: 20 }}>لم يعد هذا النموذج متاحاً</div> : <>
      <M.MfPreview D={D} mgrImg={D.m && D.m.sig ? mImg : ""} max={600} />
      {plg && pg && <label style={{ fontSize: 13, fontWeight: 800 }}>اسم ولي الأمر (يظهر في التعهد)<input className="ma-inp" style={{ width: "100%", marginTop: 4 }} value={gn} onChange={e => setGn(e.target.value)} placeholder="الاسم الثلاثي لولي الأمر" /></label>}
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569", lineHeight: 1.9, background: "#f8fafc", borderRadius: 12, padding: "8px 11px" }}>{plg ? "بالتوقيع يُقرّ الطالب وولي أمره بما ورد في التعهد والالتزام بالخطة التربوية والعلاجية المقدمة لتحسين الحضور." : "بالتوقيع تُقرّون بالاطلاع على الإجراءات المتخذة حيال غياب ابنكم بدون عذر وفق المادة (٣٤) من قواعد السلوك والمواظبة."} يحفظ التوقيع في النموذج الرسمي لدى المدرسة.</div>
      <div className="flex gap-2 flex-wrap">
        <button className="ma-btn pri" disabled={busy || !pg || (plg && !gn.trim())} onClick={() => setPad("g")}>{pg ? "✍️ توقيع ولي الأمر" : "✓ وقّع ولي الأمر"}</button>
        <button className="ma-btn" style={{ background: ps ? "#0f766e" : "#f1f5f9", color: ps ? "#fff" : "#15803d", border: "none" }} disabled={busy || !ps} onClick={() => setPad("s")}>{ps ? "✍️ توقيع الطالب" : "✓ وقّع الطالب"}</button>
        <button className="ma-btn" style={{ marginRight: "auto" }} onClick={() => printWindow(M.mfHtml(M.mfPage(D, { mgrImg: D.m && D.m.sig ? mImg : "" }), r.title || "نموذج", true))}>🖨 حفظ نسخة</button></div></>}
    {pad && <HfxSigPad title={pad === "g" ? "توقيع ولي الأمر" : `توقيع الطالب — ${(D && D.name) || ""}`} onCancel={() => setPad(null)} onDone={img => sign(pad, img)} />}
  </div></div>;
}


const GTT_SUB = [[/رياض/, "📐", "#2563eb", "#dbeafe"], [/علوم|فيزي|كيمي|أحياء|احياء/, "🔬", "#059669", "#d1fae5"], [/لغتي|عربي|لغة العربية|نحو|أدب/, "📖", "#b45309", "#fef3c7"], [/انجليز|إنجليز|English/i, "🔤", "#7c3aed", "#ede9fe"],
  [/قرآن|قران|تجويد/, "📗", "#047857", "#dcfce7"], [/اسلام|إسلام|توحيد|فقه|حديث|تفسير/, "🕌", "#0f766e", "#ccfbf1"], [/اجتماع|تاريخ|جغراف|وطنية/, "🌍", "#c2410c", "#ffedd5"], [/بدني|رياضة/, "⚽", "#dc2626", "#fee2e2"],
  [/رقمي|حاسب|تقني|مهارات الرقمية/, "💻", "#0369a1", "#e0f2fe"], [/فني|تربية فنية|رسم/, "🎨", "#db2777", "#fce7f3"], [/حياتي|أسري|اسري/, "🌱", "#65a30d", "#ecfccb"], [/تفكير|ناقد|منطق/, "🧠", "#9333ea", "#f3e8ff"], [/نشاط/, "🏅", "#a16207", "#fef9c3"]];

const gttSub = n => { const r = GTT_SUB.find(([re]) => re.test(String(n || ""))); return r ? { ic: r[1], c: r[2], bg: r[3] } : { ic: "📘", c: "#475569", bg: "#f1f5f9" }; };

const GTT_CSS = `.gtt{display:grid;gap:12px;font-family:inherit}.gtt *{box-sizing:border-box}
.gtt-hero{position:relative;overflow:hidden;border-radius:24px;padding:16px 18px;color:#fff;background:radial-gradient(circle at 85% 0%,rgba(201,162,39,.45),transparent 45%),linear-gradient(135deg,#0b2545,#1e3a8a 55%,#4338ca)}
.gtt-hero:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 14px,transparent 14px 28px);pointer-events:none}
.gtt-hero>*{position:relative;z-index:1}.gtt-now{display:flex;gap:14px;align-items:center;margin-top:10px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:18px;padding:12px}
.gtt-ic{width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font-size:30px;flex:none;box-shadow:0 8px 18px rgba(0,0,0,.18)}
.gtt-prog{height:8px;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden;margin-top:10px;display:flex;direction:rtl}.gtt-prog i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#fde68a,#c9a227)}
.gtt-card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:12px 14px;box-shadow:0 2px 12px rgba(15,23,42,.05)}
.gtt-h{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}.gtt-h b{font-size:15.5px;color:#0b2545}
.gtt-seg{display:flex;gap:4px;background:#f1f5f9;border-radius:12px;padding:3px}.gtt-seg button{font:inherit;font-weight:800;font-size:12.5px;border:0;border-radius:9px;padding:5px 11px;background:none;color:#475569;cursor:pointer}.gtt-seg button.on{background:#0b2545;color:#fff}
.gtt-tl{display:grid;gap:7px}.gtt-row{display:grid;grid-template-columns:62px 46px 1fr auto;gap:10px;align-items:center;border-radius:15px;padding:8px 10px;border:1.5px solid transparent;transition:.2s}
.gtt-row.done{opacity:.55}.gtt-row.cur{border-color:#c9a227;box-shadow:0 0 0 3px #fef3c7;background:#fffbeb!important}
.gtt-row .t{font-size:11.5px;font-weight:800;color:#64748b;text-align:center;line-height:1.35}.gtt-row .i{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px}
.gtt-chip{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;white-space:nowrap}
.gtt-brk{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#a16207;padding:2px 10px}.gtt-brk:before,.gtt-brk:after{content:"";flex:1;border-top:2px dashed #fcd34d}
.gtt-grid{width:100%;border-collapse:separate;border-spacing:4px;min-width:640px}.gtt-grid th{background:#0b2545;color:#fff;border-radius:10px;padding:6px 4px;font-size:12px;font-weight:800}.gtt-grid th small{display:block;font-size:10px;opacity:.75;font-weight:700}
.gtt-grid td{border-radius:12px;padding:6px 4px;text-align:center;vertical-align:middle;height:64px;font-size:12px;position:relative}
.gtt-grid td.day{background:#eef2ff;color:#1e3a8a;font-weight:900;font-size:13px;width:70px}.gtt-grid tr.today td.day{background:#1e3a8a;color:#fff}
.gtt-grid td.br{width:22px;background:repeating-linear-gradient(45deg,#fef3c7 0 6px,#fde68a 6px 12px);padding:0}.gtt-grid th.br{background:#c9a227;color:#0b2545;width:22px;padding:2px;font-size:10px;writing-mode:vertical-rl}
.gtt-cell b{display:block;font-size:12.5px;line-height:1.3}.gtt-cell span{display:block;font-size:10px;font-weight:700;opacity:.8;margin-top:1px}.gtt-cell .e{font-size:18px;line-height:1}
.gtt-grid td.cur{outline:3px solid #c9a227;animation:gttP 1.6s infinite}@keyframes gttP{50%{outline-color:#fde68a}}
.gtt-days{display:flex;gap:5px;overflow-x:auto;padding-bottom:4px}.gtt-days button{font:inherit;font-weight:800;font-size:13px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;padding:7px 13px;cursor:pointer;white-space:nowrap;color:#334155}.gtt-days button.on{background:#1e3a8a;border-color:#1e3a8a;color:#fff}
.gtt-leg{display:flex;flex-wrap:wrap;gap:6px}.gtt-leg span{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800}
.gtt-btn{font:inherit;font-weight:800;font-size:12.5px;border-radius:11px;border:1px solid #cbd5e1;background:#fff;color:#0b2545;padding:6px 12px;cursor:pointer}.gtt-btn.g{background:#c9a227;border-color:#c9a227}
@media(max-width:560px){.gtt-row{grid-template-columns:54px 40px 1fr}.gtt-row .x{grid-column:1/-1;justify-self:start}.gtt-row .i{width:38px;height:38px;font-size:19px}}`;

function GuardianTT({ me }) {
  const [S, setS] = useState(null); const [now, setNow] = useState(() => new Date());
  const [mode, setMode] = useState(() => (typeof window !== "undefined" && window.innerWidth < 640 ? "days" : "grid")); const [day, setDay] = useState(null);
  useEffect(() => { (async () => { const t = maKey(new Date()); const [a, c, l] = await Promise.all([maGet(TT_NODE), maGet(TT_CFG), maGet(`${TT_LOG}/${t}`)]); setS({ T: ttFresh(a), times: ttTimesOn(t, ttFixTimes(c && Array.isArray(c.times) ? c.times : TT_PDF.times)), log: ptObj(l) }); })(); const iv = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(iv); }, []);
  if (!S) return <div className="pt-item" style={{ textAlign: "center", color: "#94a3b8" }}>⏳ جارٍ تحميل جدولك…</div>;
  const { T, log } = S; const times = S.times.slice(0, T.P); const G = T.C[me.ck];
  if (!G) return <div className="pt-item" style={{ textAlign: "center", color: "#94a3b8", fontWeight: 800 }}>لا يوجد جدول لفصل {maClassName(me.ck)} بعد</div>;
  const di = ttDayIdx(T, now); const nowM = now.getHours() * 60 + now.getMinutes();
  const curP = di >= 0 ? times.findIndex(([a, b]) => nowM >= mlToMin(a) && nowM < mlToMin(b)) : -1;
  const nextP = di >= 0 && curP < 0 ? times.findIndex(([a]) => mlToMin(a) > nowM) : -1;
  const subN = si => (si >= 0 ? (T.S[si] || (T.SA && T.SA[si]) || "") : "");
  const tch = ti => (ti >= 0 ? ttClean(T.T[ti]) : "");
  const cell = (d, p) => { const [si, ti] = (G[d] && G[d][p]) || [-1, -1]; return { si, ti, n: subN(si), t: tch(ti), ...gttSub(subN(si)) }; };
  const chg = p => { const v = log[ttK(di, p, me.ck)]; return v && v.st === "sub" && v.sub != null ? `حصة انتظار مع أ/ ${ttClean(T.T[v.sub])}` : v && v.st === "absent" ? "المعلم غائب اليوم" : ""; };
  const brkAfter = times.map((t, p) => p < times.length - 1 && mlToMin(times[p + 1][0]) - mlToMin(t[1]) >= 15 ? `${t[1]}` : null);
  const fmt = t => maAr(String(t || ""));
  const cnt = {}; T.D.forEach((_, d) => times.forEach((_, p) => { const c = cell(d, p); if (c.n) cnt[c.n] = (cnt[c.n] || 0) + 1; }));
  const first = String(me.name || "").split(" ")[0];
  const hi = first ? `أهلًا ${first} 👋` : "يومك سعيد 🌟";
  const dayStart = times.length ? mlToMin(times[0][0]) : 0, dayEnd = times.length ? mlToMin(times[times.length - 1][1]) : 1;
  const dayPct = di < 0 ? 0 : Math.max(0, Math.min(100, Math.round((nowM - dayStart) / Math.max(1, dayEnd - dayStart) * 100)));
  const showDay = day == null ? (di >= 0 ? di : 0) : day;
  const printTT = () => { const w = window.open("", "_blank"); if (!w) return;
    const rows = T.D.map((dn, d) => `<tr><th class="d">${dn}</th>${times.map((_, p) => { const c = cell(d, p); return `<td style="background:${c.bg};border-color:${c.c}55"><div class="e">${c.n ? c.ic : ""}</div><b style="color:${c.c}">${ptEsc(c.n)}</b><small>${ptEsc(c.t)}</small></td>${brkAfter[p] ? `<td class="br"></td>` : ""}`; }).join("")}</tr>`).join("");
    w.document.write(`<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>جدول ${ptEsc(maClassName(me.ck))}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4 landscape;margin:8mm}body{font-family:Tajawal,Arial;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.hd{display:flex;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#0b2545,#1e3a8a);color:#fff;border-radius:14px;padding:10px 18px;border-bottom:4px solid #c9a227}.hd img{height:54px;background:#fff;border-radius:10px;padding:3px}.hd h1{margin:0;font-size:24px}table{width:100%;border-collapse:separate;border-spacing:5px;margin-top:10px}th{background:#0b2545;color:#fff;border-radius:10px;padding:7px;font-size:14px}th small{display:block;font-weight:500;opacity:.8;font-size:11px}th.d{width:80px;background:#1e3a8a}td{border:1.5px solid;border-radius:12px;text-align:center;height:72px;padding:4px}td b{display:block;font-size:14.5px}td small{font-size:10.5px;color:#334155;font-weight:700}.e{font-size:20px}td.br,th.br{width:16px;border:0;background:repeating-linear-gradient(45deg,#fef3c7 0 6px,#fde68a 6px 12px);padding:0}th.br{color:#0b2545;font-size:10px;writing-mode:vertical-rl;background:#c9a227}.ft{text-align:center;font-size:11px;color:#64748b;margin-top:6px}</style></head><body>
      <div class="hd"><div><div style="opacity:.85;font-weight:700">${ptEsc(SP.name)}</div><h1>🗓️ الجدول الدراسي — ${ptEsc(maClassName(me.ck))}</h1>${me.name ? `<div style="font-weight:700">الطالب: ${ptEsc(me.name)}</div>` : ""}</div><img src="${SCHOOL_LOGO}"></div>
      <table><tr><th class="d">اليوم</th>${times.map((t, p) => `<th>الحصة ${TT_ORD[p] || p + 1}<small>${fmt(t[0])} – ${fmt(t[1])}</small></th>${brkAfter[p] ? `<th class="br">الفسحة</th>` : ""}`).join("")}</tr>${rows}</table>
      <div class="ft">${Object.entries(cnt).map(([n, k]) => `${gttSub(n).ic} ${ptEsc(n)} (${maAr(k)})`).join(" • ")}</div><script>setTimeout(()=>print(),800)<\/script></body></html>`); w.document.close(); };
  const Row = ({ d, p }) => { const c = cell(d, p); const isToday = d === di; const st = isToday ? (p === curP ? "cur" : (mlToMin(times[p][1]) <= nowM ? "done" : "")) : ""; const ch = isToday ? chg(p) : "";
    return <><div className={`gtt-row ${st}`} style={{ background: c.n ? c.bg + "99" : "#f8fafc" }}>
      <div className="t">{TT_ORD[p] || maAr(p + 1)}<br />{fmt(times[p][0])}</div>
      <div className="i" style={{ background: c.n ? "#fff" : "#f1f5f9", color: c.c, boxShadow: c.n ? `inset 0 0 0 2px ${c.c}33` : "none" }}>{c.n ? c.ic : "—"}</div>
      <div style={{ minWidth: 0 }}><b style={{ color: c.n ? c.c : "#94a3b8", fontSize: 14.5 }}>{c.n || "لا توجد حصة"}</b>{c.t && <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>👤 أ/ {c.t}</div>}{ch && <div style={{ fontSize: 12, fontWeight: 800, color: "#c2410c" }}>🔁 {ch}</div>}</div>
      <div className="x">{st === "cur" ? <span className="gtt-chip" style={{ background: "#c9a227", color: "#0b2545" }}>● الآن</span> : st === "done" ? <span className="gtt-chip" style={{ background: "#e2e8f0", color: "#64748b" }}>✓ انتهت</span> : isToday && p === nextP ? <span className="gtt-chip" style={{ background: "#dbeafe", color: "#1d4ed8" }}>⏭ التالية</span> : null}</div></div>
      {brkAfter[p] && <div className="gtt-brk">☕ الفسحة {fmt(brkAfter[p])}</div>}</>; };
  const heroP = curP >= 0 ? curP : nextP; const hc = heroP >= 0 ? cell(di, heroP) : null;
  const left = curP >= 0 ? mlToMin(times[curP][1]) - nowM : heroP >= 0 ? mlToMin(times[heroP][0]) - nowM : 0;
  return <div className="gtt"><style>{GTT_CSS}</style>
    <div className="gtt-hero">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", alignItems: "center" }}><div><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>🗓️ جدولي الدراسي</div><b style={{ fontSize: 21 }}>{maClassName(me.ck)}</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{di >= 0 ? `${maDay(now)} • ${hi}` : `${hi} — لا دراسة اليوم، وجدول الأسبوع أمامك`}</div></div>
        <button className="gtt-btn g" onClick={printTT}>🖨️ طباعة جدولي</button></div>
      {di >= 0 && (hc ? <div className="gtt-now"><div className="gtt-ic" style={{ background: hc.bg, color: hc.c }}>{hc.ic}</div><div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 12.5, fontWeight: 800, color: "#fde68a" }}>{curP >= 0 ? "🔴 الحصة الآن" : "⏭️ الحصة القادمة"} — {TT_ORD[heroP]} ({fmt(times[heroP][0])} – {fmt(times[heroP][1])})</div><b style={{ fontSize: 20, display: "block" }}>{hc.n || "لا توجد حصة"}</b>{hc.t && <div style={{ fontSize: 13, fontWeight: 700, opacity: .92 }}>أ/ {hc.t}</div>}{chg(heroP) && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#fed7aa" }}>🔁 {chg(heroP)}</div>}</div>
        {left > 0 && <div style={{ textAlign: "center" }}><b style={{ fontSize: 24, display: "block" }}>{maAr(left)}</b><small style={{ fontWeight: 800, opacity: .85 }}>{curP >= 0 ? "دقيقة متبقية" : "دقيقة وتبدأ"}</small></div>}</div>
        : <div className="gtt-now"><div className="gtt-ic" style={{ background: "#fef3c7" }}>🌙</div><b style={{ fontSize: 18 }}>{nowM < dayStart ? "يبدأ يومك الدراسي قريبًا" : "انتهت حصص اليوم — يومك سعيد"}</b></div>)}
      {di >= 0 && <><div className="gtt-prog"><i style={{ width: dayPct + "%" }} /></div><div style={{ fontSize: 11.5, fontWeight: 800, opacity: .85, marginTop: 4 }}>اكتمل {maAr(dayPct)}٪ من اليوم الدراسي</div></>}
    </div>
    {di >= 0 && !(mode === "days" && showDay === di) && <div className="gtt-card"><div className="gtt-h"><b>📋 حصص اليوم — {T.D[di]}</b></div><div className="gtt-tl">{times.map((_, p) => <Row key={p} d={di} p={p} />)}</div></div>}
    <div className="gtt-card"><div className="gtt-h"><b>🗓️ جدول الأسبوع</b><div className="gtt-seg"><button className={mode === "grid" ? "on" : ""} onClick={() => setMode("grid")}>▦ جدول</button><button className={mode === "days" ? "on" : ""} onClick={() => setMode("days")}>☰ أيام</button></div></div>
      {mode === "days" ? <><div className="gtt-days">{T.D.map((dn, d) => <button key={d} className={showDay === d ? "on" : ""} onClick={() => setDay(d)}>{dn}{d === di ? " •" : ""}</button>)}</div><div className="gtt-tl" style={{ marginTop: 8 }}>{times.map((_, p) => <Row key={p} d={showDay} p={p} />)}</div></>
        : <div style={{ overflowX: "auto" }}><table className="gtt-grid"><thead><tr><th>اليوم</th>{times.map((t, p) => <React.Fragment key={p}><th>{TT_ORD[p] || maAr(p + 1)}<small>{fmt(t[0])}</small></th>{brkAfter[p] && <th className="br">الفسحة</th>}</React.Fragment>)}</tr></thead>
          <tbody>{T.D.map((dn, d) => <tr key={d} className={d === di ? "today" : ""}><td className="day">{dn}</td>{times.map((_, p) => { const c = cell(d, p); return <React.Fragment key={p}><td className={`gtt-cell${d === di && p === curP ? " cur" : ""}`} style={{ background: c.n ? c.bg : "#f8fafc", boxShadow: c.n ? `inset 0 -3px 0 ${c.c}` : "none" }} title={c.t ? `أ/ ${c.t}` : ""}>{c.n ? <><div className="e">{c.ic}</div><b style={{ color: c.c }}>{c.n}</b><span>{c.t.split(" ")[0]}</span></> : <span style={{ color: "#cbd5e1" }}>—</span>}</td>{brkAfter[p] && <td className="br" />}</React.Fragment>; })}</tr>)}</tbody></table></div>}
      <div className="gtt-leg" style={{ marginTop: 10 }}>{Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([n, k]) => { const s = gttSub(n); return <span key={n} style={{ background: s.bg, color: s.c }}>{s.ic} {n} <b style={{ opacity: .8 }}>({maAr(k)})</b></span>; })}</div>
    </div>
  </div>;
}


function GuardianWeek({ me, reps }) {
  const [wk, setWk] = useState(wkStart(maKey(new Date()))); const [R, setR] = useState(null);
  const we = wkEnd(wk);
  useEffect(() => { setR(null); (async () => {
    const [ix, sd] = await Promise.all([maGet(`${SIDX}/${me.sid}`), sdRange(me.ck, wk, we)]);
    let att, late;
    if (ix || (await maGet(SIDX_META))) { const X = ptObj(ix); att = {}; late = {}; Object.entries(ptObj(X.a)).forEach(([dk, ck]) => { if (dk >= wk && dk <= we) att[dk] = { [ck]: { total: 1, absent: [{ id: me.sid }] } }; }); Object.entries(ptObj(X.l)).forEach(([dk, r]) => { if (dk >= wk && dk <= we) late[dk] = { [me.sid]: { id: me.sid, time: r.t, mins: r.m, reason: r.r } }; }); }
    else { [att, late] = await Promise.all([fbRange(MA_ATT, wk, we), fbRange(MA_LATE, wk, we)]); }
    const [ml, bnw, bcf] = await Promise.all([fbRange(ML_DAY, wk, we), fbRange(BN_NODE, wk, we), maGet(BN_CFG)]);
    const bcats = bcf && Array.isArray(bcf.cats) && bcf.cats.length ? bcf.cats : BN_DEF;
    const bnL = []; Object.values(ptObj(bnw)).forEach(d => Object.values(ptObj(d)).forEach(r => { if (r && r.sid === me.sid && r.pv) bnL.push({ ...r, c: bnCat(bcats, r.cat) }); }));
    const DD = { f: wk, t: we, ros: { [me.ck]: { students: [{ id: me.sid, name: me.name, nh: me.nh }] } }, classes: [{ ck: me.ck, lv: +String(me.ck)[0] - 1 }], att, late, sc: {}, sd: { [me.ck]: sdIn(sd, wk, we) }, cfg: IN_DEF };
    const RR = inCompute(DD); const nDays = Math.max(RR.days.length, Object.keys(ptObj(ml)).length, wk < wkStart(maKey(new Date())) ? 5 : Math.min(5, new Date().getDay() + 1));
    const s = RR.S[me.sid]; setR({ s, B: s ? inBadges(s, nDays) : [], bnL: bnL.sort((a, b) => (a.at || 0) - (b.at || 0)) });
  })(); }, [wk, me.sid]);
  const shift = n => { const x = maDate(wk); x.setDate(x.getDate() + 7 * n); setWk(maKey(x)); };
  const W = maArr(reps).filter(r => r.type === "week" || r.type === "warn");
  if (!R) return <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>⏳ جاري إعداد تقرير الأسبوع…</div>;
  const { s, B } = R;
  const cert = () => { const c = inCertHTML(me.name, me.ck, B, wk, we); inCertOpen([c], "شهادة تميز"); };
  return (
    <div className="grid gap-3">
      <style>{IN_CSS}</style>
      <div className="pt-item flex gap-2 items-center flex-wrap"><button className="ma-btn" onClick={() => shift(-1)}>→ السابق</button><b style={{ flex: 1, textAlign: "center", color: "#1d4ed8" }}>🗓️ {maHijri(maDate(wk))} – {maHijri(maDate(we))}</b><button className="ma-btn" disabled={wk >= wkStart(maKey(new Date()))} onClick={() => shift(1)}>التالي ←</button></div>
      {s ? <>
        <div className="pt-item" style={{ background: "linear-gradient(135deg,#eff6ff,#fff)" }}>
          <div style={{ fontSize: 16, fontWeight: 900 }}>📊 ملخص أسبوع {me.name.split(" ")[0]}</div>
          <div className="pt-kpis mt-3">
            <div className="pt-kpi" style={{ "--c": s.abs.length ? "#dc2626" : "#15803d" }}><b>{s.abs.length ? maAr(s.abs.length) : "✓"}</b><small>🚫 {s.abs.length ? "أيام غياب" : "لا غياب"}</small></div>
            <div className="pt-kpi" style={{ "--c": s.late.length ? "#ea580c" : "#15803d" }}><b>{s.late.length ? maAr(s.late.length) : "✓"}</b><small>⏰ {s.late.length ? "مرات تأخر" : "لا تأخر"}</small></div>
            <div className="pt-kpi" style={{ "--c": "#15803d" }}><b>{maAr(s.sd.pos)}</b><small>📒 ملاحظة إيجابية</small></div>
            <div className="pt-kpi" style={{ "--c": "#b91c1c" }}><b>{maAr(s.sd.neg)}</b><small>📒 تحتاج اهتماماً</small></div>
          </div>
          <div className="grid gap-2 mt-3">{SD_CR.map(cr => { const a = s.sd.k[cr.k]; if (!a.length) return null; const good = a.filter(v => v === 0).length; return <div key={cr.k}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span>{cr.ic} {cr.t}</span><span style={{ color: "#64748b" }}>{maAr(good)} من {maAr(a.length)} ممتاز</span></div><InBar v={good} max={a.length} c={cr.ac} /></div>; })}</div>
        </div>
        <div className="pt-item"><div className="flex items-center justify-between flex-wrap gap-2"><b style={{ fontSize: 15 }}>🏅 أوسمة الأسبوع</b>{B.length > 0 && <button className="ma-btn gold" onClick={cert}>🖨️ شهادة التميّز</button>}</div>
          {B.length ? <div className="flex gap-2 flex-wrap mt-3">{B.map(b => <div key={b[1]} className="in-badge" style={{ "--c": b[3] }}><span>{b[0]}</span><b>{b[1]}</b><small>{b[2]}</small></div>)}</div> : <div style={{ color: "#64748b", fontWeight: 800, marginTop: 8 }}>لا أوسمة هذا الأسبوع بعد — الأوسمة: 🗓️ حضور كامل • 🌅 بلا تأخر • ✅ واجبات مكتملة • 🌟 سلوك متميز • 🙋 مشارك متميز • 🎒 أدواتي معي</div>}
        </div>
        {R.bnL.length > 0 && <div className="pt-item"><b style={{ fontSize: 15 }}>🧭 ملاحظات السلوك هذا الأسبوع</b><div className="grid gap-1 mt-2">{R.bnL.map(r => <div key={r.id} style={{ fontSize: 13, fontWeight: 700, borderRight: `3px solid ${r.c.c}`, padding: "5px 9px", background: r.c.c + "12", borderRadius: 8 }}>{r.c.ic} {r.c.t}{r.note ? " — " + r.note : ""}<div style={{ fontSize: 11, color: "#64748b" }}>{maDay(maDate(r.dk))} {maHijri(maDate(r.dk))}</div></div>)}</div></div>}
        {s.sd.notes.length > 0 && <div className="pt-item"><b style={{ fontSize: 15 }}>📝 ملاحظات المعلمين هذا الأسبوع</b><div className="grid gap-1 mt-2">{s.sd.notes.map((n, i) => <div key={i} style={{ fontSize: 13, fontWeight: 700, borderRight: "3px solid #2563eb", padding: "5px 9px", background: "#eff6ff", borderRadius: 8 }}><small style={{ color: "#64748b" }}>{sdPL(n.dk)} • {n.subject}</small><div>{n.txt}</div></div>)}</div></div>}
      </> : <div className="pt-item text-center" style={{ color: "#94a3b8", fontWeight: 800 }}>لا توجد بيانات</div>}
      {W.map(r => <div key={r.id} className="pt-item" style={{ borderRight: `4px solid ${r.type === "warn" ? "#dc2626" : "#2563eb"}` }}><div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14.5 }}>{r.title}</b><span style={{ marginRight: "auto", fontSize: 11.5, fontWeight: 700, color: "#94a3b8" }}>{ptWhen(r.at)}</span></div><div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 2, whiteSpace: "pre-wrap", marginTop: 6 }}>{r.text}</div></div>)}
    </div>
  );
}


async function hdNotify(dk, all, cfg) { try { if (dk !== maKey(new Date())) return 0; const sent = ptObj(await maGet(`school-push-sent/${dk}`)); const A = [], L = [], P = {};
    Object.keys(ptObj(all)).forEach(hk => { const rec = ptObj(all[hk])[dk]; if (!rec || rec.void) return; const d = hdDay(rec, cfg); if (!d) return; const u = "u_" + hk.slice(0, 16);
      if (d.kind === "abs") { if (!sent["hdA_" + hk]) { A.push(u); P[`school-push-sent/${dk}/hdA_${hk}`] = Date.now(); } }
      else if ((d.kind === "work") && d.late > 0) { if (!sent["hdL_" + hk]) { L.push(u); P[`school-push-sent/${dk}/hdL_${hk}`] = Date.now(); } } });
    if (A.length) await pushSend({ to: { uids: A }, title: "🚫 سُجّلت غائباً اليوم في «حضوري»", body: "لم يُسجَّل حضورك حتى رفع الكشف. إن كنت حاضراً أو لديك عذر فافتح «انضباطي اليومي» وقدّم توضيحك.", url: "/#teacher:hd", tag: "hd-abs-" + dk, urgent: true });
    if (L.length) await pushSend({ to: { uids: L }, title: "⏰ سُجّل عليك تأخر صباحي اليوم", body: "حسب كشف «حضوري». المدة والتفاصيل في «انضباطي اليومي».", url: "/#teacher:hd", tag: "hd-late-" + dk });
    if (Object.keys(P).length) await fbPatch(P); return A.length + L.length; } catch { return 0; } }

function HdBulkBar({ rows, onApply }) {
  const [g, setG] = useState("auto"); const [v, setV] = useState("rmp"); const [busy, setBusy] = useState(false);
  const G = { auto: ["الجميع عدا ما صحّحته يدوياً", x => !x.rec.fx], all: ["الجميع (المعروضون)", () => true], leave: ["من حالتهم «إجازة»", x => x.d.kind === "leave"], abs: ["الغائبون / لم يسجّلوا", x => x.d.kind === "abs"], perm: ["أصحاب الاستئذان ومهمة العمل", x => !!x.d.task || x.d.kind === "perm"], late: ["المتأخرون", x => x.d.late > 0] };
  const A = { rmp: "✅ حاضر", task: "🏛️ مهمة عمل", perm: "🙋 استئذان (حاضر)", leave: "🌴 إجازة", abs: "🚫 غياب", "": "↩ إعادة حالة «حضوري» الأصلية" };
  const sel = rows.filter(G[g][1]);
  const go = async (gg, vv) => { const L = rows.filter(G[gg][1]); if (!L.length) return; if (!window.confirm(`${A[vv]} ← ${G[gg][0]} (${maAr(L.length)} معلماً)؟\nيمكن الرجوع لكل معلم من «✎ تصحيح…» أو بإعادة حالة حضوري.`)) return; setBusy(true); try { await onApply(L, vv); } finally { setBusy(false); } };
  return <div className="hd-card" style={{ borderColor: "#a5b4fc", background: "linear-gradient(160deg,#eef2ff,#fff)", gap: 8 }}>
    <div className="flex gap-2 flex-wrap items-center"><b style={{ fontSize: 15 }}>⚡ تغيير جماعي لهذا اليوم</b>
      <button className="hd-b pri" disabled={busy || !rows.some(G.auto[1])} onClick={() => go("auto", "rmp")}>{busy ? "⏳" : `✅ حاضر للجميع (${maAr(rows.filter(G.auto[1]).length)})`}</button>
      <span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>لا يغيّر من صحّحته يدوياً</span></div>
    <div className="flex gap-2 flex-wrap items-center"><span style={{ fontWeight: 800, fontSize: 13 }}>أو:</span>
      <select className="hd-in" value={g} onChange={e => setG(e.target.value)}>{Object.entries(G).map(([k, [l, f]]) => <option key={k} value={k}>{l} ({maAr(rows.filter(f).length)})</option>)}</select><span style={{ fontWeight: 900 }}>←</span>
      <select className="hd-in" value={v} onChange={e => setV(e.target.value)}>{Object.entries(A).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <button className="hd-b" disabled={busy || !sel.length} onClick={() => go(g, v)}>تطبيق على {maAr(sel.length)}</button></div>
  </div>;
}

function hdAsmMap(acfg, adata, name) { const t = hdFindAsm(acfg, name); if (!t) return null; const M = {}; Object.keys(ptObj(adata)).forEach(k => { const day = ptObj(adata)[k]; const e = asmEff(acfg, day, k, t.k); if (e && e.st && e.st !== "p") M[k] = { st: e.st, lm: e.r ? asmLateM(e.r, asmCut(acfg, day)) : 0 }; }); return M; }

const hdWeeksIn = all => { const W = new Set(); Object.values(ptObj(all)).forEach(r => Object.keys(ptObj(r)).forEach(k => { if (!maOff(k)) W.add(hdWeekOf(k)); })); return [...W].sort().reverse(); };

function HdStarsTab({ all, names, cfg }) {
  const W = hdWeeksIn(all); const [ws, setWs] = useState(W[0] || ""); if (!W.length) return <div className="hd-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا توجد بيانات بعد</div>;
  const L = hdWeekStars(all, names, cfg, ws); const done = hdWeekDays(ws).filter(k => Object.values(ptObj(all)).some(r => ptObj(r)[k] && ptObj(r)[k].ph !== "m")).length;
  const pr = () => inOpen(`<section class="pg">${inHdr("⭐ المعلمون المميزون في الانضباط", `الأسبوع: ${hdWeekLbl(ws)}`)}<div style="text-align:center;font-weight:900;margin:10px 0;color:#92400e">حضور كامل دون غياب ولا تأخر ولا انصراف مبكر ولا استئذان طوال أيام الأسبوع</div><table><thead><tr><th>م</th><th class="r">المعلم</th><th>أيام الدوام المحتسبة</th><th>التقدير</th></tr></thead><tbody>${L.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>⭐ ${ptEsc(x.n)}</b></td><td>${maAr(x.days)}</td><td style="color:#b45309;font-weight:900">متميز في الانضباط</td></tr>`).join("")}</tbody></table>${inSig(`${SP.principalShort}`, "مدير المدرسة")}</section>`, "المعلمون المميزون");
  return <div className="grid gap-3">
    <div className="flex gap-2 flex-wrap items-center"><select className="hd-in" value={ws} onChange={e => setWs(e.target.value)}>{W.map(w => <option key={w} value={w}>أسبوع {hdWeekLbl(w)}</option>)}</select><span className="hd-note" style={{ padding: "5px 10px" }}>رُفع نهاية الدوام لـ {maAr(done)} من {maAr(hdWeekDays(ws).length)} أيام</span><button className="hd-b gold" style={{ marginInlineStart: "auto" }} onClick={pr}>🖨 طباعة القائمة</button></div>
    {!L.length ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 800, color: "#64748b" }}>لا يوجد معلم حقق الانضباط الكامل في هذا الأسبوع{done < 3 ? " (تحتاج ٣ أيام مرفوعة على الأقل)" : ""}</div> :
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))" }}>{L.map(x => <div key={x.hk} style={{ borderRadius: 22, padding: "14px 16px", background: "linear-gradient(150deg,#fffbeb,#fef3c7 60%,#fde68a)", border: "1.5px solid #fbbf24", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 16px 28px -22px #b45309" }}>
        <span style={{ fontSize: 34, filter: "drop-shadow(0 4px 6px rgba(180,83,9,.4))" }}>⭐</span><span><b style={{ fontSize: 16, display: "block" }}>{x.n}</b><small style={{ fontWeight: 800, color: "#92400e" }}>انضباط كامل • {maAr(x.days)} أيام</small></span></div>)}</div>}
    <div className="hd-note">المعيار: في كل أيام الأسبوع التي رُفعت لها بيانات نهاية الدوام (٣ أيام فأكثر) — حضور كامل دون تأخر ولا انصراف مبكر ولا استئذان ولا غياب. يظهر للمعلم المميز في حسابه بعلامة ⭐.</div>
  </div>;
}

function HdSeasons({ cfg, saveCfg, toast }) {
  const sz0 = ptObj(cfg.sz); const [sz, setSz] = useState(() => ({ w: { start: cfg.start || "07:00", asm: "", end: cfg.end || "12:40", ...ptObj(sz0.w) }, s: { start: cfg.start || "07:00", asm: "", end: cfg.end || "12:40", ...ptObj(sz0.s) } }));
  const [cur, setCur] = useState(cfg.season || "w"); const [busy, setBusy] = useState(false);
  const set = (k, f, v) => setSz(x => ({ ...x, [k]: { ...x[k], [f]: v } }));
  const apply = async (season, S) => { setBusy(true); const P = S[season];
    await saveCfg({ sz: S, season, start: P.start, end: P.end });
    if (P.asm) await maPut(`${ASM_CFG}/cut`, P.asm);
    if (Array.isArray(P.times) && P.times.length) { const c = ptObj(await maGet(TT_CFG)); await maPut(TT_CFG, { ...c, times: P.times, tAt: Date.now() }); }
    setBusy(false); toast(`✅ فُعِّل ${HD_SEASON[season]}: الدوام ${hdHM(hdMin(P.start))} • الطابور حتى ${P.asm ? hdHM(hdMin(P.asm)) : "—"} • الانصراف ${hdHM(hdMin(P.end))}${P.times ? " • وأوقات الحصص" : ""}`); };
  const grabTimes = async k => { const c = ptObj(await maGet(TT_CFG)); if (!Array.isArray(c.times)) { toast("لا توجد أوقات حصص محفوظة في الجدول"); return; } const S = { ...sz, [k]: { ...sz[k], times: c.times } }; setSz(S); await saveCfg({ sz: S }); toast(`✅ حُفظت أوقات الحصص الحالية لـ${HD_SEASON[k]}`); };
  const box = k => { const P = sz[k]; const on = (cfg.season || "w") === k; return <div key={k} style={{ border: `2px solid ${on ? "#0f766e" : "#e2e8f0"}`, borderRadius: 18, padding: 12, background: on ? "#f0fdfa" : "#fff", display: "grid", gap: 8 }}>
    <div className="flex items-center gap-2"><b style={{ fontSize: 15 }}>{k === "s" ? "☀️" : "❄️"} {HD_SEASON[k]}</b>{on && <span className="hd-pill" style={{ background: "#0f766e", color: "#fff" }}>مفعّل الآن</span>}</div>
    <div className="flex gap-2 flex-wrap">
      <label style={{ fontWeight: 800, fontSize: 12.5 }}>بداية الدوام<br /><input className="hd-in" type="time" value={P.start} onChange={e => set(k, "start", e.target.value)} /></label>
      <label style={{ fontWeight: 800, fontSize: 12.5 }}>نهاية حصر الطابور<br /><input className="hd-in" type="time" value={P.asm || ""} onChange={e => set(k, "asm", e.target.value)} /></label>
      <label style={{ fontWeight: 800, fontSize: 12.5 }}>الانصراف<br /><input className="hd-in" type="time" value={P.end} onChange={e => set(k, "end", e.target.value)} /></label>
    </div>
    <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>أوقات الحصص لهذا التوقيت: {Array.isArray(P.times) ? `${maAr(P.times.length)} حصص (${hdHM(hdMin(P.times[0][0]))} – ${hdHM(hdMin(P.times[P.times.length - 1][1]))})` : "غير محفوظة — تبقى أوقات الجدول الحالية"} <button className="hd-b" style={{ padding: "2px 9px", fontSize: 11.5 }} onClick={() => grabTimes(k)}>حفظ أوقات الجدول الحالية لهذا التوقيت</button></div>
    <div className="flex gap-2"><button className="hd-b pri" disabled={busy || !P.start || !P.end} onClick={() => apply(k, sz)}>{on ? "💾 حفظ وتطبيق" : `تفعيل ${HD_SEASON[k]}`}</button></div>
  </div>; };
  return <div className="hd-card" style={{ maxWidth: 760 }}><b style={{ fontSize: 15.5 }}>⏰ التوقيت وأوقات الدوام</b>
    <div className="hd-note">اختر التوقيت المعمول به. عند التفعيل: يُحسب تأخر المعلمين وانصرافهم المبكر من أوقاته، ويُضبط وقت انتهاء حصر الطابور، وتُطبَّق أوقات الحصص المحفوظة له (إن حفظتها) على الجدول ولوحة «الحصص الآن».</div>
    <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>{box("w")}{box("s")}</div></div>;
}

function HdAbsTab({ all, names, cfg, by, saveCfg }) {
  const [F, setF] = useState(null); const [flt, setFlt] = useState("pend");
  const load = async () => setF(ptObj(await maGet(HD_FARIS)));
  useEffect(() => { load(); }, []);
  if (!F) return <div className="hd-card">⏳</div>;
  const L = hdAbsList(all, names, F, cfg); const P = L.filter(x => !x.f && !x.old), D = L.filter(x => x.f), O = L.filter(x => !x.f && x.old);
  const V = flt === "pend" ? P : flt === "done" ? D : O;
  const mark = async (x, t) => { await hdFarisMark(x, by, t); load(); }; const undo = async x => { if (!window.confirm("التراجع عن تأشير الإدخال في فارس؟")) return; await maPut(`${HD_FARIS}/${x.hk}/${x.dk}`, null); load(); };
  return <div className="grid gap-2">
    <div className="hd-kp"><div style={{ "--c": "#b91c1c" }}><b>{maAr(P.length)}</b><small>بانتظار الإدخال في فارس</small></div><div style={{ "--c": "#15803d" }}><b>{maAr(D.length)}</b><small>أُدخلت في فارس</small></div><div style={{ "--c": "#64748b" }}><b>{maAr(O.length)}</b><small>قبل بداية المتابعة</small></div></div>
    <div className="flex gap-2 flex-wrap items-center"><div className="hd-tabs">{[["pend", "المعلّقة"], ["done", "المُدخلة"], ["old", "قبل بداية المتابعة"]].map(([k, l]) => <button key={k} className={`hd-tab ${flt === k ? "on" : ""}`} onClick={() => setFlt(k)}>{l}</button>)}</div>
      <label style={{ fontWeight: 800, fontSize: 12.5, marginInlineStart: "auto" }}>بداية متابعة الإدخال في فارس: <input className="hd-in" type="date" defaultValue={cfg.farisFrom || ""} onBlur={e => e.target.value && e.target.value !== cfg.farisFrom && saveCfg({ farisFrom: e.target.value })} /></label></div>
    {!V.length ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا يوجد</div> : <div className="hd-card" style={{ padding: 0, overflow: "auto" }}><table className="hd-tbl"><thead><tr><th>الموظف</th><th>اليوم</th><th>فارس</th><th></th></tr></thead><tbody>{V.map(x => <tr key={x.hk + x.dk}><td className="n">{x.n}<div style={{ fontSize: 10.5, color: "#94a3b8" }}>{x.job}</div></td><td>{maDay(maDate(x.dk))} {asmHij(maDate(x.dk))}</td>
      <td>{x.f ? <span className="hd-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✓ {(HD_FT.find(t => t[0] === x.f.t) || ["", "غياب"])[1]} • {x.f.by}</span> : <span className="hd-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>⏳ معلّق</span>}</td>
      <td>{x.f ? <button className="hd-b" style={{ padding: "2px 8px", fontSize: 11.5 }} onClick={() => undo(x)}>تراجع</button> : <span className="flex gap-1 flex-wrap justify-center">{HD_FT.map(([t, l]) => <button key={t} className={`hd-b ${t === "abs" ? "pri" : ""}`} style={{ padding: "2px 8px", fontSize: 11.5 }} onClick={() => mark(x, t)}>{t === "abs" ? "✅ أُدخل" : l}</button>)}</span>}</td></tr>)}</tbody></table></div>}
    <div className="hd-note">الغياب المعلّق يظهر في أعلى الصفحة الرئيسية للإدارة، ويظهر للموظف في حسابه بارزاً، حتى يُؤشَّر «أُدخل في فارس». أيام الغياب قبل «بداية المتابعة» تُعتبر معالجة مسبقاً ولا تُنبَّه.</div>
  </div>;
}

// ══════════ 🧭 تحليل حضوري: تصنيف اليوم • المساءلات التلقائية • الانضباط والأداء ══════════
// school-hd-q/{dk}/{hk} = {id, k:"late"|"abs", at, m} — مساءلة أُنشئت تلقائياً لمعلم في يوم
// school-hd-perf/{hk} = ملخص انضباط المعلم يظهر في حسابه
const HD_Q = "school-hd-q", HD_PERF = "school-hd-perf";
const arr0 = v => (Array.isArray(v) ? v : []);
const hdThr = cfg => { const r = ptObj(cfg).qThr; if (r === undefined || r === null || r === "") return 0; const v = +r; return v >= 0 ? v : 0; }; // ٠ = مساءلة لكل من حضر بعد ساعة احتساب التأخر
const hdLvl = p => p == null ? { l: "—", c: "#64748b" } : p >= 98 ? { l: "منضبط تماماً", c: "#15803d" } : p >= 95 ? { l: "ممتاز", c: "#16a34a" } : p >= 90 ? { l: "جيد جداً", c: "#0f766e" } : p >= 80 ? { l: "جيد", c: "#b45309" } : { l: "يحتاج متابعة", c: "#b91c1c" };
const HDA_CAT = [["ok", "حضور في الوقت", "#15803d"], ["late1", "تأخر حتى الحد", "#ca8a04"], ["late2", "تأخر يستوجب مساءلة", "#ea580c"], ["abs", "غياب", "#dc2626"], ["leave", "بعذر (إجازة)", "#7c3aed"], ["perm", "مستأذن", "#0284c7"], ["task", "انتداب - رسمية", "#0891b2"], ["wd", "انسحاب من الدوام", "#9f1239"], ["early", "انصراف مبكر", "#be185d"], ["nod", "لم يسجّل انصراف", "#64748b"], ["none", "لم يرد في الملف", "#94a3b8"]];
function hdCat(d, rec, thr, ex) { if (!d) return "none"; const st = String((rec && rec.st) || ""); if (rec && rec.fx === "wd") return "wd"; if (d.kind === "abs") return "abs"; if (d.kind === "leave") return "leave"; if (d.task || /انتداب|مهمة/.test(st) || rec.fx === "task") return "task"; if (d.kind === "perm") return "perm"; if (d.kind !== "work") return "none"; if (d.early > 0 && ex && ex.rem > 0) return "wd"; if (d.late > thr) return "late2"; if (d.late > 0) return "late1"; if (d.early > 0) return "early"; if (!d.morning && !d.rm && !d.sm && d.d == null) return "nod"; return "ok"; }
// المساءلة الفعلية لموظف في يوم: من الفهرس إن كانت موجودة، وإلا يُبحث عنها في النماذج (أُنشئت يدوياً أو ضاع ربطها). فهرس يشير إلى مساءلة محذوفة = لا مساءلة
function hfxForDay(C, hk, n, dk, kind) { const f = kind === "abs" ? "gh" : "ta"; const R = { closed: 5, ack: 4, replied: 3, opened: 2, sent: 1 };
  return Object.values(ptObj(C)).filter(c => { if (!c || !c.id) return false; if (hfxFix(c).f !== f) return false; if (c.src === `hd:${hk}:${dk}`) return true; const v = ptObj(c.v); if (!v.d1) return false;
    if (!(c.h ? hdK(c.h) === hk : cvNorm(c.n || "") && cvNorm(c.n || "") === cvNorm(n || ""))) return false; return f === "gh" ? v.d1 <= dk && dk <= (v.d2 && v.d2 >= v.d1 ? v.d2 : v.d1) : v.d1 === dk; }).sort((a, b) => (R[b.st] || 0) - (R[a.st] || 0) || (b.at || 0) - (a.at || 0))[0] || null; }
// إنشاء مسودات المساءلة تلقائياً ليوم (المتأخر بعد الحد، والغائب) — لا تُكرَّر ولا تُرسل إلا بيد الإدارة
async function hdAutoCases(dk, by, opt = {}) { // opt.only: معلم واحد • opt.force: "late"|"abs" (مساءلة يدوية لأي متأخر أو غائب)
  if (!dk) return { n: 0 };
  const [cfg0, all, names, Q, T, HC] = await Promise.all([maGet(HD_CFG), maGet(HD_NODE), maGet(HD_T), maGet(`${HD_Q}/${dk}`), hfxLoadTeachers().catch(() => []), maGet(HFX_NODE)]);
  const cfg = { ...HD_DEF, ...ptObj(cfg0) }; if (cfg.autoQ === false && !opt.only) return { n: 0, off: 1 }; const thr = hdThr(cfg); const q = ptObj(Q); const P = {}; let n = 0, fixed = 0; const ids = {};
  const byK = {}; T.forEach(t => { if (t.h) byK[hdK(t.h)] = t; });
  for (const [hk, recs] of Object.entries(ptObj(all))) { if (opt.only && hk !== opt.only) continue;
    const nm = ptObj(ptObj(names)[hk]); if (cvNorm(nm.n || "") === cvNorm(HDR_MGR)) continue; // كل المنسوبين (معلمون وإداريون ووكلاء وموجهون) عدا المدير
    const rec = ptObj(recs)[dk]; const d = rec && hdDay(rec, cfg); if (!d) continue; const due = opt.force === "abs" && d.kind === "abs" ? "abs" : opt.force === "late" && d.kind === "work" ? "late" : d.kind === "abs" ? "abs" : d.kind === "work" && d.late > thr ? "late" : null; let ex = q[hk]; let gone = false;
    // الفهرس فارغ أو يشير إلى مساءلة محذوفة: تُربط المساءلة الموجودة لهذا اليوم إن وُجدت، وإلا تُنشأ من جديد
    if (due && !(ex && ptObj(HC)[ex.id])) { const m = hfxForDay(HC, hk, nm.n, dk, due); if (m) { ex = { id: m.id, k: due }; P[`${HD_Q}/${dk}/${hk}`] = { id: m.id, k: due, at: Date.now(), m: due === "late" ? d.late : 0 }; }
      else if (ex) { const c1 = await maGet(`${HFX_NODE}/${ex.id}`); if (!c1) { if (opt.auto && await maGet(`${HFX_DEL}/${ex.id}`)) continue; ex = null; } } } // حذفتها الإدارة: لا تُعاد تلقائياً عند رفع الملف، بل بالزر فقط
    // ثبت حضوره في ملف لاحق: تُحذف مسودة الغياب التلقائية (لا يُمس ما أُرسل)
    let cv = null; if (ex && due && ex.k && ex.k !== due) { const c0 = await maGet(`${HFX_NODE}/${ex.id}`); if (c0 && c0.id && c0.st === "draft") cv = c0; } // مسودة بنوع خاطئ: تُحوَّل في مكانها دون حذف
    if (!cv && ex && ex.k === "abs" && due !== "abs") { const c0 = await maGet(`${HFX_NODE}/${ex.id}`); if (!c0 || (c0.st === "draft" && c0.auto)) { if (!c0 || await maPut(`${HFX_NODE}/${ex.id}`, null)) { P[`${HD_Q}/${dk}/${hk}`] = null; fixed++; gone = true; } } }
    if (ex && !gone) ids[hk] = ex.id; if (!due || (ex && !gone && !cv)) continue;
    const t = byK[hk] || T.find(x => cvNorm(x.n) === cvNorm(nm.n || "")) || { n: nm.n || "", h: "" }; if (!t.n) continue;
    const t24 = m => m == null ? "" : `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const v = { hd: maKey(new Date()), sp: t.sp || "", lv: t.lv || "", jn: t.jn || "", wk: t.wk || "معلم", ttl: t.ttl || "معلم", kd: "t", msig: true, ...(due === "abs" ? { d1: dk, d2: dk, days: "1" } : { d1: dk, c1: true, t1: t24(d.a), lm: d.late }) };
    if (cv) { P[`${HFX_NODE}/${cv.id}`] = { ...cv, f: due === "abs" ? "gh" : "ta", v: { ...v, hd: (cv.v && cv.v.hd) || v.hd }, at: Date.now(), auto: 1, src: `hd:${hk}:${dk}` }; P[`${HD_Q}/${dk}/${hk}`] = { id: cv.id, k: due, at: Date.now(), m: due === "late" ? d.late : 0 }; n++; ids[hk] = cv.id; continue; }
    const id = "h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    P[`${HFX_NODE}/${id}`] = { id, tok: hfxTok(), f: due === "abs" ? "gh" : "ta", tk: t.k || asmK(t.n), n: t.n, h: t.h || "", n4: t.n4 || "", ph: t.ph || "", st: "draft", at: Date.now(), by: by || "الإدارة", auto: 1, src: `hd:${hk}:${dk}`, v, tv: {} };
    P[`${HD_Q}/${dk}/${hk}`] = { id, k: due, at: Date.now(), m: due === "late" ? d.late : 0 }; n++; ids[hk] = id;
  }
  if (Object.keys(P).length) await fbPatch(P);
  return { n, fixed, ids };
}
// توزيع ملخص الانضباط على حسابات المعلمين
async function hdPublishPerf(all, names, cfg, f, t, isT) {
  const R = Object.entries(ptObj(all)).filter(([hk]) => isT(hk)).map(([hk, r]) => ({ hk, g: hdAgg(r, cfg, f, t) })).filter(x => x.g.days && x.g.avg != null).sort((a, b) => b.g.avg - a.g.avg || a.g.late - b.g.late);
  const P = {}; const at = Date.now(); const sch = R.length ? Math.round(R.reduce((s, x) => s + x.g.avg, 0) / R.length) : null;
  R.forEach((x, i) => { const g = x.g; P[`${HD_PERF}/${x.hk}`] = { at, f, t, n: ptObj(names[x.hk]).n || "", days: g.days, abs: g.abs || 0, lateN: g.lateDays || 0, lateM: g.late || 0, early: g.early || 0, pct: g.avg, rank: i + 1, of: R.length, sch }; });
  if (Object.keys(P).length) await fbPatch(P); return R.length;
}
function HdRing({ v, c, size = 64 }) { const r = (size - 10) / 2, C = 2 * Math.PI * r, p = Math.max(0, Math.min(100, v || 0)); return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flex: "none" }}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f7" strokeWidth="8" /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} /></svg>; }
function HdAnalysis({ all, names, cfg, by, go, isT, saveCfg, toast, ups, setAll }) {
  const thr = hdThr(cfg); const days = React.useMemo(() => { const S = new Set(); Object.values(ptObj(all)).forEach(r => Object.keys(ptObj(r)).forEach(k => { if (!maOff(k) && k <= maKey(new Date())) S.add(k); })); return [...S].sort().reverse(); }, [all]);
  const [dk, setDk] = useState(() => days[0] || maKey(new Date())); const [Q, setQ] = useState(null); const [CS, setCS] = useState({}); const [busy, setBusy] = useState(false); const [rng, setRng] = useState("month"); const [catF, setCatF] = useState(""); const [sortK, setSortK] = useState("pct");
  const loadQ = async () => { const [q, hf] = await Promise.all([maGet(`${HD_Q}/${dk}`), maGet(HFX_NODE)]); setQ(ptObj(q)); setCS(ptObj(hf)); };
  const qOf = (hk, cat) => { const q = Q && Q[hk]; if (!Q || (q && CS[q.id])) return q; const k = cat === "abs" ? "abs" : cat === "late1" || cat === "late2" ? "late" : null; const m = k && hfxForDay(CS, hk, nm(hk), dk, k); return m ? { id: m.id, k } : q; };
  // 📅 جدول المعلم: الحصص المتبقية بعد خروجه = انسحاب من الدوام
  const [TT, setTT] = useState(null); const [ed, setEd] = useState(null);
  useEffect(() => { Promise.all([maGet(TT_NODE), maGet(TT_CFG)]).then(([t, c]) => { const T = ttFresh(t); const tm = ttFixTimes(ptObj(c).times && ptObj(c).times.length ? ptObj(c).times : (T.times || TT_DEF_TIMES)); setTT({ T, tm }); }).catch(() => setTT({ T: null, tm: [] })); }, []);
  const tok = s => cvNorm(ttClean(s)).split(" ").filter(Boolean);
  const tiOf = n => { if (!TT || !TT.T || !Array.isArray(TT.T.T)) return -1; const a = tok(n); if (!a.length) return -1; const TN = TT.T.T.map((x, i) => [tok(x), i]); let c = TN.filter(([b]) => b[0] === a[0] && b[b.length - 1] === a[a.length - 1]); if (c.length !== 1) c = TN.filter(([b]) => b[0] === a[0] && a.includes(b[b.length - 1])); return c.length === 1 ? c[0][1] : -1; };
  const lessons = (ti, k) => { if (!TT || !TT.T || ti < 0) return []; const di = ttDayIdx(TT.T, maDate(k)); if (di < 0) return []; const L = []; Object.values(ptObj(TT.T.C)).forEach(cl => { const day = (cl || [])[di] || []; day.forEach((c, p) => { if (c && +c[0] === ti && !L.includes(p)) L.push(p); }); }); return L.sort((a, b) => a - b); };
  const pEnd = p => hdMin(((TT && TT.tm[p]) || [])[1]), pStart = p => hdMin(((TT && TT.tm[p]) || [])[0]);
  const fix = async (x, v, why) => { const r0 = ptObj(ptObj(all[x.hk])[dk]); const orig = r0.st0 != null ? r0.st0 : r0.st; let rec;
    if (!v) { rec = { ...r0, st: orig }; if (r0.a0 !== undefined) { rec.a = r0.a0; rec.d = r0.d0; } ["st0", "fixBy", "fixAt", "fx", "a0", "d0", "fxn", "fxw"].forEach(k => delete rec[k]); }
    else { const fx = v === "work" ? "adm" : v; rec = { ...r0, st: v === "work" ? `حضور (تصحيح: ${HD_FIXP.adm.l})` : HD_FXL[v], st0: orig, fx, fixBy: by, fixAt: Date.now(), fxw: why || "" };
      if (fx === "adm") { rec.a0 = r0.a0 !== undefined ? r0.a0 : (r0.a == null ? null : r0.a); rec.d0 = r0.d0 !== undefined ? r0.d0 : (r0.d == null ? null : r0.d); rec.a = r0.a || hdEff(cfg).start; rec.d = r0.ph === "m" ? (r0.d || "") : hdEff(cfg).end; rec.fxn = why || ""; } }
    Object.keys(rec).forEach(k => rec[k] === undefined && delete rec[k]); const ok = await maPut(`${HD_NODE}/${x.hk}/${dk}`, rec); if (ok && setAll) setAll(a => ({ ...a, [x.hk]: { ...ptObj(a[x.hk]), [dk]: rec } })); setEd(null); toast(ok ? `✅ ${x.n}: ${v ? (v === "work" ? "حاضر" : HD_FXL[v]) : "أُعيدت الحالة الأصلية"}` : "⚠️ تعذّر الحفظ"); };
  // ⏰ غياب غير مؤكد: حضر متأخراً — تُسجَّل ساعة حضوره فيصبح «متأخراً» وتُجهَّز مساءلة التأخر بالوقت
  const [lt, setLt] = useState(null);
  const fixLate = async (x, hm, why) => { const r0 = ptObj(ptObj(all[x.hk])[dk]); const orig = r0.st0 != null ? r0.st0 : r0.st;
    const rec = { ...r0, st: "حضور متأخر (تصحيح الإدارة)", st0: orig, fx: "adm", fixBy: by, fixAt: Date.now(), fxw: why || `حضر متأخراً الساعة ${hm}`, fxn: why || "", a0: r0.a0 !== undefined ? r0.a0 : (r0.a == null ? null : r0.a), d0: r0.d0 !== undefined ? r0.d0 : (r0.d == null ? null : r0.d), a: hm, d: r0.ph === "m" ? (r0.d || "") : (r0.d || hdEff(cfg).end) };
    Object.keys(rec).forEach(k => rec[k] === undefined && delete rec[k]); const ok = await maPut(`${HD_NODE}/${x.hk}/${dk}`, rec); if (!ok) { toast("⚠️ تعذّر الحفظ"); return; }
    if (setAll) setAll(a => ({ ...a, [x.hk]: { ...ptObj(a[x.hk]), [dk]: rec } })); setLt(null); await one(x, "late"); };
  const one = async (x, kind) => { setBusy(true); const r = await hdAutoCases(dk, by, { only: x.hk, force: kind }); await loadQ(); setBusy(false); const id = r && r.ids && r.ids[x.hk];
    if (id) { toast(`📑 مساءلة ${kind === "abs" ? "الغياب" : "التأخر"} جاهزة لـ ${x.n}`); openC(id); } else toast("⚠️ لم تُنشأ — توجد مساءلة سابقة أُرسلت لهذا اليوم"); };
  useEffect(() => { setQ(null); loadQ(); }, [dk]);
  const T = Object.keys(ptObj(all)).filter(isT); const nm = hk => ptObj(names[hk]).n || "—";
  const endTT = TT && TT.tm.length ? Math.max(...TT.tm.map((_, p) => pEnd(p) || 0)) : null; // نهاية آخر حصة في الجدول (مثل ١٢:٤٥)
  const rows = T.map(hk => { const rec = ptObj(all[hk])[dk]; const d0 = rec ? hdDay(rec, cfg) : null; const d = d0 && d0.kind === "work" && d0.d != null && endTT ? { ...d0, early: Math.max(0, endTT - d0.d) } : d0; const ls = lessons(tiOf(nm(hk)), dk); const rem = d && d.d != null && d.early > 0 ? ls.filter(p => (pStart(p) ?? 0) >= d.d - 5 || (pEnd(p) ?? 0) > d.d + 10).length : 0; return { hk, n: nm(hk), rec, d, ls, rem, cat: hdCat(d, rec, thr, { rem }) }; }).filter(x => x.n !== "—");
  const cnt = k => rows.filter(x => x.cat === k).length; const tot = rows.length || 1;
  const phase = rows.some(x => x.d && x.d.morning) ? "m" : "e";
  const due = rows.filter(x => x.cat === "late2" || x.cat === "abs").map(x => { const q = qOf(x.hk, x.cat); const c = q && CS[q.id]; return { ...x, q, c, st: c ? c.st : null }; });
  const notSent = due.filter(x => !x.c || x.st === "draft");
  // مسودة بنوع خاطئ (غياب لمن ثبت حضوره متأخراً، أو العكس): تُحوَّل للنوع الصحيح
  const kindOf = x => (x.cat === "abs" ? "abs" : x.cat === "late1" || x.cat === "late2" ? "late" : null);
  const wrongK = x => { const q = Q && Q[x.hk]; const c = q && CS[q.id]; return !!(c && c.st === "draft" && q.k && kindOf(x) && q.k !== kindOf(x)); };
  const conv = async (x, open = true) => { const k = kindOf(x); setBusy(true); const r = await hdAutoCases(dk, by, { only: x.hk, force: k }); await loadQ(); setBusy(false); const id = r && r.ids && r.ids[x.hk]; if (id) { toast(`🔄 حُوّلت إلى مساءلة ${k === "abs" ? "غياب" : "تأخر"} لـ ${x.n}`); if (open) openC(id); } };
  const convRef = useRef(""); const wKey = Q && CS ? rows.filter(wrongK).filter(x => x.cat !== "late1").map(x => x.hk).join() : "";
  useEffect(() => { if (!wKey || busy || convRef.current === dk + wKey) return; convRef.current = dk + wKey; (async () => { for (const x of rows.filter(wrongK).filter(z => z.cat !== "late1")) { try { await conv(x, false); } catch {} } })(); }, [wKey, dk, busy]);
  const mk = async () => { setBusy(true); const r = await hdAutoCases(dk, by); await loadQ(); setBusy(false); toast(r.n ? `⚡ أُنشئت ${maAr(r.n)} مساءلة (مسودات جاهزة للإرسال)` : "✅ كل المساءلات المستحقة منشأة"); };
  const openC = id => { try { localStorage.setItem("hfx_open", id); } catch {} if (go) go("hfx"); else { try { window.location.hash = "hfx"; } catch {} } };
  // الفترة
  const [F0, T0] = hdRange(rng, cfg);
  const per = React.useMemo(() => T.map(hk => ({ hk, n: nm(hk), g: hdAgg(all[hk], cfg, F0, T0) })).filter(x => x.g.days && x.n !== "—"), [all, cfg, rng]);
  const sch = per.length ? Math.round(per.reduce((s, x) => s + (x.g.avg || 0), 0) / per.length) : null;
  const trend = React.useMemo(() => { const D = {}; T.forEach(hk => Object.entries(ptObj(all[hk])).forEach(([k, r]) => { if (k < F0 || k > T0 || maOff(k)) return; const d = hdDay(r, cfg); if (!d || d.pct == null) return; const o = D[k] = D[k] || { s: 0, n: 0, late: 0, abs: 0 }; o.s += d.pct; o.n++; if (d.kind === "work" && d.late > 0) o.late++; if (d.kind === "abs") o.abs++; })); return Object.entries(D).sort(([a], [b]) => a.localeCompare(b)).map(([k, o]) => ({ k, p: Math.round(o.s / o.n), late: o.late, abs: o.abs })); }, [all, cfg, rng]);
  const sorted = [...per].sort((a, b) => sortK === "late" ? b.g.late - a.g.late : sortK === "abs" ? b.g.abs - a.g.abs : sortK === "name" ? a.n.localeCompare(b.n, "ar") : (b.g.avg - a.g.avg) || (a.g.late - b.g.late));
  const totLate = per.reduce((s, x) => s + x.g.late, 0), totAbs = per.reduce((s, x) => s + x.g.abs, 0), full = per.filter(x => x.g.avg >= 98).length;
  const pub = async () => { setBusy(true); const n = await hdPublishPerf(all, names, cfg, F0, T0, isT); setBusy(false); toast(`📤 وُزّعت النتائج على حسابات ${maAr(n)} معلماً`); };
  const W = 720, H = 150, pad = 40; const px = i => trend.length > 1 ? pad + i * (W - pad * 2) / (trend.length - 1) : W / 2; const py = p => H - 18 - (Math.max(50, p) - 50) / 50 * (H - 40);
  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 20, padding: 16, boxShadow: "0 14px 30px -26px #0f172a" };
  const stC = { draft: ["📝 مسودة", "#64748b", "#f1f5f9"], sent: ["📤 أُرسلت", "#0284c7", "#e0f2fe"], opened: ["👁️ قرأها", "#7c3aed", "#ede9fe"], replied: ["✍️ ردّ", "#d97706", "#fef3c7"], ack: ["✅ اطّلع", "#15803d", "#dcfce7"], closed: ["🗂️ مكتملة", "#15803d", "#dcfce7"] };
  return <div style={{ display: "grid", gap: 14 }}>
    <div style={{ border: "2px solid #c9a227", borderRadius: 18, padding: "12px 14px", background: "linear-gradient(135deg,#fffbeb,#fff)", display: "grid", gap: 10 }}>
      <b style={{ fontSize: 16, color: "#0b2d4a" }}>⏱️ احتساب التأخر والمساءلات</b>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", fontWeight: 800, fontSize: 13.5 }}>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>يبدأ احتساب التأخر بعد<input type="time" key={"g" + (+hdEff(cfg).grace || 0)} defaultValue={(() => { const m = hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0); return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; })()} onBlur={e => { const g = Math.max(0, Math.min(120, hdMin(e.target.value) - hdMin(hdEff(cfg).start))); if (e.target.value && g !== (+hdEff(cfg).grace || 0)) saveCfg({ grace: g }); }} style={{ height: 38, borderRadius: 10, border: "1.5px solid #c9a227", textAlign: "center", fontFamily: "inherit", fontWeight: 900, fontSize: 15 }} /></label>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>المساءلة لمن حضر بعد<input type="time" key={"q" + thr + "_" + (+hdEff(cfg).grace || 0)} defaultValue={(() => { const m = hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0) + thr; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; })()} onBlur={e => { const v = Math.max(0, Math.min(120, hdMin(e.target.value) - hdMin(hdEff(cfg).start) - (+hdEff(cfg).grace || 0))); if (e.target.value && v !== thr) saveCfg({ qThr: v }); }} style={{ height: 38, borderRadius: 10, border: "1.5px solid #ea580c", textAlign: "center", fontFamily: "inherit", fontWeight: 900, fontSize: 15 }} /></label>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={cfg.autoQ !== false} onChange={e => saveCfg({ autoQ: e.target.checked })} />إنشاء المساءلات تلقائياً عند رفع الملف</label></div>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#92400e" }}>الآن: من حضر حتى {hdHM(hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0))} = في الوقت • بعدها تُحسب دقائق التأخر من {hdHM(hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0))} • وتُنشأ «مساءلة عن تأخر» لمن حضر بعد {hdHM(hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0) + thr)}.</div>
      {(+hdEff(cfg).grace || 0) !== 20 || thr !== 0 ? <div><button className="hd-b" style={{ background: "#0b2d4a", color: "#fde68a", borderColor: "#0b2d4a" }} onClick={() => saveCfg({ grace: 20, qThr: 0 })}>⚡ اعتماد ٧:٢٠ للتأخر والمساءلة معاً</button></div> : null}
    </div>
    {/* الشريط العلوي */}
    <div style={{ ...card, background: "linear-gradient(135deg,#0b2545,#13315c 60%,#1e4b8f)", color: "#fff", border: 0, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 260px" }}><div style={{ fontSize: 20, fontWeight: 900 }}>🧭 تحليل حضوري</div><div style={{ fontSize: 13, fontWeight: 700, color: "#cbd5e1", marginTop: 4 }}>تصنيف اليوم كما في «حضوري» • مساءلات تلقائية لمن تأخر بعد {maAr(thr)} دقيقة أو غاب • انضباط المعلمين وتوزيع النتائج على حساباتهم</div></div>
      <select value={dk} onChange={e => setDk(e.target.value)} style={{ height: 42, borderRadius: 12, border: 0, padding: "0 10px", fontFamily: "inherit", fontWeight: 800, color: "#0b2545", background: "#fff" }}>{days.slice(0, 60).map(k => <option key={k} value={k}>{maDay(maDate(k))} {hfxHijTxt(k)}</option>)}</select>
      <span style={{ background: phase === "m" ? "#fde68a" : "#bbf7d0", color: "#0b2545", borderRadius: 99, padding: "6px 12px", fontWeight: 900, fontSize: 13 }}>{phase === "m" ? "🌅 ملف الصباح" : "🌇 ملف نهاية الدوام"}</span>
    </div>
    {notSent.length > 0 && <div style={{ ...card, background: "#fff7ed", borderColor: "#fdba74", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><b style={{ color: "#9a3412", fontSize: 15 }}>🔔 تنبيه: {maAr(notSent.length)} معلماً يستحقون مساءلة ولم تُرسل لهم بعد</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#9a3412" }}>({maAr(notSent.filter(x => !x.c).length)} لم تُنشأ • {maAr(notSent.filter(x => x.c).length)} مسودة)</span>{notSent.some(x => !x.c) && <button className="hd-b" disabled={busy} style={{ background: "#c2410c", color: "#fff", borderColor: "#c2410c", marginInlineStart: "auto" }} onClick={mk}>{busy ? "⏳" : "⚡ إنشاء كل المساءلات"}</button>}</div>}
    {/* بطاقات التصنيف */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: 10 }}>{HDA_CAT.filter(([k]) => k !== "nod" || phase === "e").filter(([k]) => k !== "early" || phase === "e").map(([k, l, c]) => { const n = cnt(k), p = Math.round(n / tot * 100); return <button key={k} type="button" onClick={() => setCatF(catF === k ? "" : k)} style={{ ...card, padding: 12, display: "flex", gap: 10, alignItems: "center", cursor: "pointer", textAlign: "right", fontFamily: "inherit", borderColor: catF === k ? c : "#e2e8f0", boxShadow: catF === k ? `0 0 0 3px ${c}33` : card.boxShadow }}>
      <div style={{ position: "relative" }}><HdRing v={p} c={c} /><b style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 18, color: c }}>{maAr(n)}</b></div>
      <div style={{ minWidth: 0 }}><div style={{ fontWeight: 900, fontSize: 13.5, color: "#0f172a", lineHeight: 1.5 }}>{l}</div><div style={{ fontWeight: 900, fontSize: 12.5, color: c }}>{maAr(p)}٪</div></div></button>; })}</div>
    {/* جدول اليوم */}
    <div style={card}><div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: 8 }}><b style={{ fontSize: 16 }}>📋 كشف اليوم {catF ? `— ${HDA_CAT.find(c => c[0] === catF)[1]}` : ""}</b><span className="hfx-pill">{maAr(rows.filter(x => !catF || x.cat === catF).length)} معلماً</span>{catF && <button className="hd-b" onClick={() => setCatF("")}>✕ الكل</button>}</div>
      <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}><thead><tr>{["المعلم", "الحالة", "حصصه اليوم", "الحضور", "التأخر", ...(phase === "e" ? ["الانصراف", "المبكر"] : []), "المساءلة"].map(h => <th key={h} style={{ background: "#0b2545", color: "#fff", padding: 8, whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead><tbody>
        {rows.filter(x => !catF || x.cat === catF).sort((a, b) => HDA_CAT.findIndex(c => c[0] === b.cat) - HDA_CAT.findIndex(c => c[0] === a.cat) || 0).sort((a, b) => ["late2", "abs"].includes(b.cat) - ["late2", "abs"].includes(a.cat)).map((x, i) => { const C = HDA_CAT.find(c => c[0] === x.cat); const q = qOf(x.hk, x.cat); const c = q && CS[q.id]; const s = c && stC[c.st]; const need = x.cat === "late2" || x.cat === "abs";
          return <tr key={x.hk} style={{ background: need ? (c && c.st !== "draft" ? "#f0fdf4" : "#fff7ed") : i % 2 ? "#f8fafc" : "#fff" }}>
            <td style={{ padding: 8, fontWeight: 800 }}>{x.n}</td>
            <td style={{ textAlign: "center", whiteSpace: "nowrap" }}><span style={{ background: C[2] + "18", color: C[2], borderRadius: 99, padding: "3px 10px", fontWeight: 900, fontSize: 12.5 }}>{C[1]}</span><button type="button" title="تغيير الحالة وكتابة السبب" aria-label="تغيير الحالة" onClick={() => setEd({ x, v: x.rec && x.rec.fx ? (x.rec.fx === "adm" ? "work" : x.rec.fx) : "", why: (x.rec && (x.rec.fxw || x.rec.fxn)) || "" })} style={{ marginInlineStart: 6, border: "1px solid #cbd5e1", background: "#fff", borderRadius: 8, padding: "1px 6px", cursor: "pointer", fontSize: 13 }}>✏️</button>{x.rec && x.rec.fx && <div style={{ fontSize: 11, fontWeight: 800, color: "#64748b", marginTop: 2 }}>🛡️ عدّلتها الإدارة{x.rec.fxw ? `: ${x.rec.fxw}` : ""}</div>}</td>
            <td style={{ textAlign: "center", fontSize: 12.5, fontWeight: 800, whiteSpace: "nowrap", color: x.rem ? "#9f1239" : "#475569" }}>{!x.ls.length ? <span style={{ color: "#cbd5e1" }}>—</span> : <>{maAr(x.ls.length)} حصص • حتى {hdHM(pEnd(x.ls[x.ls.length - 1]))}{x.rem > 0 && <div style={{ color: "#9f1239" }}>⚠️ خرج وبقي له {maAr(x.rem)} {x.rem > 2 ? "حصص" : "حصة"}</div>}</>}</td>
            <td style={{ textAlign: "center", fontWeight: 800 }}>{x.d && x.d.a != null ? hdHM(x.d.a) : "—"}</td>
            <td style={{ textAlign: "center", fontWeight: 900, color: x.d && x.d.late > thr ? "#ea580c" : x.d && x.d.late ? "#ca8a04" : "#94a3b8" }}>{x.d && x.d.late ? hdDur(x.d.late) : "—"}</td>
            {phase === "e" && <><td style={{ textAlign: "center", fontWeight: 800 }}>{x.d && x.d.d != null ? hdHM(x.d.d) : "—"}</td><td style={{ textAlign: "center", fontWeight: 900, color: x.d && x.d.early ? "#be185d" : "#94a3b8" }}>{x.d && x.d.early ? hdDur(x.d.early) : "—"}</td></>}
            <td style={{ textAlign: "center", whiteSpace: "nowrap" }}>{x.cat === "abs" && (!c || c.st === "draft") ? <div style={{ display: "inline-flex", gap: 4, alignItems: "center" }}><span style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>تأكّد:</span><button className="hd-b" disabled={busy} title="غياب مؤكد — مساءلة غياب" style={{ background: "#b91c1c", color: "#fff", borderColor: "#b91c1c", padding: "4px 9px" }} onClick={() => c ? openC(c.id) : one(x, "abs")}>🚫 غائب{c ? " — إرسال" : ""}</button><button className="hd-b" disabled={busy} title="حضر متأخراً ولم يسجّل — أدخل وقت حضوره" style={{ background: "#fff7ed", color: "#c2410c", borderColor: "#fdba74", padding: "4px 9px" }} onClick={() => setLt({ x, hm: "", why: "" })}>⏰ متأخر</button></div> : (x.cat === "late1" || x.cat === "late2") && !c ? <button className="hd-b" disabled={busy} style={{ background: x.cat === "late2" ? "#c2410c" : "#fff", color: x.cat === "late2" ? "#fff" : "#c2410c", borderColor: "#c2410c", padding: "4px 10px" }} onClick={() => one(x, "late")}>📑 مساءلة تأخر {x.d && x.d.late ? `(${hdDur(x.d.late)})` : ""}</button> : !c ? <span style={{ color: "#cbd5e1" }}>—</span> : c.st === "draft" && wrongK(x) ? <button className="hd-b" disabled={busy} style={{ background: "#c2410c", color: "#fff", borderColor: "#c2410c", padding: "4px 10px" }} onClick={() => conv(x)}>🔄 تحويل إلى مساءلة {kindOf(x) === "abs" ? "غياب" : "تأخر"}</button> : c.st === "draft" ? <button className="hd-b" style={{ background: "#0b2545", color: "#fde68a", borderColor: "#0b2545", padding: "4px 10px" }} onClick={() => openC(c.id)}>📑 {q && q.k === "abs" ? "مساءلة غياب" : "مساءلة تأخر"} — إرسال</button> : <button type="button" onClick={() => openC(c.id)} style={{ background: s ? s[2] : "#f1f5f9", color: s ? s[1] : "#334155", border: 0, borderRadius: 99, padding: "4px 12px", fontWeight: 900, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit" }}>{s ? s[0] : c.st}</button>}</td></tr>; })}
      </tbody></table></div>
      <div className="hd-note" style={{ marginTop: 8 }}>⚡ عند رفع ملف «حضوري» تُنشأ تلقائياً مسودة «مساءلة عن تأخر» لمن حضر بعد {hdHM(hdMin(hdEff(cfg).start) + (+hdEff(cfg).grace || 0) + thr)}، و«مساءلة غياب» للغائب — راجعها ثم اضغط «إرسال». ولأي متأخر دون الحد زر «📑 مساءلة تأخر» يدوي. والغائب: تأكّد أولاً — «🚫 غائب» أو «⏰ متأخر» (تُدخل ساعة حضوره فتُجهَّز مساءلة التأخر بالوقت). مسودة الغياب تُحذف تلقائياً إن ثبت حضوره في ملف نهاية الدوام.</div>
    </div>
    {lt && <div role="dialog" aria-modal="true" onClick={() => setLt(null)} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.45)", zIndex: 80, display: "grid", placeItems: "center", padding: 16 }}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 20, padding: 18, width: "min(440px,100%)", display: "grid", gap: 12, boxShadow: "0 30px 60px -20px #0f172a" }}>
      <b style={{ fontSize: 17 }}>⏰ {lt.x.n} حضر متأخراً — {hfxHijTxt(dk)}</b>
      <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>سجّله «حضوري» غائباً. أدخل ساعة حضوره الفعلية فيُحتسب متأخراً، وتُجهَّز له «مساءلة عن تأخر» بالوقت والمدة وتُفتح للإرسال.</div>
      <label style={{ fontWeight: 900, fontSize: 14 }}>ساعة الحضور<input type="time" value={lt.hm} onChange={e => setLt({ ...lt, hm: e.target.value })} style={{ display: "block", width: "100%", marginTop: 4, height: 46, borderRadius: 12, border: "1.5px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 900, fontSize: 18 }} /></label>
      {lt.hm && <div style={{ fontWeight: 900, color: "#c2410c" }}>مدة التأخر: {hdDur(Math.max(0, hdMin(lt.hm) - hdMin(hdEff(cfg).start) - (+hdEff(cfg).grace || 0)))} (بداية الدوام {hdHM(hdMin(hdEff(cfg).start))})</div>}
      <label style={{ fontWeight: 800, fontSize: 13.5 }}>ملاحظة (اختياري)<input value={lt.why} onChange={e => setLt({ ...lt, why: e.target.value })} placeholder="مثال: حضر ولم يسجّل في حضوري" style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }} /></label>
      <div style={{ display: "flex", gap: 8 }}><button className="hd-b" disabled={!lt.hm || busy} style={{ background: "#c2410c", color: "#fff", borderColor: "#c2410c" }} onClick={() => fixLate(lt.x, lt.hm, lt.why)}>{busy ? "⏳" : "💾 حفظ وتجهيز مساءلة التأخر"}</button><button className="hd-b" onClick={() => setLt(null)}>إلغاء</button></div>
    </div></div>}
    {ed && <div role="dialog" aria-modal="true" onClick={() => setEd(null)} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.45)", zIndex: 80, display: "grid", placeItems: "center", padding: 16 }}><div onClick={e => e.stopPropagation()} dir="rtl" style={{ background: "#fff", borderRadius: 20, padding: 18, width: "min(460px,100%)", display: "grid", gap: 12, boxShadow: "0 30px 60px -20px #0f172a" }}>
      <b style={{ fontSize: 17 }}>✏️ حالة {ed.x.n} — {hfxHijTxt(dk)}</b>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>حالة «حضوري»: {(ed.x.rec && (ed.x.rec.st0 || ed.x.rec.st)) || "—"}{ed.x.d && ed.x.d.a != null ? ` • حضور ${hdHM(ed.x.d.a)}` : ""}{ed.x.d && ed.x.d.d != null ? ` • انصراف ${hdHM(ed.x.d.d)}` : ""}{ed.x.ls.length ? ` • حصصه حتى ${hdHM(pEnd(ed.x.ls[ed.x.ls.length - 1]))}` : ""}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>{[["work", "✅ حاضر"], ["perm", "🙋 مستأذن"], ["task", "🏛️ مهمة رسمية / انتداب"], ["leave", "🌴 إجازة"], ["wd", "🚪 انسحاب من الدوام"], ["abs", "🚫 غائب"], ["", "↩️ الحالة الأصلية"]].map(([k, l]) => <button key={k || "o"} type="button" onClick={() => setEd({ ...ed, v: k })} style={{ border: `2px solid ${ed.v === k ? "#0b2545" : "#e2e8f0"}`, background: ed.v === k ? "#0b2545" : "#fff", color: ed.v === k ? "#fde68a" : "#0f172a", borderRadius: 12, padding: "9px 8px", fontWeight: 900, fontFamily: "inherit", cursor: "pointer", fontSize: 13.5 }}>{l}</button>)}</div>
      <label style={{ fontWeight: 800, fontSize: 13.5 }}>السبب (يظهر في السجل)<input value={ed.why} onChange={e => setEd({ ...ed, why: e.target.value })} placeholder="مثال: استأذن شفهياً لظرف أسري" style={{ display: "block", width: "100%", marginTop: 4, height: 42, borderRadius: 12, border: "1px solid #cbd5e1", padding: "0 10px", fontFamily: "inherit", fontWeight: 700 }} /></label>
      <div style={{ display: "flex", gap: 8 }}><button className="hd-b" style={{ background: "#15803d", color: "#fff", borderColor: "#15803d" }} onClick={() => fix(ed.x, ed.v, ed.why)}>💾 حفظ</button><button className="hd-b" onClick={() => setEd(null)}>إلغاء</button></div>
    </div></div>}
    {/* الفترة */}
    <div style={card}><div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: 10 }}><b style={{ fontSize: 16 }}>📈 الانضباط خلال الفترة</b>{[["week", "الأسبوع"], ["month", "٣٠ يوماً"], ["term", hdYr(cfg).on ? "السنة" : "الفصل"], ...(hdYr(cfg).on ? [["arch", "🗄️ الأرشيف"]] : [])].map(([k, l]) => <button key={k} className={`hd-tab ${rng === k ? "on" : ""}`} style={{ padding: "5px 12px" }} onClick={() => setRng(k)}>{l}</button>)}<button className="hd-b" disabled={busy || !per.length} style={{ marginInlineStart: "auto", background: "#15803d", color: "#fff", borderColor: "#15803d" }} onClick={pub}>📤 توزيع النتائج على حسابات المعلمين</button></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginBottom: 12 }}>{[["نسبة انضباط المدرسة", sch == null ? "—" : maAr(sch) + "٪", hdPctC(sch)], ["منضبطون تماماً (٩٨٪+)", `${maAr(full)} / ${maAr(per.length)}`, "#15803d"], ["إجمالي دقائق التأخر", hdDur(totLate), "#ea580c"], ["أيام الغياب", maAr(totAbs), "#dc2626"]].map(([l, v, c]) => <div key={l} style={{ background: "#f8fafc", borderRadius: 16, padding: 12, textAlign: "center" }}><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{l}</div><b style={{ fontSize: 22, color: c }}>{v}</b></div>)}</div>
      {trend.length > 1 && <div style={{ overflowX: "auto" }}><svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 480, height: "auto" }} role="img" aria-label="نسبة الانضباط اليومية"><defs><linearGradient id="hdg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0ea5e9" stopOpacity=".35" /><stop offset="1" stopColor="#0ea5e9" stopOpacity="0" /></linearGradient></defs>{[60, 80, 100].map(v => <g key={v}><line x1={pad} x2={W - pad} y1={py(v)} y2={py(v)} stroke="#e2e8f0" strokeDasharray="4 4" /><text x={4} y={py(v) + 4} fontSize="11" fill="#64748b" textAnchor="start">{maAr(v)}٪</text></g>)}<path d={`M${px(0)},${H - 18} ${trend.map((d, i) => `L${px(i)},${py(d.p)}`).join(" ")} L${px(trend.length - 1)},${H - 18} Z`} fill="url(#hdg)" /><polyline points={trend.map((d, i) => `${px(i)},${py(d.p)}`).join(" ")} fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" />{trend.map((d, i) => <circle key={d.k} cx={px(i)} cy={py(d.p)} r="3.5" fill={hdPctC(d.p)}><title>{`${hfxHijTxt(d.k)}: ${d.p}% • تأخر ${d.late} • غياب ${d.abs}`}</title></circle>)}</svg></div>}
      <div style={{ overflowX: "auto", marginTop: 8 }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}><thead><tr>{[["#", ""], ["المعلم", "name"], ["الأيام", ""], ["الغياب", "abs"], ["أيام التأخر", ""], ["دقائق التأخر", "late"], ["الانصراف المبكر", ""], ["نسبة الانضباط", "pct"], ["المستوى", ""]].map(([h, k]) => <th key={h} onClick={() => k && setSortK(k)} style={{ background: "#0b2545", color: "#fff", padding: 8, whiteSpace: "nowrap", cursor: k ? "pointer" : "default" }}>{h}{sortK === k ? " ▾" : ""}</th>)}</tr></thead><tbody>
        {sorted.map((x, i) => { const L = hdLvl(x.g.avg); return <tr key={x.hk} style={{ background: i % 2 ? "#f8fafc" : "#fff" }}><td style={{ textAlign: "center", color: "#94a3b8" }}>{maAr(i + 1)}</td><td style={{ padding: 8, fontWeight: 800 }}>{x.n}</td><td style={{ textAlign: "center" }}>{maAr(x.g.days)}</td><td style={{ textAlign: "center", fontWeight: 900, color: x.g.abs ? "#dc2626" : "#94a3b8" }}>{maAr(x.g.abs)}</td><td style={{ textAlign: "center" }}>{maAr(x.g.lateDays)}</td><td style={{ textAlign: "center", fontWeight: 900, color: x.g.late ? "#ea580c" : "#94a3b8" }}>{x.g.late ? hdDur(x.g.late) : "—"}</td><td style={{ textAlign: "center" }}>{x.g.early ? hdDur(x.g.early) : "—"}</td>
          <td style={{ minWidth: 140 }}><div style={{ display: "flex", gap: 6, alignItems: "center" }}><div style={{ flex: 1, height: 8, borderRadius: 99, background: "#eef2f7", overflow: "hidden" }}><div style={{ width: `${x.g.avg}%`, height: "100%", background: hdPctC(x.g.avg) }} /></div><b style={{ color: hdPctC(x.g.avg), minWidth: 38 }}>{maAr(x.g.avg)}٪</b></div></td>
          <td style={{ textAlign: "center" }}><span style={{ background: L.c + "18", color: L.c, borderRadius: 99, padding: "3px 10px", fontWeight: 900, fontSize: 12, whiteSpace: "nowrap" }}>{L.l}</span></td></tr>; })}
      </tbody></table></div>
      <div className="hd-note" style={{ marginTop: 8 }}>📊 نسبة الانضباط = الوقت الفعلي في الدوام ÷ وقت الدوام الرسمي (يُخصم التأخر والانصراف المبكر، والغياب = ٠٪). «توزيع النتائج» يرسل لكل معلم ملخص انضباطه وترتيبه في حسابه، وتدخل النتائج تلقائياً في تقييم أداء المعلم.</div>
    </div>
  </div>;
}
// 📊 ملخص انضباطي في حساب المعلم
function HdPerfCard({ hk }) {
  const [p, setP] = useState(null); useEffect(() => { maGet(`${HD_PERF}/${hk}`).then(x => setP(x || 0)).catch(() => setP(0)); }, [hk]);
  if (!p) return null; const L = hdLvl(p.pct);
  const tip = p.pct >= 98 ? "أداء مثالي في الانضباط — شكراً لالتزامك وقدوتك." : p.lateM > 0 && p.abs === 0 ? `التأخر هو ما يخفض نسبتك: ${hdDur(p.lateM)} خلال الفترة. الحضور مع بداية الدوام يرفعها مباشرة.` : p.abs ? "أيام الغياب تؤثر أكثر من غيرها في النسبة — احرص على تقديم العذر في حينه." : "استمر على الانضباط، وتجنب الانصراف قبل نهاية الدوام.";
  return <div className="hd-card" style={{ borderColor: L.c + "55", background: `linear-gradient(160deg,${L.c}10,#fff)`, gap: 10 }}>
    <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16 }}>📊 تحليل انضباطي</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>من {hfxHijTxt(p.f)} إلى {hfxHijTxt(p.t)}</span></div>
    <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}><div style={{ position: "relative" }}><HdRing v={p.pct} c={L.c} size={96} /><b style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 20, color: L.c }}>{maAr(p.pct)}٪</b></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 8, flex: 1, minWidth: 220 }}>{[["المستوى", L.l, L.c], ["ترتيبك", `${maAr(p.rank)} من ${maAr(p.of)}`, "#0b2545"], ["دقائق التأخر", p.lateM ? hdDur(p.lateM) : "٠", p.lateM ? "#ea580c" : "#15803d"], ["أيام الغياب", maAr(p.abs), p.abs ? "#dc2626" : "#15803d"], ["متوسط المدرسة", p.sch == null ? "—" : maAr(p.sch) + "٪", "#475569"]].map(([l, v, c]) => <div key={l} style={{ background: "#fff", borderRadius: 14, padding: 8, textAlign: "center", border: "1px solid #eef2f7" }}><div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>{l}</div><b style={{ fontSize: 15, color: c }}>{v}</b></div>)}</div></div>
    <div style={{ fontSize: 13, fontWeight: 800, color: "#334155", background: "#fff", borderRadius: 12, padding: "8px 12px" }}>💡 {tip}</div>
  </div>;
}

// 🔔 تنبيه الإدارة: مساءلات مستحقة لم تُرسل (آخر ١٠ أيام)
// من يتصفح الخطة من حساب الطالب؟ (يُسأل مرة واحدة على الجهاز) — لعدّاد الزوار
function PvWho({ k, sid, render }) {
  const [r, setR] = useState(() => { try { return localStorage.getItem("pv-role") || ""; } catch { return ""; } });
  const pick = v => { try { localStorage.setItem("pv-role", v); } catch {} setR(v); };
  return <div style={{ display: "grid", gap: 10 }}>
    <div dir="rtl" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 14, padding: "8px 12px", fontWeight: 800, fontSize: 13.5 }}>👀 من يتصفح الآن؟{[["stu", "👨‍🎓 الطالب"], ["par", "👨‍👩‍👦 ولي الأمر"]].map(([v, l]) => <button key={v} type="button" onClick={() => pick(v)} style={{ border: `2px solid ${r === v ? "#0b2545" : "#cbd5e1"}`, background: r === v ? "#0b2545" : "#fff", color: r === v ? "#fde68a" : "#0f172a", borderRadius: 999, padding: "5px 14px", fontWeight: 900, fontFamily: "inherit", cursor: "pointer" }}>{l}</button>)}</div>
    {r ? render({ id: sid, role: r }) : <div style={{ textAlign: "center", padding: 24, fontWeight: 800, color: "#64748b" }}>اختر من يتصفح لعرض الخطة</div>}
  </div>;
}
function HdQAlert({ onGo }) {
  const [L, setL] = useState(null);
  useEffect(() => { let on = true; (async () => { const [q, hf, n] = await Promise.all([maGet(HD_Q), maGet(HFX_NODE), maGet(HD_T)]); const from = maKey(new Date(Date.now() - 10 * 864e5)); const C = ptObj(hf); const out = [];
    Object.entries(ptObj(q)).forEach(([dk, m]) => { if (dk < from) return; Object.entries(ptObj(m)).forEach(([hk, x]) => { const c = x && C[x.id]; if (!x || (c && c.st !== "draft")) return; if (!c) { const m = hfxForDay(C, hk, ptObj(ptObj(n)[hk]).n, dk, x.k); if (m && m.st !== "draft") return; } out.push({ dk, hk, k: x.k, n: ptObj(ptObj(n)[hk]).n || (c && c.n) || "", miss: !c }); }); }); if (on) setL(out); })().catch(() => on && setL([])); return () => { on = false; }; }, []);
  if (!L || !L.length) return null;
  return <div dir="rtl" style={{ margin: "0 0 14px", borderRadius: 18, border: "2px solid #fdba74", background: "linear-gradient(135deg,#fff7ed,#fff)", padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontFamily: "'Cairo',sans-serif" }}>
    <span style={{ fontSize: 22 }}>🔔</span><b style={{ color: "#9a3412", fontSize: 15, flex: "1 1 220px" }}>{maAr(L.length)} مساءلة مستحقة لم تُرسل بعد ({maAr(L.filter(x => x.k === "late").length)} تأخر • {maAr(L.filter(x => x.k === "abs").length)} غياب)</b>
    <span style={{ fontSize: 12.5, fontWeight: 800, color: "#7c2d12" }}>{[...new Set(L.map(x => x.n))].slice(0, 4).join("، ")}{new Set(L.map(x => x.n)).size > 4 ? "…" : ""}</span>
    <button type="button" onClick={onGo} style={{ background: "#c2410c", color: "#fff", border: 0, borderRadius: 12, padding: "8px 14px", fontWeight: 900, cursor: "pointer", fontFamily: "inherit" }}>🧭 فتح تحليل حضوري</button></div>;
}

function HdAdminPage({ by = "الإدارة", go }) {
  const [farR, setFarR] = useState({}); const [ext2, setExt2] = useState(null); const pickR = useRef(null), proR = useRef(false), hdxR = useRef(null), impR = useRef(null); const [fixM, setFixM] = useState(null); const [postUp, setPostUp] = useState(null);
  const [tab, setTab] = useState(() => { try { const t = localStorage.getItem("hd-tab"); if (t) { localStorage.removeItem("hd-tab"); return t; } } catch {} return "pro"; }); const [cfg, setCfg] = useState(null); const [all, setAll] = useState(null); const [names, setNames] = useState({}); const [imp, setImp] = useState(null); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const [asmD, setAsmD] = useState(null); const amCache = useRef({});
  const [dk, setDk] = useState(null); const [ext, setExt] = useState(null); const [objs, setObjs] = useState({}); const [acks, setAcks] = useState({}); const [seen, setSeen] = useState({}); const [ups, setUps] = useState([]); const [rng, setRng] = useState("term"); const [q, setQ] = useState(""); const [sortK, setSortK] = useState("pct"); const [tOnly, setTOnly] = useState(false);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3500); };
  const load = async () => { const [c, a, n, o, k, s, u] = await Promise.all([maGet(HD_CFG), maGet(HD_NODE), maGet(HD_T), maGet(HD_OBJ), maGet(HD_ACK), maGet(HD_SEEN), maGet(HD_UP)]);
    let C = { ...HD_DEF, ...ptObj(c) }; if (!C.live) { C.live = maKey(new Date()); maPut(`${HD_CFG}/live`, C.live); } if (!C.farisFrom) { C.farisFrom = maKey(new Date()); maPut(`${HD_CFG}/farisFrom`, C.farisFrom); } setCfg(C); setAll(ptObj(a)); setNames(ptObj(n)); setObjs(ptObj(o)); setAcks(ptObj(k)); setSeen(ptObj(s)); setUps(ptVals(u).sort((x, y) => y.at - x.at)); return { all: ptObj(a), names: ptObj(n), cfg: C }; };
  useEffect(() => { maGet("school-hd-faris").then(x => setFarR(ptObj(x))).catch(() => {}); }, []);
  // 🔌 إضافة «جسر حضوري» في المتصفح: تسلّم ملف التقرير المصدَّر من «حضوري» لهذه الصفحة — يُعرض للمعاينة ولا يُحفظ إلا بعد الاعتماد
  useEffect(() => { const h = e => { const m = e.data; if (e.source !== window || e.origin !== location.origin || !m || m.__hdxA !== 1 || !m.b64) return; try { const s = atob(m.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const F = new File([u], String(m.name || "حضوري.xlsx")); hdxR.current = { id: m.id || "", auto: !!m.auto }; setExt2(F); } catch {} }; window.addEventListener("message", h); window.postMessage({ __hdxQ: 1 }, location.origin); return () => window.removeEventListener("message", h); }, []);
  useEffect(() => { if (!ext2 || !cfg || !all || !pickR.current) return; const F = ext2; proR.current = true; setTab("up"); (async () => { let ph = "e"; try { const n = new Date(); if (n.getHours() * 60 + n.getMinutes() < 800 && (await hdParse(F)).to === maKey(n)) ph = "m"; } catch {} await pickR.current({ target: { files: [F], value: "" } }, ph); })().finally(() => setExt2(null)); }, [ext2, cfg, all]);
  // الإرسال التلقائي: يُعتمد وحده فقط إن كان تقرير «جميع الموظفين» كاملاً ومقروءاً، وإلا يبقى للمراجعة
  const hdxSay = (ok, txt, x = {}) => { const h = hdxR.current; if (h) window.postMessage({ __hdxR: 1, id: h.id, ok, txt, ...x }, location.origin); };
  useEffect(() => { const h = hdxR.current; if (!imp || !h || !h.auto || h.ran) return; h.ran = 1; const emp = new Set(imp.rows.map(r => r.nid)).size, known = Object.keys(names).length; if (imp.kind !== "full" || imp.forced || (imp.bad && imp.bad.length) || emp < known * .8) { hdxSay(false, `الملف يحتاج مراجعتك في الموقع (${emp} موظفاً من ${known})`); return; } setTimeout(() => impR.current && impR.current(), 50); }, [imp]);
  useEffect(() => { load(); Promise.all([maGet(ASM_CFG), maGet(ASM_NODE)]).then(([ac, ad]) => { amCache.current = {}; setAsmD({ ac: ptObj(ac), ad: ptObj(ad) }); }).catch(() => {}); }, []);
  const impOn = !!imp; useEffect(() => { if (impOn && proR.current) setTimeout(() => { const el = document.getElementById("hd-imp"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 120); }, [impOn]);
  const amOf = hk => { if (!asmD) return null; if (!(hk in amCache.current)) amCache.current[hk] = hdAsmMap(asmD.ac, asmD.ad, (names[hk] && names[hk].n) || ""); return amCache.current[hk]; };
  const dates = all ? [...new Set(Object.values(all).flatMap(r => Object.keys(ptObj(r))))].filter(k => !maOff(k)).sort() : [];
  useEffect(() => { if (!dk && dates.length) setDk(dates[dates.length - 1]); }, [all]);
  useEffect(() => { if (!dk) return; let alive = true; setExt(null); (async () => { const [ac, ad, tt, lg] = await Promise.all([maGet(ASM_CFG), maGet(`${ASM_NODE}/${dk}`), maGet(TT_NODE), maGet(`${TT_LOG}/${dk}`)]); if (alive) setExt({ ac: ptObj(ac), ad: ptObj(ad), T: ttFresh(tt), lg: ptObj(lg) }); })(); return () => { alive = false; }; }, [dk]);
  if (!cfg || !all) return <div className="p-10 text-center font-bold text-gray-400">⏳ جاري التحميل…</div>;
  const saveCfg = async p => { const n = { ...cfg, ...p }; setCfg(n); const ok = await maPut(HD_CFG, n); toast(ok ? "✅ حُفظت الإعدادات" : "⚠️ تعذّر الحفظ"); };
  const nm = hk => (names[hk] && names[hk].n) || "—";
  const isT = hk => { const j = (names[hk] || {}).job || ""; return !tOnly || !j || /معلم/.test(j); };
  // دمج ملف أو عدة ملفات (يوم أو عدة أيام) في معاينة واحدة — السجل المكرر لنفس الموظف ونفس اليوم يُؤخذ من آخر ملف
  const prep = async (parts, ph, keep) => { const M = new Map(); parts.forEach((p, i) => p.rows.forEach(x => M.set(x.nid + "|" + x.dk, { ...x, fi: i }))); const R = [...M.values()]; let from = "", to = ""; R.forEach(x => { if (!from || x.dk < from) from = x.dk; if (!to || x.dk > to) to = x.dk; });
    const r = { rows: R, from, to, kind: parts.length === 1 ? parts[0].kind : parts.every(p => p.kind === "full") ? "full" : "mixed", parts, ph0: ph };
    const short = r.kind === "notreg" || r.kind === "daily"; r.ph = short ? "m" : ph; r.forced = short && ph === "e"; r.sm = keep ? keep.sm : !!cfg.smDef; r.smAt = keep ? keep.smAt : cfg.smAt || HD_REM_S;
      const remD = r.from && r.from === r.to && hdRem(cfg, r.to) && r.kind !== "notreg"; if (remD) { r.ph = "m"; r.forced = false; r.rem = 1; }
      if (((r.kind === "dailyFull" && r.ph === "e") || remD || (r.kind === "daily" && r.from === r.to && r.rows.length >= 5)) && r.rows.length) { const hs = new Set(); for (const x of r.rows) { x.hk = hdK(await licHash(x.nid)); hs.add(x.hk); } const since = (() => { const d = maDate(r.to); d.setDate(d.getDate() - 45); return maKey(d); })();
        r.missing = Object.keys(all).filter(hk => !hs.has(hk) && Object.keys(ptObj(all[hk])).some(k => k >= since && k < r.to) && cvNorm(ptObj(names[hk]).n || "") !== cvNorm(HDR_MGR)).map(hk => ({ hk, n: ptObj(names[hk]).n || "—", on: true })).sort((a, b) => a.n.localeCompare(b.n, "ar")); }
    return r; };
  const setPartDay = async (i, v) => { if (!imp || !v) return; const parts = imp.parts.map((p, j) => j !== i ? p : { ...p, from: v, to: v, noDate: false, rows: p.rows.map(x => ({ ...x, dk: v })) }); setBusy(true); try { const r = await prep(parts, imp.ph0, imp); r.bad = imp.bad; setImp(r); } finally { setBusy(false); } };
  const pick = async (e, ph = "e") => { const FL = [...(e.target.files || [])]; e.target.value = ""; if (!FL.length) return; setBusy(true); try { const parts = [], bad = [];
      for (const f of FL) { try { const p = await hdParse(f); if (p.rows.length) parts.push(p); else bad.push(f.name); } catch (er) { bad.push(`${f.name} (${er?.message || er})`); } }
      if (!parts.length) { setBusy(false); alert(`لم أستطع قراءة ${FL.length > 1 ? "الملفات" : "الملف"}:\n${bad.join("\n")}\n\nتأكد أنه تقرير «الحضور والانصراف لجميع الموظفين» من «حضوري» بصيغة Excel (xlsx / xls) أو CSV، وفيه عمود رقم الهوية (السجل المدني).`); return; }
      const r = await prep(parts, ph); r.bad = bad; setBusy(false); setImp(r); } catch (err) { setBusy(false); alert("تعذّر قراءة الملف: " + (err?.message || err)); } };
  pickR.current = pick;
  const doImport = async () => { setBusy(true); const P = {}; const H = {}; let kept = 0; for (const x of imp.rows) { if (!H[x.nid]) H[x.nid] = hdK(await licHash(x.nid)); const hk = H[x.nid]; const ph = imp.ph === "m" && x.dk === imp.to ? "m" : "e";
      const old = ptObj(ptObj(all[hk])[x.dk]); const RM = hdRem(cfg, x.dk); if (ph === "m" && old.st && old.ph !== "m" && !RM) { kept++; } else { const nr = { st: x.st, a: x.a, d: ph === "m" || RM ? "" : x.d, pl: x.pl, po: ph === "m" || RM ? "" : x.po, ph: RM ? "e" : ph, ...(x.h && ph === "e" && !RM ? { h: x.h } : {}), up: Date.now(), ...(RM ? { rm: 1, rs: RM.s || HD_REM_S } : imp.sm && ph === "e" ? { sm: imp.smAt || cfg.smAt || HD_REM_S } : {}) };
        if (old.fx) { Object.assign(nr, { st: old.st, st0: x.st, fx: old.fx }); if (old.acc) nr.acc = 1; if (old.fixBy) nr.fixBy = old.fixBy; if (old.fixAt) nr.fixAt = old.fixAt; if (old.fxw) nr.fxw = old.fxw; if (HD_FIXP[old.fx]) { nr.a0 = nr.a; nr.d0 = nr.d; nr.a = old.a || nr.a; nr.d = old.d || nr.d; if (old.fxn) nr.fxn = old.fxn; } }
        P[`${HD_NODE}/${hk}/${x.dk}`] = nr; } const on = ptObj(names[hk]); P[`${HD_T}/${hk}`] = { n: x.n || on.n || "", job: x.job || on.job || "", n4: x.nid.slice(-4) }; }
    const ks = Object.keys(P); let ok = true; for (let i = 0; i < ks.length; i += 400) { const ch = Object.fromEntries(ks.slice(i, i + 400).map(k => [k, P[k]])); if (!(await fbPatch(ch))) ok = false; }
    let absN = 0; (imp.missing || []).filter(x => x.on).forEach(x => { const old = ptObj(ptObj(all[x.hk])[imp.to]); if (old.st && old.ph !== "m" && !old.gen) return; const RM = hdRem(cfg, imp.to); P[`${HD_NODE}/${x.hk}/${imp.to}`] = { st: "غياب", a: "", d: "", ph: imp.ph === "m" && !RM ? "m" : "e", gen: "notlisted", up: Date.now(), ...(RM ? { rm: 1, rs: RM.s || HD_REM_S } : {}) }; absN++; });
    if (absN) { const ks2 = Object.keys(P).filter(k => /\/gen$|notlisted/.test(JSON.stringify(P[k]))); for (let i = 0; i < ks2.length; i += 400) await fbPatch(Object.fromEntries(ks2.slice(i, i + 400).map(k => [k, P[k]]))); }
    const emp = Object.keys(H).length; await maPut(`${HD_UP}/u${Date.now()}`, { at: Date.now(), by, f: imp.from, t: imp.to, n: imp.rows.length, emp, ph: imp.ph || "e", ...(imp.sm ? { sm: 1 } : {}) });
    if (imp.ph === "e" && !imp.rem && (!!cfg.smDef !== !!imp.sm || (imp.sm && imp.smAt && imp.smAt !== cfg.smAt))) { const n = { ...cfg, smDef: !!imp.sm, ...(imp.smAt ? { smAt: imp.smAt } : {}) }; setCfg(n); maPut(HD_CFG, n); }
    // 🔗 «حضوري» هو الحاسم: الغائب يُسجَّل في جدول الحصص (الاحتياط) ويصله إشعار، ومن حضر يُلغى غيابه
    let syncTxt = ""; try { const [A2, N2] = await Promise.all([maGet(HD_NODE), maGet(HD_T)]); const days = [...new Set(imp.rows.map(r => r.dk).concat(imp.to))]; const sy = await hdTtSync(days, ptObj(A2), ptObj(N2), cfg, `حضوري — ${by}`); const nt = await hdNotify(maKey(new Date()), ptObj(A2), cfg);
      syncTxt = `${sy.add.length ? ` • 🗓️ أُضيف ${maAr(sy.add.length)} غائباً لجدول الحصص والاحتياط` : ""}${sy.rem.length ? ` • ↩️ أُلغي غياب ${maAr(sy.rem.length)}` : ""}${sy.part ? ` • ⏰ ${maAr(sy.part)} حضر متأخراً (غياب جزئي عن الحصص الأولى)` : ""}${nt ? ` • 🔔 أُشعر ${maAr(nt)} معلماً` : ""}`; } catch {}
    // ⚡ مساءلات تلقائية لليوم الأخير في الملف + تحديث ملخص الانضباط في حسابات المعلمين بعد ملف نهاية الدوام
    let qTxt = ""; if (ok && imp.to && !maOff(imp.to)) { try { const r = await hdAutoCases(imp.to, by, { auto: 1 }); if (r.n) qTxt = ` • ⚡ أُنشئت ${maAr(r.n)} مساءلة (مسودات)`; if (r.fixed) qTxt += ` • حُذفت ${maAr(r.fixed)} مسودة غياب لمن ثبت حضوره`; } catch {} }
    setBusy(false); setImp(null); const fresh = await load(); try { if (ok && imp.ph !== "m" && fresh) { const [F1, T1] = hdRange("term", fresh.cfg); import("../HdYear.jsx").then(m => m.dwPublish(dwApi(), m.dwPrep({ all: fresh.all, nm: fresh.names, cfg: fresh.cfg }, dwApi()))).catch(() => {}); await hdPublishPerf(fresh.all, fresh.names, fresh.cfg, F1, T1, hk => cvNorm(ptObj(ptObj(fresh.names)[hk]).n || "") !== cvNorm(HDR_MGR)); } } catch {} setDk(imp.to && !maOff(imp.to) ? imp.to : null); if (imp.to && !maOff(imp.to)) { setPostUp({ dk: imp.to, ph: imp.ph }); setTab(proR.current ? "pro" : "ana"); proR.current = false; } hdxSay(!!ok, ok ? `حُفظ في الموقع: ${maAr(emp)} موظفاً` : "تعذّر الحفظ في الموقع", { full: imp.kind === "full", to: imp.to, ph: imp.ph }); hdxR.current = null; toast(ok ? `✅ ${imp.rem ? "🏠 دوام عن بعد: " : imp.ph === "m" ? "رفع الصباح: " : "رفع نهاية الدوام: "}${maAr(emp)} موظفاً ${imp.from === imp.to ? hfxHijTxt(imp.to) : `من ${hfxHijTxt(imp.from)} إلى ${hfxHijTxt(imp.to)}`}${kept ? ` • لم يُستبدل ${maAr(kept)} سجلاً مكتملاً برفع صباحي` : ""}${absN ? ` • سُجّل ${maAr(absN)} غائباً (لم يردوا في الملف)` : ""}${syncTxt}${qTxt}` : "⚠️ رُفع جزء من البيانات — أعد الرفع"); };
  impR.current = doImport;
  // تصحيح الإدارة لحالة يوم (استئذان / إجازة / مهمة رسمية / غياب) — يُحفظ الأصل في st0
  const fixSt = async (x, v, tm) => { const r0 = ptObj(all[x.hk])[dk] || {}; const orig = r0.st0 != null ? r0.st0 : r0.st; const L = { ...HD_FXL, ...Object.fromEntries(Object.entries(HD_FIXP).map(([k, z]) => [k, `حضور (تصحيح: ${z.l})`])) }[v];
    // «حضر ولم يسجّل»: تُحفظ أوقات الحضور والانصراف التي أدخلتها الإدارة مع الإبقاء على الأصلية للرجوع إليها
    const keepT = { ...(r0.a0 !== undefined ? { a0: r0.a0 } : { a0: r0.a == null ? null : r0.a }), ...(r0.d0 !== undefined ? { d0: r0.d0 } : { d0: r0.d == null ? null : r0.d }) };
    let rec = v ? { ...r0, st: L, st0: orig, fx: v, fixBy: by, fixAt: Date.now(), ...(HD_FIXP[v] && tm ? { ...keepT, a: tm.a || null, d: tm.d || null, fxn: tm.n || "" } : {}) } : { ...r0, st: orig };
    if (v && !HD_FIXP[v] && r0.a0 !== undefined) { rec.a = r0.a0; rec.d = r0.d0; delete rec.a0; delete rec.d0; delete rec.fxn; }
    if (!v) { if (r0.a0 !== undefined) { rec.a = r0.a0; rec.d = r0.d0; } ["st0", "fixBy", "fixAt", "fx", "a0", "d0", "fxn"].forEach(k => delete rec[k]); }
    Object.keys(rec).forEach(k => rec[k] === undefined && delete rec[k]);
    setAll(a => ({ ...a, [x.hk]: { ...ptObj(a[x.hk]), [dk]: rec } })); const ok = await maPut(`${HD_NODE}/${x.hk}/${dk}`, rec); toast(ok ? `✅ ${x.n}: ${v ? L : "أُعيدت حالة «حضوري» الأصلية"}` : "⚠️ تعذّر الحفظ");
    if (ok) hdTtSync([dk], { [x.hk]: { [dk]: rec } }, names, cfg, by).then(r => { if (r.add.length) toast(`🗓️ ${x.n}: سُجّل غائباً في جدول الحصص — يُطلب له الاحتياط`); else if (r.rem.length) toast(`↩️ ${x.n}: أُلغي غيابه من جدول الحصص`); }); };
  // ⚡ تغيير جماعي لحالة اليوم (أيام الدوام عن بعد): حاضر / مهمة عمل / استئذان / إجازة / غياب / إعادة حالة حضوري
  const bulkFix = async (rows, v) => { const P = {}; const A = { ...all }; const now = Date.now();
    rows.forEach(x => { const r0 = ptObj(ptObj(all[x.hk])[dk]); if (!r0.st && !r0.rm) return; const orig = r0.st0 != null ? r0.st0 : r0.st; const rec = { ...r0 };
      if (rec.a0 !== undefined) { rec.a = rec.a0; rec.d = rec.d0; delete rec.a0; delete rec.d0; delete rec.fxn; }
      if (v) Object.assign(rec, { st: HD_FXL[v], st0: orig, fx: v, fixBy: by, fixAt: now }); else { rec.st = orig; ["st0", "fixBy", "fixAt", "fx", "acc"].forEach(k => delete rec[k]); }
      Object.keys(rec).forEach(k => rec[k] === undefined && delete rec[k]); P[`${HD_NODE}/${x.hk}/${dk}`] = rec; A[x.hk] = { ...ptObj(A[x.hk]), [dk]: rec }; });
    const ks = Object.keys(P); if (!ks.length) return; let ok = true; for (let i = 0; i < ks.length; i += 300) if (!(await fbPatch(Object.fromEntries(ks.slice(i, i + 300).map(k => [k, P[k]]))))) ok = false;
    setAll(A); toast(ok ? `✅ ${v ? HD_FXL[v] : "أُعيدت حالة «حضوري» الأصلية"} — ${maAr(ks.length)} معلماً` : "⚠️ تعذّر حفظ بعض السجلات — أعد المحاولة"); };
  // 🏠 تفعيل/إلغاء يوم دوام عن بعد — يُحدَّث معه كل سجل مرفوع لذلك اليوم
  const setRem = async (k, on, s0) => { if (!k) return; const s = s0 || HD_REM_S; const rem = { ...ptObj(cfg.rem) }; if (on) rem[k] = { s }; else delete rem[k];
    setCfg({ ...cfg, rem }); const { ok, c } = await hdRemSet(k, on, s, all); await load(); toast(ok ? `✅ ${on ? "🏠 دوام عن بعد" : "أُلغي الدوام عن بعد"}: ${maDay(maDate(k))} ${hfxHijTxt(k)}${c ? ` • حُدّث ${maAr(c)} سجلاً` : ""}` : "⚠️ تعذّر الحفظ"); };
  const remCard = <HdRemCard cfg={cfg} setRem={setRem} />;
  // جدول اليوم
  const dayRows = dk ? Object.entries(all).filter(([hk]) => isT(hk)).map(([hk, r]) => { const rec = ptObj(r)[dk]; if (!rec) return null; const d0 = hdDay(rec, cfg); if (!d0 || d0.kind === "off") return null; const n = nm(hk);
    const am = ext ? hdFindAsm(ext.ac, n) : null; const as = am ? ((ptObj(ext.ad)[am.k] && ptObj(ext.ad)[am.k].st) ? ptObj(ext.ad)[am.k] : asmDP(ext.ac, dk) ? { st: "p", auto: 1 } : null) : null;
    const d = hdAddAsm(d0, as && as.st && as.st !== "p" ? { st: as.st, lm: asmLateM(as, asmCut(ext.ac, ext.ad)) } : null, cfg); const ti = ext ? sttFindMe(ext.T, n) : -1; const cl = ext && ti >= 0 ? Object.values(ext.lg).filter(v => v && +v.ti === ti && v.st !== "ok") : [];
    return { hk, n, job: (names[hk] || {}).job || "", rec, d, as, cl, ob: ptObj(objs[hk])[dk], ack: ptObj(acks[hk])[dk] }; }).filter(Boolean).filter(x => !q || cvNorm(x.n).includes(cvNorm(q))).sort((a, b) => sortK === "name" ? a.n.localeCompare(b.n, "ar") : sortK === "late" ? (b.d.late - a.d.late) : ((a.d.pct ?? 101) - (b.d.pct ?? 101))) : [];
  const ASMS = { p: "✅", l: "⏰", lx: "🕐", a: "🚶", x: "📝", o: "🏃", g: "🚫" };
  const printDay = () => { const D = maDate(dk); const avg = dayRows.filter(x => x.d.pct != null); const A = avg.length ? Math.round(avg.reduce((s, x) => s + x.d.pct, 0) / avg.length) : 0;
    const mor = dayRows.some(x => x.d.morning);
    inOpen(`<section class="pg">${inHdr(mor ? "تقرير التأخر الصباحي للمعلمين (حضوري — رفع الصباح)" : "تقرير الانضباط اليومي للمعلمين (حضوري — نهاية الدوام)", `${maDay(D)}<br>${maHijri(D)}<br>${maGreg(D)}`)}<div class="kp"><div><b>${maAr(A)}٪</b>متوسط الانضباط</div><div><b style="color:#c2410c">${maAr(dayRows.filter(x => x.d.kind === "work" && x.d.late).length)}</b>متأخرون</div><div><b style="color:#7c3aed">${maAr(dayRows.filter(x => x.d.kind === "work" && x.d.early).length)}</b>انصراف مبكر</div><div><b style="color:#0369a1">${maAr(dayRows.filter(x => x.d.kind === "perm").length)}</b>مستأذنون</div></div>
    <table><thead><tr><th>م</th><th class="r">الاسم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>التأخر (د)</th><th>المبكر (د)</th><th>الطابور</th><th>ملاحظات الحصص</th><th>النسبة</th></tr></thead><tbody>${dayRows.map((x, i) => `<tr><td>${maAr(i + 1)}</td><td class="r"><b>${ptEsc(x.n)}</b></td><td>${HD_KIND[x.d.kind].l}${x.d.kind === "perm" ? `<br><small>${ptEsc(x.d.st)}</small>` : ""}</td><td>${hdHM(x.d.a)}</td><td>${hdHM(x.d.d)}</td><td>${x.d.late ? maAr(x.d.late) : "—"}</td><td>${x.d.early ? maAr(x.d.early) : "—"}</td><td>${x.as && ASMS[x.as.st] ? ASMS[x.as.st] : "—"}</td><td>${x.cl.length ? maAr(x.cl.length) : "—"}</td><td><b style="color:${hdPctC(x.d.pct)}">${x.d.pct == null ? "—" : maAr(x.d.pct) + "٪"}</b></td></tr>`).join("")}</tbody></table>
    <div style="font-size:10px;color:#64748b;margin-top:6px">${cfg.season ? HD_SEASON[cfg.season] + " • " : ""}الدوام ${hdHM(hdMin(hdEff(cfg).start))}–${hdHM(hdMin(hdEff(cfg).end))} • المصدر: تقرير «حضوري» + سجل الطابور + متابعة الحصص</div>${inSig(by, "وكيل الشؤون التعليمية")}</section>`, "تقرير الانضباط اليومي"); };
  // المؤشرات والفعالية
  const [F0, T0] = hdRange(rng, cfg); const live = cfg.live || maKey(new Date());
  const kpi = (f, t) => { const per = Object.entries(all).filter(([hk]) => isT(hk)).map(([hk, r]) => ({ hk, g: hdAgg(r, cfg, f, t, amOf(hk)) })).filter(x => x.g.days); const days = per.reduce((s, x) => s + x.g.days, 0); const work = per.reduce((s, x) => s + x.g.work, 0);
    return { n: per.length, days, avg: days ? Math.round(per.reduce((s, x) => s + x.g.avg * x.g.days, 0) / days) : null, lateAvg: work ? +(per.reduce((s, x) => s + x.g.late, 0) / work).toFixed(1) : null, onTime: work ? Math.round(per.reduce((s, x) => s + x.g.onTime, 0) / work * 100) : null, earlyPct: work ? Math.round(per.reduce((s, x) => s + x.g.earlyDays, 0) / work * 100) : null, abs: per.reduce((s, x) => s + x.g.abs, 0), perm: per.reduce((s, x) => s + x.g.perm, 0), per }; };
  const before = kpi(F0 < live ? F0 : null, (() => { const d = maDate(live); d.setDate(d.getDate() - 1); return maKey(d); })()); const after = kpi(live > F0 ? live : F0, T0); const all0 = kpi(F0, T0);
  const weeks = (() => { const out = []; const s = maDate(F0); s.setDate(s.getDate() - s.getDay()); const e = maDate(T0); for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 7)) { const a = maKey(d); const z = new Date(d); z.setDate(z.getDate() + 4); const k = kpi(a, maKey(z)); if (k.days) out.push({ a, ...k }); } return out.slice(-14); })();
  const lim = +cfg.lim || 420; const over = all0.per.map(x => ({ ...x, n: nm(x.hk) })).filter(x => x.g.lost >= lim * 0.5).sort((a, b) => b.g.lost - a.g.lost);
  const tSet = Object.keys(all).filter(isT); const seenN = tSet.filter(hk => seen[hk] && seen[hk] >= maDate(live).getTime()).length;
  const ackDays = (() => { let tot = 0, ak = 0; Object.entries(all).filter(([hk]) => isT(hk)).forEach(([hk, r]) => Object.keys(ptObj(r)).forEach(k => { if (k >= live && k <= T0 && !maOff(k)) { const d = hdDay(ptObj(r)[k], cfg); if (d && d.kind !== "off") { tot++; if (ptObj(acks[hk])[k]) ak++; } } })); return tot ? Math.round(ak / tot * 100) : null; })();
  const delta = (a, b, good) => a == null || b == null ? null : (() => { const d = +(b - a).toFixed(1); const ok = good === "up" ? d > 0 : d < 0; return <i style={{ color: d === 0 ? "#64748b" : ok ? "#15803d" : "#b91c1c" }}>{d === 0 ? "بلا تغيّر" : `${d > 0 ? "▲" : "▼"} ${maAr(Math.abs(d))}`} بعد التفعيل</i>; })();
  const objL = Object.entries(objs).flatMap(([hk, o]) => Object.entries(ptObj(o)).map(([k, v]) => ({ hk, k, ...v }))).sort((a, b) => (a.st === "new" ? 0 : 1) - (b.st === "new" ? 0 : 1) || b.at - a.at);
  const acceptObj = async x => { const reply = window.prompt("ملاحظة للمعلم (اختياري):", x.reply || (x.kind === "obj" ? "تمت المراجعة واعتُمد اليوم دون خصم" : "تم قبول الاستئذان ولا يُخصم من دوامك")); if (reply === null) return;
    const v = { ...x, reply, st: "ok", rAt: Date.now(), rBy: by }; delete v.hk; delete v.k; const r0 = ptObj(all[x.hk])[x.k] || {}; const orig = r0.st0 != null ? r0.st0 : (r0.st || ""); const task = x.kind === "task";
    const rec = { ...r0, st: task ? "استئذان — مهمة رسمية" : "استئذان (مقبول)", st0: orig, fx: task ? "task" : "perm", acc: 1, fixBy: by, fixAt: Date.now(), ph: r0.ph || "e" }; Object.keys(rec).forEach(k => rec[k] === undefined && delete rec[k]);
    const ok = await fbPatch({ [`${HD_OBJ}/${x.hk}/${x.k}`]: v, [`${HD_NODE}/${x.hk}/${x.k}`]: rec }); if (!ok) { toast("⚠️ تعذّر الحفظ"); return; }
    setObjs(o => ({ ...o, [x.hk]: { ...ptObj(o[x.hk]), [x.k]: v } })); setAll(a => ({ ...a, [x.hk]: { ...ptObj(a[x.hk]), [x.k]: rec } })); toast(`✅ قُبل — ${maDay(maDate(x.k))} لـ ${x.n || nm(x.hk)} دوام كامل دون خصم`); };
  const replyObj = async (x, st) => { const reply = window.prompt("ردّ الإدارة (يظهر للمعلم):", x.reply || "") ; if (reply === null) return; const v = { ...x, reply, st, rAt: Date.now(), rBy: by }; delete v.hk; delete v.k; await maPut(`${HD_OBJ}/${x.hk}/${x.k}`, v); setObjs(o => ({ ...o, [x.hk]: { ...ptObj(o[x.hk]), [x.k]: v } })); };

  return <div className="hd px-2 md:px-6 py-3" dir="rtl"><style>{HD_CSS}</style>
    <div className="grid gap-3" style={{ maxWidth: 1250, margin: "0 auto" }}>
      <div className="hd-hero"><h2>📈 سجل الانضباط اليومي (حضوري)</h2><p>ارفع تقرير «الحضور والانصراف لجميع الموظفين» بعد الدوام ← يظهر لكل معلم انضباطه في حسابه بهويته، ويظهر لك أثر المتابعة بالأرقام</p></div>
      <HdUpReminder ups={ups} cfg={cfg} onGo={() => setTab("up")} />
      {(() => { const E = hdEff(cfg); return <button type="button" onClick={() => setTab("cfg")} style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #fcd34d", background: "#fffbeb", color: "#78350f", borderRadius: 999, padding: "6px 14px", fontWeight: 900, fontSize: 13.5, cursor: "pointer", fontFamily: "inherit" }}>⏰ {cfg.season ? HD_SEASON[cfg.season] + " • " : ""}بداية الدوام {hdHM(hdMin(E.start))} • يُحسب التأخر بعد {hdHM(hdMin(E.start) + (+E.grace || 0))} • المساءلة بعد {hdHM(hdMin(E.start) + (+E.grace || 0) + hdThr(cfg))} • حصر الطابور حتى {E.asm ? hdHM(hdMin(E.asm)) : "—"} • الانصراف {hdHM(hdMin(E.end))} — <u>تعديل</u></button>; })()}
      {go && <button type="button" className="hd-b gold" style={{ justifySelf: "start" }} onClick={() => go("dwm")}>🧾 حساب الغياب والتأخر وفارس</button>}
      <div className="hd-tabs">{[["pro", "🎯 محلل حضوري"], ["day", "📅 اليوم"], ["ana", "🧭 تحليل حضوري"], ["up", "📥 رفع ملف حضوري"], ["rep", "📑 تقرير الفترة"], ["kpi", "📊 المؤشرات والفعالية"], ["stars", "⭐ المميزون"], ["abs", "🚫 الغياب وفارس"], ["asmr", "🎺 مفاضلة الطابور"], ["obj", `🙋 الاستئذانات والاعتراضات${objL.filter(x => x.st === "new").length ? ` (${maAr(objL.filter(x => x.st === "new").length)})` : ""}`], ["cfg", "⚙️ الإعدادات"]].map(([k, l]) => <button key={k} className={`hd-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

      {ext2 && !imp && <div className="hd-note" style={{ background: "#f0fdf4", borderColor: "#86efac" }}>⏳ وصل ملف من «حضوري»، جارٍ قراءته…</div>}
      {tab === "pro" && <React.Suspense fallback={<div className="hd-card">⏳ جارٍ فتح المحلل…</div>}><HdProL api={dwApi()} all={all} names={names} cfg={cfg} far={farR} by={by} go={go} ups={ups} toast={toast} busy={busy} onPick={(e, ph) => { proR.current = true; hdxR.current = null; setTab("up"); pick(e, ph); }} /></React.Suspense>}
      {tab !== "ana" && <HdQAlert key={"qa" + (ups ? ups.length : 0)} onGo={() => setTab("ana")} />}
      {tab === "ana" && <HdAnalysis all={all} names={names} cfg={cfg} by={by} go={go} isT={isT} saveCfg={saveCfg} toast={toast} ups={ups} setAll={setAll} />}
      {tab === "up" && <div className="grid gap-3">
        {remCard}
        {postUp && (() => { const L = Object.entries(all).filter(([hk]) => isT(hk)).map(([hk, r]) => { const rec = ptObj(r)[postUp.dk]; const d = rec && hdDay(rec, cfg); return d ? { hk, n: nm(hk), d } : null; }).filter(x => x && x.d.kind === "work" && (x.d.late > 0 || (postUp.ph !== "m" && x.d.early > 0))).sort((a, b) => (b.d.late + b.d.early) - (a.d.late + a.d.early));
          const send = (x, kind) => { const t24 = m => m == null ? "" : `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; try { localStorage.setItem("mosala_prefill", JSON.stringify({ teacherName: x.n, status: "late", kind, lateMinutes: x.d.late, earlyMinutes: x.d.early, arrive: t24(x.d.a), leave: t24(x.d.d), dk: postUp.dk, timestamp: Date.now() })); } catch {} if (go) go("hfx"); else { try { window.location.hash = "hfx"; } catch {} } };
          const tot = L.reduce((s, x) => s + x.d.late, 0);
          return <div className="hd-card" style={{ borderColor: "#fdba74", background: "linear-gradient(160deg,#fff7ed,#fff)", gap: 8 }}>
            <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 16, color: "#9a3412" }}>⏰ المتأخرون في ملف {hfxHijTxt(postUp.dk)}</b><span className="hfx-pill" style={{ background: "#ffedd5", color: "#9a3412", fontWeight: 900 }}>{maAr(L.length)} معلماً • {hdDur(tot)} تأخر</span><button className="hd-b" style={{ marginInlineStart: "auto" }} onClick={() => setPostUp(null)}>✕ إخفاء</button></div>
            {!L.length ? <div style={{ fontWeight: 900, color: "#15803d" }}>✅ لا يوجد متأخرون في هذا الملف</div> : <div className="grid gap-1">{L.map(x => { const sev = x.d.late >= 60 ? "#dc2626" : x.d.late >= 20 ? "#ea580c" : "#ca8a04"; return <div key={x.hk} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto auto", gap: 8, alignItems: "center", background: "#fff", border: "1px solid #fed7aa", borderInlineStart: `5px solid ${sev}`, borderRadius: 14, padding: "8px 12px" }}>
              <div style={{ minWidth: 0 }}><b style={{ fontSize: 14 }}>{x.n}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>الحضور {hdHM(x.d.a)}{x.d.early > 0 ? ` • انصراف مبكر ${hdDur(x.d.early)}` : ""}</div></div>
              <span style={{ background: sev + "18", color: sev, fontWeight: 900, borderRadius: 99, padding: "4px 12px", fontSize: 13, whiteSpace: "nowrap" }}>{x.d.late > 0 ? `${hdDur(x.d.late)} تأخر` : `${hdDur(x.d.early)} مبكر`}</span>
              <button className="hd-b" style={{ background: "#c2410c", color: "#fff", borderColor: "#c2410c", whiteSpace: "nowrap" }} onClick={() => send(x, x.d.late > 0 ? "late" : "early")}>📑 إرسال مساءلة</button></div>; })}</div>}
            <div className="hd-note" style={{ margin: 0 }}>زر «إرسال مساءلة» يفتح نموذج «مساءلة عن تأخر / انصراف» معبّأً: اليوم، ووقت الحضور، ودقائق التأخر — راجعه ثم أرسله للمعلم.</div>
          </div>; })()}
        <div className="hd-card"><b>📥 رفع تقرير «حضوري»</b><div className="hd-note">من نظام «حضوري»: تقرير <b>الحضور والانصراف لجميع الموظفين</b> بصيغة Excel — <b>ليوم واحد أو لعدة أيام</b>: ملف واحد لفترة كاملة، أو اختر <b>عدة ملفات معاً</b> (ملف لكل يوم). إعادة رفع نفس اليوم تحدّث بياناته ولا تكررها. رقم الهوية لا يُحفظ؛ تُحفظ بصمته فقط للمطابقة مع دخول المعلم.</div>
          <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            <label className="hd-card" style={{ cursor: busy ? "default" : "pointer", borderColor: "#fcd34d", background: "linear-gradient(160deg,#fffbeb,#fff)", gap: 6 }}><b style={{ fontSize: 16 }}>🌅 الرفع الأول — صباحاً</b><span style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>بعد بداية الدوام: يظهر المتأخرون ومدة تأخر كل معلم، ومن لم يسجّل حضوره بعد. لا يُحكم بالغياب أو الانصراف.</span><span className="hd-b gold" style={{ justifySelf: "start" }}>{busy ? "⏳" : "📂 ملف الصباح"}</span><input type="file" multiple accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" style={{ display: "none" }} disabled={busy} onChange={e => pick(e, "m")} /></label>
            <label className="hd-card" style={{ cursor: busy ? "default" : "pointer", borderColor: "#93c5fd", background: "linear-gradient(160deg,#eff6ff,#fff)", gap: 6 }}><b style={{ fontSize: 16 }}>🏁 الرفع الثاني — نهاية الدوام</b><span style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>الحساب الكامل: التأخر، والاستئذان، والانصراف، والانصراف المبكر دون استئذان، والغياب.</span><span className="hd-b pri" style={{ justifySelf: "start" }}>{busy ? "⏳" : "📂 ملف نهاية الدوام"}</span><input type="file" multiple accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" style={{ display: "none" }} disabled={busy} onChange={e => pick(e, "e")} /></label>
          </div></div>
        {imp && (() => { const emp = new Set(imp.rows.map(r => r.nid)).size; const St = {}; imp.rows.forEach(r => { const s = r.st.trim() || "—"; St[s] = (St[s] || 0) + 1; }); return <div id="hd-imp" className="hd-card" style={{ borderColor: "#fcd34d" }}><b>معاينة الملف — {imp.ph === "m" ? "🌅 رفع الصباح" : "🏁 رفع نهاية الدوام"}{imp.kind === "notreg" ? " • تقرير «غير المسجلين»" : imp.kind === "daily" ? " • تقرير يومي مختصر" : imp.kind === "dailyFull" ? " • تقرير الحضور اليومي (المسجلين)" : ""}</b>
          {imp.kind === "dailyFull" && imp.ph === "e" && <div className="hd-note" style={{ background: "#f0fdf4", borderColor: "#86efac" }}>✅ هذا التقرير يكفي وحده لتحليل اليوم: وقت حضور وانصراف كل من سجّل. <b>من لم يرد في الملف يُسجَّل غائباً</b> — راجع القائمة وأزل علامة من كان في إجازة أو مهمة رسمية.</div>}
          {imp.missing && imp.missing.length > 0 && <div className="hd-card" style={{ borderColor: "#fecaca", background: "#fffafa", gap: 6 }}><b style={{ color: "#b91c1c" }}>🚫 لم يرد في الملف — يُسجَّلون غائبين ({maAr(imp.missing.filter(x => x.on).length)} من {maAr(imp.missing.length)})</b>
            <div className="flex gap-2 flex-wrap">{imp.missing.map((x, i) => <label key={x.hk} className="hd-pill" style={{ background: x.on ? "#fee2e2" : "#f1f5f9", color: x.on ? "#b91c1c" : "#64748b", cursor: "pointer", fontSize: 13, padding: "4px 12px" }}><input type="checkbox" checked={x.on} onChange={e => setImp(m => ({ ...m, missing: m.missing.map((y, j) => j === i ? { ...y, on: e.target.checked } : y) }))} style={{ marginInlineEnd: 6 }} />{x.n}</label>)}</div></div>}
          {imp.kind === "notreg" && <div className="hd-note" style={{ background: "#fffbeb", borderColor: "#fde68a" }}>هذا التقرير فيه <b>من لم يسجّل حضوره فقط</b> ({maAr(imp.rows.length)}) بدون أوقات، فيُعرض هؤلاء «لم يسجّلوا حضورهم بعد». <b>لمعرفة المتأخرين ومدة تأخرهم</b> ارفع صباحاً تقرير «الحضور والانصراف لجميع الموظفين» ليوم اليوم (من تاريخ اليوم إلى تاريخ اليوم) — ففيه وقت حضور كل معلم.</div>}
          {imp.forced && <div className="hd-note" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>التقرير اليومي المختصر لا يصلح لحساب نهاية الدوام (لا يحوي الانصراف)، فسيُرفع كـ«رفع صباح». لنهاية الدوام ارفع «الحضور والانصراف لجميع الموظفين».</div>}
          {(imp.parts.length > 1 || imp.parts.some(p => p.kind !== "full") || (imp.bad && imp.bad.length > 0)) && <div className="hd-card" style={{ gap: 6, background: "#f8fafc" }}><b style={{ fontSize: 14 }}>📂 الملفات ({maAr(imp.parts.length)}) — {imp.from === imp.to ? `يوم واحد: ${hfxHijTxt(imp.from)}` : `${maAr(new Set(imp.rows.map(r => r.dk)).size)} أيام`}</b>
            {imp.parts.map((p, i) => <div key={i} className="flex gap-2 items-center flex-wrap" style={{ fontSize: 13, fontWeight: 800, borderBottom: "1px dashed #e2e8f0", paddingBottom: 4 }}><span style={{ color: "#334155", direction: "ltr", unicodeBidi: "plaintext" }}>📄 {p.fn || `ملف ${i + 1}`}</span><span className="hd-pill" style={{ background: "#e0f2fe", color: "#0369a1" }}>{maAr(p.rows.length)} سجل</span>
              {p.kind === "full" ? <span style={{ color: "#64748b" }}>{p.from === p.to ? hfxHijTxt(p.from) : `${hfxHijTxt(p.from)} ← ${hfxHijTxt(p.to)}`}</span> : <label className="flex gap-1 items-center" style={{ color: p.noDate ? "#b91c1c" : "#475569" }}>{p.noDate ? "⚠️ لا يوجد تاريخ في الملف — يوم التقرير:" : "يوم التقرير:"}<input type="date" className="hd-in" style={{ padding: "2px 6px" }} value={p.from} disabled={busy} onChange={e => setPartDay(i, e.target.value)} /><small style={{ color: "#2563eb" }}>{hfxHijTxt(p.from)}</small></label>}</div>)}
            {imp.bad && imp.bad.length > 0 && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#b91c1c" }}>⚠️ لم يُقرأ: {imp.bad.join("، ")}</div>}</div>}
          <div className="hd-kp"><div style={{ "--c": "#0f1e3d" }}><b>{maAr(emp)}</b><small>موظفاً</small></div><div style={{ "--c": "#0f766e" }}><b>{maAr(imp.rows.length)}</b><small>سجلاً يومياً</small></div><div style={{ "--c": "#b45309" }}><b style={{ fontSize: 15 }}>{hfxHijTxt(imp.from)}<br />{hfxHijTxt(imp.to)}</b><small>الفترة</small></div></div>
          <div className="flex gap-1 flex-wrap">{Object.entries(St).sort((a, b) => b[1] - a[1]).map(([s, n]) => <span key={s} className="hd-pill" style={{ background: "#f1f5f9", color: "#334155" }}>{s}: {maAr(n)}</span>)}</div>
          {imp.ph === "e" && !imp.rem && <div className="hd-card" style={{ borderColor: imp.sm ? "#0f766e" : "#e2e8f0", background: imp.sm ? "#f0fdfa" : "#fff", gap: 6 }}>
            <label className="flex gap-2 items-center" style={{ fontWeight: 900, fontSize: 14, cursor: "pointer" }}><input type="checkbox" checked={!!imp.sm} onChange={e => setImp(m => ({ ...m, sm: e.target.checked }))} />🧮 احتساب مبسّط لهذا الرفع (اختياري)</label>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569", lineHeight: 1.8 }}>• لا يُحسب الانصراف المبكر ولا «لم يسجّل انصرافاً» • كل <b>استئذان ومهمة عمل = حضور كامل</b> • يُحسب <b>التأخر الصباحي فقط</b> بعد الساعة <input type="time" className="hd-in" style={{ padding: "1px 6px", width: 110 }} value={imp.smAt || cfg.smAt || HD_REM_S} onChange={e => setImp(m => ({ ...m, smAt: e.target.value }))} /> • يمكن إلغاؤه لاحقاً لأي يوم من «📅 اليوم».</div></div>}
          {imp.rem && <div className="hd-note" style={{ background: "#eef2ff", borderColor: "#a5b4fc", color: "#3730a3" }}>🏠 يوم دوام عن بعد — يُحسب في بند «الدوام عن بعد» منفصلاً عن الحضوري.</div>}
          {!imp.rem && (() => { const R = [...new Set(imp.rows.map(r => r.dk))].filter(k => hdRem(cfg, k)).sort(); return R.length ? <div className="hd-note" style={{ background: "#eef2ff", borderColor: "#a5b4fc", color: "#3730a3" }}>🏠 <b>أيام عن بعد في هذا الرفع ({maAr(R.length)}):</b> {R.map(k => `${maDay(maDate(k))} ${hfxHijTxt(k)}`).join("، ")} — تُحسب في بند «الدوام عن بعد»، وباقي الأيام حضوري.</div> : null; })()}
          <div className="flex gap-2"><button className="hd-b pri" disabled={busy} onClick={doImport}>{busy ? "⏳ جاري الرفع…" : "✅ اعتماد ورفع"}</button><button className="hd-b" onClick={() => setImp(null)}>إلغاء</button></div></div>; })()}
        {ups.length > 0 && <div className="hd-card"><b>🗂 سجل الرفع</b>{ups.slice(0, 12).map((u, i) => { const R = Object.keys(ptObj(cfg.rem)).filter(k => k >= u.f && k <= u.t).sort(); const allR = R.length && u.f === u.t; return <div key={i} className="flex gap-2 items-center flex-wrap" style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}><span>{new Date(u.at).toLocaleString("ar-SA")} — {u.by} • {hfxHijTxt(u.f)} ← {hfxHijTxt(u.t)} • {maAr(u.emp || 0)} موظف</span>
          {R.length > 0 && <span className="hd-pill" style={{ background: "#e0e7ff", color: "#3730a3", fontSize: 12 }}>🏠 عن بعد{allR ? "" : `: ${R.map(k => `${maDay(maDate(k))} ${hfxHijTxt(k).replace(/هـ$/, "")}`).join("، ")}`}</span>}
          {!allR && <span className="hd-pill" style={{ background: "#dcfce7", color: "#15803d", fontSize: 12 }}>🏫 حضوري{R.length ? ": باقي الأيام" : ""}</span>}</div>; })}</div>}
      </div>}

      {tab === "rep" && <HdPeriodReport cfg={cfg} all={all} names={names} by={by} saveCfg={saveCfg} />}

      {tab === "day" && (!dates.length ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد بيانات بعد — ارفع تقرير «حضوري» من تبويب «📥 رفع ملف حضوري».</div> : <div className="grid gap-2">
        <div className="flex gap-2 flex-wrap items-center"><button className="hd-b" disabled={dates.indexOf(dk) <= 0} onClick={() => setDk(dates[dates.indexOf(dk) - 1])}>→</button><select className="hd-in" value={dk || ""} onChange={e => setDk(e.target.value)}>{[...dates].reverse().map(k => <option key={k} value={k}>{maDay(maDate(k))} {asmHij(maDate(k))}{hdRem(cfg, k) ? " — 🏠 عن بعد" : ""}</option>)}</select>{dk && hdRem(cfg, dk) && <span className="hd-pill" style={{ background: "#e0e7ff", color: "#3730a3" }}>🏠 عن بعد</span>}<button className="hd-b" disabled={dates.indexOf(dk) >= dates.length - 1} onClick={() => setDk(dates[dates.indexOf(dk) + 1])}>←</button>
          <input className="hd-in" style={{ flex: "1 1 160px", maxWidth: 240 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم" />
          <select className="hd-in" value={sortK} onChange={e => setSortK(e.target.value)}><option value="pct">الأقل انضباطاً أولاً</option><option value="late">الأكثر تأخراً</option><option value="name">أبجدياً</option></select>
          <label className="flex gap-1 items-center" style={{ fontWeight: 800, fontSize: 13 }}><input type="checkbox" checked={tOnly} onChange={e => setTOnly(e.target.checked)} /> المعلمون فقط</label><button className="hd-b gold" style={{ marginInlineStart: "auto" }} onClick={printDay}>🖨 تقرير اليوم</button></div>
        {!hdRem(cfg, dk) && (() => { const R = Object.entries(all).map(([hk, r]) => ({ hk, rec: ptObj(r)[dk] })).filter(x => x.rec && x.rec.st && !x.rec.void && x.rec.ph !== "m" && !x.rec.rm); if (!R.length) return null; const on = R.some(x => x.rec.sm); const at = (R.find(x => x.rec.sm) || {}).rec; const tm = (at && typeof at.sm === "string" && at.sm) || cfg.smAt || HD_REM_S;
          const setSm = async v => { if (v === false && !window.confirm("إلغاء الاحتساب المبسّط لهذا اليوم والعودة للاحتساب الكامل (التأخر من بداية الدوام + الانصراف)؟")) return; const P = {}; R.forEach(x => { P[`${HD_NODE}/${x.hk}/${dk}/sm`] = v === false ? 0 : v; }); const ok = await fbPatch(P); await load(); toast(ok ? (v === false ? "↺ أُعيد الاحتساب الكامل لهذا اليوم" : "🧮 طُبّق الاحتساب المبسّط على هذا اليوم") : "⚠️ تعذّر الحفظ"); };
          return <div className="hd-note flex gap-2 items-center flex-wrap" style={{ background: on ? "#f0fdfa" : "#f8fafc", borderColor: on ? "#5eead4" : "#e2e8f0", color: "#134e4a" }}>🧮 <b>{on ? `احتساب مبسّط مفعّل لهذا اليوم: تأخر صباحي فقط بعد ${hdHM(hdMin(tm))} • الاستئذان ومهمة العمل حضور • بلا انصراف` : "احتساب كامل لهذا اليوم (التأخر من بداية الدوام + الانصراف المبكر)"}</b>
            <span style={{ marginInlineStart: "auto" }} className="flex gap-1">{on ? <button className="hd-b" onClick={() => setSm(false)}>↺ احتساب كامل</button> : <button className="hd-b" onClick={() => { const v = window.prompt("التأخر الصباحي يُحسب بعد الساعة (مثال 07:30):", tm); if (v && /^\d{1,2}:\d{2}$/.test(v.trim())) setSm(v.trim().padStart(5, "0")); }}>🧮 تطبيق الاحتساب المبسّط</button>}</span></div>; })()}
        {hdRem(cfg, dk) && <div className="hd-note" style={{ background: "#eef2ff", borderColor: "#a5b4fc", color: "#3730a3" }}>🏠 <b>دوام عن بعد</b> — التأخر محسوب من {hdHM(hdMin(hdRem(cfg, dk).s || HD_REM_S))} • أي استئذان أو مهمة عمل = حضور كامل • من لم يسجّل حضوره = غائب • لا يُحسب الانصراف • للتغيير الجماعي استعمل «⚡ تغيير جماعي» أسفل.</div>}
        {(() => { const v = dayRows.filter(x => x.d.pct != null); const A = v.length ? Math.round(v.reduce((s, x) => s + x.d.pct, 0) / v.length) : null; return <div className="hd-kp">
          <div style={{ "--c": hdPctC(A) }}><b>{A == null ? "—" : `${maAr(A)}٪`}</b><small>متوسط الانضباط</small></div>
          <div style={{ "--c": "#15803d" }}><b>{maAr(dayRows.filter(x => x.d.kind === "work" && !x.d.late && !x.d.early).length)}</b><small>منضبطون تماماً</small></div>
          <div style={{ "--c": "#c2410c" }}><b>{maAr(dayRows.filter(x => x.d.kind === "work" && x.d.late).length)}</b><small>متأخرون</small></div>
          <div style={{ "--c": "#7c3aed" }}><b>{maAr(dayRows.filter(x => x.d.kind === "work" && x.d.early).length)}</b><small>انصراف مبكر</small></div>
          <div style={{ "--c": "#0369a1" }}><b>{maAr(dayRows.filter(x => x.d.kind === "perm").length)}</b><small>مستأذنون</small></div>
          <div style={{ "--c": "#b91c1c" }}><b>{maAr(dayRows.filter(x => x.d.kind === "abs").length)}</b><small>غائبون</small></div>
          {dayRows.some(x => x.d.kind === "pend") && <div style={{ "--c": "#64748b" }}><b>{maAr(dayRows.filter(x => x.d.kind === "pend").length)}</b><small>لم يسجّلوا حضورهم بعد</small></div>}
          <div style={{ "--c": "#9a3412" }}><b>{hdDur(dayRows.filter(x => x.d.kind === "work").reduce((a, x) => a + x.d.late, 0))}</b><small>مجموع دقائق التأخر</small></div></div>; })()}
        {dayRows.length > 0 && dayRows.every(x => x.rec.st === "لم يسجّل حضوره") && <div className="hd-note" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>⚠️ <b>هذا اليوم مرفوع له تقرير «غير المسجلين» فقط</b> — فيه من لم يسجّل حضوره دون أوقات، لذلك لا يظهر الحاضرون ولا المتأخرون. لعرضهم ارفع تقرير <b>«الحضور والانصراف لجميع الموظفين»</b> لتاريخ اليوم (من اليوم إلى اليوم) في «🌅 ملف الصباح».</div>}
        {dayRows.some(x => x.d.morning) && <div className="hd-note" style={{ background: "#fffbeb", borderColor: "#fde68a" }}>🌅 <b>بيانات رفع الصباح</b> — هي المقياس: من لم يسجّل حضوره حتى الرفع يُحسب <b>غائباً</b> في كل السجلات ويُطلب له الاحتياط، والمتأخر يُحسب تأخره. يكتمل حساب الاستئذان والانصراف بعد «🏁 رفع نهاية الدوام»، ومن حضر بعد الرفع يتحوّل تلقائياً من غائب إلى متأخر.</div>}
        {hdRem(cfg, dk) && dayRows.length > 0 && <HdBulkBar rows={dayRows} onApply={bulkFix} />}
        <div className="hd-card" style={{ padding: 0, overflow: "auto", maxHeight: "65vh" }}><table className="hd-tbl" style={{ minWidth: 820 }}><thead><tr><th>الاسم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>التأخر</th><th>المبكر</th><th>الطابور</th><th>الحصص</th><th>النسبة</th><th>المعلم</th></tr></thead>
          <tbody>{dayRows.map(x => { const K = HD_KIND[x.d.kind]; return <tr key={x.hk}><td className="n">{x.n}<div style={{ fontSize: 10.5, color: "#94a3b8", fontWeight: 700 }}>{x.job}{x.rec.pl && !String(x.rec.pl).includes(SP.short.replace(/^مدرسة\s+/, "")) ? ` • سُجّل من: ${x.rec.pl}` : ""}</div></td><td><span className="hd-pill" style={{ background: K.bg, color: K.c }}>{K.l}</span>{(x.d.kind === "perm" || x.d.kind === "leave" || x.d.task) && x.d.st && <div style={{ fontSize: 10.5, color: x.d.kind === "leave" ? "#7c3aed" : "#0369a1" }}>{x.d.task && !x.rec.fx ? "🏛️ " : ""}{x.d.st}</div>}{x.rec.gen === "notlisted" && <div style={{ fontSize: 10.5, color: "#b91c1c" }}>لم يرد في تقرير الحضور</div>}{x.d.fl.map(f => <div key={f} style={{ fontSize: 10.5, color: "#b45309" }}>⚠️ {f}</div>)}
            <select className="hd-in" style={{ marginTop: 4, padding: "2px 6px", fontSize: 11.5 }} value={x.rec.st0 != null ? (x.rec.fx || { "استئذان (تصحيح الإدارة)": "perm", "استئذان — مهمة رسمية": "task", "إجازة (تصحيح الإدارة)": "leave", "غياب": "abs" }[x.rec.st] || "") : ""} onChange={e => { const v = e.target.value; if (HD_FIXP[v]) { const E = hdEff(cfg); const r0 = x.rec; const a0 = r0.a0 !== undefined ? r0.a0 : r0.a, d0 = r0.d0 !== undefined ? r0.d0 : r0.d; setFixM({ x, v, a: (r0.fx === v && r0.a) || a0 || E.start || "", d: (r0.fx === v && r0.d) || d0 || E.end || "", n: (r0.fx === v && r0.fxn) || "" }); } else fixSt(x, v); }} title="تصحيح الحالة"><option value="">{x.rec.st0 != null ? "↩ حالة حضوري" : "✎ تصحيح…"}</option><optgroup label="حضر ولم يُسجَّل في «حضوري»">{Object.entries(HD_FIXP).map(([k, z]) => <option key={k} value={k}>{z.ic} {z.l}</option>)}</optgroup><optgroup label="تغيير الحالة">{hdRem(cfg, dk) && <option value="rmp">✅ حاضر (عن بعد)</option>}<option value="perm">مستأذن</option><option value="task">مهمة رسمية</option><option value="leave">إجازة</option><option value="abs">غياب</option></optgroup></select>{x.rec.fx && HD_FIXP[x.rec.fx] && <div style={{ fontSize: 10.5, fontWeight: 800, color: "#0369a1", marginTop: 2 }}>{HD_FIXP[x.rec.fx].ic} {HD_FIXP[x.rec.fx].l}{x.rec.fxn ? ` — ${x.rec.fxn}` : ""}</div>}</td><td>{hdHM(x.d.a)}</td><td>{hdHM(x.d.d)}</td><td style={{ color: x.d.late ? "#c2410c" : "#cbd5e1" }}>{x.d.late ? maAr(x.d.late) : "—"}</td><td style={{ color: x.d.early ? "#7c3aed" : "#cbd5e1" }}>{x.d.early ? maAr(x.d.early) : "—"}</td><td>{x.as && ASMS[x.as.st] ? ASMS[x.as.st] : "·"}</td><td style={{ color: x.cl.length ? "#4338ca" : "#cbd5e1" }}>{x.cl.length ? maAr(x.cl.length) : "—"}</td><td><b style={{ color: hdPctC(x.d.pct) }}>{x.d.pct == null ? "—" : `${maAr(x.d.pct)}٪`}</b></td><td>{x.ob ? <span className="hd-pill" style={{ background: "#fef3c7", color: "#92400e" }}>💬 اعتراض</span> : x.ack ? <span style={{ color: "#15803d" }}>✓ اطّلع</span> : <span style={{ color: "#cbd5e1" }}>—</span>}</td></tr>; })}</tbody></table></div>
      </div>)}

      {tab === "kpi" && <div className="grid gap-3">
        <div className="flex gap-2 flex-wrap items-center"><div className="hd-tabs">{[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", hdYr(cfg).on ? "منذ بداية السنة" : "منذ بداية العام"], ...(hdYr(cfg).on ? [["arch", "🗄️ الأرشيف"]] : [])].map(([k, l]) => <button key={k} className={`hd-tab ${rng === k ? "on" : ""}`} onClick={() => setRng(k)}>{l}</button>)}</div><label className="flex gap-1 items-center" style={{ fontWeight: 800, fontSize: 13 }}><input type="checkbox" checked={tOnly} onChange={e => setTOnly(e.target.checked)} /> المعلمون فقط</label><span className="hd-note" style={{ padding: "5px 10px" }}>المقارنة: قبل إظهار السجل للمعلمين ↔ بعده (من {asmHij(maDate(live))})</span></div>
        <div className="hd-kp">
          <div style={{ "--c": hdPctC(all0.avg) }}><b>{all0.avg == null ? "—" : `${maAr(all0.avg)}٪`}</b><small>متوسط الانضباط</small>{delta(before.avg, after.avg, "up")}</div>
          <div style={{ "--c": "#c2410c" }}><b>{all0.lateAvg == null ? "—" : maAr(all0.lateAvg)}</b><small>متوسط دقائق التأخر لكل معلم يومياً</small>{delta(before.lateAvg, after.lateAvg, "down")}</div>
          <div style={{ "--c": "#15803d" }}><b>{all0.onTime == null ? "—" : `${maAr(all0.onTime)}٪`}</b><small>أيام الحضور في الوقت</small>{delta(before.onTime, after.onTime, "up")}</div>
          <div style={{ "--c": "#7c3aed" }}><b>{all0.earlyPct == null ? "—" : `${maAr(all0.earlyPct)}٪`}</b><small>أيام فيها انصراف مبكر</small>{delta(before.earlyPct, after.earlyPct, "down")}</div>
          <div style={{ "--c": "#0f1e3d" }}><b>{maAr(seenN)} / {maAr(tSet.length)}</b><small>معلمون فتحوا سجلهم بعد التفعيل</small></div>
          <div style={{ "--c": "#0f766e" }}><b>{ackDays == null ? "—" : `${maAr(ackDays)}٪`}</b><small>أيام وقّع عليها المعلم بالاطلاع</small></div>
        </div>
        <div className="hd-card"><b>📉 الاتجاه الأسبوعي — متوسط الانضباط</b>
          {weeks.length ? <div className="hd-wk">{weeks.map(w => { const h = Math.max(4, ((w.avg || 0) - 50) / 50 * 120); return <div key={w.a} title={`${w.avg}٪`}><small style={{ color: hdPctC(w.avg), fontWeight: 900 }}>{maAr(w.avg)}٪</small><i style={{ height: h, background: w.a >= live ? "linear-gradient(180deg,#0f766e,#14b8a6)" : "linear-gradient(180deg,#94a3b8,#cbd5e1)" }} /><small>{asmHij(maDate(w.a), false)}</small></div>; })}</div> : <div className="hd-note">لا بيانات كافية</div>}
          <div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>■ رمادي: قبل إظهار السجل للمعلمين • ■ أخضر: بعده</div></div>
        <div className="hd-card"><b>⚠️ الأقرب إلى حد {maAr(lim)} دقيقة (تأخر + انصراف مبكر غير مستأذن) في الفترة</b>
          {over.length ? over.slice(0, 15).map(x => <div key={x.hk} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr) auto", gap: 8, alignItems: "center" }}><b style={{ fontSize: 13.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.n}</b><div className="hd-bar"><i style={{ width: `${Math.min(100, x.g.lost / lim * 100)}%`, background: x.g.lost >= lim ? "#b91c1c" : "#d97706" }} /></div><span className="hd-pill" style={{ background: x.g.lost >= lim ? "#fee2e2" : "#fef3c7", color: x.g.lost >= lim ? "#b91c1c" : "#92400e" }}>{maAr(x.g.lost)} د</span></div>) : <div className="hd-note">لا يوجد من تجاوز نصف الحد 🌟</div>}</div>
        <div className="hd-note">كيف تقرأ الفعالية: إن ارتفع متوسط الانضباط ونسبة الحضور في الوقت، وانخفض متوسط دقائق التأخر وأيام الانصراف المبكر بعد تاريخ التفعيل مقارنةً بما قبله — مع ارتفاع نسبة من يفتح سجله ويوقّع بالاطلاع — فالمتابعة مؤثرة. أما إن بقيت الأرقام كما هي مع ضعف الاطلاع فالمشكلة في الوصول للمعلم لا في الفكرة.</div>
      </div>}

      {tab === "abs" && <HdAbsTab all={all} names={names} cfg={cfg} by={by} saveCfg={saveCfg} />}
      {tab === "stars" && <HdStarsTab all={all} names={names} cfg={cfg} />}
      {tab === "obj" && <div className="grid gap-2">{!objL.length ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد اعتراضات.</div> : objL.map(x => <div key={x.hk + x.k} className="hd-card" style={{ borderColor: x.st === "new" ? "#fcd34d" : "#e2e8f0" }}>
        <div className="flex gap-2 items-center flex-wrap"><b>{x.n || nm(x.hk)}</b><span className="hd-pill" style={{ background: "#f1f5f9", color: "#334155" }}>{maDay(maDate(x.k))} {asmHij(maDate(x.k))}</span><span className="hd-pill" style={{ background: "#eef2ff", color: "#3730a3" }}>{(HD_OBK[x.kind] || HD_OBK.obj).ic} {(HD_OBK[x.kind] || HD_OBK.obj).l}</span><span className="hd-pill" style={{ background: x.st === "new" ? "#fef3c7" : x.st === "ok" ? "#dcfce7" : x.st === "no" ? "#fee2e2" : "#e0f2fe", color: x.st === "new" ? "#92400e" : x.st === "ok" ? "#15803d" : x.st === "no" ? "#b91c1c" : "#0369a1" }}>{x.st === "new" ? "جديد" : x.st === "ok" ? "مقبول — لا يُخصم" : x.st === "no" ? "مرفوض" : "تمت المراجعة"}</span></div>
        <div style={{ fontSize: 13.5, fontWeight: 700 }}>{x.t}</div>{x.reply && <div className="hd-note">ردّك: {x.reply}</div>}
        <div className="flex gap-2 flex-wrap"><button className="hd-b pri" onClick={() => acceptObj(x)}>✅ قبول — دوام كامل دون خصم</button><button className="hd-b" onClick={() => replyObj(x, "no")}>❌ رفض</button><button className="hd-b" onClick={() => replyObj(x, "done")}>✍️ رد فقط</button></div></div>)}</div>}

      {tab === "asmr" && <AsmRank by={by} />}
      {tab === "cfg" && remCard}
      {tab === "cfg" && <HdSeasons cfg={cfg} saveCfg={saveCfg} toast={toast} />}
      {tab === "cfg" && <div className="hd-card" style={{ maxWidth: 640 }}>
        <div className="flex gap-3 flex-wrap items-end">
          <label style={{ fontWeight: 800, fontSize: 13 }}>سماحية التأخر (د)<br /><input className="hd-in" type="number" min="0" style={{ width: 100 }} defaultValue={cfg.grace} onBlur={e => +e.target.value !== +cfg.grace && saveCfg({ grace: Math.max(0, +e.target.value || 0) })} /></label>
          <label style={{ fontWeight: 800, fontSize: 13 }}>حد الحسم (د)<br /><input className="hd-in" type="number" min="60" style={{ width: 100 }} defaultValue={cfg.lim} onBlur={e => +e.target.value !== +cfg.lim && saveCfg({ lim: Math.max(60, +e.target.value || 420) })} /></label>
        </div>
        <label className="flex gap-2 items-center" style={{ fontWeight: 900, fontSize: 13.5 }}><input type="checkbox" checked={!!cfg.on} onChange={e => saveCfg({ on: e.target.checked })} /> إظهار السجل للمعلمين في حساباتهم</label>
        <label style={{ fontWeight: 800, fontSize: 13 }}>تاريخ بدء إظهار السجل للمعلمين (أساس المقارنة)<br /><input className="hd-in" type="date" defaultValue={cfg.live} onBlur={e => e.target.value && e.target.value !== cfg.live && saveCfg({ live: e.target.value })} /></label>
        <div className="hd-note">أوقات الدوام والطابور والانصراف تُحدَّد من بطاقة «⏰ التوقيت» بالأعلى، وكل النسب تُعاد حسابها فوراً عند تغييرها.</div>
      </div>}
    </div>
    {fixM && <div style={{ position: "fixed", inset: 0, zIndex: 9400, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} onClick={() => setFixM(null)}><div dir="rtl" onClick={e => e.stopPropagation()} style={{ width: "min(460px,100%)", background: "#fff", borderRadius: 22, padding: 16, display: "grid", gap: 10 }}>
      <b style={{ fontSize: 16 }}>{HD_FIXP[fixM.v].ic} {HD_FIXP[fixM.v].l} — {fixM.x.n}</b>
      <div style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>حضر المعلم ولم يتمكن من التسجيل في «حضوري». أدخل وقت حضوره وانصرافه الفعلي؛ ويُحسب يومه حضورًا بهذه الأوقات، وتُحفظ الحالة الأصلية للرجوع إليها.</div>
      <div className="flex gap-1 flex-wrap">{Object.entries(HD_FIXP).map(([k, z]) => <button key={k} type="button" className="hd-b" style={fixM.v === k ? { background: "#0f1e3d", color: "#fff" } : null} onClick={() => setFixM({ ...fixM, v: k })}>{z.ic} {z.l}</button>)}</div>
      <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}><label style={{ fontWeight: 900, fontSize: 13 }}>وقت الحضور<input className="hd-in" type="time" value={fixM.a} onChange={e => setFixM({ ...fixM, a: e.target.value })} /></label><label style={{ fontWeight: 900, fontSize: 13 }}>وقت الانصراف<input className="hd-in" type="time" value={fixM.d} onChange={e => setFixM({ ...fixM, d: e.target.value })} /></label></div>
      <input className="hd-in" value={fixM.n} onChange={e => setFixM({ ...fixM, n: e.target.value })} placeholder="ملاحظة (اختياري): مثل «سجّل حضوره ورقيًا لدى الوكيل»" />
      <div className="flex gap-2 justify-end"><button className="hd-b" onClick={() => setFixM(null)}>إلغاء</button><button className="hd-b" style={{ background: "#15803d", color: "#fff", borderColor: "#15803d" }} onClick={async () => { if (!fixM.a) { alert("أدخل وقت الحضور"); return; } if (fixM.d && fixM.d <= fixM.a) { alert("وقت الانصراف يجب أن يكون بعد الحضور"); return; } await fixSt(fixM.x, fixM.v, { a: fixM.a, d: fixM.d, n: fixM.n.trim() }); setFixM(null); }}>✅ اعتماد الحضور</button></div>
    </div></div>}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 9500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
  </div>;
}


const hdrSame = (a, b) => ["line", "first", "end", "permLate", "f", "t"].every(k => String(a[k] ?? "") === String(b[k] ?? "")) && ["xd", "xi", "ex"].every(k => JSON.stringify([...(a[k] || [])].sort()) === JSON.stringify([...(b[k] || [])].sort()));

const hdLevel = p => p == null ? ["⚪", "—", "#64748b", "#f1f5f9"] : p >= 95 ? ["🟢", "ممتاز", "#166534", "#dcfce7"] : p >= 90 ? ["🔵", "جيد جداً", "#1d4ed8", "#dbeafe"] : p >= 75 ? ["🟠", "يحتاج متابعة", "#b45309", "#fef3c7"] : ["🔴", "ضعيف", "#b42318", "#fee2e2"];

function HdPeriodReport({ cfg, all, names, by, saveCfg }) {
  const saved = hdRepOf(cfg);
  const allDates = React.useMemo(() => [...new Set(Object.values(ptObj(all)).flatMap(r => Object.keys(ptObj(r))))].filter(k => !maOff(k)).sort(), [all]);
  const [f, setF] = useState(() => saved.f || allDates[0] || hdRange("term")[0]);
  const [t, setT] = useState(() => saved.t || allDates[allDates.length - 1] || maWorkDay());
  const [rep, setRep] = useState(saved);
  const [q, setQ] = useState(""); const [sk, setSk] = useState("rank"); const [sd, setSd] = useState(1); const [sel, setSel] = useState(null);

  const isMgr = hk => cvNorm(ptObj(names[hk]).n) === cvNorm(HDR_MGR);
  const teachers = Object.keys(ptObj(all)).filter(hk => !isMgr(hk)); // جميع المنسوبين عدا المدير
  // أيام غاب فيها الجميع تقريباً (إجازة رسمية لم تُسجَّل) — تُستبعد تلقائياً ويمكن إرجاعها
  const auto = React.useMemo(() => allDates.filter(k => k >= f && k <= t).filter(k => { let n = 0, a = 0; teachers.forEach(hk => { const r = ptObj(ptObj(all[hk])[k]); if (!r.st) return; n++; if (/غياب/.test(r.st)) a++; }); return n >= 5 && a / n >= 0.9; }), [allDates, f, t, all]);
  const xd = [...new Set([...auto, ...rep.xd])].filter(k => !rep.xi.includes(k) && !maOff(k)).sort(); // أيام الإجازة الرسمية مستبعدة أصلاً من التقويم
  const eff = { ...rep, xd };
  const dirty = !hdrSame(saved, { ...rep, xd, f, t });
  const togDay = k => setRep(r => xd.includes(k) ? { ...r, xd: r.xd.filter(x => x !== k), xi: [...new Set([...r.xi, k])] } : { ...r, xi: r.xi.filter(x => x !== k), xd: [...new Set([...r.xd, k])] });
  // تمييز الأسماء المتشابهة بآخر ٤ أرقام
  const nmCnt = {}; teachers.forEach(hk => { const n = cvNorm(ptObj(names[hk]).n); nmCnt[n] = (nmCnt[n] || 0) + 1; });
  const nmOf = hk => { const o = ptObj(names[hk]); return (o.n || "—") + (nmCnt[cvNorm(o.n)] > 1 && o.n4 ? ` (${maAr(o.n4)})` : ""); };
  const rowsAll = teachers.map(hk => ({ hk, n: nmOf(hk), job: ptObj(names[hk]).job || "", ...hdRepCalc(all[hk], eff, f, t) })).filter(x => x.s.days > 0);
  const hidden = rowsAll.filter(x => rep.ex.includes(x.hk));
  const rows = rowsAll.filter(x => !rep.ex.includes(x.hk)).sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1) || a.s.late - b.s.late || a.s.abs - b.s.abs).map((x, i) => ({ ...x, rank: i + 1, iss: hdRepIssues(x.s) }));
  const sum = k => rows.reduce((z, x) => z + x.s[k], 0);
  const avg = rows.length ? hdrR1(rows.reduce((z, x) => z + (x.pct || 0), 0) / rows.length) : null;
  const schoolDays = [...new Set(rows.flatMap(x => x.days.filter(d => d.kind !== "leave").map(d => d.k)))].sort();
  const daily = schoolDays.map(k => { let late = 0, a7 = 0, abs = 0; rows.forEach(x => { const d = x.days.find(y => y.k === k); if (!d) return; if (d.late) late++; if (d.after7) a7++; if (d.kind === "abs") abs++; }); return { k, late, a7, abs }; });
  const best = rows.slice(0, 5);
  // الحصر اليومي: أسماء الغائبين والمتأخرين والمنصرفين مبكراً دون إذن والمستأذنين في كل يوم
  const dayList = schoolDays.map(k => { const ab = [], lt = [], er = [], pm = []; rows.forEach(x => { const d = x.days.find(y => y.k === k); if (!d) return; if (d.kind === "abs") ab.push(x.n); else { if (d.late) lt.push([x.n, d.late]); if (d.early) er.push([x.n, d.early]); if (d.kind === "perm") pm.push(x.n); } }); lt.sort((a, b) => b[1] - a[1]); return { k, ab, lt, er, pm }; });
  const SK = { n: x => x.n, rank: x => x.rank, days: x => x.s.days, abs: x => x.s.abs, lateDays: x => x.s.lateDays, late: x => x.s.late, after7: x => x.s.after7, maxLate: x => x.s.maxLate, earlyN: x => x.s.earlyN, earlyMin: x => x.s.earlyMin, perm: x => x.s.perm, earlyEx: x => x.s.earlyEx, miss: x => x.s.miss, pct: x => x.pct ?? -1 };
  const shown = rows.filter(x => !q || cvNorm(x.n + " " + x.iss.map(i => i[1]).join(" ")).includes(cvNorm(q))).sort((a, b) => { const A = SK[sk](a), B = SK[sk](b); return sd * (typeof A === "string" ? A.localeCompare(B, "ar") : A - B); });
  const sortBy = k => { if (sk === k) setSd(-sd); else { setSk(k); setSd(k === "n" || k === "rank" ? 1 : -1); } };
  const COLS = [["rank", "#"], ["n", "المعلم"], ["days", "أيام الدوام"], ["abs", "الغياب"], ["lateDays", "أيام التأخر"], ["late", "مجموع التأخر (س:د)"], ["after7", "بعد الحصة الأولى"], ["maxLate", "أطول تأخر (د)"], ["earlyN", "انصراف دون إذن"], ["earlyMin", "دقائقه"], ["perm", "أيام الاستئذان"], ["earlyEx", "مستثنى بإذن (د)"], ["miss", "لم يُثبت انصراف"], ["pct", "نسبة الانضباط"]];
  const cell = (x, k) => k === "n" ? x.n : k === "rank" ? maAr(x.rank) : k === "late" ? hdHM(x.s.late) : k === "pct" ? <>{hdrPct(x.pct)}<div style={{ fontSize: 11, marginTop: 2, whiteSpace: "nowrap" }}>{hdLevel(x.pct)[0]} {hdLevel(x.pct)[1]}</div></> : maAr(SK[k](x));
  const PROB = [
    ["⏰ الأكثر تأخراً صباحياً", r => r.s.late, x => [hdHM(x.s.late), hdrDays(x.s.lateDays)]],
    ["🚫 الأكثر غياباً", r => r.s.abs, x => [hdrDays(x.s.abs)]],
    ["🚪 انصراف مبكر دون إذن", r => r.s.earlyN * 10000 + r.s.earlyMin, x => [hdrDays(x.s.earlyN), `${maAr(x.s.earlyMin)} د`]],
    ["🔔 وصول بعد بدء الحصة الأولى", r => r.s.after7, x => [hdrDays(x.s.after7)]],
    ["❓ عدم إثبات الانصراف", r => r.s.miss, x => [hdrDays(x.s.miss)]],
    ["📝 الأكثر استئذاناً", r => r.s.perm, x => [hdrDays(x.s.perm), `${maAr(x.s.earlyEx)} د مستثناة`]],
  ].map(([title, v, txt]) => ({ title, list: rows.filter(x => v(x) > 0).sort((a, b) => v(b) - v(a)).slice(0, 6), txt }));
  const maxLate = Math.max(60, ...rows.map(x => x.s.late)); const lateSorted = [...rows].sort((a, b) => b.s.late - a.s.late);
  const maxDay = Math.max(1, ...daily.map(d => d.late));
  const WD5 = [["0", "الأحد"], ["1", "الاثنين"], ["2", "الثلاثاء"], ["3", "الأربعاء"], ["4", "الخميس"]];
  const wdT = {}; daily.forEach(d => { const w = maDate(d.k).getDay(); wdT[w] = wdT[w] || { a: 0, l: 0 }; wdT[w].a += d.abs; wdT[w].l += d.late; });
  const dAT = Object.fromEntries(daily.map(d => [d.k, d.abs])), dLT = Object.fromEntries(daily.map(d => [d.k, d.late]));
  const svgPct = hdSvgBars([...rows].sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1)).map(x => ({ l: x.n, v: x.pct ?? 0, t: hdrPct(x.pct), c: hdLevel(x.pct)[2], tip: `${x.n}: انضباط ${x.pct ?? "—"}٪ • تأخر ${x.s.lateDays} يوم • غياب ${x.s.abs}` })), 100);
  const svgLate = hdSvgBars(lateSorted.filter(x => x.s.late).map(x => ({ l: x.n, v: x.s.late, t: hdHM(x.s.late), c: x.s.late >= 180 ? AL_A : AL_L, tip: `${x.n}: ${x.s.late} دقيقة في ${x.s.lateDays} يوم` })), maxLate);
  const svgWk = alSvgWeek(WD5, wdT, "both"), svgTr = alSvgTrend(schoolDays, dAT, dLT, "both");
  const lvN = [0, 0, 0, 0]; rows.forEach(x => { const p = x.pct; if (p == null) return; lvN[p >= 95 ? 0 : p >= 90 ? 1 : p >= 75 ? 2 : 3]++; });
  const per = `من ${hfxHijTxt(f)} إلى ${hfxHijTxt(t)}`;
  const selRow = sel ? rows.find(x => x.hk === sel) : null;

  const printAll = () => {
    const kp = `<div class="kp"><div><b>${hdHM(sum("late"))}</b>مجموع التأخر الصباحي</div><div><b>${maAr(sum("lateDays"))}</b>حالات التأخر</div><div><b>${maAr(sum("after7"))}</b>وصول بعد الحصة الأولى</div><div><b>${maAr(sum("abs"))}</b>أيام الغياب</div><div><b>${maAr(sum("earlyN"))}</b>انصراف مبكر دون إذن</div><div><b>${maAr(sum("miss"))}</b>لم يُثبت انصراف</div><div><b>${hdrPct(avg)}</b>متوسط الانضباط</div><div><b>${maAr(rows.length)}</b>معلماً • ${maAr(schoolDays.length)} يوم دراسة</div></div>`;
    const bs = `<h3>⭐ المعلمون المميزون</h3><div class="bs">${best.map(x => `<div>${maAr(x.rank)}<b>${ptEsc(x.n)}</b><span class="ok">${hdrPct(x.pct)}</span><br>تأخر ${hdHM(x.s.late)} • غياب ${maAr(x.s.abs)}</div>`).join("")}</div>`;
    const tb = `<h3>📋 سجل واقع المعلمين</h3><table><thead><tr><th>#</th><th>المعلم</th><th>الدوام</th><th>الغياب</th><th>أيام التأخر</th><th>مجموع التأخر</th><th>بعد الحصة ١</th><th>دون إذن</th><th>الاستئذان</th><th>لم يُثبت</th><th>الانضباط</th><th>أبرز الملاحظات</th></tr></thead><tbody>${rows.map(x => `<tr><td>${maAr(x.rank)}</td><td class="r"><b>${ptEsc(x.n)}</b></td><td>${maAr(x.s.days)}</td><td class="${x.s.abs ? "bd" : ""}">${maAr(x.s.abs)}</td><td>${maAr(x.s.lateDays)}</td><td class="${x.s.late >= 180 ? "bd" : ""}">${hdHM(x.s.late)}</td><td>${maAr(x.s.after7)}</td><td>${maAr(x.s.earlyN)}</td><td>${maAr(x.s.perm)}</td><td>${maAr(x.s.miss)}</td><td style="color:${hdrPC(x.pct)};font-weight:900">${hdrPct(x.pct)}<br><small style="white-space:nowrap">${hdLevel(x.pct)[0]} ${hdLevel(x.pct)[1]}</small></td><td class="r" style="font-size:9.5px">${x.iss.length ? x.iss.map(i => ptEsc(i[1])).join("، ") : "لا ملاحظات"}</td></tr>`).join("")}</tbody></table>`;
    const pb = `<h3>⚠️ أبرز المشكلات</h3><div class="pb">${PROB.map(p => `<div><b style="font-size:11px">${p.title}</b><table><tbody>${p.list.map(x => `<tr><td class="r">${ptEsc(x.n)}</td><td>${p.txt(x).join(" • ")}</td></tr>`).join("") || `<tr><td>لا يوجد</td></tr>`}</tbody></table></div>`).join("")}</div>`;
    const md = `<div class="md">طريقة الحساب: التأخر = وقت بصمة الحضور − وقت الطابور. الانصراف المبكر = قبل وقت الانصراف، ويُستثنى إن سُجّل استئذان. نسبة الانضباط = الأيام التي حضر فيها المعلم في الوقت ولم ينصرف مبكراً دون إذن ÷ أيام الدوام (دون الإجازات). ${xd.length ? `استُبعدت الأيام: ${xd.map(k => hdrDayTxt(k)).join("، ")}.` : ""}</div>`;
    const dsec = `<table><thead><tr><th>اليوم</th><th>الغائبون</th><th>المتأخرون (دقائق التأخر)</th><th>انصراف مبكر دون إذن (د)</th><th>المستأذنون</th></tr></thead><tbody>${dayList.map(d => `<tr><td class="r" style="white-space:nowrap">${hdrDayTxt(d.k)}</td><td class="r bd">${d.ab.map(ptEsc).join("، ") || "—"}</td><td class="r">${d.lt.map(([n, m]) => `${ptEsc(n)} (${maAr(m)})`).join("، ") || "—"}</td><td class="r">${d.er.map(([n, m]) => `${ptEsc(n)} (${maAr(m)})`).join("، ") || "—"}</td><td class="r">${d.pm.map(ptEsc).join("، ") || "—"}</td></tr>`).join("")}<tr style="font-weight:900;background:#f8fafc"><td>الإجمالي</td><td>${maAr(dayList.reduce((a, d) => a + d.ab.length, 0))} حالة غياب</td><td>${maAr(dayList.reduce((a, d) => a + d.lt.length, 0))} حالة تأخر</td><td>${maAr(dayList.reduce((a, d) => a + d.er.length, 0))} حالة</td><td>${maAr(dayList.reduce((a, d) => a + d.pm.length, 0))} حالة</td></tr></tbody></table>`;
    inOpen(`<section class="pg">${inHdr("تقرير واقع انضباط المعلمين في الحضور والانصراف", `من ${hfxHijTxt(f)}<br>إلى ${hfxHijTxt(t)}`)}<div class="rl">${hdrRules(eff)}</div>${kp}${bs}${pb}</section><section class="pg">${inHdr("الرسوم البيانية لانضباط المعلمين", `من ${hfxHijTxt(f)}<br>إلى ${hfxHijTxt(t)}`)}<div class="hdl">🟢 ممتاز (٩٥٪ فأكثر): ${maAr(lvN[0])} • 🔵 جيد جداً (٩٠–٩٤٪): ${maAr(lvN[1])} • 🟠 يحتاج متابعة (٧٥–٨٩٪): ${maAr(lvN[2])} • 🔴 ضعيف (أقل من ٧٥٪): ${maAr(lvN[3])}</div><div class="hdc"><h4>📊 نسبة الانضباط لكل معلم</h4>${svgPct}</div><div class="hd2"><div class="hdc"><h4>📅 الغياب والتأخر حسب أيام الأسبوع</h4>${svgWk}</div><div class="hdc"><h4>⏰ مجموع التأخر الصباحي (س:د)</h4>${svgLate || "لا يوجد تأخر"}</div></div>${svgTr ? `<div class="hdc"><h4>📈 الاتجاه اليومي: عدد المعلمين الغائبين والمتأخرين</h4>${svgTr}</div>` : ""}</section><section class="pg">${inHdr("سجل واقع المعلمين", `من ${hfxHijTxt(f)}<br>إلى ${hfxHijTxt(t)}`)}${tb}${md}${inSig(by, "وكيل الشؤون التعليمية")}</section><section class="pg">${inHdr("الحصر اليومي للغياب والتأخر والانصراف المبكر", `من ${hfxHijTxt(f)}<br>إلى ${hfxHijTxt(t)}`)}<div class="rl">${hdrRules(eff)}</div>${dsec}${inSig(by, "وكيل الشؤون التعليمية")}</section>`, "تقرير انضباط المعلمين", HDR_PCSS + `.hdc{border:1px solid #e2e8f0;border-radius:10px;padding:6px 8px;margin:6px 0;break-inside:avoid}.hdc h4{margin:0 0 4px;font-size:11.5px}.hd2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hdl{font-size:10.5px;font-weight:800;margin:6px 0;color:#334155}`);
  };

  const T = (k, l) => <label style={{ display: "grid", gap: 2, fontSize: 12, fontWeight: 900, color: "#475569" }}>{l}<input type="time" className="hd-in" value={rep[k]} onChange={e => setRep(r => ({ ...r, [k]: e.target.value }))} /></label>;
  return <div className="grid gap-3">
    <style>{`.hdr-best{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}.hdr-bc{border-radius:18px;padding:12px;background:#fff;border:1.5px solid #e2e8f0;border-top:5px solid var(--m);display:grid;gap:3px}.hdr-bc .md{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:var(--m);border:2px solid var(--m)}
      .hdr-hb{display:grid;grid-template-columns:minmax(90px,max-content) 1fr 52px;gap:4px 8px;align-items:center;font-size:12.5px;font-weight:800}.hdr-hb i{display:block;height:14px;border-radius:7px}
      .hdr-sort{cursor:pointer;user-select:none}.hdr-sort:hover{background:#1e3a8a}.hdr-tr{cursor:pointer}.hdr-tr:hover td{background:#f8fafc}.hdr-z{color:#cbd5e1}`}</style>

    <div className="hd-card">
      <b style={{ fontSize: 16 }}>📑 تقرير الفترة — واقع كل معلم</b>
      <div className="flex gap-2 flex-wrap items-end">
        <label style={{ display: "grid", gap: 2, fontSize: 12, fontWeight: 900, color: "#475569" }}>من<input type="date" className="hd-in" value={f} onChange={e => e.target.value && setF(e.target.value)} /></label>
        <label style={{ display: "grid", gap: 2, fontSize: 12, fontWeight: 900, color: "#475569" }}>إلى<input type="date" className="hd-in" value={t} onChange={e => e.target.value && setT(e.target.value)} /></label>
        <button className="hd-b" onClick={() => { setF(allDates[0]); setT(allDates[allDates.length - 1]); }}>كل البيانات</button>
        <button className="hd-b" onClick={() => { const [a, b] = hdRange("month"); setF(a); setT(b); }}>آخر ٣٠ يوماً</button>
        <button className="hd-b" onClick={() => { const [a, b] = hdRange("week"); setF(a); setT(b); }}>هذا الأسبوع</button>
      </div>
      <div className="flex gap-2 flex-wrap items-end">{T("line", "🎺 الطابور (يُحسب التأخر بعده)")}{T("first", "🔔 بداية الحصة الأولى")}{T("end", "🏁 الانصراف")}
        <label style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, fontWeight: 900, color: "#334155", padding: "8px 0" }}><input type="checkbox" checked={!!rep.permLate} onChange={e => setRep(r => ({ ...r, permLate: e.target.checked }))} />احتساب التأخر الصباحي حتى في أيام الاستئذان</label></div>
      {xd.length > 0 || auto.length > 0 || rep.xi.length > 0 ? <div className="flex gap-1 flex-wrap items-center"><small style={{ fontWeight: 900, color: "#64748b" }}>أيام مستبعدة (اضغط للإرجاع):</small>{[...new Set([...xd, ...auto, ...rep.xi])].sort().map(k => <button key={k} className="hd-pill" onClick={() => togDay(k)} style={{ border: "none", cursor: "pointer", background: xd.includes(k) ? "#fee2e2" : "#f1f5f9", color: xd.includes(k) ? "#b91c1c" : "#64748b", textDecoration: xd.includes(k) ? "none" : "line-through" }}>{hdrDayTxt(k)}{auto.includes(k) ? " • غاب الجميع" : ""}</button>)}</div> : null}
      {hidden.length > 0 && <div className="flex gap-1 flex-wrap items-center"><small style={{ fontWeight: 900, color: "#64748b" }}>مخفيون من التقرير:</small>{hidden.map(x => <button key={x.hk} className="hd-pill" style={{ border: "none", cursor: "pointer", background: "#f1f5f9", color: "#334155" }} onClick={() => setRep(r => ({ ...r, ex: r.ex.filter(h => h !== x.hk) }))}>↩ {x.n}</button>)}</div>}
      <div className="flex gap-2 flex-wrap"><button className="hd-b pri" disabled={!dirty} onClick={() => { const v = { line: rep.line, first: rep.first, end: rep.end, permLate: !!rep.permLate, xd, xi: rep.xi, ex: rep.ex, f, t }; saveCfg({ rep: v }); setRep({ ...HDR_DEF, ...v }); }}>💾 حفظ واعتماد الإعدادات للمعلمين</button><button className="hd-b gold" disabled={!rows.length} onClick={printAll}>🖨 طباعة التقرير</button>{dirty ? <small style={{ fontWeight: 900, color: "#b45309", alignSelf: "center" }}>لم تُحفظ التعديلات — المعلمون يرون الفترة والإعدادات المعتمدة فقط</small> : saved.f ? <small style={{ fontWeight: 900, color: "#15803d", alignSelf: "center" }}>✓ معتمد للمعلمين: من {hfxHijTxt(saved.f)} إلى {hfxHijTxt(saved.t)}</small> : null}</div>
    </div>

    {!rows.length ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد بيانات للمعلمين في هذه الفترة — ارفع تقرير «حضوري» من تبويب «📥 رفع ملف حضوري».</div> : <>
      <div className="hd-note">{per} • {maAr(schoolDays.length)} يوم دراسة • {maAr(rows.length)} معلماً • {hdrRules(eff)}</div>
      <div className="hd-kp">
        <div style={{ "--c": "#b91c1c" }}><b>{hdHM(sum("late"))}</b><small>مجموع التأخر الصباحي (س:د)</small></div>
        <div style={{ "--c": "#c2410c" }}><b>{maAr(sum("lateDays"))}</b><small>حالات التأخر</small></div>
        <div style={{ "--c": "#b91c1c" }}><b>{maAr(sum("after7"))}</b><small>وصول بعد بدء الحصة الأولى</small></div>
        <div style={{ "--c": "#7f1d1d" }}><b>{maAr(sum("abs"))}</b><small>أيام الغياب</small></div>
        <div style={{ "--c": "#7c3aed" }}><b>{maAr(sum("earlyN"))}</b><small>انصراف مبكر دون إذن</small></div>
        <div style={{ "--c": "#92400e" }}><b>{maAr(sum("miss"))}</b><small>لم يُثبت انصراف</small></div>
        <div style={{ "--c": hdrPC(avg) }}><b>{hdrPct(avg)}</b><small>متوسط نسبة الانضباط</small></div>
      </div>

      <details className="hd-card" style={{ padding: "10px 14px" }}><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 15 }}>📅 الحصر اليومي — الغائبون والمتأخرون كل يوم ({maAr(dayList.length)} يوماً)</summary>
        <div style={{ overflowX: "auto", marginTop: 8 }}><table className="hd-tbl" style={{ minWidth: 760 }}><thead><tr><th>اليوم</th><th>الغائبون</th><th>المتأخرون (د)</th><th>انصراف مبكر دون إذن (د)</th><th>المستأذنون</th></tr></thead>
          <tbody>{dayList.map(d => <tr key={d.k}><td className="n" style={{ whiteSpace: "nowrap" }}>{hdrDayTxt(d.k)}</td><td style={{ color: "#b91c1c", fontWeight: 800, textAlign: "right" }}>{d.ab.join("، ") || "—"}</td><td style={{ textAlign: "right" }}>{d.lt.map(([n, m]) => `${n} (${maAr(m)})`).join("، ") || "—"}</td><td style={{ textAlign: "right" }}>{d.er.map(([n, m]) => `${n} (${maAr(m)})`).join("، ") || "—"}</td><td style={{ textAlign: "right" }}>{d.pm.join("، ") || "—"}</td></tr>)}</tbody></table></div>
        <div className="hd-note">يُطبع هذا الحصر صفحةً مستقلة ضمن «🖨 طباعة التقرير».</div></details>
      <b style={{ fontSize: 16 }}>⭐ المعلمون المميزون</b>
      <div className="hdr-best">{best.map((x, i) => <div key={x.hk} className="hdr-bc" style={{ "--m": ["#b8912f", "#8e979f", "#a8683a"][i] || "#0f766e" }}><span className="md">{maAr(x.rank)}</span><b style={{ fontSize: 15 }}>{x.n}</b><b style={{ fontSize: 24, color: hdrPC(x.pct) }}>{hdrPct(x.pct)}</b><small style={{ fontWeight: 800, color: "#64748b" }}>تأخر {hdHM(x.s.late)} • غياب {maAr(x.s.abs)} • دون إذن {maAr(x.s.earlyN)}</small></div>)}</div>
      <div className="hd-note">الترتيب حسب نسبة الانضباط، ثم الأقل تأخراً، ثم الأقل غياباً.</div>

      <div className="hd-card"><div className="flex gap-2 flex-wrap items-center"><b style={{ fontSize: 16, flex: "1 1 200px" }}>📊 نسبة الانضباط لكل معلم</b>{[0, 1, 2, 3].map(n => { const L = hdLevel([96, 92, 80, 50][n]); return <span key={n} className="hd-pill" style={{ background: L[3], color: L[2] }}>{L[0]} {L[1]} {["٩٥٪+", "٩٠–٩٤٪", "٧٥–٨٩٪", "أقل من ٧٥٪"][n]}: {maAr(lvN[n])}</span>; })}</div>
        <div style={{ marginTop: 8 }} dangerouslySetInnerHTML={{ __html: svgPct }} /></div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))" }}>
        <div className="hd-card"><b>📅 الغياب والتأخر حسب أيام الأسبوع</b><small style={{ fontWeight: 800, color: "#64748b" }}>عدد حالات غياب المعلمين وتأخرهم عن الطابور في كل يوم من الأسبوع</small><div dangerouslySetInnerHTML={{ __html: svgWk }} /></div>
        <div className="hd-card"><b>⏰ مجموع التأخر الصباحي لكل معلم (س:د)</b><small style={{ fontWeight: 800, color: "#64748b" }}>الأحمر: ٣ ساعات فأكثر</small>{svgLate ? <div dangerouslySetInnerHTML={{ __html: svgLate }} /> : <small style={{ fontWeight: 900, color: "#15803d" }}>لا يوجد تأخر 👏</small>}</div>
      </div>
      {svgTr && <div className="hd-card"><b>📈 الاتجاه اليومي — عدد المعلمين الغائبين والمتأخرين</b><div dangerouslySetInnerHTML={{ __html: svgTr }} /></div>}

      <b style={{ fontSize: 16 }}>⚠️ أبرز مشكلات المعلمين</b>
      <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))" }}>{PROB.map(p => <div key={p.title} className="hd-card" style={{ gap: 4 }}><b>{p.title}</b>{!p.list.length ? <small style={{ fontWeight: 800, color: "#15803d" }}>لا يوجد 👏</small> : p.list.map((x, i) => <div key={x.hk} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13, fontWeight: 800, cursor: "pointer" }} onClick={() => setSel(x.hk)}><span style={{ color: i < 2 ? "#b91c1c" : "#0f172a" }}>{x.n}</span><span style={{ color: "#64748b", whiteSpace: "nowrap" }}>{p.txt(x).join(" • ")}</span></div>)}</div>)}</div>

      <div className="hd-card" style={{ gap: 8 }}><div className="flex gap-2 flex-wrap items-center"><b style={{ fontSize: 16 }}>📋 سجل واقع المعلمين</b><input className="hd-in" style={{ flex: "1 1 200px", maxWidth: 320 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث بالاسم أو الملاحظة…" /><small style={{ fontWeight: 800, color: "#64748b" }}>اضغط على المعلم لعرض سجله اليومي</small></div>
        <div style={{ overflow: "auto", maxHeight: 640 }}><table className="hd-tbl" style={{ minWidth: 1150 }}><thead><tr>{COLS.map(([k, l]) => <th key={k} className="hdr-sort" onClick={() => sortBy(k)}>{l}{sk === k ? (sd > 0 ? " ↑" : " ↓") : ""}</th>)}<th>أبرز الملاحظات</th><th></th></tr></thead>
          <tbody>{shown.map(x => <tr key={x.hk} className="hdr-tr" onClick={() => setSel(x.hk)}>{COLS.map(([k]) => { const v = SK[k](x); const z = typeof v === "number" && v === 0 && !["rank", "days"].includes(k); return <td key={k} className={k === "n" ? "n" : z ? "hdr-z" : ""} style={k === "pct" ? { color: hdrPC(x.pct), fontWeight: 900 } : k === "late" && x.s.late >= 180 ? { color: "#b91c1c", fontWeight: 900 } : undefined}>{cell(x, k)}</td>; })}
            <td style={{ textAlign: "right", minWidth: 240 }}>{x.iss.length ? x.iss.map(([c, l]) => <span key={l} className="hd-pill" style={{ background: c === "bad" ? "#fee2e2" : "#fef3c7", color: c === "bad" ? "#b91c1c" : "#92400e", margin: 2 }}>{l}</span>) : <span className="hd-pill" style={{ background: "#dcfce7", color: "#15803d" }}>لا ملاحظات</span>}</td>
            <td><button className="hd-b" title="إخفاء من التقرير (مثل الإداريين)" onClick={e => { e.stopPropagation(); setRep(r => ({ ...r, ex: [...new Set([...r.ex, x.hk])] })); }}>✕</button></td></tr>)}</tbody></table></div></div>

      {selRow && <div style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }} onClick={() => setSel(null)}>
        <div className="hd-card" style={{ width: "min(860px,100%)", maxHeight: "92vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
          <div className="flex gap-2 flex-wrap items-center justify-between"><b style={{ fontSize: 17 }}>👤 {selRow.n} — الترتيب {maAr(selRow.rank)} من {maAr(rows.length)}</b><div className="flex gap-2"><button className="hd-b gold" onClick={() => hdRepPrintTeacher(selRow.n, selRow, eff, f, t, by)}>🖨 طباعة تقريره</button><button className="hd-b" onClick={() => setSel(null)}>إغلاق</button></div></div>
          <div className="hd-kp">
            <div style={{ "--c": hdrPC(selRow.pct) }}><b>{hdrPct(selRow.pct)}</b><small>نسبة الانضباط</small></div>
            <div style={{ "--c": "#c2410c" }}><b>{hdHM(selRow.s.late)}</b><small>مجموع التأخر ({maAr(selRow.s.lateDays)} يوم)</small></div>
            <div style={{ "--c": "#b91c1c" }}><b>{maAr(selRow.s.after7)}</b><small>بعد بدء الحصة الأولى</small></div>
            <div style={{ "--c": "#7f1d1d" }}><b>{maAr(selRow.s.abs)}</b><small>أيام الغياب</small></div>
            <div style={{ "--c": "#7c3aed" }}><b>{maAr(selRow.s.earlyN)}</b><small>انصراف دون إذن ({maAr(selRow.s.earlyMin)} د)</small></div>
            <div style={{ "--c": "#0369a1" }}><b>{maAr(selRow.s.perm)}</b><small>أيام الاستئذان</small></div>
          </div>
          <div style={{ overflow: "auto" }}><table className="hd-tbl" style={{ minWidth: 640 }}><thead><tr><th>اليوم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>التأخر (د)</th><th>مبكر دون إذن (د)</th><th>ملاحظة</th></tr></thead>
            <tbody>{selRow.days.map(x => <tr key={x.k}><td className="n">{hdrDayTxt(x.k)}</td><td><span className="hd-pill" style={{ background: x.kind === "abs" ? "#fee2e2" : x.kind === "perm" ? "#e0f2fe" : x.kind === "leave" ? "#ede9fe" : "#dcfce7", color: x.kind === "abs" ? "#b91c1c" : x.kind === "perm" ? "#0369a1" : x.kind === "leave" ? "#7c3aed" : "#15803d" }}>{hdrStatus(x)}</span></td><td>{x.a == null ? "—" : hdHM(x.a)}</td><td>{x.d == null ? "—" : hdHM(x.d)}</td><td style={{ color: x.late ? "#c2410c" : "#cbd5e1" }}>{x.late ? maAr(x.late) : "—"}</td><td style={{ color: x.early ? "#7c3aed" : "#cbd5e1" }}>{x.early ? maAr(x.early) : "—"}</td><td style={{ textAlign: "right", fontSize: 12 }}>{hdrNote(x)}</td></tr>)}</tbody></table></div>
        </div></div>}

      <div className="hd-note">طريقة الحساب: التأخر = وقت بصمة الحضور − وقت الطابور، ويُعدّ الوصول بعد بداية الحصة الأولى مؤشراً مستقلاً. الانصراف المبكر = الانصراف قبل وقت الانصراف، ويُستثنى إذا سُجّل للمعلم استئذان في ذلك اليوم. «لم يُثبت انصراف»: انصراف تلقائي أو انصراف بعد الحضور بأقل من ساعة أو أسبق منه، ولا يُحسب انصرافاً مبكراً. نسبة الانضباط = أيام الحضور في الوقت دون انصراف مبكر غير مأذون ÷ أيام الدوام (دون الإجازات). يُستبعد مدير المدرسة ومن ليس مسمّاه «معلم».</div>
    </>}
  </div>;
}


function HdRepTeacherPage({ me }) {
  const hk = hdK(me.hash); const [cfg, setCfg] = useState(null); const [recs, setRecs] = useState(null);
  useEffect(() => { (async () => { const [c, r] = await Promise.all([maGet(HD_CFG), maGet(`${HD_NODE}/${hk}`)]); setCfg({ ...HD_DEF, ...ptObj(c) }); setRecs(ptObj(r)); })(); }, []);
  const box = node => <div className="hd grid gap-3" dir="rtl" style={{ maxWidth: 980, margin: "0 auto" }}><style>{HD_CSS}</style>{node}</div>;
  if (!cfg || !recs) return box(<div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>⏳ جاري التحميل…</div>);
  if (!cfg.rep) return box(<div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>📑 لم تعتمد الإدارة تقرير الفترة بعد. سيظهر تقريرك هنا بعد اعتماده.</div>);
  const rep = hdRepOf(cfg); const f = rep.f || hdRange("term")[0]; const t = rep.t || maWorkDay(); const R = hdRepCalc(recs, rep, f, t); const s = R.s;
  if (!s.days) return box(<div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد بيانات حضور لك في الفترة المعتمدة ({hfxHijTxt(f)} – {hfxHijTxt(t)}).</div>);
  const iss = hdRepIssues(s);
  return box(<>
    <div className="hd-hero"><h2>📑 تقريري للفترة</h2><p>أ. {me.name} • من {hfxHijTxt(f)} إلى {hfxHijTxt(t)} • من تقرير «حضوري»</p></div>
    <div className="hd-card"><div className="flex items-center gap-3 flex-wrap">
      <div className="hd-ring" style={{ "--p": R.pct ?? 0, "--c": hdrPC(R.pct) }}><div><b>{hdrPct(R.pct)}</b><small>نسبة الانضباط</small></div></div>
      <div style={{ flex: 1, minWidth: 220 }} className="grid gap-2"><b style={{ fontSize: 15 }}>{iss.length ? "ملاحظات الفترة" : "🌟 لا ملاحظات عليك في هذه الفترة"}</b>
        <div className="flex gap-1 flex-wrap">{iss.map(([c, l]) => <span key={l} className="hd-pill" style={{ background: c === "bad" ? "#fee2e2" : "#fef3c7", color: c === "bad" ? "#b91c1c" : "#92400e" }}>{l}</span>)}</div>
        <button className="hd-b gold" style={{ justifySelf: "start" }} onClick={() => hdRepPrintTeacher(me.name, R, rep, f, t, "")}>🖨 طباعة تقريري</button></div></div></div>
    <div className="hd-kp">
      <div style={{ "--c": "#c2410c" }}><b>{hdHM(s.late)}</b><small>مجموع التأخر (س:د) • {maAr(s.lateDays)} يوم</small></div>
      <div style={{ "--c": "#b91c1c" }}><b>{maAr(s.after7)}</b><small>وصول بعد بدء الحصة الأولى</small></div>
      <div style={{ "--c": "#7f1d1d" }}><b>{maAr(s.abs)}</b><small>أيام الغياب</small></div>
      <div style={{ "--c": "#7c3aed" }}><b>{maAr(s.earlyN)}</b><small>انصراف مبكر دون إذن ({maAr(s.earlyMin)} د)</small></div>
      <div style={{ "--c": "#0369a1" }}><b>{maAr(s.perm)}</b><small>أيام الاستئذان</small></div>
      <div style={{ "--c": "#92400e" }}><b>{maAr(s.miss)}</b><small>لم يُثبت انصراف</small></div>
      <div style={{ "--c": "#0f1e3d" }}><b>{maAr(s.days)}</b><small>أيام الدوام</small></div>
    </div>
    <div className="hd-card" style={{ padding: 0, overflow: "auto" }}><table className="hd-tbl" style={{ minWidth: 640 }}><thead><tr><th>اليوم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>التأخر (د)</th><th>مبكر دون إذن (د)</th><th>ملاحظة</th></tr></thead>
      <tbody>{R.days.map(x => <tr key={x.k}><td className="n">{hdrDayTxt(x.k)}</td><td><span className="hd-pill" style={{ background: x.kind === "abs" ? "#fee2e2" : x.kind === "perm" ? "#e0f2fe" : x.kind === "leave" ? "#ede9fe" : "#dcfce7", color: x.kind === "abs" ? "#b91c1c" : x.kind === "perm" ? "#0369a1" : x.kind === "leave" ? "#7c3aed" : "#15803d" }}>{hdrStatus(x)}</span></td><td>{x.a == null ? "—" : hdHM(x.a)}</td><td>{x.d == null ? "—" : hdHM(x.d)}</td><td style={{ color: x.late ? "#c2410c" : "#cbd5e1" }}>{x.late ? maAr(x.late) : "—"}</td><td style={{ color: x.early ? "#7c3aed" : "#cbd5e1" }}>{x.early ? maAr(x.early) : "—"}</td><td style={{ textAlign: "right", fontSize: 12 }}>{hdrNote(x)}</td></tr>)}</tbody></table></div>
    <div className="hd-note">{hdrRules(rep)}. إن وجدت خطأ في يوم معيّن فارجع إلى «انضباطي اليومي» واضغط «💬 اعتراض».</div>
  </>);
}


function HdTeacherView({ me }) {
  const hk = hdK(me.hash); const [cfg, setCfg] = useState(null); const [recs, setRecs] = useState(null); const [rng, setRng] = useState("month");
  const [ack, setAck] = useState({}); const [obj, setObj] = useState({}); const [ext, setExt] = useState(null); const [ob, setOb] = useState(null);
  useEffect(() => { (async () => {
    const [c, r, a, o] = await Promise.all([maGet(HD_CFG), maGet(`${HD_NODE}/${hk}`), maGet(`${HD_ACK}/${hk}`), maGet(`${HD_OBJ}/${hk}`)]);
    setCfg({ ...HD_DEF, ...ptObj(c) }); setRecs(ptObj(r)); setAck(ptObj(a)); setObj(ptObj(o)); maPut(`${HD_SEEN}/${hk}`, Date.now());
  })(); }, []);
  const [F0, T0] = hdRange(rng, cfg);
  useEffect(() => { let alive = true; setExt(null); (async () => {
    const tdk = maKey(new Date());
    const [ac, ad, tt, hf, tc, tl, tab, cvp] = await Promise.all([maGet(ASM_CFG), fbRange(ASM_NODE, F0, T0), maGet(TT_NODE), maGet(HFX_NODE), maGet(TT_CFG), maGet(`${TT_LOG}/${tdk}`), maGet(`${TT_ABS}/${tdk}`), maGet(CV_PLAN)]);
    const am = asmMine(ptObj(ac), me) || hdFindAsm(ptObj(ac), me.name); const T = ttFresh(tt); const ti = sttFindMe(T, me.name);
    const rows = ti >= 0 ? (await ttLoadRows(F0, T0)).filter(r => +r.ti === ti && (r.st !== "ok" || r.note || r.cn)) : [];
    const cases = Object.values(ptObj(hf)).filter(c => c && c.h && c.h === me.hash);
    // جدولي اليوم + حصص الاحتياط
    const times = ttFixTimes(Array.isArray(ptObj(tc).times) ? ptObj(tc).times : TT_PDF.times).slice(0, T.P); const di = ttDayIdx(T, new Date()); const today = [];
    if (ti >= 0 && di >= 0 && !maOff(tdk)) { const absL = Object.values(ptObj(tab)).filter(x => x && x.ti != null).sort((x, y) => (x.o || 0) - (y.o || 0)).map(x => +x.ti); const plan = sttPlan(T, di, absL, ptObj(tl), ttAbsRng(tab), (await sttWkLoad(T, tdk)));
      Object.keys(T.C).forEach(ck => times.forEach((t, p) => { const c = T.C[ck][di] && T.C[ck][di][p]; if (!c || c[0] < 0) return; const v = ptObj(tl)[ttK(di, p, ck)]; const pk = plan[ttK(di, p, ck)];
        if (c[1] === ti) today.push({ p, ck, si: c[0], t, mine: 1, away: absL.includes(ti), v });
        else if ((v && v.st === "sub" && +v.sub === ti) || (!v && pk && pk.sub === ti)) today.push({ p, ck, si: c[0], t, sub: 1, firm: !!(v && v.st === "sub"), for: ttClean(T.T[c[1]]) }); })); }
    const mineCls = ti >= 0 ? [...new Set(Object.keys(T.C).filter(ck => T.C[ck].some(d => d.some(c => c && c[1] === ti))))].sort((a, b) => a.localeCompare(b, "en", { numeric: true })) : [];
    const vis = ti >= 0 ? Object.values(cvDayMap(cvp, T, tdk)).filter(v => v.ti === ti) : [];
    if (alive) setExt({ asm: am ? Object.fromEntries([...new Set([...Object.keys(ptObj(ad)), ...asmDays(ptObj(ac), ad, F0, T0)])].map(k => { const e = asmEff(ptObj(ac), ptObj(ad)[k], k, am.k); const r = e.r && e.r.st ? e.r : (e.dp ? { st: "p", auto: 1 } : null); return [k, r ? { ...r, lm: asmLateM(r, asmCut(ptObj(ac), ptObj(ad)[k])) } : null]; }).filter(([, v]) => v && v.st)) : {}, rows, T, cases, today: today.sort((a, b) => a.p - b.p), mineCls, ti, vis, times });
  })(); return () => { alive = false; }; }, [rng, F0]);
  if (!cfg || !recs) return <div className="hd-card" style={{ textAlign: "center" }}>⏳</div>;
  if (!cfg.on) return <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لم تُفعّل الإدارة عرض سجل الانضباط بعد.</div>;
  const amT = ext && ext.asm ? Object.fromEntries(Object.entries(ext.asm).filter(([, v]) => v && v.st && v.st !== "p").map(([k, v]) => [k, { st: v.st, lm: v.lm || 0 }])) : null;
  const G = hdAgg(recs, cfg, F0, T0, amT); const days = [...G.L].sort((a, b) => b.k.localeCompare(a.k)); const last = days[0];
  const asmOf = k => ext && ext.asm[k]; const clsOf = k => ext ? ext.rows.filter(r => r.dk === k) : [];
  const cum = G.lost; const lim = +cfg.lim || 420; const cycle = cum % lim; const times = Math.floor(cum / lim);
  const doAck = async k => { const v = Date.now(); setAck(a => ({ ...a, [k]: v })); await maPut(`${HD_ACK}/${hk}/${k}`, v); };
  const sendObj = async () => { const t = String(ob.t || "").trim(); if (!t || !ob.k) return; const v = { t, at: Date.now(), st: "new", n: me.name, kind: ob.kind || "obj" }; setObj(o => ({ ...o, [ob.k]: v })); setOb(null); const ok = await maPut(`${HD_OBJ}/${hk}/${ob.k}`, v); alert(ok ? "✅ أُرسل طلبك للإدارة — ستظهر حالته أمام اليوم" : "⚠️ تعذّر الإرسال"); };
  const obTag = o => { const K = HD_OBK[o.kind] || HD_OBK.obj; const S = o.st === "ok" ? ["✅ قُبل — لا يُخصم من دوامك", "#dcfce7", "#15803d"] : o.st === "no" ? ["❌ لم يُقبل", "#fee2e2", "#b91c1c"] : o.st === "done" ? ["تمت المراجعة", "#e0f2fe", "#0369a1"] : ["قيد المراجعة", "#fef3c7", "#92400e"]; return <span className="hd-pill" style={{ background: S[1], color: S[2] }}>{K.ic} {K.l}: {S[0]}</span>; };
  const ASM = { p: ["✅ حضر الطابور", "#15803d"], l: ["⏰ تأخر عن الطابور", "#c2410c"], lx: ["🕐 تأخر لظرف", "#0e7490"], a: ["🚶 تواجد ولم يحضر الطابور", "#b91c1c"], x: ["📝 مستأذن", "#b45309"], o: ["🏃 خرج دون إذن", "#9d174d"], g: ["🚫 غائب", "#7f1d1d"] };
  const clsTxt = r => r.st === "late" ? `تأخر ${maAr(r.mins || 0)} د عن الحصة ${maAr(r.p + 1)}` : r.st === "early" ? `خروج قبل نهاية الحصة ${maAr(r.p + 1)} بـ ${maAr(r.out || 0)} د` : r.st === "perm" || (r.st === "sub" && r.pm) ? `استئذان من الحصة ${maAr(r.p + 1)}` : r.st === "absent" || r.st === "sub" ? `غياب عن الحصة ${maAr(r.p + 1)}` : `ملاحظة على الحصة ${maAr(r.p + 1)}`;
  const k0 = last && last.k; const D0 = k0 && maDate(k0);
  return <div className="hd grid gap-3" dir="rtl"><style>{HD_CSS}</style>
    <button type="button" className="hd-b pri" style={{ justifySelf: "start", order: 0 }} onClick={() => setOb({ k: maKey(new Date()), t: "", kind: "perm", free: true })}>🙋 رفع استئذان أو مهمة رسمية</button>
    <React.Suspense fallback={null}><DwTeacherL api={dwApi()} hk={hk} name={me.name} /></React.Suspense>
    <HdPerfCard hk={hk} />
    <div className="hd-hero"><h2>📈 انضباطي اليومي</h2><p>أ. {me.name} • من تقرير «حضوري» وسجل الطابور ومتابعة الحصص</p></div>
    <HdAbsTeacher me={me} />
    {(() => { const W = [...new Set(Object.keys(recs).filter(k => !maOff(k)).map(hdWeekOf))].sort().reverse(); const me1 = { [hk]: recs }; const nm = { [hk]: { n: me.name, job: "معلم" } }; const won = W.filter(w => hdWeekStars(me1, nm, cfg, w).length); if (!won.length) return null; const cur = won[0] === W[0];
      return <div style={{ borderRadius: 22, padding: "14px 16px", background: "linear-gradient(135deg,#78350f,#b45309 45%,#f59e0b)", color: "#fff", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 18px 32px -20px #b45309" }}><span style={{ fontSize: 38, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.35))" }}>⭐</span><span><b style={{ fontSize: 17, display: "block" }}>{cur ? "أنت من المعلمين المميزين في الانضباط هذا الأسبوع" : "سبق أن كنت من المعلمين المميزين في الانضباط"}</b><small style={{ fontWeight: 800, opacity: .92 }}>حققت الانضباط الكامل في {maAr(won.length)} {won.length > 2 && won.length < 11 ? "أسابيع" : "أسبوع"} • آخرها {hdWeekLbl(won[0])}</small></span></div>; })()}
    {ext && ext.ti >= 0 && <div className="hd-card"><b style={{ fontSize: 15 }}>🏫 فصولي وجدولي اليوم</b>
      <div className="flex gap-1 flex-wrap">{ext.mineCls.map(ck => <span key={ck} className="hd-pill" style={{ background: (MA_LV[+ck[0] - 1] || {}).soft || "#f1f5f9", color: (MA_LV[+ck[0] - 1] || {}).c || "#334155" }}>🚪 {maClassName(ck)}</span>)}</div>
      {ext.vis && ext.vis.length > 0 && <div style={{ borderRadius: 14, padding: "8px 12px", background: "linear-gradient(135deg,#5b21b6,#7c3aed)", color: "#fff", fontWeight: 900, fontSize: 13.5 }}>🎯 لديك زيارة صفية اليوم: {ext.vis.map(v => `${v.p >= 0 ? "الحصة " + TT_ORD[v.p] : v.pn || ""}${v.p >= 0 && ext.times[v.p] ? ` (${mlFmtT(ext.times[v.p][0])})` : ""}${v.ck ? " — " + maClassName(v.ck) : ""}`).join(" • ")}</div>}
      {maOff(maKey(new Date())) ? <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>🌙 اليوم إجازة</div> : !ext.today.length ? <div style={{ fontSize: 13, fontWeight: 800, color: "#64748b" }}>لا حصص لك اليوم حسب الجدول</div> :
        <div className="grid gap-1">{ext.today.map((x, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", padding: "6px 10px", borderRadius: 12, background: x.sub ? "#e0f2fe" : "#f8fafc", border: `1px solid ${x.sub ? "#7dd3fc" : "#eef2f6"}` }}>
          <span className="hd-pill" style={{ background: "#0f1e3d", color: "#fff" }}>{TT_ORD[x.p]}</span><small style={{ fontWeight: 800, color: "#64748b" }}>{hdHM(hdMin(x.t[0]))}–{hdHM(hdMin(x.t[1]))}</small>
          <b style={{ fontSize: 13.5 }}>{maClassName(x.ck)}</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#475569" }}>{(ext.T.SA && ext.T.SA[x.si]) || ext.T.S[x.si]}</span>
          {x.sub && <span className="hd-pill" style={{ background: "#0369a1", color: "#fff" }}>🛡️ احتياط بدل أ. {x.for}{x.firm ? "" : " (مقترح)"}</span>}
          {x.mine && ext.vis && ext.vis.some(v => v.p === x.p) && <span className="hd-pill" style={{ background: "#7c3aed", color: "#fff" }}>🎯 زيارة صفية</span>}
          {x.mine && x.v && ST2[x.v.st] && x.v.st !== "ok" && <span className="hd-pill" style={{ background: ST2[x.v.st].bg, color: ST2[x.v.st].c }}>{ST2[x.v.st].ic} {ST2[x.v.st].l}</span>}</div>)}</div>}
    </div>}
    {!last ? <div className="hd-card" style={{ textAlign: "center", fontWeight: 900, color: "#64748b" }}>لا توجد بيانات حضور مرفوعة لك في هذه الفترة.</div> : <>
      <div className="hd-card">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="hd-ring" style={{ "--p": last.pct ?? 100, "--c": hdPctC(last.pct) }}><div><b>{last.pct == null ? "—" : `${maAr(last.pct)}٪`}</b><small>انضباط اليوم</small></div></div>
          <div style={{ flex: 1, minWidth: 200 }} className="grid gap-1">
            <b style={{ fontSize: 16 }}>{maDay(D0)} {asmHij(D0)}</b>
            <div className="flex gap-1 flex-wrap"><span className="hd-pill" style={{ background: HD_KIND[last.kind].bg, color: HD_KIND[last.kind].c }}>{HD_KIND[last.kind].l}{last.kind === "perm" ? ` — ${last.st}` : ""}</span>{asmOf(k0) && ASM[asmOf(k0).st] && <span className="hd-pill" style={{ background: "#f8fafc", color: ASM[asmOf(k0).st][1] }}>{ASM[asmOf(k0).st][0]}{asmOf(k0).lm ? ` (${maAr(asmOf(k0).lm)} د)` : ""}{asmOf(k0).note ? ` — ${asmOf(k0).note}` : ""}{asmOf(k0).out ? ` • خرج ${mlFmtT(asmOf(k0).out)}` : ""}{asmOf(k0).ret ? ` • عاد ${mlFmtT(asmOf(k0).ret)}` : ""}</span>}</div>
            {last.kind !== "abs" && <div style={{ fontSize: 13.5, fontWeight: 800 }}>🕖 الحضور {hdHM(last.a)} • 🏁 الانصراف {hdHM(last.d)}</div>}
            <div className="flex gap-1 flex-wrap">
              {last.late > 0 && <span className="hd-pill" style={{ background: last.kind === "perm" ? "#e0f2fe" : "#ffedd5", color: last.kind === "perm" ? "#0369a1" : "#c2410c" }}>⏰ تأخر {hdDur(last.late)}{last.kind === "perm" ? " (مستأذن)" : ""}</span>}
              {last.early > 0 && <span className="hd-pill" style={{ background: last.kind === "perm" ? "#e0f2fe" : "#ede9fe", color: last.kind === "perm" ? "#0369a1" : "#7c3aed" }}>🚪 انصراف مبكر {hdDur(last.early)}{last.kind === "perm" ? " (مستأذن)" : ""}</span>}
              {last.kind === "work" && !last.late && !last.early && !last.fl.length && <span className="hd-pill" style={{ background: "#dcfce7", color: "#15803d" }}>🌟 منضبط تماماً</span>}
              {last.fl.map(f => <span key={f} className="hd-pill" style={{ background: "#fef3c7", color: "#92400e" }}>⚠️ {f}</span>)}
            </div>
            {clsOf(k0).map((r, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 800, color: "#4338ca" }}>📒 {clsTxt(r)}{r.note ? ` — ${r.note}` : ""}{r.cn ? ` — على الفصل: ${[r.cn.c, r.cn.t].filter(Boolean).join(" ")}` : ""}</div>)}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">{ack[k0] ? <span className="hd-pill" style={{ background: "#dcfce7", color: "#15803d" }}>✓ اطّلعت</span> : <button className="hd-b pri" onClick={() => doAck(k0)}>✍️ اطّلعت</button>}{obj[k0] ? obTag(obj[k0]) : <><button className="hd-b" onClick={() => setOb({ k: k0, t: "", kind: "perm" })}>🙋 استئذان</button><button className="hd-b" onClick={() => setOb({ k: k0, t: "", kind: "obj" })}>💬 اعتراض / توضيح</button></>}</div>
        {obj[k0] && obj[k0].reply && <div className="hd-note">ردّ الإدارة: {obj[k0].reply}</div>}
      </div>
      <div className="hd-tabs">{[["week", "هذا الأسبوع"], ["month", "آخر ٣٠ يوماً"], ["term", hdYr(cfg).on ? "منذ بداية السنة" : "منذ بداية العام"], ...(hdYr(cfg).on ? [["arch", "🗄️ الأرشيف"]] : [])].map(([k, l]) => <button key={k} className={`hd-tab ${rng === k ? "on" : ""}`} onClick={() => setRng(k)}>{l}</button>)}</div>
      <div className="hd-kp">
        <div style={{ "--c": hdPctC(G.avg) }}><b>{G.avg == null ? "—" : `${maAr(G.avg)}٪`}</b><small>متوسط الانضباط</small></div>
        <div style={{ "--c": "#c2410c" }}><b>{hdDur(G.late)}</b><small>تأخر صباحي ({maAr(G.lateDays)} يوم)</small></div>
        <div style={{ "--c": "#7c3aed" }}><b>{hdDur(G.early)}</b><small>انصراف مبكر ({maAr(G.earlyDays)} يوم)</small></div>
        <div style={{ "--c": "#0369a1" }}><b>{maAr(G.perm)}</b><small>أيام استئذان</small></div>
        <div style={{ "--c": "#b91c1c" }}><b>{maAr(G.abs)}</b><small>أيام غياب</small></div>
      </div>
      <HdSplit G={G} />
      <HdRepMine me={me} cfg={cfg} recs={recs} f={F0} t={T0} />
      <div className="hd-card"><b style={{ fontSize: 14 }}>⏳ دقائق التأخر والانصراف المبكر غير المستأذن في الفترة: {maAr(cum)} دقيقة</b>
        <div className="hd-bar"><i style={{ width: `${Math.min(100, cycle / lim * 100)}%`, background: cycle / lim > .8 ? "#b91c1c" : cycle / lim > .5 ? "#d97706" : "#0f766e" }} /></div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{times > 0 ? `بلغت حد ${maAr(lim)} دقيقة ${maAr(times)} مرة • ` : ""}المتبقي للوصول إلى {maAr(lim)} دقيقة: {maAr(lim - cycle)} دقيقة (حد الحسم في نموذج قرار الحسم الرسمي)</div></div>
      <div className="hd-card" style={{ padding: 0, overflow: "auto" }}><table className="hd-tbl" style={{ minWidth: 640 }}><thead><tr><th>اليوم</th><th>الحالة</th><th>الحضور</th><th>الانصراف</th><th>التأخر</th><th>المبكر</th><th>الطابور</th><th>الحصص</th><th>النسبة</th><th></th></tr></thead>
        <tbody>{days.map(x => { const K = HD_KIND[x.kind]; const s = asmOf(x.k); const cl = clsOf(x.k); return <tr key={x.k}><td className="n">{maDay(maDate(x.k)).replace("ال", "")} {asmHij(maDate(x.k), false)}</td><td><span className="hd-pill" style={{ background: K.bg, color: K.c }}>{K.l}</span></td><td>{hdHM(x.a)}</td><td>{hdHM(x.d)}</td><td style={{ color: x.late && x.kind === "work" ? "#c2410c" : "#94a3b8" }}>{x.late ? maAr(x.late) : "—"}</td><td style={{ color: x.early && x.kind === "work" ? "#7c3aed" : "#94a3b8" }}>{x.early ? maAr(x.early) : "—"}</td><td title={s ? s.st : ""}>{s && ASM[s.st] ? ASM[s.st][0].split(" ")[0] : "·"}</td><td style={{ color: cl.length ? "#4338ca" : "#94a3b8" }}>{cl.length ? maAr(cl.length) : "—"}</td><td><b style={{ color: hdPctC(x.pct) }}>{x.pct == null ? "—" : `${maAr(x.pct)}٪`}</b></td><td>{ack[x.k] ? "✓" : <button className="hd-b" style={{ padding: "2px 8px", fontSize: 11.5 }} onClick={() => doAck(x.k)}>اطّلعت</button>}{obj[x.k] ? <span title={(HD_OBK[obj[x.k].kind] || HD_OBK.obj).l} style={{ marginInlineStart: 4 }}>{obj[x.k].st === "ok" ? "✅" : obj[x.k].st === "no" ? "❌" : "⏳"}</span> : <button className="hd-b" style={{ padding: "2px 8px", fontSize: 11.5, marginInlineStart: 4 }} onClick={() => setOb({ k: x.k, t: "", kind: "perm" })}>🙋</button>}</td></tr>; })}</tbody></table></div>
      {ext && (ext.rows.length > 0 || ext.cases.length > 0) && <div className="hd-card"><b>📝 الملاحظات المسجلة عليك في الفترة</b>
        {ext.rows.map((r, i) => <div key={"r" + i} style={{ fontSize: 13, fontWeight: 800, borderInlineStart: "4px solid #6366f1", paddingInlineStart: 8 }}>{maDay(maDate(r.dk))} {asmHij(maDate(r.dk), false)} — {clsTxt(r)} • {maClassName(r.ck)}{r.note ? ` — ${r.note}` : ""}{r.cn ? ` — على الفصل: ${[r.cn.c, r.cn.t].filter(Boolean).join(" ")}` : ""}</div>)}
        {ext.cases.map(c => <div key={c.id} style={{ fontSize: 13, fontWeight: 800, borderInlineStart: "4px solid #b91c1c", paddingInlineStart: 8 }}>📑 {HFX_F[c.f] ? HFX_F[c.f].n : "نموذج"} — {hfxHijTxt(c.v && c.v.hd)} • {(HFX_ST[c.st] || {}).l || ""}</div>)}</div>}
      <div className="hd-note">{cfg.season ? `${HD_SEASON[cfg.season]} • ` : ""}طريقة الحساب: الدوام من {hdHM(hdMin(hdEff(cfg).start))} إلى {hdHM(hdMin(hdEff(cfg).end))}{+cfg.grace ? ` مع سماحية ${maAr(cfg.grace)} د` : ""}. النسبة = (دقائق الدوام − التأخر − الانصراف المبكر) ÷ دقائق الدوام. أيام الاستئذان المقبول لا يُخصم منها شيء، ويُضاف تقصير الطابور (التأخر عنه بدقائقه، وعدم حضوره مع التواجد بالمدرسة ١٥ دقيقة)، والغياب = ٠٪، والإجازة لا تدخل في المتوسط. إن وجدت خطأ في القراءة اضغط «💬 اعتراض».</div>
    </>}
    {ob && <div style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 12 }} onClick={() => setOb(null)}><div className="hd-card" style={{ width: "min(520px,100%)" }} onClick={e => e.stopPropagation()}>
      <b>{(HD_OBK[ob.kind] || HD_OBK.obj).ic} {ob.free ? "رفع طلب للإدارة" : `${(HD_OBK[ob.kind] || HD_OBK.obj).l} — ${maDay(maDate(ob.k))} ${asmHij(maDate(ob.k))}`}</b>
      <div className="flex gap-2 flex-wrap">{Object.entries(HD_OBK).map(([k, K]) => <button key={k} type="button" className={`hd-b ${ob.kind === k ? "pri" : ""}`} onClick={() => setOb({ ...ob, kind: k })}>{K.ic} {K.l}</button>)}</div>
      {ob.free && <label style={{ fontSize: 13, fontWeight: 800 }}>اليوم: <input type="date" className="hd-in" value={ob.k} onChange={e => setOb({ ...ob, k: e.target.value })} /> {ob.k && <span style={{ color: "#475569" }}>{maDay(maDate(ob.k))} {asmHij(maDate(ob.k))}</span>}</label>}
      {ob.kind !== "obj" && <div className="hd-note" style={{ background: "#ecfdf5", borderColor: "#a7f3d0" }}>عند قبول الإدارة يُحتسب اليوم دواماً كاملاً دون أي خصم من دقائقك أو نسبتك.</div>}
      <textarea className="hd-in" rows={4} value={ob.t} onChange={e => setOb({ ...ob, t: e.target.value })} placeholder={ob.kind === "perm" ? "سبب الاستئذان ووقته: مثال خروج الساعة ١١:٠٠ لمراجعة طبية…" : ob.kind === "task" ? "المهمة الرسمية والجهة…" : "مثال: تعطل التطبيق وقت الحضور…"} />
      <div className="flex gap-2"><button className="hd-b pri" disabled={!String(ob.t).trim() || !ob.k || (ob.free && obj[ob.k])} onClick={sendObj}>{ob.free && obj[ob.k] ? "يوجد طلب لهذا اليوم" : "إرسال للإدارة"}</button><button className="hd-b" onClick={() => setOb(null)}>إلغاء</button></div></div></div>}
  </div>;
}

function HdSplit({ G }) { if (!G || !G.rmt || !G.rmt.days) return null; const row = (ic, l, x, c) => <div style={{ flex: "1 1 230px", border: `1.5px solid ${c}33`, borderRight: `5px solid ${c}`, borderRadius: 14, padding: "8px 12px", background: "#fff", display: "grid", gap: 2 }}><b style={{ color: c, fontSize: 13.5 }}>{ic} {l} — {maAr(x.days)} يوم {x.avg != null && <span style={{ color: hdPctC(x.avg) }}>• {maAr(x.avg)}٪</span>}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#475569" }}>تأخر {hdDur(x.late)} ({maAr(x.lateDays)} يوم){x.early ? ` • انصراف مبكر ${hdDur(x.early)}` : ""} • غياب {maAr(x.abs)} • استئذان/مهمة {maAr(x.perm)}</span></div>;
  return <div className="flex gap-2 flex-wrap">{row("🏫", "التعليم الحضوري", G.ip, "#0f766e")}{row("🏠", "الدوام عن بعد", G.rmt, "#4338ca")}</div>; }

function HdRepMine({ me, cfg, recs, f, t }) {
  if (!ptObj(cfg).rep) return null;
  const rep = hdRepOf(cfg); const R = hdRepCalc(recs, rep, f, t); const s = R.s; if (!s.days) return null;
  return <div className="hd-card"><div className="flex gap-2 flex-wrap items-center justify-between"><b style={{ fontSize: 15 }}>📑 تقريري للفترة</b><button className="hd-b gold" onClick={() => hdRepPrintTeacher(me.name, R, rep, f, t, "")}>🖨 طباعة تقريري</button></div>
    <div className="hd-kp">
      <div style={{ "--c": hdrPC(R.pct) }}><b>{hdrPct(R.pct)}</b><small>نسبة الانضباط</small></div>
      <div style={{ "--c": "#c2410c" }}><b>{hdHM(s.late)}</b><small>مجموع التأخر ({maAr(s.lateDays)} يوم)</small></div>
      <div style={{ "--c": "#b91c1c" }}><b>{maAr(s.after7)}</b><small>بعد بدء الحصة الأولى</small></div>
      <div style={{ "--c": "#7c3aed" }}><b>{maAr(s.earlyN)}</b><small>انصراف مبكر دون إذن</small></div>
      <div style={{ "--c": "#92400e" }}><b>{maAr(s.miss)}</b><small>لم يُثبت انصراف</small></div>
    </div>
    <div className="hd-note">{hdrRules(rep)}</div></div>;
}


const hfxWorkDays = (a, b) => { if (!a) return 0; if (!b || b < a) b = a; let n = 0; const d = maDate(a), e = maDate(b); for (let i = 0; i < 120 && d <= e; i++) { if (!maOff(maKey(d))) n++; d.setDate(d.getDate() + 1); } return n; };

const hfxLastAbsRun = L => { const A = L.filter(o => o.d && o.d.kind === "abs").map(o => o.k).sort().reverse(); if (!A.length) return null; let run = [A[0]];
  for (let i = 1; i < A.length; i++) { const d = maDate(run[run.length - 1]); let prev = ""; for (let j = 0; j < 10; j++) { d.setDate(d.getDate() - 1); const k = maKey(d); if (!maOff(k)) { prev = k; break; } } if (A[i] === prev) run.push(A[i]); else break; } run.sort(); return { d1: run[0], d2: run[run.length - 1], n: run.length }; };

const hfxLink = c => { try { return `${location.origin}${location.pathname}#hfx=${c.id}.${c.tok}`; } catch { return `#hfx=${c.id}.${c.tok}`; } };

function HfxTnbCalc({ hd, v, setC }) {
  const f1 = v.f1 || "", f2 = v.f2 || "";
  const L = (hd || []).filter(o => o.d.kind === "work" && (o.d.late || o.d.early) && (!f1 || o.k >= f1) && (!f2 || o.k <= f2));
  const sum = L.reduce((a, o) => a + (+o.d.late || 0) + (+o.d.early || 0), 0);
  const apply = () => setC(x => { const first = L.length ? L[L.length - 1].k : ""; const last = L.length ? L[0].k : ""; return { ...x, v: { ...x.v, f1: x.v.f1 || first, f2: x.v.f2 || last, mins: String(sum), hrs: sum ? String(Math.round(sum / 6) / 10) : "" } }; });
  return <div className="hfx-pane"><div className="hfx-sec">⏱️ من «حضوري» — مجموع التأخر والخروج المبكر{f1 || f2 ? " للفترة المحددة" : ""}</div>
    {hd === null ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{"جارٍ التحميل… (يلزم حفظ هوية المعلم)"}</div>
      : !L.length ? <div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>لا يوجد تأخر أو خروج مبكر مسجل{f1 || f2 ? " في هذه الفترة" : ""}.</div>
      : <><div style={{ fontSize: 13.5, fontWeight: 900 }}>{maAr(L.length)} يوم • المجموع {maAr(sum)} دقيقة ({maAr(Math.round(sum / 6) / 10)} ساعة){sum >= 420 ? " — ⚠️ بلغ ٤٢٠ دقيقة" : ` — المتبقي لبلوغ ٤٢٠: ${maAr(420 - sum)} د`}</div>
        <div className="grid gap-1" style={{ maxHeight: 180, overflow: "auto" }}>{L.slice(0, 40).map(o => <div key={o.k} className="hfx-opt" style={{ justifyContent: "space-between", fontSize: 12.5 }}><span>{maDay(maDate(o.k))} {hfxHijTxt(o.k)}</span><span>{o.d.late ? `⏰ ${maAr(o.d.late)} د` : ""} {o.d.early ? `🚪 ${maAr(o.d.early)} د` : ""}</span></div>)}</div>
        <button className="hfx-b pri" style={{ justifySelf: "start" }} onClick={apply}>✍️ تعبئة المجموع في النموذج</button></>}
  </div>;
}

function HfxEditor({ init, cfg, saveCfg, T, by, toast, onSaved, onClose, onTeacher, onDel }) {
  const [hd, setHd] = useState(null); // أيام الغياب/التأخر للمعلم من «حضوري»
  useEffect(() => { if (!init.h || !["gh", "ta", "msh", "tnb"].includes(init.f)) return; let alive = true; (async () => { const [r, c] = await Promise.all([maGet(`${HD_NODE}/${hdK(init.h)}`), maGet(HD_CFG)]); const cfgH = { ...HD_DEF, ...ptObj(c) };
    const L = Object.entries(ptObj(r)).filter(([k]) => !maOff(k)).map(([k, x]) => ({ k, x, d: hdDay(x, cfgH) })).filter(o => o.d).sort((a, b) => b.k.localeCompare(a.k)); if (!alive) return; setHd(L);
    if (init.f === "gh" && !ptObj(init.v).d1) { const R = hfxLastAbsRun(L); if (R) setC(x => x.v.d1 ? x : ({ ...x, v: { ...x.v, d1: R.d1, d2: R.d2, days: String(R.n) } })); }
    if (init.f === "ta" && !ptObj(init.v).d1) { const o = L.find(z => z.d.kind === "work" && (z.d.late || z.d.early)); if (o) setC(x => x.v.d1 ? x : ({ ...x, v: { ...x.v, d1: o.k, c1: o.d.late ? 1 : "", t1: o.d.late ? o.x.a : "", c3: o.d.early ? 1 : "", t3: o.d.early ? o.x.d : "" } })); } })(); return () => { alive = false; }; }, []);
  const [c, setC] = useState(init); const [busy, setBusy] = useState(false); const [nidIn, setNidIn] = useState("");
  const F = HFX_F[c.f]; const nid = hfxNid(c.h); const t = T.find(x => x.k === c.tk) || {};
  const ph = c.ph || t.ph || "";
  const set = (k, v) => setC(x => { const nv = { ...x.v, [k]: v, ...(k === "dec" && v && !x.v.dd ? { dd: maKey(new Date()) } : {}) }; if (x.f === "tnb" && k === "mins") { const m = +v || 0; nv.hrs = m ? String(Math.round(m / 6) / 10) : ""; } if (x.f === "gh" && (k === "d1" || k === "d2") && nv.d1) { if (!nv.d2 || nv.d2 < nv.d1) nv.d2 = nv.d1; nv.days = String(hfxWorkDays(nv.d1, nv.d2)); } return { ...x, v: nv }; });
  const setT = (k, v) => setC(x => ({ ...x, tv: { ...ptObj(x.tv), [k]: v } }));
  const RK = { draft: 0, sent: 1, opened: 2, ack: 3, replied: 3, closed: 4 };
  // دمج آمن: لا تُكتب نسخة الإدارة فوق ما أرسله المعلم في الأثناء
  const save = async (patch = {}) => { setBusy(true); const cur = ptObj(await maGet(`${HFX_NODE}/${c.id}`)); let n = { ...c, ...patch, ph, upAt: Date.now() };
    if (cur.id) { if (!c.clrT && (cur.repAt || 0) > (c.repAt || 0)) n = { ...n, tv: cur.tv, ts: cur.ts, repAt: cur.repAt }; ["openAt", "ackAt", "faris"].forEach(k => { if (cur[k] && !n[k] && !(c.clrT && k === "ackAt")) n[k] = cur[k]; }); if (!patch.st && !c.stM && (RK[cur.st] || 0) > (RK[n.st] || 0)) n.st = cur.st; }
    delete n.hid; delete n.clrT; delete n.stM; const ok = await maPut(`${HFX_NODE}/${n.id}`, n); setBusy(false); if (ok) { setC(n); onSaved(n);
      // 🔔 إشعار الجوال للمعلم عند إرسال النموذج أول مرة
      if (patch.st === "sent" && (!cur.st || cur.st === "draft")) pushSend({ to: { uids: n.h ? ["u_" + String(n.h).slice(0, 16)] : [], names: [n.n] }, title: "📄 " + F.n, body: F.tch === "reply" ? "وصلك نموذج يحتاج إفادتك وتوقيعك" : "وصلك نموذج للاطلاع والتوقيع", url: `/#hfx=${n.id}.${n.tok}`, tag: "hfx-" + n.id, urgent: 1, by: "النماذج" });
    } else toast("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return ok ? n : null; };
  const addNid = async () => { const n = licNormId(nidIn); if (n.length !== 10) return; const h = await licHash(n); const I = hfxIds(); I[h] = n; hfxIdsSet(I); setC(x => ({ ...x, h, n4: n.slice(-4) })); setNidIn(""); toast("✅ حُفظت الهوية على هذا الجهاز"); };
  const waTxt = n => `المكرم الأستاذ/ ${n.n} وفقه الله\nالسلام عليكم ورحمة الله وبركاته\n\nنرفق لكم نموذج «${F.n}» من ${HFX_SCHOOL}.\n${F.optT ? "نأمل الاطلاع عليه وتدوين ملاحظاتكم إن وجدت والتوقيع بالعلم ثم الإرسال" : F.tch === "reply" ? "نأمل الاطلاع عليه وتعبئة الإفادة والتوقيع ثم الإرسال" : F.tch === "sign" ? "نأمل الاطلاع عليه والتوقيع ثم الإرسال" : "نأمل الاطلاع عليه"} عبر الرابط التالي (يُفتح برقم هويتكم):\n${hfxLink(n)}\n\nمع التحية — ${cfg.mgr || "إدارة المدرسة"}`;
  const send = async () => { if (!c.h) { toast("أضف رقم هوية المعلم أولاً — به يفتح المعلم النموذج"); return; }
    if (c.f === "gh" && !c.v.d1) { toast("⚠️ حدّد يوم الغياب وتاريخه أولاً (خانة «📅 أيام الغياب»)"); return; }
    if (c.f === "msh" && (!c.v.d1 || !["c1", "c2", "c3", "c4", "c5", "c6"].some(k => c.v[k]))) { toast("⚠️ حدّد اليوم ونوع المخالفة"); return; }
    if (c.f === "tnb" && (!c.v.f1 || !c.v.f2 || !c.v.mins)) { toast("⚠️ حدّد الفترة (من – إلى) ومجموع الدقائق"); return; }
    if (c.f === "ta" && (!c.v.d1 || !(c.v.c1 || c.v.c2 || c.v.c3 || c.v.c4))) { toast("⚠️ حدّد اليوم ونوع المخالفة (تأخر / عدم تواجد / انصراف مبكر)"); return; }
    if (!cfg.sig && !window.confirm("لم تُضف توقيعك بعد (📷 رفع صورة التوقيع) — هل ترسل بدون توقيع؟")) return;
    const w = window.open("", "_blank"); const n = await save(c.st === "draft" ? { st: "sent", sentAt: Date.now(), v: { ...c.v, hd: maKey(new Date()) } } : { sentAt: Date.now() }); if (n) { const u = waUrl(ph, waTxt(n)); if (w) w.location.href = u; else window.location.href = u; } else if (w) w.close(); };
  const close = async () => { if (F.in.some(f => f.who === "d") && !c.v.dec) { toast("⚠️ اختر رأي الرئيس المباشر أولاً"); return; } const n = await save({ st: "closed", closedAt: Date.now(), v: { ...c.v, dd: c.v.dd || (c.v.dec ? maKey(new Date()) : "") } }); if (n) toast("🗂️ اكتمل النموذج"); };
  const s = HFX_ST[c.st] || HFX_ST.draft;
  const tvc = { ...c, v: { ...c.v } };
  const [cmL, setCmL] = useState([]);
  useEffect(() => { (async () => { const L = hfxCmList(await maGet(`${HFX_CM}/${init.id}`)); setCmL(L); const o = {}; L.forEach(m => { if (!m.seen) o[`${HFX_CM}/${init.id}/${m.at}/seen`] = Date.now(); }); if (Object.keys(o).length) fbPatch(o); })(); }, []);
  const cmReply = async (m, r) => { const ra = Date.now(); const ok = await fbPatch({ [`${HFX_CM}/${c.id}/${m.at}/r`]: r, [`${HFX_CM}/${c.id}/${m.at}/ra`]: ra, [`${HFX_CM}/${c.id}/${m.at}/rb`]: by }); if (ok) { setCmL(L => L.map(x => x.at === m.at ? { ...x, r, ra, rb: by, seen: x.seen || ra } : x)); toast("✅ أُرسل الرد — يظهر للمعلم في رابط النموذج"); } else toast("⚠️ تعذّر الإرسال"); return ok; };
  return <div className="hfx-ed">
    <div className="grid gap-2">
      {(+c.v.lm > 0 || +c.v.em > 0) && <div className="hfx-pane" style={{ borderColor: "#fdba74", background: "linear-gradient(90deg,#fff7ed,#fff)", flexDirection: "row", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 26 }}>⏱️</span><div style={{ flex: 1, minWidth: 0 }}><b style={{ color: "#9a3412" }}>من ملف «حضوري» — {hfxHijTxt(c.v.d1 || c.v.hd)}</b><div style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>{+c.v.lm > 0 ? `تأخر ${maAr(+c.v.lm)} دقيقة (الحضور ${c.v.t1 || "—"})` : ""}{+c.v.lm > 0 && +c.v.em > 0 ? " • " : ""}{+c.v.em > 0 ? `انصراف مبكر ${maAr(+c.v.em)} دقيقة (${c.v.t3 || "—"})` : ""} — عُبّئت الخانات تلقائياً</div></div></div>}
      <div className="hfx-pane">
        <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15 }}>{F.ic} {F.n}</b><span className="hfx-pill" style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}</span><button className="hfx-b" style={{ marginInlineStart: "auto", padding: "4px 10px" }} onClick={onClose}>→ السجل</button></div>
        <div style={{ fontSize: 14, fontWeight: 900 }}>👤 {c.n}</div>
        <div className="flex gap-1 flex-wrap">{nid ? <span className="hfx-pill" style={{ background: "#dcfce7", color: "#166534" }}>🪪 {maAr(nid)}</span> : <span className="hfx-pill" style={{ background: "#fff7ed", color: "#9a3412" }}>🪪 الهوية غير محفوظة على هذا الجهاز</span>}{ph ? <span className="hfx-pill" style={{ background: "#dcfce7", color: "#166534" }}>📱 {maAr(ph)}</span> : <span className="hfx-pill" style={{ background: "#fff7ed", color: "#9a3412" }}>📱 لا يوجد جوال</span>}<button className="hfx-b" style={{ padding: "2px 10px", fontSize: 12 }} onClick={() => onTeacher(t.k ? t : { k: c.tk, n: c.n, h: c.h })}>تعديل بياناته</button></div>
        {!nid && <div className="flex gap-2"><input className="hfx-in" inputMode="numeric" placeholder="رقم الهوية (١٠ أرقام)" value={nidIn} onChange={e => setNidIn(licNormId(e.target.value).slice(0, 10))} /><button className="hfx-b" disabled={nidIn.length !== 10} onClick={addNid}>حفظ</button></div>}
        <div className="hfx-note" style={{ fontSize: 12 }}>{F.dur}</div>
        <details style={{ marginTop: 2 }}><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 13, color: "#0f2a6b" }}>✏️ تعديل: المعلم • الحالة • حذف النموذج</summary>
          <div className="grid gap-2 mt-2">
            <div className="hfx-f"><label>تغيير المعلم (تُنقل بياناته الوظيفية تلقائياً)</label><select className="hfx-in" value={c.tk || ""} onChange={e => { const t2 = T.find(x => x.k === e.target.value); if (!t2) return; setC(x => ({ ...x, tk: t2.k, n: t2.n, h: t2.h || "", n4: t2.n4 || "", ph: t2.ph || "", v: { ...x.v, sp: t2.sp || "", lv: t2.lv || "", jn: t2.jn || "", wk: t2.wk || "", ttl: t2.ttl || "" } })); toast("تم تغيير المعلم — اضغط 💾 حفظ"); }}>{!T.some(x => x.k === c.tk) && <option value={c.tk || ""}>{c.n}</option>}{T.map(x => <option key={x.k} value={x.k}>{x.n}</option>)}</select></div>
            <div className="hfx-f"><label>حالة النموذج</label><div className="flex gap-1 flex-wrap">{Object.entries(HFX_ST).map(([k, o]) => <button key={k} className="hfx-b" style={{ padding: "4px 10px", fontSize: 12, background: c.st === k ? o.c : "#fff", color: c.st === k ? "#fff" : o.c, borderColor: o.bg }} onClick={() => setC(x => ({ ...x, st: k, stM: 1 }))}>{o.ic} {o.l}</button>)}</div><span style={{ fontSize: 11.5, color: "#64748b", fontWeight: 700 }}>مثال: أعد النموذج المكتمل إلى «مسودة» لتعديله وإعادة إرساله — ثم اضغط 💾 حفظ</span></div>
            {(c.ts || Object.keys(ptObj(c.tv)).length > 0) && <button className="hfx-b" style={{ justifySelf: "start" }} onClick={() => { if (window.confirm("مسح توقيع المعلم وإفادته من هذا النموذج ليعيد تعبئته؟")) setC(x => ({ ...x, ts: null, tv: {}, repAt: null, ackAt: null, clrT: 1, stM: 1, st: x.st === "closed" || x.st === "replied" || x.st === "ack" ? "sent" : x.st })); }}>↺ مسح توقيع المعلم وإفادته</button>}
            {onDel && <button className="hfx-b red" style={{ justifySelf: "start" }} onClick={() => onDel(c)}>🗑 حذف هذا النموذج</button>}
          </div></details>
      </div>
      {cmL.length > 0 && <div className="hfx-pane" style={{ borderColor: cmL.some(m => m.k === "obj") ? "#fca5a5" : "#bae6fd" }}><div className="hfx-sec" style={{ background: "#fef2f2", borderColor: "#fecaca", color: "#991b1b" }}>💬 تعليقات المعلم واعتراضاته ({maAr(cmL.length)})</div><HfxCmThread L={cmL} admin onReply={cmReply} /></div>}
      {c.f === "gh" && <div className="hfx-pane"><div className="hfx-sec">📅 أيام الغياب (تظهر بعد «نفيدكم علماً إنه في يوم»)</div>
        {hd && hd.some(o => o.d.kind === "abs") ? <><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>من «حضوري» — اضغط الأيام المطلوبة:</div>
          <div className="flex gap-1 flex-wrap">{hd.filter(o => o.d.kind === "abs").slice(0, 20).map(o => { const sel = c.v.d1 && c.v.d2 && o.k >= c.v.d1 && o.k <= c.v.d2; return <button key={o.k} className="hfx-b" style={{ padding: "4px 10px", fontSize: 12.5, background: sel ? "#b91c1c" : "#fff", color: sel ? "#fff" : "#b91c1c", borderColor: "#fecaca" }} onClick={() => { const cur = (c.v.d1 && c.v.d2) ? hd.filter(z => z.d.kind === "abs" && z.k >= c.v.d1 && z.k <= c.v.d2).map(z => z.k) : []; const S = cur.includes(o.k) ? cur.filter(z => z !== o.k) : [...cur, o.k]; S.sort(); setC(x => ({ ...x, v: { ...x.v, d1: S[0] || "", d2: S[S.length - 1] || "", days: S.length ? String(S.length) : "" } })); }}>{maDay(maDate(o.k))} {hfxHijTxt(o.k)}</button>; })}</div></> : <div style={{ fontSize: 12.5, fontWeight: 800, color: "#94a3b8" }}>{hd ? "لا يوجد غياب لهذا المعلم في «حضوري» — اختر التاريخ يدوياً" : c.h ? "⏳" : "اختر التاريخ يدوياً"}</div>}
        <div className="hfx-2"><div className="hfx-f"><label>تغيّب من يوم {c.v.d1 ? <span style={{ color: "#0f766e" }}>({maDay(maDate(c.v.d1))})</span> : null}</label><input className="hfx-in" type="date" value={c.v.d1 || ""} onChange={e => set("d1", e.target.value)} /></div><div className="hfx-f"><label>إلى يوم {c.v.d2 ? <span style={{ color: "#0f766e" }}>({maDay(maDate(c.v.d2))})</span> : null}</label><input className="hfx-in" type="date" value={c.v.d2 || ""} onChange={e => set("d2", e.target.value)} /></div></div>
        <div className="hfx-f"><label>عدد أيام الغياب</label><input className="hfx-in" type="number" value={c.v.days || ""} onChange={e => set("days", e.target.value)} /></div></div>}
      {c.f === "msh" && hd && hd.some(o => o.d.kind === "work" && o.d.late) && <div className="hfx-pane"><div className="hfx-sec">🎺 تأخر عن الطابور من «حضوري» — اضغط اليوم لتعبئته</div>
        <div className="grid gap-1">{hd.filter(o => o.d.kind === "work" && o.d.late).slice(0, 10).map(o => <button key={o.k} className={`hfx-opt ${c.v.d1 === o.k ? "on" : ""}`} style={{ justifyContent: "space-between" }} onClick={() => setC(x => ({ ...x, v: { ...x.v, d1: o.k, c1: 1, t1: o.x.a || "" } }))}><span>{maDay(maDate(o.k))} {hfxHijTxt(o.k)}</span><span style={{ fontSize: 12 }}>⏰ حضر {maAr(o.x.a)} (تأخر {maAr(o.d.late)} د)</span></button>)}</div></div>}
      {c.f === "tnb" && <HfxTnbCalc hd={hd} v={c.v} setC={setC} />}
      {c.f === "ta" && hd && hd.some(o => o.d.kind === "work" && (o.d.late || o.d.early)) && <div className="hfx-pane"><div className="hfx-sec">⏰ من «حضوري» — اضغط اليوم لتعبئته</div>
        <div className="grid gap-1">{hd.filter(o => o.d.kind === "work" && (o.d.late || o.d.early)).slice(0, 12).map(o => <button key={o.k} className={`hfx-opt ${c.v.d1 === o.k ? "on" : ""}`} style={{ justifyContent: "space-between" }} onClick={() => setC(x => ({ ...x, v: { ...x.v, d1: o.k, c1: o.d.late ? 1 : "", t1: o.d.late ? o.x.a : "", c3: o.d.early ? 1 : "", t3: o.d.early ? o.x.d : "", c2: "", c4: "" } }))}><span>{maDay(maDate(o.k))} {hfxHijTxt(o.k)}</span><span style={{ fontSize: 12 }}>{o.d.late ? `⏰ حضر ${maAr(o.x.a)} (تأخر ${maAr(o.d.late)} د)` : ""} {o.d.early ? `🚪 انصرف ${maAr(o.x.d)} (مبكر ${maAr(o.d.early)} د)` : ""}</span></button>)}</div></div>}
      <div className="hfx-pane"><div className="hfx-sec">١) بيانات الإدارة</div><HfxInputs fk={c.f} v={c.v} set={set} who="a" skip={c.f === "gh" ? ["d1", "d2", "days"] : []} />
        {<div className="hfx-f"><label>توقيع الرئيس المباشر — يُحفظ ويُستخدم في جميع النماذج (طلب الإفادة والرأي)</label><HfxSigButtons cfg={cfg} onSave={saveCfg} small />{cfg.sig && <label className={`hfx-opt ${c.v.msig !== false ? "on" : ""}`} style={{ marginTop: 6 }}><input type="checkbox" checked={c.v.msig !== false} onChange={e => set("msig", e.target.checked)} />وضع التوقيع على هذا النموذج</label>}</div>}</div>
      {F.in.some(f => f.who === "t") && <details className="hfx-pane" open={!!(c.tv && Object.keys(ptObj(c.tv)).length)}><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 13.5 }}>٢) جزء المعلم {c.st === "replied" || c.st === "closed" ? "— ✍️ أعاده المعلم" : "— يعبّئه المعلم من جواله"}</summary>
        <div className="grid gap-2 mt-2">{c.ts ? <div className="flex items-center gap-2"><img src={c.ts} alt="توقيع المعلم" style={{ height: 48, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8 }} /><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>توقيع المعلم{c.repAt ? ` • ${new Date(c.repAt).toLocaleString("ar-SA")}` : ""}</span></div> : null}
          <HfxInputs fk={c.f} v={ptObj(c.tv)} set={setT} who="t" ctx={{ ...c.v, ...ptObj(c.tv) }} /></div></details>}
      {F.in.some(f => f.who === "d") && <div className="hfx-pane" style={{ borderColor: "#99f6e4" }}><div className="hfx-sec">٣) رأي الرئيس المباشر — اختر القرار</div><HfxInputs fk={c.f} v={c.v} set={set} who="d" skip={["dd"]} />
        <div style={{ fontSize: 12.5, fontWeight: 800, color: c.v.dec ? "#0f766e" : "#b45309" }}>{c.v.dec ? `✓ يُكتب في خانة الرأي: الاسم (${cfg.mgr || `${SP.principalShort}`}) و${cfg.sig ? "التوقيع" : "— بدون توقيع (أضفه بالأعلى) —"} والتاريخ ${hfxHijTxt(c.v.dd)}` : "اختر القرار ليُكتب الاسم والتوقيع والتاريخ في خانة الرأي"}</div>
        {c.v.dec && <div className="hfx-f"><label>تاريخ الرأي</label><input className="hfx-in" type="date" value={c.v.dd || ""} onChange={e => set("dd", e.target.value)} /></div>}</div>}
      <div className="hfx-pane">
        <div className="flex gap-2 flex-wrap">
          <button className="hfx-b pri" disabled={busy} onClick={async () => { if (await save()) toast("✅ تم الحفظ"); }}>💾 حفظ</button>
          <button className="hfx-b wa" disabled={busy} onClick={send}>📲 {c.st === "draft" ? "إرسال للمعلم" : "إعادة الإرسال"} بالواتساب</button>
          <button className="hfx-b gold" onClick={() => hfxPrint([{ fk: c.f, c, x: { cfg, nid } }], F.n + " — " + c.n)}>🖨 طباعة / PDF</button>
          {c.st !== "closed" && (c.st === "replied" || c.st === "ack" || F.tch === "view") && <button className="hfx-b" disabled={busy} onClick={close}>🗂️ اعتماد واكتمال</button>}
        </div>
        {c.st !== "draft" && <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b", wordBreak: "break-all" }} dir="ltr">🔗 {hfxLink(c)}</div>}
        {!nid && <div style={{ fontSize: 12, fontWeight: 800, color: "#9a3412" }}>⚠️ بدون رقم الهوية على هذا الجهاز تُطبع خانات الهوية فارغة.</div>}
      </div>
    </div>
    <div className="hfx-prev"><HfxSheet fk={c.f} c={tvc} x={{ cfg, nid }} /></div>
  </div>;
}


const HFX_ORDER = ["msh", "tnb", "tbl", "lft", "gh", "ta", "out", "hdr", "hsm", "hsmT", "inq"];

const hfxSpec = (T, name) => { try { const ti = sttFindMe(T, name); if (ti < 0) return ""; const C = {}; Object.values(T.C).forEach(cls => cls.forEach(day => day.forEach(c => { if (c && c[1] === ti && c[0] >= 0) C[c[0]] = (C[c[0]] || 0) + 1; }))); const si = Object.entries(C).sort((a, b) => b[1] - a[1])[0]; return si ? ((T.SA && T.SA[si[0]]) || T.S[si[0]] || "") : ""; } catch { return ""; } };

const hfxTok = () => { try { const a = new Uint8Array(12); crypto.getRandomValues(a); return [...a].map(b => b.toString(36).padStart(2, "0")).join("").slice(0, 18); } catch { return Math.random().toString(36).slice(2) + Date.now().toString(36); } };

async function hfxLoadTeachers() {
  const [lic, prof, ph] = await Promise.all([maGet(LIC_NODE), maGet(HFX_TP), maGet(PH_NODE)]);
  const M = {};
  Object.values(ptObj(lic)).forEach(r => { if (r && r.name) { const k = asmK(r.name); M[k] = { k, n: String(r.name).trim(), h: r.idHash || "", n4: r.id4 || "", sp: r.spec || "" }; } });
  Object.values(ptObj(prof)).forEach(p => { if (p && p.n) { const k = p.k || asmK(p.n); M[k] = { ...(M[k] || {}), ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== "" && v != null)), k, n: p.n }; } });
  const P = ptObj(ph);
  return Object.values(M).map(t => ({ ...t, ph: t.ph || phOf(P, t.n) || "" })).sort((a, b) => a.n.localeCompare(b.n, "ar"));
}

async function hfxParseExcel(file) {
  const XLSX = await loadXLSX(); const wb = XLSX.read(await file.arrayBuffer()); const out = new Map();
  const find = (r, re) => r.findIndex(x => re.test(x));
  wb.SheetNames.forEach(sn => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: "" }); let hi = -1, C = {};
    for (let i = 0; i < Math.min(rows.length, 40) && hi < 0; i++) {
      const r = rows[i].map(x => String(x ?? "").trim());
      const a = find(r, /^(الإسم|الاسم|اسم الموظف|اسم المعلم|الاسم الرباعي|اسم الموظفـ?ة?)$/), b = find(r, /السجل المدني|رقم الهوية|الهوية الوطنية|رقم السجل/);
      if (a >= 0 && b >= 0) { hi = i; C = { n: a, id: b, sp: find(r, /التخصص/), lv: find(r, /المرتبة|المستوى|الرتبة/), jn: find(r, /رقم الوظيفة/), ttl: find(r, /المسمى/), ph: find(r, /الجوال|الهاتف|رقم التواصل|الموبايل/) }; }
    }
    if (hi < 0) return;
    rows.slice(hi + 1).forEach(r => { const nid = licNormId(r[C.id]); const n = String(r[C.n] ?? "").replace(/\s+/g, " ").trim(); if (nid.length !== 10 || !n) return;
      const g = k => C[k] >= 0 ? String(r[C[k]] ?? "").trim() : ""; if (!out.has(nid)) out.set(nid, { nid, n, sp: g("sp"), lv: g("lv"), jn: g("jn"), ttl: g("ttl"), ph: g("ph") }); });
  });
  return [...out.values()];
}


// 📊 لوحة أداء نماذج متابعة الدوام — مؤشرات المنجز والمعلق ومراحل العمل وتوزيع النماذج
const HXD_CSS = `
.hxd{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.hxd-hero{border-radius:24px;padding:18px;color:#fff;position:relative;overflow:hidden;background:radial-gradient(70% 120% at 100% 0%,#34d39955,transparent 60%),radial-gradient(60% 100% at 0% 100%,#fbbf2440,transparent 60%),linear-gradient(135deg,#0b3d36,#0f5c50 55%,#115e59);box-shadow:0 24px 48px -30px #0b3d36}
.hxd-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#ffffff12 50%,transparent 60%);background-size:250% 100%;animation:hxdSh 8s linear infinite}
@keyframes hxdSh{from{background-position:150% 0}to{background-position:-100% 0}}
.hxd-top{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center;position:relative;z-index:1}
.hxd-kp{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.hxd-kp>button{font-family:inherit;cursor:pointer;color:#fff;text-align:center;border-radius:16px;padding:10px 6px;background:#ffffff14;border:1px solid #ffffff26;box-shadow:0 1px 0 #ffffff30 inset;transition:transform .2s}
.hxd-kp>button:hover{transform:translateY(-2px);background:#ffffff22}
.hxd-kp b{display:block;font-size:24px;font-weight:900;line-height:1.2}.hxd-kp small{font-size:11.5px;font-weight:800;color:#d1fae5}
.hxd-c{background:#fff;border:1px solid #e6eef0;border-radius:22px;padding:16px;box-shadow:0 14px 30px -26px #0b3d36;min-width:0}
.hxd-h{display:flex;align-items:center;gap:8px;margin-bottom:12px}.hxd-h b{font-size:15px;font-weight:900;color:#0f2f2a;flex:1}.hxd-h small{font-size:11.5px;color:#94a3b8;font-weight:700}
.hxd-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.hxd-flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;position:relative}
.hxd-st{position:relative;text-align:center;padding:12px 6px 10px;cursor:pointer;font-family:inherit;border:0;background:transparent}
.hxd-st .dot{width:54px;height:54px;border-radius:18px;margin:0 auto;display:grid;place-items:center;font-size:22px;background:var(--bg);color:var(--c);box-shadow:0 0 0 4px #fff,0 10px 20px -12px var(--c);position:relative;z-index:1}
.hxd-st b{display:block;font-size:22px;font-weight:900;color:var(--c);margin-top:6px}.hxd-st small{font-size:11.5px;font-weight:800;color:#475569}
.hxd-flow:before{content:"";position:absolute;top:39px;right:10%;left:10%;height:4px;border-radius:9px;background:linear-gradient(270deg,#94a3b8,#38bdf8,#a78bfa,#f59e0b,#22c55e);opacity:.45}
.hxd-bar{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,2fr) 64px;gap:10px;align-items:center;font-size:13px;font-weight:800;margin-bottom:9px}
.hxd-trk{height:12px;border-radius:99px;background:#eef3f5;overflow:hidden;display:flex;flex-direction:row-reverse}
.hxd-trk i{display:block;height:100%}
.hxd-lg{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;font-weight:800;color:#64748b;margin-bottom:10px}.hxd-lg span{display:inline-flex;align-items:center;gap:5px}.hxd-lg i{width:10px;height:10px;border-radius:3px;display:inline-block}
.hxd-ag{display:grid;gap:6px}
.hxd-a{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 12px;border-radius:14px;border:1px solid #f1f5f9;background:linear-gradient(90deg,#fff,#fafcfd);cursor:pointer;font-family:inherit;text-align:start}
.hxd-a:hover{border-color:#cbd5e1}.hxd-a .d{font-size:12px;font-weight:900;padding:3px 10px;border-radius:99px}
.hxd-tl{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;align-items:end;height:150px;padding-top:18px}
.hxd-tl>div{display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:flex-end;height:100%}
.hxd-tl .col{width:min(42px,80%);border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,#14b8a6,#0f766e);position:relative;box-shadow:0 8px 16px -10px #0f766e}
.hxd-tl .col u{position:absolute;inset:auto 0 0 0;border-radius:0 0 4px 4px;background:#fbbf24;text-decoration:none}
.hxd-tl b{font-size:12.5px;color:#0f2f2a}.hxd-tl small{font-size:11px;color:#64748b;font-weight:800}
@media(max-width:820px){.hxd-g2{grid-template-columns:minmax(0,1fr)}.hxd-top{grid-template-columns:minmax(0,1fr);justify-items:center}.hxd-kp{grid-template-columns:repeat(3,minmax(0,1fr));width:100%}}
@media(max-width:520px){.hxd-flow{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:8px}.hxd-flow:before{display:none}.hxd-kp{grid-template-columns:repeat(2,minmax(0,1fr))}.hxd-bar{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) 52px}}
`;
function HxdRing({ v, size = 132 }) { const sw = 13, R = (size - sw) / 2, C = 2 * Math.PI * R, p = Math.max(0, Math.min(100, v || 0));
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flex: "none" }}><defs><linearGradient id="hxdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#34d399" /></linearGradient></defs><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="#ffffff22" strokeWidth={sw} /><circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="url(#hxdg)" strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${C * p / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    <text x="50%" y="48%" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="900">{maAr(Math.round(p))}٪</text><text x="50%" y="66%" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800">نسبة الإنجاز</text></svg>; }

// ⏱️ عدّاد مراحل النموذج: أُنشئ ← أُرسل (أزرق) ← قرأه المعلم (بنفسجي) ← ردّ/وقّع (برتقالي) ← مكتمل (أخضر) ← فارس (ذهبي)
const HFM_CSS = `.hfm{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));align-items:start;margin-top:8px;position:relative;max-width:560px}
.hfm-s{position:relative;display:grid;justify-items:center;gap:2px;text-align:center;min-width:0}
.hfm-s:before{content:"";position:absolute;top:13px;right:50%;width:100%;height:5px;background:#e8eef3;z-index:0}
.hfm-s:first-child:before{display:none}.hfm-s.on:before{background:linear-gradient(270deg,var(--pc),var(--c))}
.hfm-d{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;background:#fff;border:2.5px solid #dbe4ea;color:#94a3b8;position:relative;z-index:1;font-weight:900}
.hfm-s.on .hfm-d{background:var(--c);border-color:var(--c);color:#fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 18%,transparent)}
.hfm-s.cur .hfm-d{animation:hfmP 1.8s ease-in-out infinite}
@keyframes hfmP{50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--c) 12%,transparent)}}
.hfm-s b{font-size:11px;font-weight:900;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.hfm-s.on b{color:var(--c)}
.hfm-s small{font-size:10px;color:#64748b;font-weight:700;white-space:nowrap}
@media(max-width:560px){.hfm-s b{font-size:10px}.hfm-s small{display:none}.hfm-d{width:24px;height:24px;font-size:11px}.hfm-s:before{top:11px}}`;
const hfmDt = t => { if (!t) return ""; try { return new Date(t).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "short" }); } catch { return ""; } };
function HfxMeter({ c }) {
  const F = HFX_F[c.f] || {}; const view = F.tch === "view";
  const R = { draft: 0, sent: 1, opened: 2, replied: 3, ack: 3, closed: 4 }[c.st] ?? 0;
  const S = [["📝", "أُنشئ", "#64748b", c.at, true], ["📤", "أُرسل", "#0284c7", c.sentAt, R >= 1], ["👁️", "قرأه", "#7c3aed", c.openAt, R >= 2], [view ? "✅" : "✍️", view ? "اطّلع" : "ردّ ووقّع", "#d97706", c.repAt || c.ackAt, R >= 3], ["🗂️", "مكتمل", "#16a34a", c.closedAt, R >= 4], ["☑️", "فارس", "#b8860b", c.faris && c.faris.at, !!c.faris]];
  const last = S.reduce((a, x, i) => x[4] ? i : a, 0);
  return <div className="hfm" style={{ "--n": S.length }}>{S.map(([ic, l, col, t, on], i) => <div key={i} className={`hfm-s ${on ? "on" : ""} ${i === last && i < 4 ? "cur" : ""}`} style={{ "--c": col, "--pc": i ? S[i - 1][2] : col }}><div className="hfm-d">{on ? ic : maAr(i + 1)}</div><b>{l}</b><small>{on ? hfmDt(t) : "—"}</small></div>)}</div>;
}
function HfxDash({ cases, onOpen, onFilter }) {
  const N = cases.length, cnt = f => cases.filter(f).length;
  const done = cnt(c => c.st === "closed" || c.st === "ack"), wait = cnt(c => ["sent", "opened"].includes(c.st)), rep = cnt(c => c.st === "replied"), drf = cnt(c => c.st === "draft"), far = cnt(c => c.faris), noF = N - far;
  const prog = N ? (done + rep * .5) / N * 100 : 0;
  const flow = [["draft", drf], ["sent", cnt(c => c.st === "sent")], ["opened", cnt(c => c.st === "opened")], ["replied", rep], ["closed", done]];
  const day = 864e5, now = Date.now(); const age = c => Math.floor((now - (c.sentAt || c.at || now)) / day);
  const aging = cases.filter(c => ["sent", "opened", "replied", "draft"].includes(c.st)).map(c => ({ c, a: age(c) })).filter(x => x.a >= 2).sort((a, b) => b.a - a.a).slice(0, 6);
  const byF = Object.entries(cases.reduce((o, c) => { const k = c.f || "?"; const x = o[k] = o[k] || { n: 0, d: 0, w: 0, r: 0 }; x.n++; if (c.st === "closed" || c.st === "ack") x.d++; else if (c.st === "replied") x.r++; else x.w++; return o; }, {})).sort((a, b) => b[1].n - a[1].n);
  const byT = Object.entries(cases.reduce((o, c) => { const k = c.n || "—"; o[k] = (o[k] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 8); const tMax = byT.length ? byT[0][1] : 1;
  const mon = {}; cases.forEach(c => { const d = c.v && c.v.hd ? maDate(c.v.hd) : new Date(c.at || now); let k = ""; try { k = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { year: "numeric", month: "numeric" }).format(d); } catch { k = d.toISOString().slice(0, 7); } const o = mon[k] = mon[k] || { n: 0, f: 0, d }; o.n++; if (c.faris) o.f++; });
  const months = Object.entries(mon).sort((a, b) => a[1].d - b[1].d).slice(-6); const mMax = Math.max(1, ...months.map(m => m[1].n));
  const mName = d => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { month: "long" }).format(d); } catch { return ""; } };
  const KP = [["all", N, "إجمالي النماذج"], ["closed", done, "مكتملة"], ["wait", wait, "بانتظار المعلم"], ["rep", rep, "تنتظر مراجعتك"], ["nofaris", noF, "لم تُدخل في فارس"]];
  return <div className="hxd"><style>{HXD_CSS}</style>
    <div className="hxd-hero"><div className="hxd-top"><HxdRing v={prog} /><div style={{ minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 800, color: "#a7f3d0" }}>لوحة الأداء</div><div style={{ fontSize: 19, fontWeight: 900, margin: "2px 0 10px", lineHeight: 1.5 }}>أُنجز {maAr(done)} من {maAr(N)} نموذجاً • أُدخل في فارس {maAr(far)} ({maAr(N ? Math.round(far / N * 100) : 0)}٪)</div>
      <div className="hxd-kp">{KP.map(([k, v, l]) => <button key={k} onClick={() => onFilter(k)}><b>{maAr(v)}</b><small>{l}</small></button>)}</div></div></div></div>

    <div className="hxd-c"><div className="hxd-h"><b>🔄 مراحل سير النماذج</b><small>اضغط أي مرحلة لعرض نماذجها</small></div><div className="hxd-flow">{flow.map(([k, v]) => { const s = HFX_ST[k]; return <button key={k} className="hxd-st" style={{ "--c": s.c, "--bg": s.bg }} onClick={() => onFilter(k === "closed" ? "closed" : k === "replied" ? "rep" : k)}><div className="dot">{s.ic}</div><b>{maAr(v)}</b><small>{s.l}</small></button>; })}</div></div>

    <div className="hxd-g2">
      <div className="hxd-c"><div className="hxd-h"><b>📑 النماذج حسب النوع</b></div>
        <div className="hxd-lg">{[["#16a34a", "مكتمل"], ["#f59e0b", "أعاده المعلم"], ["#38bdf8", "قيد الإجراء"]].map(([c, l]) => <span key={l}><i style={{ background: c }} />{l}</span>)}</div>
        {byF.map(([k, x]) => { const F = HFX_F[k] || { n: "غير محدد", ic: "📄" }; return <div key={k} className="hxd-bar"><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={F.n}>{F.ic} {F.n}</span><div className="hxd-trk">{[[x.d, "#16a34a"], [x.r, "#f59e0b"], [x.w, "#38bdf8"]].map(([v, c], i) => v ? <i key={i} style={{ width: `${v / x.n * 100}%`, background: c }} /> : null)}</div><b style={{ textAlign: "center", color: "#0f2f2a" }}>{maAr(x.n)}</b></div>; })}</div>
      <div className="hxd-c"><div className="hxd-h"><b>⏳ معلّقة تحتاج متابعة</b><small>مضى عليها يومان فأكثر</small></div>
        {!aging.length ? <div style={{ textAlign: "center", padding: "26px 0", color: "#16a34a", fontWeight: 900 }}>✅ لا توجد نماذج متأخرة</div> : <div className="hxd-ag">{aging.map(({ c, a }) => { const s = HFX_ST[c.st] || HFX_ST.draft; const col = a >= 7 ? "#dc2626" : a >= 4 ? "#ea580c" : "#ca8a04"; return <button key={c.id} className="hxd-a" onClick={() => onOpen(c)}><span style={{ fontSize: 18 }}>{(HFX_F[c.f] || {}).ic}</span><span style={{ minWidth: 0 }}><b style={{ fontSize: 13.5, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.n}</b><small style={{ color: s.c, fontWeight: 800, fontSize: 11.5 }}>{s.ic} {s.l} • {(HFX_F[c.f] || {}).n}</small></span><span className="d" style={{ background: col + "18", color: col }}>{maAr(a)} يوم</span></button>; })}</div>}</div>
    </div>

    <div className="hxd-g2">
      <div className="hxd-c"><div className="hxd-h"><b>📅 النماذج شهرياً</b><small>الذهبي = أُدخل في فارس</small></div>
        {months.length ? <div className="hxd-tl" style={{ "--n": months.length }}>{months.map(([k, m]) => <div key={k}><b>{maAr(m.n)}</b><div className="col" style={{ height: Math.max(8, Math.round(m.n / mMax * 110)) }}><u style={{ height: `${m.n ? m.f / m.n * 100 : 0}%` }} /></div><small>{mName(m.d)}</small></div>)}</div> : <div style={{ color: "#94a3b8" }}>لا توجد بيانات</div>}</div>
      <div className="hxd-c"><div className="hxd-h"><b>👥 الأكثر نماذج</b><small>أعلى ٨ موظفين</small></div>
        {byT.map(([n, v], i) => <div key={n} className="hxd-bar" style={{ gridTemplateColumns: "26px minmax(0,1.6fr) minmax(0,1.6fr) 36px" }}><span style={{ width: 24, height: 24, borderRadius: 8, display: "grid", placeItems: "center", background: i < 3 ? "#fee2e2" : "#f1f5f9", color: i < 3 ? "#b91c1c" : "#475569", fontSize: 12 }}>{maAr(i + 1)}</span><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n}</span><div className="hxd-trk"><i style={{ width: `${v / tMax * 100}%`, background: "linear-gradient(270deg,#0f766e,#5eead4)", borderRadius: 99 }} /></div><b style={{ textAlign: "center" }}>{maAr(v)}</b></div>)}</div>
    </div>
  </div>;
}

// اليوم الذي تخصه المساءلة: يوم الواقعة، ثم تاريخ النموذج، ثم وقت إنشائه — به تُفصل السنة عن الأرشيف
const hfxDk = c => { const m = String(c.src || "").match(/(\d{4}-\d{2}-\d{2})$/); const v = ptObj(c.v); return (m && m[1]) || [v.d1, v.f2, v.hd].find(x => /^\d{4}-\d{2}-\d{2}$/.test(String(x || ""))) || maKey(new Date(c.at || Date.now())); };
function HfxPage({ by = "الإدارة", go }) {
  const [tab, setTab] = useState(() => { try { const t = localStorage.getItem("hfx-tab"); if (t) { localStorage.removeItem("hfx-tab"); return t; } } catch {} return "day"; }); const [sec, setSec] = useState("new"); const [ys, setYs] = useState("2027-01-03"); useEffect(() => { maGet(HD_CFG).then(c => setYs(hdYr(ptObj(c)).s)).catch(() => {}); }, []); const [cfg, setCfg] = useState(null); const [T, setT] = useState(null); const [cases, setCases] = useState(null);
  const [ttT, setTtT] = useState(null); useEffect(() => { maGet(TT_NODE).then(a => setTtT(ttFresh(a))).catch(() => {}); }, []);
  const [ed, setEd] = useState(null); const [pick, setPick] = useState(null); const [q, setQ] = useState(""); const [flt, setFlt] = useState("all"); const [msg, setMsg] = useState(""); const [sig, setSig] = useState(false); const [imp, setImp] = useState(null); const [pe, setPe] = useState(null);
  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 3200); };
  const [cmA, setCmA] = useState({});
  const loadCases = async () => { const [x, cm] = await Promise.all([maGet(HFX_NODE), maGet(HFX_CM)]); setCmA(ptObj(cm)); const L = Object.values(ptObj(x)).filter(c => c && c.id).map(hfxFix).sort((a, b) => (b.at || 0) - (a.at || 0)); setCases(L);
    try { const o = localStorage.getItem("hfx-open"); if (o) { localStorage.removeItem("hfx-open"); const c = L.find(z => z.id === o); if (c) { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); } } } catch {} };
  const cmNew = id => hfxCmList(cmA[id]).filter(m => !m.seen);
  const loadT = async () => setT(await hfxLoadTeachers());
  useEffect(() => { (async () => { setCfg({ mgr: `${SP.principalShort}`, mgrT: "مدير المدرسة", ...ptObj(await maGet(HFX_CFG)) }); })(); loadT(); loadCases(); const t = setInterval(loadCases, 45000); return () => clearInterval(t); }, []);
  // قادم من زر «📋 مساءلة» في سجل حضور المعلمين: يفتح النموذج المناسب للمعلم مباشرة
  useEffect(() => { if (!cases) return; let id = ""; try { id = localStorage.getItem("hfx_open") || ""; if (id) localStorage.removeItem("hfx_open"); } catch {} if (!id) return; const c = cases.find(x => x.id === id); if (c) { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); return; }
    // المساءلة أُنشئت للتو ولم تصل القائمة بعد: تُجلب مباشرة من قاعدة البيانات وتُفتح
    (async () => { for (let i = 0; i < 4; i++) { const x = await maGet(`${HFX_NODE}/${id}`).catch(() => null); if (x && x.id) { const f = hfxFix(x); setCases(L => (arr0(L).some(z => z.id === f.id) ? L : [f, ...arr0(L)])); setEd(JSON.parse(JSON.stringify(f))); setTab("ed"); return; } await new Promise(r => setTimeout(r, 700)); } toast("⚠️ لم أجد المساءلة — حدّث الصفحة"); })(); }, [cases]);
  useEffect(() => { if (!T || !cfg) return; let p = null; try { p = JSON.parse(localStorage.getItem("mosala_prefill") || "null"); } catch {} if (!p || !p.teacherName || Date.now() - (p.timestamp || 0) > 10 * 60000) return; localStorage.removeItem("mosala_prefill");
    const t = T.find(x => cvNorm(x.n) === cvNorm(p.teacherName)) || T.find(x => cvMatch(x.n, { e: { name: p.teacherName } }) === "e"); const fk = /absent|غائب|غياب/.test(String(p.status)) ? "gh" : "ta";
    const pv = p.status === "late" && (p.lateMinutes || p.earlyMinutes) ? { d1: p.dk || maKey(new Date()), ...(p.lateMinutes ? { c1: true, t1: p.arrive || "" } : {}), ...(p.earlyMinutes ? { c3: true, t3: p.leave || "" } : {}), lm: p.lateMinutes || 0, em: p.earlyMinutes || 0 } : null;
    if (t) newCase(fk, t, pv); else { setTab("new"); setPick(fk); setQ(String(p.teacherName).split(" ")[0]); } }, [T, cfg]);
  if (!cfg || !T || !cases) return <div className="p-10 text-center font-bold text-gray-400">⏳ جاري التحميل…</div>;
  const ids = hfxIds();
  const saveCfg = async p => { const n = { ...cfg, ...p }; setCfg(n); await maPut(HFX_CFG, n); toast("✅ حُفظت الإعدادات"); };
  const newCase = (fk, t, pv) => { const prof = t || {}; setEd({ id: "h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), tok: hfxTok(), f: fk, tk: prof.k, n: prof.n, h: prof.h || "", n4: prof.n4 || "", ph: prof.ph || "", st: "draft", at: Date.now(), by, v: { hd: maKey(new Date()), sp: prof.sp || (ttT ? hfxSpec(ttT, prof.n) : ""), lv: prof.lv || "", jn: prof.jn || "", wk: prof.wk || "معلم", ttl: prof.ttl || "معلم", kd: "t", msig: true, ...(pv || {}) }, tv: {} }); setPick(null); setTab("ed"); };
  const CS = cases.filter(c => (sec === "arch") === (hfxDk(c) < ys)), nOld = cases.length - cases.filter(c => hfxDk(c) >= ys).length;
  const L = CS.filter(c => (flt === "all" || (flt === "nofaris" ? !c.faris : flt === "faris" ? !!c.faris : flt === "wait" ? ["sent", "opened"].includes(c.st) : flt === "rep" ? c.st === "replied" : c.st === flt)) && (!q || cvNorm(c.n || "").includes(cvNorm(q)) || (HFX_F[c.f] && HFX_F[c.f].n.includes(q))));
  const cnt = s => CS.filter(c => s === "nofaris" ? !c.faris : s === "faris" ? !!c.faris : s === "wait" ? ["sent", "opened"].includes(c.st) : s === "rep" ? c.st === "replied" : c.st === s).length;
  const printC = c => hfxPrint([{ fk: c.f, c, x: { cfg, nid: hfxNid(c.h) } }], ((HFX_F[c.f] || {}).n || "نموذج") + " — " + (c.n || ""));
  // لا إخفاء للمساءلات: تبقى حتى تُدخل في «فارس»، ثم يُتاح الحذف بتأكيدين (وتُنقل للأرشيف احتياطاً)
  const setFaris = async (c, on) => { const v = on ? { at: Date.now(), by } : null; const ok = await maPut(`${HFX_NODE}/${c.id}/faris`, v); if (!ok) { toast("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; } setCases(L => L.map(x => x.id === c.id ? { ...x, faris: v || undefined } : x)); toast(on ? "✅ سُجّل: أُدخل في «فارس»" : "↩️ أُلغيت علامة «فارس»"); };
  const delCase = async c => { const nmF = (HFX_F[c.f] || {}).n || "نموذج";
    if (!window.confirm(`حذف «${nmF}» للمعلم ${c.n}؟\nسيختفي من السجل ومن رابط المعلم (تبقى نسخة في الأرشيف).${c.faris ? "" : "\n\n⚠️ تنبيه: لم تُوضع عليه علامة «أُدخل في فارس»."}`)) return false;
    const ok1 = await maPut(`${HFX_DEL}/${c.id}`, { ...c, delAt: Date.now(), delBy: by }); if (!ok1) { toast("⚠️ تعذّر الحذف — تحقق من الاتصال"); return false; }
    const ok2 = await maPut(`${HFX_NODE}/${c.id}`, null); if (!ok2) { toast("لم يُحذف — يحتاج موافقة مدير المدرسة"); return false; } setCases(L => L.filter(x => x.id !== c.id)); toast("🗑️ حُذف النموذج (نسخة منه في الأرشيف)"); return true; };
  const tq = pick ? T.filter(t => !q || cvNorm(t.n).includes(cvNorm(q))) : [];

  const importX = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; try { const list = await hfxParseExcel(f); if (!list.length) { alert("لم أجد عمودَي «الاسم» و«السجل المدني» في الملف"); return; } setImp(list); } catch (err) { alert("تعذّر قراءة الملف: " + (err?.message || err)); } };
  const doImport = async () => {
    const I = hfxIds(); const P = {}; let n = 0, phn = 0;
    for (const x of imp) { const h = await licHash(x.nid); I[h] = x.nid; const k = asmK(x.n); const cur = T.find(t => t.h === h) || T.find(t => t.k === k);
      const kk = cur ? cur.k : k; const p = { k: kk, n: cur ? cur.n : x.n, h, n4: x.nid.slice(-4) }; ["sp", "lv", "jn", "ttl"].forEach(f => { if (x[f]) p[f] = x[f]; }); P[`${HFX_TP}/${kk}`] = { ...(ptObj(cur)), ...p, ph: undefined }; n++;
      if (x.ph) { P[`${PH_NODE}/${asmK(p.n)}`] = { n: p.n, ph: phNorm(x.ph) }; phn++; } }
    Object.values(P).forEach(o => { if (o && typeof o === "object") Object.keys(o).forEach(k => o[k] === undefined && delete o[k]); });
    hfxIdsSet(I); await fbPatch(P); setImp(null); await loadT(); toast(`✅ استُورد ${maAr(n)} معلماً${phn ? ` و${maAr(phn)} رقم جوال` : ""} — أرقام الهوية محفوظة على هذا الجهاز فقط`);
  };
  const saveProf = async () => { const p = pe; const k = p.k || asmK(p.n); const nid = licNormId(p.nid || ""); let h = p.h || ""; if (nid.length === 10) { h = await licHash(nid); const I = hfxIds(); I[h] = nid; hfxIdsSet(I); }
    const rec = { k, n: p.n.trim(), h, n4: nid.length === 10 ? nid.slice(-4) : (p.n4 || ""), sp: p.sp || "", lv: p.lv || "", jn: p.jn || "", wk: p.wk || "", ttl: p.ttl || "" };
    await maPut(`${HFX_TP}/${k}`, rec); if (p.ph !== undefined) await maPut(`${PH_NODE}/${asmK(rec.n)}`, p.ph ? { n: rec.n, ph: phNorm(p.ph) } : null); setPe(null); await loadT(); toast("✅ حُفظت بيانات المعلم"); };

  return <div className="hfx px-2 md:px-6 py-3" dir="rtl"><style>{HFX_CSS + HFM_CSS}</style>
    <div className="grid gap-3" style={{ maxWidth: 1300, margin: "0 auto" }}>
      <div className="hfx-hero"><h2>📑 نماذج متابعة دوام الموظفين (حضوري)</h2><p>النماذج الرسمية طبق الأصل • تعبئة تلقائية من بيانات المعلمين • إرسال بالواتساب • تعبئة وتوقيع المعلم من جواله</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))", gap: 10 }}>{[["new", "📅 ٢٠٢٧م – ١٤٤٨هـ", `السنة الجديدة، من ${maDay(maDate(ys))} ${maHijri(maDate(ys))}`, CS.length && sec === "new" ? CS.length : cases.length - nOld], ["arch", "🗄️ الأرشيف", "كل ما قبل ذلك: المساءلات والتحليل والعدّادات", nOld]].map(([k, l, d, n]) => { const on = sec === k; return <button key={k} type="button" aria-pressed={on} onClick={() => { setSec(k); setFlt("all"); setPick(null); if (["ed", "new", "tch", "cfg"].includes(tab)) setTab(k === "new" ? "day" : "list"); }} style={{ font: "inherit", textAlign: "right", cursor: "pointer", borderRadius: 20, padding: "14px 18px", border: `2px solid ${on ? "#d3a63a" : "#dbe4ee"}`, background: on ? (k === "new" ? "linear-gradient(135deg,#071b33,#0e4f6b)" : "linear-gradient(135deg,#3f3a33,#6b6254)") : "#fff", color: on ? "#fff" : "#0b2545" }}><b style={{ fontSize: 19, display: "block" }}>{l}</b><span style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>{d} • {maAr(n)} مساءلة</span></button>; })}</div>
      <div className="hfx-tabs">{[["day", "📊 تحليل اليوم"], ["week", "🗓️ تحليل الأسبوع"], ["far", "🚫 عدّاد الغياب وفارس"], ["late", "⏱️ عدّاد التأخر"], ["dash", "📈 لوحة المساءلات"], ["list", `📂 سجل المساءلات (${maAr(CS.length)})`], ...(sec === "new" ? [["new", "➕ نموذج جديد"], ["tch", `👥 بيانات الموظفين (${maAr(T.length)})`], ["cfg", "⚙️ الإعدادات"]] : [])].map(([k, l]) => <button key={k} className={`hfx-tab ${tab === k || (k === "new" && tab === "ed") ? "on" : ""}`} onClick={() => { setTab(k); setPick(null); }}>{l}</button>)}</div>
      {["day", "week", "far", "late"].includes(tab) && <React.Suspense fallback={<div className="hfx-pane" style={{ textAlign: "center" }}>⏳ جارٍ التحميل…</div>}><HfYearL key={sec} api={dwApi()} by={by} go={go} arch={sec === "arch"} view={tab} onView={setTab} onNew={(fk, x, pv) => { const t = T.find(z => z.h && hdK(z.h) === x.hk) || T.find(z => cvNorm(z.n) === cvNorm(x.n)); if (t) newCase(fk, t, pv); else { toast("⚠️ أضف بيانات هذا الموظف من «بيانات الموظفين» أولاً"); setTab("tch"); setQ(String(x.n).split(" ")[0]); } }} /></React.Suspense>}

      {tab === "dash" && <HfxDash cases={CS} onOpen={c => { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); }} onFilter={k => { setFlt(k); setTab("list"); }} />}
      {tab === "list" && <div className="grid gap-2">
        {(() => { const U = CS.filter(c => cmNew(c.id).length); if (!U.length) return null; return <div className="hfx-pane" style={{ borderColor: "#fca5a5", background: "linear-gradient(90deg,#fef2f2,#fff)" }}><b style={{ color: "#991b1b" }}>🔔 تعليقات واعتراضات جديدة من المعلمين ({maAr(U.reduce((a, c) => a + cmNew(c.id).length, 0))})</b>
          <div className="grid gap-1">{U.map(c => { const N = cmNew(c.id); const o = N.some(m => m.k === "obj"); return <button key={c.id} className="hfx-opt" style={{ justifyContent: "space-between" }} onClick={() => { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); }}><span>{o ? "⚖️" : "💬"} أ. {c.n} — {(HFX_F[c.f] || {}).n}</span><span style={{ fontSize: 12, color: o ? "#b91c1c" : "#0369a1" }}>{maAr(N.length)} جديد • فتح ←</span></button>; })}</div></div>; })()}
        <div className="flex gap-2 flex-wrap items-center">{[["all", "الكل", CS.length], ["draft", "مسودات", cnt("draft")], ["wait", "بانتظار المعلم", cnt("wait")], ["rep", "أعادها المعلم", cnt("rep")], ["ack", "اطّلع", cnt("ack")], ["closed", "مكتملة", cnt("closed")], ["nofaris", "⏳ لم تُدخل في فارس", cnt("nofaris")], ["faris", "☑️ أُدخلت في فارس", cnt("faris")]].map(([k, l, n]) => <button key={k} className={`hfx-tab ${flt === k ? "on" : ""}`} style={{ padding: "5px 12px", fontSize: 12.5 }} onClick={() => setFlt(k)}>{l} {maAr(n)}</button>)}
          <input className="hfx-in" style={{ flex: "1 1 200px", maxWidth: 320 }} value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث باسم المعلم أو النموذج…" /></div>
        {!L.length ? <div className="hfx-pane" style={{ textAlign: "center", color: "#64748b", fontWeight: 800 }}>لا توجد نماذج بعد. ابدأ من «➕ نموذج جديد».</div> : L.map(c => { const F = HFX_F[c.f] || {}; const s = HFX_ST[c.st] || HFX_ST.draft; return <div key={c.id} className="hfx-row" style={{ borderInlineStart: `5px solid ${s.c}`, boxShadow: "0 10px 22px -20px #0b3d36" }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 22, background: F.c + "18" }}>{F.ic}</div>
          <div style={{ minWidth: 0 }}><b style={{ fontSize: 14.5 }}>{c.n || "—"}</b><div style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>{F.n} • {hfxHijTxt(c.v && c.v.hd)}</div>
            <div className="flex gap-1 flex-wrap mt-1"><span className="hfx-pill" style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}</span>{c.repAt && <span className="hfx-pill" style={{ background: "#f8fafc", color: "#475569" }}>أُعيد {new Date(c.repAt).toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "short" })}</span>}{!hfxNid(c.h) && <span className="hfx-pill" style={{ background: "#fff7ed", color: "#9a3412" }} title="رقم الهوية غير محفوظ على هذا الجهاز">🪪 بلا هوية هنا</span>}{hfxCmList(cmA[c.id]).length > 0 && (() => { const N = cmNew(c.id), A = hfxCmList(cmA[c.id]); const o = A.some(m => m.k === "obj"); return <span className="hfx-pill" style={{ background: N.length ? "#b91c1c" : (o ? "#fee2e2" : "#e0f2fe"), color: N.length ? "#fff" : (o ? "#b91c1c" : "#0369a1") }}>{o ? "⚖️ اعتراض" : "💬 تعليق"}{N.length ? ` جديد (${maAr(N.length)})` : ` (${maAr(A.length)})`}</span>; })()}</div><HfxMeter c={c} /></div>
          <div className="flex gap-1 flex-wrap justify-end"><button className="hfx-b pri" onClick={() => { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); }}>فتح</button><button className="hfx-b" title="تعديل بيانات النموذج" onClick={() => { setEd(JSON.parse(JSON.stringify(c))); setTab("ed"); }}>✏️ تعديل</button><button className="hfx-b" onClick={() => printC(c)}>🖨</button><button className="hfx-b" style={c.faris ? { background: "#dcfce7", color: "#166534", borderColor: "#86efac" } : {}} onClick={() => setFaris(c, !c.faris)} title={c.faris ? "اضغط لإلغاء علامة فارس" : "ضع العلامة بعد إدخال المساءلة في نظام فارس"}>{c.faris ? "☑️ أُدخلت في فارس" : "☐ أُدخلت في فارس"}</button><button className="hfx-b red" onClick={() => delCase(c)} title="حذف النموذج (تبقى نسخة في الأرشيف)">🗑 حذف</button></div>
        </div>; })}
      </div>}

      {tab === "new" && !pick && <div className="grid gap-2"><div className="hfx-note">اختر النموذج، ثم المعلم. النموذج يُعبّأ فوق الأصل الرسمي نفسه دون أي تعديل في نصه أو شكله.</div>
        <div className="hfx-grid">{HFX_ORDER.map(k => { const F = HFX_F[k]; return <button key={k} className="hfx-card" onClick={() => { setPick(k); setQ(""); }}><div className="th"><img src={hfxPgs(k)[0]} alt="" /></div><b>{F.ic} {F.n}</b><span className="hfx-pill" style={{ background: F.tch === "view" ? "#f1f5f9" : "#ecfdf5", color: F.tch === "view" ? "#475569" : "#065f46", justifySelf: "start" }}>{F.tch === "reply" ? "✍️ يعبّئه المعلم ويوقّعه" : F.tch === "sign" ? "✍️ يوقّعه المعلم" : "👁️ للاطلاع"}</span></button>; })}</div></div>}
      {tab === "new" && pick && <div className="hfx-pane"><div className="flex items-center gap-2 flex-wrap"><b>{HFX_F[pick].ic} {HFX_F[pick].n} — اختر المعلم</b><button className="hfx-b" style={{ marginInlineStart: "auto" }} onClick={() => setPick(null)}>→ رجوع</button></div>
        <input className="hfx-in" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 ابحث بالاسم…" />
        <div className="grid gap-1" style={{ maxHeight: "55vh", overflow: "auto" }}>{tq.map(t => <button key={t.k} className="hfx-opt" style={{ justifyContent: "space-between", alignItems: "center" }} onClick={() => newCase(pick, t)}><span>{t.n}</span><span className="flex gap-1">{ids[t.h] ? <span className="hfx-pill" style={{ background: "#dcfce7", color: "#166534" }}>🪪 الهوية</span> : <span className="hfx-pill" style={{ background: "#fff7ed", color: "#9a3412" }}>🪪 ناقصة</span>}{t.ph ? <span className="hfx-pill" style={{ background: "#dcfce7", color: "#166534" }}>📱</span> : <span className="hfx-pill" style={{ background: "#f1f5f9", color: "#94a3b8" }}>📱 —</span>}</span></button>)}
          {!tq.length && <div style={{ color: "#64748b", fontWeight: 800, fontSize: 13 }}>لا يوجد معلمون — استورد ملف المعلمين من تبويب «👥 المعلمون».</div>}</div></div>}

      {tab === "ed" && ed && !HFX_F[ed.f] && <div className="hfx-pane" style={{ textAlign: "center" }}><div style={{ fontSize: 40 }}>⚠️</div><b>نوع هذا النموذج غير محدد في السجل المحفوظ (القيمة: «{String(ed.f == null || ed.f === "" ? "فارغ" : ed.f)}»)</b>
        <div style={{ fontSize: 13, color: "#64748b", fontWeight: 700, margin: "6px 0" }}>المعلم: {ed.n || "—"} — بياناتك محفوظة ولم يُحذف شيء. اختر نوع النموذج الصحيح لفتحه (لا يُحفظ أي تغيير إلا عند ضغطك حفظ):</div>
        <div className="flex gap-1 flex-wrap justify-center">{HFX_ORDER.map(k => <button key={k} className="hfx-b pri" onClick={() => setEd({ ...ed, f: k })}>{HFX_F[k].ic} {HFX_F[k].n}</button>)}</div>
        <div style={{ marginTop: 10 }}><button className="hfx-b" onClick={() => { setEd(null); setTab("list"); }}>→ رجوع للسجل</button></div></div>}
      {tab === "ed" && ed && HFX_F[ed.f] && <HfxEditor key={ed.id} init={ed} cfg={cfg} saveCfg={saveCfg} T={T} by={by} toast={toast} onDel={async c => { if (await delCase(c)) { setEd(null); setTab("list"); } }} onSaved={c => { setEd(c); loadCases(); }} onClose={() => { setEd(null); setTab("list"); loadCases(); }} onTeacher={t => setPe({ ...t, nid: hfxNid(t.h) })} />}

      {tab === "tch" && <div className="grid gap-3">
        <div className="hfx-pane"><b>📥 استيراد ملف المعلمين (Excel)</b>
          <div className="hfx-note">نفس ملف «تقرير الحضور والانصراف» أو أي ملف فيه عمودا <b>الاسم</b> و<b>السجل المدني</b>. يقرأ أيضاً إن وُجدت: التخصص، المرتبة، رقم الوظيفة، المسمى، الجوال.<br />🔒 رقم الهوية الكامل يُحفظ على <b>هذا الجهاز فقط</b> ولا يُرفع للخادم — والمعلم يُدخل هويته بنفسه لفتح نموذجه.</div>
          <label className="hfx-b gold" style={{ justifySelf: "start" }}>📂 اختيار ملف Excel<input type="file" accept=".xlsx,.xls,.csv" style={{ display: "none" }} onChange={importX} /></label></div>
        <div className="hfx-pane"><div className="flex items-center gap-2 flex-wrap"><b>👥 المعلمون</b><span style={{ fontSize: 12.5, fontWeight: 800, color: "#64748b" }}>🪪 الهوية على هذا الجهاز: {maAr(T.filter(t => ids[t.h]).length)} من {maAr(T.length)} • 📱 الجوال: {maAr(T.filter(t => t.ph).length)}</span><button className="hfx-b" style={{ marginInlineStart: "auto" }} onClick={() => setPe({ n: "", nid: "", ph: "", wk: "معلم", ttl: "معلم" })}>＋ معلم</button></div>
          <input className="hfx-in" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 بحث…" />
          <div className="grid gap-1">{T.filter(t => !q || cvNorm(t.n).includes(cvNorm(q))).map(t => <button key={t.k} className="hfx-opt" style={{ justifyContent: "space-between", alignItems: "center" }} onClick={() => setPe({ ...t, nid: hfxNid(t.h) })}><span>{t.n}<small style={{ color: "#94a3b8", marginInlineStart: 6 }}>{[t.sp, t.lv].filter(Boolean).join(" • ")}</small></span><span className="flex gap-1">{ids[t.h] ? <span className="hfx-pill" style={{ background: "#dcfce7", color: "#166534" }}>🪪 …{maAr(t.n4 || "")}</span> : <span className="hfx-pill" style={{ background: "#fff7ed", color: "#9a3412" }}>🪪 ناقصة</span>}<span className="hfx-pill" style={{ background: t.ph ? "#dcfce7" : "#f1f5f9", color: t.ph ? "#166534" : "#94a3b8" }}>📱 {t.ph ? maAr(t.ph.slice(-4)) : "—"}</span></span></button>)}</div></div>
      </div>}

      {tab === "cfg" && <div className="hfx-pane" style={{ maxWidth: 620 }}>
        <div className="hfx-2"><div className="hfx-f"><label>اسم الرئيس المباشر (يُكتب في النماذج)</label><input className="hfx-in" defaultValue={cfg.mgr} onBlur={e => e.target.value.trim() && e.target.value.trim() !== cfg.mgr && saveCfg({ mgr: e.target.value.trim() })} /></div>
          <div className="hfx-f"><label>صفته (محضر الانقطاع)</label><input className="hfx-in" defaultValue={cfg.mgrT} onBlur={e => e.target.value.trim() !== cfg.mgrT && saveCfg({ mgrT: e.target.value.trim() })} /></div></div>
        <div className="hfx-f"><label>رقم التواصل (قرار حسم التأخير)</label><input className="hfx-in" inputMode="tel" defaultValue={cfg.phone || ""} onBlur={e => e.target.value.trim() !== (cfg.phone || "") && saveCfg({ phone: e.target.value.trim() })} /></div>
        <div className="hfx-f"><label>توقيع الرئيس المباشر (اختياري — يظهر في خانة توقيعه)</label><HfxSigButtons cfg={cfg} onSave={saveCfg} /></div>
        <div className="hfx-note">الختم الرسمي لا يُضاف إلكترونياً — يُختم على النسخة المطبوعة.</div>
      </div>}
    </div>
    {sig && <HfxSigPad title="توقيع الرئيس المباشر" onCancel={() => setSig(false)} onDone={s => { setSig(false); saveCfg({ sig: s }); }} />}
    {imp && <div className="hfx-ov" onClick={() => setImp(null)}><div className="hfx-md" onClick={e => e.stopPropagation()} dir="rtl"><b style={{ fontSize: 16 }}>📥 استيراد {maAr(imp.length)} اسماً</b>
      <div className="grid gap-1 mt-2" style={{ maxHeight: "50vh", overflow: "auto" }}>{imp.map(x => <div key={x.nid} className="hfx-opt" style={{ justifyContent: "space-between" }}><span>{x.n}</span><small style={{ color: "#64748b" }}>…{maAr(x.nid.slice(-4))}{x.ph ? " • 📱" : ""}</small></div>)}</div>
      <div className="flex gap-2 mt-3"><button className="hfx-b pri" onClick={doImport}>✅ استيراد</button><button className="hfx-b" onClick={() => setImp(null)}>إلغاء</button></div></div></div>}
    {pe && <div className="hfx-ov" onClick={() => setPe(null)}><div className="hfx-md" onClick={e => e.stopPropagation()} dir="rtl"><b style={{ fontSize: 16 }}>👤 بيانات المعلم</b>
      <div className="grid gap-2 mt-2">{[["n", "الاسم"], ["nid", "رقم الهوية (يبقى على هذا الجهاز)"], ["ph", "الجوال"], ["sp", "التخصص"], ["lv", "المستوى / المرتبة"], ["jn", "رقم الوظيفة"], ["wk", "العمل الحالي"], ["ttl", "مسمى الوظيفة"]].map(([k, l]) => <div key={k} className="hfx-f"><label>{l}</label><input className="hfx-in" value={pe[k] || ""} inputMode={k === "nid" || k === "ph" ? "numeric" : undefined} onChange={e => setPe({ ...pe, [k]: k === "nid" ? licNormId(e.target.value).slice(0, 10) : e.target.value })} /></div>)}</div>
      <div className="flex gap-2 mt-3"><button className="hfx-b pri" disabled={!String(pe.n || "").trim() || (pe.nid && pe.nid.length !== 10)} onClick={saveProf}>💾 حفظ</button><button className="hfx-b" onClick={() => setPe(null)}>إلغاء</button></div></div></div>}
    {msg && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 9500, background: "#0f172a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 800, maxWidth: "92vw", textAlign: "center" }}>{msg}</div>}
  </div>;
}


function HfxTeacherPortal({ onBack }) {
  const raw = (() => { try { return decodeURIComponent(window.location.hash.replace(/^#hfx=/, "")); } catch { return ""; } })();
  const [id, tok] = raw.split(".");
  const [c, setC] = useState(undefined); const [cfg, setCfg] = useState({}); const [nid, setNid] = useState(""); const [ok, setOk] = useState(false); const [err, setErr] = useState("");
  const [tv, setTv] = useState({}); const [ts, setTs] = useState(""); const [sig, setSig] = useState(false); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false); const [zoom, setZoom] = useState(false);
  const [cmL, setCmL] = useState([]); const [cmK, setCmK] = useState("note"); const [cmT, setCmT] = useState(""); const [cmBusy, setCmBusy] = useState(false); const [cmOk, setCmOk] = useState("");
  const loadCm = async () => { if (id) setCmL(hfxCmList(await maGet(`${HFX_CM}/${id}`))); };
  const sendCm = async () => { const t = cmT.trim(); if (!t) return; setCmBusy(true); const at = Date.now(); const ok2 = await maPut(`${HFX_CM}/${c.id}/${at}`, { k: cmK, t: t.slice(0, 2000), at, n: c.n || "", f: c.f }); setCmBusy(false); if (ok2) { setCmL(L => [...L, { k: cmK, t, at, n: c.n }]); setCmT(""); setCmOk(cmK === "obj" ? "✅ أُرسل اعتراضك لمدير المدرسة" : "✅ أُرسل تعليقك لمدير المدرسة"); setTimeout(() => setCmOk(""), 5000); } else alert("تعذّر الإرسال — تحقق من الاتصال"); };
  useEffect(() => { loadCm(); }, []);
  useEffect(() => { (async () => { const [x, g] = await Promise.all([id ? maGet(`${HFX_NODE}/${id}`) : null, maGet(HFX_CFG)]); setCfg({ mgr: `${SP.principalShort}`, mgrT: "مدير المدرسة", ...ptObj(g) }); setC(x && x.id && x.tok === tok ? hfxFix(x) : null); if (x) { setTv(ptObj(x.tv)); setTs(x.ts || ""); } })(); }, []);
  const verify = async () => { setErr(""); const n = licNormId(nid); if (n.length !== 10) { setErr("أدخل رقم الهوية كاملاً (١٠ أرقام)"); return; } const h = await licHash(n); if (h !== c.h) { setErr("رقم الهوية لا يطابق صاحب النموذج"); return; } setOk(true);
    if (["sent", "draft"].includes(c.st)) { const p = { st: "opened", openAt: Date.now() }; setC(x => ({ ...x, ...p })); fbPatch({ [`${HFX_NODE}/${c.id}/st`]: "opened", [`${HFX_NODE}/${c.id}/openAt`]: p.openAt }); } };
  const wrap = ch => <div className="hfx" dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(160deg,#ecfdf5,#f8fafc 50%)", padding: "14px 10px 40px" }}><style>{HFX_CSS}</style><div style={{ maxWidth: 760, margin: "0 auto" }} className="grid gap-3">
    <div className="hfx-hero" style={{ padding: "14px 16px" }}><div style={{ fontSize: 12.5, fontWeight: 800, opacity: .85 }}>{HFX_SCHOOL}</div><h2 style={{ fontSize: 19 }}>📑 {c && HFX_F[c.f] ? HFX_F[c.f].n : "نموذج متابعة الدوام"}</h2></div>{ch}</div></div>;
  if (c === undefined) return wrap(<div className="hfx-pane" style={{ textAlign: "center" }}>⏳ جاري فتح النموذج…</div>);
  if (!c || !HFX_F[c.f]) return wrap(<div className="hfx-pane" style={{ textAlign: "center" }}><div style={{ fontSize: 40 }}>🔗</div><b>الرابط غير صالح أو انتهت صلاحيته</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>تواصل مع إدارة المدرسة لإعادة الإرسال</div>{onBack && <button className="hfx-b" style={{ justifySelf: "center" }} onClick={onBack}>الصفحة الرئيسية</button>}</div>);
  const F = HFX_F[c.f];
  if (!ok) return wrap(<div className="hfx-pane"><b style={{ fontSize: 16 }}>🔒 للاطلاع على النموذج أدخل رقم هويتك</b><div style={{ fontSize: 13, color: "#64748b", fontWeight: 700 }}>النموذج موجّه إلى: <b style={{ color: "#0f172a" }}>{c.n}</b></div>
    <input className="hfx-in" style={{ fontSize: 20, letterSpacing: 2, textAlign: "center" }} inputMode="numeric" autoComplete="off" maxLength={10} value={nid} onChange={e => setNid(licNormId(e.target.value).slice(0, 10))} onKeyDown={e => e.key === "Enter" && verify()} placeholder="١٠ أرقام" />
    {err && <div style={{ color: "#b91c1c", fontWeight: 900, fontSize: 13 }}>{err}</div>}<button className="hfx-b pri" style={{ justifyContent: "center", padding: 12, fontSize: 16 }} onClick={verify}>فتح النموذج</button></div>);
  const answered = ["replied", "closed"].includes(c.st) && !done; const viewOnly = F.tch === "view";
  const tIn = F.in.filter(f => f.who === "t" && f.k !== "td");
  const live = { ...c, tv: { ...tv, td: tv.td || maKey(new Date()) }, ts };
  const submit = async () => {
    if (F.tch === "reply" && !F.optT && tIn.some(f => f.t === "area") && !String(tv.rsn || "").trim()) { alert("اكتب الإفادة أولاً"); return; }
    if (!ts) { alert("وقّع أولاً"); return; }
    setBusy(true); const at = Date.now(); const ntv = { ...tv, td: maKey(new Date()) };
    const okk = await fbPatch({ [`${HFX_NODE}/${c.id}/tv`]: ntv, [`${HFX_NODE}/${c.id}/ts`]: ts, [`${HFX_NODE}/${c.id}/st`]: "replied", [`${HFX_NODE}/${c.id}/repAt`]: at });
    setBusy(false); if (okk) { setC(x => ({ ...x, tv: ntv, ts, st: "replied", repAt: at })); setDone(true); } else alert("تعذّر الإرسال — تحقق من الاتصال وأعد المحاولة");
  };
  const ack = async () => { setBusy(true); const at = Date.now(); const okk = await fbPatch({ [`${HFX_NODE}/${c.id}/st`]: "ack", [`${HFX_NODE}/${c.id}/ackAt`]: at }); setBusy(false); if (okk) { setC(x => ({ ...x, st: "ack", ackAt: at })); setDone(true); } };
  const sheet = <div className="hfx-prev" style={{ position: "static" }} onClick={() => setZoom(true)}><HfxSheet fk={c.f} c={live} x={{ cfg, nid: licNormId(nid) }} /></div>;
  return wrap(<>
    {done ? <div className="hfx-pane" style={{ borderColor: "#86efac", background: "#f0fdf4" }}><b style={{ fontSize: 16, color: "#166534" }}>✅ {viewOnly ? "تم تسجيل اطلاعك" : "تم إرسال النموذج للإدارة"}، شكراً لك</b><div style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>يمكنك حفظ نسخة PDF من الزر أدناه.</div></div>
      : answered ? <div className="hfx-pane" style={{ borderColor: "#fde68a", background: "#fffbeb" }}><b style={{ color: "#92400e" }}>✍️ سبق أن أرسلت هذا النموذج{c.repAt ? ` (${new Date(c.repAt).toLocaleString("ar-SA")})` : ""}</b></div>
      : <div className="hfx-note">اطّلع على النموذج أدناه (اضغط عليه للتكبير){viewOnly ? "، ثم اضغط «تم الاطلاع»." : "، ثم عبّئ جزءك ووقّع واضغط «إرسال»."}</div>}
    {sheet}
    {!answered && !done && (viewOnly ? <button className="hfx-b pri" style={{ justifyContent: "center", padding: 13, fontSize: 16 }} disabled={busy || c.st === "ack"} onClick={ack}>{c.st === "ack" ? "✓ سبق تسجيل الاطلاع" : "✓ تم الاطلاع"}</button> : <div className="hfx-pane">
      {tIn.length > 0 && <><div className="hfx-sec">✍️ جزء المعلم</div><HfxInputs fk={c.f} v={tv} set={(k, v) => setTv(x => ({ ...x, [k]: v }))} who="t" ctx={{ ...ptObj(c.v), ...tv }} skip={["td"]} /></>}
      <div className="flex items-center gap-2 flex-wrap">{ts ? <img src={ts} alt="توقيعك" style={{ height: 56, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 4 }} /> : null}<button className="hfx-b gold" onClick={() => setSig(true)}>✍️ {ts ? "إعادة التوقيع" : "التوقيع بإصبعك"}</button></div>
      <button className="hfx-b pri" style={{ justifyContent: "center", padding: 13, fontSize: 16 }} disabled={busy} onClick={submit}>{busy ? "⏳ جاري الإرسال…" : "📤 إرسال للإدارة"}</button>
    </div>)}
    <div className="hfx-pane" style={{ borderColor: "#c7d2fe" }}>
      <div className="hfx-sec" style={{ background: "#eef2ff", borderColor: "#c7d2fe", color: "#3730a3" }}>💬 تعليق أو اعتراض على هذا النموذج (يصل لمدير المدرسة مباشرة)</div>
      <HfxCmThread L={cmL} />
      <div style={{ display: "flex", gap: 6 }}>{Object.entries(HFX_CMK).map(([k, K]) => <button key={k} type="button" className="hfx-b" style={{ flex: 1, justifyContent: "center", background: cmK === k ? K.c : "#fff", color: cmK === k ? "#fff" : K.c, borderColor: K.c + "66" }} onClick={() => setCmK(k)}>{K.ic} {K.l}</button>)}</div>
      <textarea data-nodraft="1" className="hfx-in" rows={3} value={cmT} maxLength={2000} onChange={e => setCmT(e.target.value)} placeholder={cmK === "obj" ? "اكتب سبب اعتراضك على النموذج بوضوح…" : "اكتب تعليقك أو ملاحظتك…"} />
      {cmOk && <div style={{ fontWeight: 900, color: "#166534", background: "#dcfce7", borderRadius: 12, padding: "8px 12px" }}>{cmOk}</div>}
      <button className="hfx-b pri" style={{ justifyContent: "center" }} disabled={cmBusy || !cmT.trim()} onClick={sendCm}>{cmBusy ? "⏳ جاري الإرسال…" : `📨 إرسال ${HFX_CMK[cmK].l}`}</button>
    </div>
    <button className="hfx-b" style={{ justifyContent: "center" }} onClick={() => hfxPrint([{ fk: c.f, c: live, x: { cfg, nid: licNormId(nid) } }], F.n)}>🖨 حفظ نسخة PDF</button>
    {sig && <HfxSigPad title="توقيعك" onCancel={() => setSig(false)} onDone={s => { setTs(s); setSig(false); }} />}
    {zoom && <div className="hfx-ov" style={{ alignItems: "flex-start", overflow: "auto", padding: 0 }} onClick={() => setZoom(false)}><div style={{ width: "max(760px,100%)", background: "#fff" }}><HfxSheet fk={c.f} c={live} x={{ cfg, nid: licNormId(nid) }} /></div></div>}
  </>);
}


const HUB_CSS = `
.hb{display:grid;gap:14px;margin-bottom:18px}
.hb-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.hb-top h2{margin:0;font-size:19px;font-weight:900;color:#0f172a}
.hb-q{flex:1 1 220px;max-width:380px;margin-right:auto;display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:8px 12px}
.hb-q input{border:none;outline:none;flex:1;font-family:inherit;font-weight:800;font-size:13.5px;background:transparent;min-width:0}
.hb-tabs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}
.hb-tab{position:relative;border:none;cursor:pointer;font-family:inherit;text-align:right;border-radius:22px;padding:14px 14px 12px;background:#fff;box-shadow:0 10px 24px -22px rgba(15,23,42,.6);border:1.5px solid #eef2f7;transition:transform .18s,box-shadow .18s;overflow:hidden;color:#0f172a}
.hb-tab:hover{transform:translateY(-3px);box-shadow:0 18px 30px -22px var(--c)}
.hb-tab .ic{width:66px;height:66px;border-radius:20px;display:grid;place-items:center;font-size:36px;background:var(--t);box-shadow:0 10px 20px -14px var(--c);transition:transform .2s}
.hb-tab:hover .ic{transform:scale(1.08) rotate(-4deg)}
.hb-tab .dd{position:absolute;top:12px;left:12px;font-size:12px;font-weight:900;opacity:.6}
.hb-tab b{display:block;font-size:15.5px;font-weight:900;margin-top:10px;line-height:1.35}
.hb-tab small{display:block;font-size:11.5px;font-weight:800;color:#94a3b8;margin-top:2px}
.hb-tab.on{background:linear-gradient(150deg,var(--c),var(--c2));color:#fff;border-color:transparent;box-shadow:0 20px 34px -20px var(--c)}
.hb-tab.on .ic{background:rgba(255,255,255,.22)}.hb-tab.on small{color:rgba(255,255,255,.85)}
.hb-tab.on::after{content:"";position:absolute;left:-30px;bottom:-40px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.12)}
.hb-panel{border-radius:26px;background:#fff;border:1.5px solid #eef2f7;overflow:hidden;box-shadow:0 20px 40px -34px rgba(15,23,42,.6)}
.hb-ph{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(90deg,var(--t),#fff);border-bottom:1px solid #f1f5f9}
.hb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:10px;padding:14px}
.hb-tool{border:1.5px solid #f1f5f9;background:#fff;border-radius:18px;padding:12px;display:flex;gap:10px;align-items:flex-start;text-align:right;cursor:pointer;font-family:inherit;transition:all .16s;position:relative}
.hb-tool:hover{border-color:var(--c);background:var(--t);transform:translateY(-2px)}
.hb-tool .ti{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:21px;background:var(--t)}
.hb-tool b{display:block;font-size:13.5px;font-weight:900;color:#0f172a;line-height:1.4}
.hb-tool small{display:block;font-size:11px;font-weight:700;color:#64748b;line-height:1.55;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hb-tool .go{position:absolute;left:10px;bottom:8px;color:var(--c);font-weight:900;opacity:0;transition:opacity .15s}
.hb-tool:hover .go{opacity:1}
.hb-fav{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}
.hb-fav button{flex:none;display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:7px 14px;border:1.5px solid #e2e8f0;background:#fff;font-family:inherit;font-weight:900;font-size:12.5px;color:#334155;cursor:pointer}
.hb-fav button:hover{border-color:#0d9488;color:#0d9488}
.hb-mn{position:fixed;z-index:9990;width:min(360px,calc(100vw - 16px));max-height:min(70vh,560px);overflow:auto;background:#fff;border-radius:22px;box-shadow:0 30px 60px -20px rgba(15,23,42,.55),0 0 0 1.5px var(--c);padding:8px;animation:hbIn .18s ease-out;transform-origin:top}
@keyframes hbIn{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}
.hb-mn-h{display:flex;align-items:center;gap:10px;padding:8px 10px 10px;border-bottom:1.5px dashed #eef2f7;margin-bottom:6px}
.hb-mn-h span{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;font-size:21px;color:#fff;background:linear-gradient(135deg,var(--c),var(--c2))}
.hb-mi{width:100%;border:none;background:#fff;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:11px;padding:8px 9px;border-radius:15px;text-align:right;transition:background .12s}
.hb-mi:hover,.hb-mi:focus-visible{background:var(--mt);outline:none}
.hb-mi i{font-style:normal;flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:21px;background:linear-gradient(135deg,var(--mc),var(--mc2));box-shadow:0 8px 14px -10px var(--mc)}
.hb-mi b{display:block;font-size:13.5px;font-weight:900;color:#0f172a}.hb-mi small{display:block;font-size:11px;font-weight:700;color:#64748b;line-height:1.5}
.hb-mi em{font-style:normal;margin-inline-start:auto;color:var(--mc);font-weight:900}
@media (prefers-reduced-motion:reduce){.hb-mn{animation:none}}
@media (max-width:1100px){.hb-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:560px){.hb-tab .ic{width:54px;height:54px;font-size:29px}.hb-tabs{display:flex;overflow-x:auto;gap:8px;padding-bottom:4px}.hb-tab{flex:none;width:140px;padding:10px}.hb-tab b{font-size:13px}.hb-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px}.hb-tool{flex-direction:column;padding:10px}.hb-tool small{-webkit-line-clamp:3}}
`;

const HUB_C2 = ["#0ea5e9", "#c026d3", "#10b981", "#f59e0b", "#fb7185", "#8b5cf6"];

const HUB3_CSS = `
.hb3-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.hb3-btn{font-family:inherit;cursor:pointer;border:1.5px solid #e2e8f0;background:#fff;border-radius:14px;padding:7px 13px;font-weight:900;font-size:12.5px;color:#334155;display:inline-flex;align-items:center;gap:6px;transition:all .15s}
.hb3-btn:hover{border-color:#0d9488;color:#0d9488}.hb3-btn.on{background:#0f172a;color:#fff;border-color:#0f172a}
.hb3-btn:focus-visible,.hb3-card:focus-visible,.hb3-mi:focus-visible{outline:3px solid #fbbf24;outline-offset:3px}
.hb3-tabs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;perspective:900px}
.hb3-card{position:relative;font-family:inherit;cursor:pointer;text-align:center;border-radius:26px;padding:18px 12px 14px;border:1.5px solid #eef2f7;color:#0f172a;
  background:linear-gradient(180deg,#fff 0%,#fff 45%,var(--t) 100%);box-shadow:0 1px 0 #fff inset,0 16px 30px -24px rgba(15,23,42,.7);
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .25s,border-color .25s;display:grid;justify-items:center;gap:6px;user-select:none}
.hb3-card:hover{box-shadow:0 1px 0 #fff inset,0 26px 40px -26px var(--c)}
.hb3-card.on{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 22%,transparent),0 26px 44px -26px var(--c)}
.hb3-ic{width:78px;height:78px;border-radius:26px;display:grid;place-items:center;font-size:40px;margin:2px 0 12px;transform:translateZ(18px);transition:transform .25s cubic-bezier(.2,1.4,.4,1);
  background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.8) 0 12%,rgba(255,255,255,0) 44%),linear-gradient(150deg,var(--c2),var(--c));
  box-shadow:inset 0 -8px 14px rgba(0,0,0,.22),inset 0 5px 10px rgba(255,255,255,.45),0 7px 0 var(--cd),0 22px 26px -14px var(--c)}
.hb3-ic span{filter:drop-shadow(0 4px 3px rgba(0,0,0,.3));transform:translateY(-1px)}
.hb3-card:hover .hb3-ic,.hb3-card.on .hb3-ic{transform:translateZ(26px) translateY(-4px) scale(1.05)}
.hb3-card b{font-size:15.5px;font-weight:900;line-height:1.35;transform:translateZ(8px)}
.hb3-card small{font-size:11.5px;font-weight:900;color:var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);border-radius:999px;padding:1px 10px;transform:translateZ(6px)}
.hb3-car{position:absolute;top:12px;left:12px;width:24px;height:24px;border-radius:9px;display:grid;place-items:center;font-size:11px;font-weight:900;color:var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);transition:transform .25s}
.hb3-card.on .hb3-car{transform:rotate(180deg)}
.hb3-card.edit{animation:hb3wig .9s ease-in-out infinite;cursor:grab;border-style:dashed}
.hb3-card.edit:nth-child(2n){animation-delay:-.45s}
.hb3-card.drag{opacity:.45}.hb3-card.over{border-color:var(--c);border-style:solid;transform:scale(1.04)}
@keyframes hb3wig{0%,100%{transform:rotate(-.8deg)}50%{transform:rotate(.8deg)}}
.hb3-mv{position:absolute;bottom:8px;display:flex;gap:4px;left:50%;transform:translateX(-50%)}
.hb3-mv button{width:26px;height:26px;border-radius:9px;border:1.5px solid #e2e8f0;background:#fff;cursor:pointer;font-weight:900;font-size:12px;color:#334155}
.hb3-mn{position:fixed;z-index:9990;width:min(380px,calc(100vw - 16px));max-height:min(72vh,600px);overflow:auto;border-radius:26px;padding:0 0 8px;
  background:rgba(255,255,255,.9);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);
  border:1.5px solid color-mix(in srgb,var(--c) 35%,transparent);box-shadow:0 40px 70px -24px rgba(15,23,42,.55),0 0 0 6px color-mix(in srgb,var(--c) 7%,transparent);
  animation:hb3pop .26s cubic-bezier(.2,1.3,.4,1);transform-origin:top right}
@keyframes hb3pop{from{opacity:0;transform:translateY(-10px) scale(.94)}to{opacity:1;transform:none}}
.hb3-mh{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:14px 14px 12px;color:#fff;background:linear-gradient(135deg,var(--c),var(--c2));border-radius:24px 24px 0 0}
.hb3-mh .ic{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;font-size:24px;background:rgba(255,255,255,.2);box-shadow:inset 0 2px 6px rgba(255,255,255,.35)}
.hb3-mh b{font-size:16px}.hb3-mh small{display:block;font-size:11.5px;font-weight:800;opacity:.9}
.hb3-mh button{margin-inline-start:auto;border:none;background:rgba(255,255,255,.2);color:#fff;border-radius:11px;min-width:32px;height:32px;cursor:pointer;font-weight:900;font-family:inherit;font-size:12px;padding:0 9px}
.hb3-mi{width:calc(100% - 16px);margin:4px 8px 0;border:1.5px solid transparent;background:transparent;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:17px;text-align:right;
  animation:hb3in .34s cubic-bezier(.2,1.2,.4,1) both;transition:background .15s,transform .15s,border-color .15s,box-shadow .15s}
@keyframes hb3in{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}
.hb3-mi:hover,.hb3-mi:focus-visible{background:var(--mt);border-color:color-mix(in srgb,var(--mc) 30%,transparent);transform:translateX(-4px);box-shadow:0 10px 18px -14px var(--mc);outline:none}
.hb3-mic{flex:none;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;font-size:23px;
  background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.75) 0 12%,rgba(255,255,255,0) 45%),linear-gradient(150deg,var(--mc2),var(--mc));
  box-shadow:inset 0 -5px 9px rgba(0,0,0,.2),inset 0 3px 6px rgba(255,255,255,.4),0 4px 0 var(--mcd),0 12px 16px -10px var(--mc);transition:transform .2s}
.hb3-mic span{filter:drop-shadow(0 3px 2px rgba(0,0,0,.28))}
.hb3-mi:hover .hb3-mic{transform:translateY(-2px) rotate(-6deg)}
.hb3-mi b{display:block;font-size:13.8px;font-weight:900;color:#0f172a}.hb3-mi small{display:block;font-size:11px;font-weight:700;color:#64748b;line-height:1.5}
.hb3-mi em{font-style:normal;margin-inline-start:auto;color:var(--mc);font-weight:900;transition:transform .2s}.hb3-mi:hover em{transform:translateX(-4px)}
.hb3-mi .ord{margin-inline-start:auto;display:flex;gap:3px}.hb3-mi .ord span{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:#fff;border:1.5px solid #e2e8f0;font-size:11px;font-weight:900;color:#334155}
.hb3-mf{display:flex;gap:6px;justify-content:center;padding:10px 8px 2px}
@media (prefers-reduced-motion:reduce){.hb3-card,.hb3-card.edit,.hb3-mn,.hb3-mi,.hb3-ic{animation:none!important;transition:none!important}}
@media (max-width:1100px){.hb3-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:560px){.hb3-tabs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:4px 2px 10px}.hb3-card{flex:none;width:146px;scroll-snap-align:start;padding:14px 8px 12px}.hb3-ic{width:64px;height:64px;font-size:33px;border-radius:21px}.hb3-card b{font-size:13.5px}}
`;

function HomeHub({ navigate, initSel = 0 }) {
  const N = HUB_GROUPS.length;
  const [sel, setSel] = useState(() => { try { const v = +localStorage.getItem("hub-sel"); return isNaN(v) ? initSel : Math.min(v, N - 1); } catch { return initSel; } });
  const [q, setQ] = useState("");
  const [use, setUse] = useState(() => { try { return JSON.parse(localStorage.getItem("hub-use") || "{}") || {}; } catch { return {}; } });
  const [ord, setOrd] = useState(() => { try { const o = JSON.parse(localStorage.getItem("hub-order") || "null"); if (Array.isArray(o) && o.length === N && [...o].sort((a, b) => a - b).every((x, i) => x === i)) return o; } catch {} return HUB_GROUPS.map((_, i) => i); });
  const [tord, setTord] = useState(() => { try { return JSON.parse(localStorage.getItem("hub-torder") || "{}") || {}; } catch { return {}; } });
  const [edit, setEdit] = useState(false); const [tEdit, setTEdit] = useState(false); const [drag, setDrag] = useState(null); const [over, setOver] = useState(null);
  const [dd, setDd] = useState(null); const mnRef = useRef(null);
  const toolsOf = gi => { const T = HUB_GROUPS[gi].tools; const o = tord[gi]; if (!Array.isArray(o)) return T; const m = Object.fromEntries(T.map(t => [t.id, t])); return [...o.filter(id => m[id]).map(id => m[id]), ...T.filter(t => !o.includes(t.id))]; };
  const all = HUB_GROUPS.flatMap((g, gi) => g.tools.map(t => ({ ...t, gi })));
  const desc = id => (typeof NAV_TOOL_DESC !== "undefined" && NAV_TOOL_DESC[id]) || "";
  const go = t => { const n = { ...use, [t.id]: (use[t.id] || 0) + 1 }; setUse(n); try { localStorage.setItem("hub-use", JSON.stringify(n)); } catch {} navigate(t.id); };
  const pick = i => { setSel(i); setQ(""); try { localStorage.setItem("hub-sel", String(i)); } catch {} };
  const saveOrd = o => { setOrd(o); try { localStorage.setItem("hub-order", JSON.stringify(o)); } catch {} };
  const saveTord = o => { setTord(o); try { localStorage.setItem("hub-torder", JSON.stringify(o)); } catch {} };
  const moveG = (from, to) => { if (from === to || to < 0 || to >= N) return; const o = [...ord]; const [x] = o.splice(from, 1); o.splice(to, 0, x); saveOrd(o); };
  const moveT = (gi, idx, d) => { const L = toolsOf(gi).map(t => t.id); const j = idx + d; if (j < 0 || j >= L.length) return; [L[idx], L[j]] = [L[j], L[idx]]; saveTord({ ...tord, [gi]: L }); };
  const reset = () => { if (!window.confirm("إرجاع ترتيب الأقسام والأدوات إلى الوضع الافتراضي؟")) return; saveOrd(HUB_GROUPS.map((_, i) => i)); saveTord({}); };
  const fav = all.filter(t => use[t.id]).sort((a, b) => use[b.id] - use[a.id]).filter((t, i, A) => A.findIndex(x => x.id === t.id) === i).slice(0, 8);
  const G = HUB_GROUPS[sel]; const c2 = HUB_C2[sel % HUB_C2.length];
  const list = q ? all.filter((t, i, A) => A.findIndex(x => x.id === t.id) === i && (cvNorm(t.label).includes(cvNorm(q)) || cvNorm(desc(t.id)).includes(cvNorm(q)))) : toolsOf(sel).map(t => ({ ...t, gi: sel }));
  const openDd = (i, el) => { pick(i); if (dd && dd.i === i) { setDd(null); return; } setTEdit(false); const r = el.getBoundingClientRect(); const W = Math.min(380, window.innerWidth - 16); let right = window.innerWidth - r.right; if (window.innerWidth - right - W < 8) right = window.innerWidth - W - 8; right = Math.max(8, right); setDd({ i, top: Math.min(r.bottom + 10, window.innerHeight - 240), right }); };
  useEffect(() => { if (!dd) return; const k = e => { if (e.key === "Escape") { setDd(null); return; } if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const B = mnRef.current ? [...mnRef.current.querySelectorAll(".hb3-mi")] : []; if (!B.length) return; e.preventDefault(); const i = B.indexOf(document.activeElement); const n = e.key === "ArrowDown" ? (i + 1) % B.length : (i - 1 + B.length) % B.length; B[n].focus(); };
    const rs = () => setDd(null); window.addEventListener("keydown", k); window.addEventListener("resize", rs); setTimeout(() => { const b = mnRef.current && mnRef.current.querySelector(".hb3-mi"); if (b) b.focus({ preventScroll: true }); }, 60);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("resize", rs); }; }, [dd && dd.i]);
  const tilt = e => { if (edit) return; const el = e.currentTarget; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.setProperty("--ry", `${(x * 14).toFixed(1)}deg`); el.style.setProperty("--rx", `${(-y * 12).toFixed(1)}deg`); };
  const untilt = e => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const gStyle = i => { const g = HUB_GROUPS[i]; const cc2 = HUB_C2[i % HUB_C2.length]; return { "--c": g.c, "--c2": cc2, "--cd": hubShade(g.c, -0.35), "--t": g.tint }; };
  return <div className="hb" dir="rtl"><style>{HUB_CSS + HUB3_CSS}</style>
    <div className="hb-top"><h2>🧭 أقسام الموقع</h2><span style={{ fontSize: 12.5, fontWeight: 800, color: "#94a3b8" }}>{maAr(all.length)} أداة في {maAr(N)} أقسام</span>
      <label className="hb-q"><span>🔎</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث عن أي أداة… (غياب، زيارات، جدول…)" />{q && <button onClick={() => setQ("")} style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 900, color: "#94a3b8" }}>✕</button>}</label>
      <div className="hb3-bar"><button className={`hb3-btn ${edit ? "on" : ""}`} onClick={() => { setEdit(v => !v); setDd(null); }} aria-pressed={edit}>{edit ? "✓ تم الترتيب" : "↕️ ترتيب الأقسام"}</button>{edit && <button className="hb3-btn" onClick={reset}>↺ الافتراضي</button>}</div></div>
    {edit && <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0f766e", background: "#f0fdfa", border: "1px dashed #5eead4", borderRadius: 14, padding: "8px 12px" }}>اسحب أي قسم وأفلته في المكان الذي تريده، أو استخدم الأسهم → ←. الترتيب يُحفظ على هذا الجهاز. ولترتيب الأدوات داخل القسم: افتح القائمة واضغط «↕️ ترتيب الأدوات».</div>}
    {fav.length > 0 && !q && !edit && <div className="hb-fav"><span style={{ flex: "none", alignSelf: "center", fontSize: 12.5, fontWeight: 900, color: "#64748b" }}>⭐ الأكثر استخداماً:</span>{fav.map(t => <button key={t.id} onClick={() => go(t)}>{t.icon} {t.label}</button>)}</div>}
    {!q && <div className="hb3-tabs">{ord.map((gi, pos) => { const g = HUB_GROUPS[gi]; const on = sel === gi && (!!dd || !edit);
      return <div key={gi} role="button" tabIndex={0} className={`hb3-card ${on ? "on" : ""} ${edit ? "edit" : ""} ${drag === pos ? "drag" : ""} ${over === pos && drag !== pos ? "over" : ""}`} style={gStyle(gi)}
        aria-expanded={!!(dd && dd.i === gi)} aria-haspopup="menu"
        onMouseMove={tilt} onMouseLeave={untilt}
        onClick={ev => { if (!edit) openDd(gi, ev.currentTarget); }} onKeyDown={ev => { if (!edit && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); openDd(gi, ev.currentTarget); } }}
        draggable={edit} onDragStart={ev => { setDrag(pos); try { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", String(pos)); } catch {} }} onDragOver={ev => { if (edit) { ev.preventDefault(); setOver(pos); } }} onDragLeave={() => setOver(o => o === pos ? null : o)} onDrop={ev => { ev.preventDefault(); if (drag != null) moveG(drag, pos); setDrag(null); setOver(null); }} onDragEnd={() => { setDrag(null); setOver(null); }}>
        {!edit && <span className="hb3-car">▾</span>}
        <div className="hb3-ic"><span>{g.icon}</span></div><b>{g.title}</b><small>{maAr(g.tools.length)} أداة</small>
        {edit && <div className="hb3-mv"><button type="button" aria-label="تقديم" onClick={ev => { ev.stopPropagation(); moveG(pos, pos - 1); }}>→</button><button type="button" aria-label="تأخير" onClick={ev => { ev.stopPropagation(); moveG(pos, pos + 1); }}>←</button></div>}
      </div>; })}</div>}
    {dd && !q && !edit && (() => { const g = HUB_GROUPS[dd.i]; const T = toolsOf(dd.i); return <>
      <div style={{ position: "fixed", inset: 0, zIndex: 9989 }} onClick={() => setDd(null)} />
      <div ref={mnRef} className="hb3-mn" role="menu" aria-label={g.title} style={{ top: dd.top, right: dd.right, ...gStyle(dd.i) }}>
        <div className="hb3-mh"><span className="ic">{g.icon}</span><div><b>{g.title}</b><small>{maAr(T.length)} أداة{g.desc ? ` • ${g.desc}` : ""}</small></div><button onClick={() => setDd(null)} aria-label="إغلاق">✕</button></div>
        {T.map((t, i) => { const [mc, mc2] = hubMc(t.id); return <button key={t.id} role="menuitem" className="hb3-mi" style={{ "--mc": mc, "--mc2": mc2, "--mcd": hubShade(mc, -0.35), "--mt": mc + "14", animationDelay: `${Math.min(i, 14) * 28}ms` }}
          onClick={() => { if (tEdit) return; setDd(null); go(t); }}>
          <span className="hb3-mic"><span>{t.icon}</span></span><span style={{ minWidth: 0 }}><b>{t.label}</b>{desc(t.id) ? <small>{desc(t.id)}</small> : null}</span>
          {tEdit ? <span className="ord"><span role="button" aria-label="لأعلى" onClick={ev => { ev.stopPropagation(); moveT(dd.i, i, -1); }}>▲</span><span role="button" aria-label="لأسفل" onClick={ev => { ev.stopPropagation(); moveT(dd.i, i, 1); }}>▼</span></span> : <em>←</em>}</button>; })}
        <div className="hb3-mf"><button className={`hb3-btn ${tEdit ? "on" : ""}`} onClick={() => setTEdit(v => !v)}>{tEdit ? "✓ تم" : "↕️ ترتيب الأدوات"}</button>{tord[dd.i] && <button className="hb3-btn" onClick={() => { const o = { ...tord }; delete o[dd.i]; saveTord(o); }}>↺ الافتراضي</button>}</div>
      </div></>; })()}
    <div className="hb-panel" style={{ "--c": q ? "#0d9488" : G.c, "--t": q ? "#f0fdfa" : G.tint }}>
      <div className="hb-ph">{q ? <><span style={{ fontSize: 26 }}>🔎</span><div><b style={{ fontSize: 16.5 }}>نتائج البحث عن «{q}»</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{maAr(list.length)} أداة</div></div></> : <><span style={{ width: 50, height: 50, borderRadius: 16, display: "grid", placeItems: "center", fontSize: 25, color: "#fff", background: `linear-gradient(135deg,${G.c},${c2})`, boxShadow: `0 12px 22px -14px ${G.c}` }}>{G.icon}</span><div style={{ minWidth: 0 }}><b style={{ fontSize: 16.5, color: G.c }}>{G.title}</b><div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{G.desc}</div></div><span style={{ marginRight: "auto", fontSize: 12, fontWeight: 900, color: G.c, background: "#fff", border: `1.5px solid ${G.c}33`, borderRadius: 999, padding: "4px 12px" }}>{maAr(G.tools.length)} أداة</span></>}</div>
      <div className="hb-grid">{list.map(t => { const g = HUB_GROUPS[t.gi]; const [mc, mc2] = hubMc(t.id); return <button key={t.id + t.gi} className="hb-tool" style={{ "--c": g.c, "--t": g.tint }} onClick={() => go(t)}><span className="ti" style={{ background: `radial-gradient(circle at 30% 22%,rgba(255,255,255,.75) 0 12%,rgba(255,255,255,0) 45%),linear-gradient(150deg,${mc2},${mc})`, boxShadow: `inset 0 -4px 8px rgba(0,0,0,.18),0 3px 0 ${hubShade(mc, -0.35)},0 10px 14px -10px ${mc}` }}>{t.icon}</span><span style={{ minWidth: 0 }}><b>{t.label}</b>{desc(t.id) ? <small>{desc(t.id)}</small> : q ? <small>{g.title}</small> : null}</span><span className="go">←</span></button>; })}
        {!list.length && <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 24, color: "#94a3b8", fontWeight: 800 }}>لا توجد أداة بهذا الاسم</div>}</div>
    </div>
  </div>;
}


function HomePage({ teachers, announcements, activities, navigate, attendance, week, messages, classList, weekArchive, agendaUser }) {
  const today = new Date();
  const todayStr = today.toLocaleDateString("ar-SA", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
  const jsDay = today.getDay();
  const { HH, hdMap } = useAttHd(teachers);
  const todayDi = (() => { const k = maKey(today); const i = (week?.days || []).findIndex((_, x) => attDkOf(week, x) === k); return i >= 0 ? i : (jsDay <= 4 ? jsDay : 0); })();
  const todayAbsent  = teachers.filter((_,ti) => (attEff(attendance, week, ti, todayDi, HH, hdMap[ti]).status || "حاضر") === "غائب").length;
  const todayLate    = teachers.filter((_,ti) => (attEff(attendance, week, ti, todayDi, HH, hdMap[ti]).status || "حاضر") === "متأخر").length;
  const todayPresent = teachers.length - todayAbsent - todayLate;
  const attendRate   = teachers.length > 0 ? Math.round((todayPresent / teachers.length) * 100) : 100;
  const totalStudents = classList.reduce((s,c) => s + c.students.filter(st=>st.name).length, 0);
  const unreadMsgs  = messages.filter(m => !m.read && m.type !== "teacher_note").length;
  const unreadNotes = messages.filter(m => !m.read && m.type === "teacher_note").length;
  const recentAnn   = [...announcements].slice(0,3);
  const upcomingAct = activities.filter(a => a.status === "قادم").slice(0,3);
  const weekStats = (() => {
    let total=0, present=0;
    week.days.forEach((_,di) => { teachers.forEach((_,ti) => { const st=attEff(attendance, week, ti, di, HH, hdMap[ti]).status||"حاضر"; total++; if(st==="حاضر") present++; }); });
    return total > 0 ? Math.round(present/total*100) : 100;
  })();
  const mostAbsent = teachers.map((name,ti) => ({ name, count: week.days.filter((_,di) => (attEff(attendance, week, ti, di, HH, hdMap[ti]).status||"حاضر")==="غائب").length })).filter(t=>t.count>0).sort((a,b)=>b.count-a.count).slice(0,3);
  const kpiColor = (v,good,warn) => v>=good?"#22c55e":v>=warn?"#f59e0b":"#ef4444";
  const kpiBg   = (v,good,warn) => v>=good?"#dcfce7":v>=warn?"#fef3c7":"#fee2e2";

  const [hubSel, setHubSel] = useState(2);
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000 * 20); return () => clearInterval(t); }, []);
  const clock = now.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" });
  const dayName = now.toLocaleDateString("ar-SA", { weekday: "long" });
  const hijri = (() => { try { return now.toLocaleDateString("ar-SA-u-ca-islamic-umalqura-nu-arab", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } })();
  const greg = now.toLocaleDateString("ar-EG-u-nu-arab", { day: "numeric", month: "long", year: "numeric" });
  const hr = now.getHours(); const greet = hr < 12 ? "صباح الخير ☀️" : hr < 17 ? "طاب يومك 🌤️" : "مساء الخير 🌙";
  const hubG = HUB_GROUPS[hubSel];
  const recentOps = [
    ...(announcements||[]).slice(0,3).map(a=>({icon:"📣", text:"إعلان: "+(a.title||""), date:a.date||""})),
    ...(activities||[]).slice(0,3).map(a=>({icon:"🎯", text:"نشاط: "+(a.title||""), date:a.date||""})),
    ...(messages||[]).slice(0,3).map(m=>({icon:"💌", text:"رسالة: "+((m.sender||m.name||m.title)||"ولي أمر"), date:m.date||m.time||""})),
  ].filter(o=>o.text && o.text.length>7).slice(0,6);
  return (
    <div className="pb-4">
      {/* ── الواجهة الترحيبية العصرية ── */}
      <style>{`
        @keyframes hrFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes hrSpin{to{transform:rotate(360deg)}}
        @keyframes hrPulse{0%,100%{opacity:.55}50%{opacity:1}}
        .hr-wrap{position:relative;overflow:hidden;border-radius:28px;color:#fff;margin-bottom:18px;background:radial-gradient(1200px 400px at 85% -10%,rgba(45,212,191,.35),transparent 60%),radial-gradient(700px 380px at 0% 110%,rgba(212,160,23,.28),transparent 60%),linear-gradient(135deg,#06302b 0%,#0b4f45 45%,#0f766e 100%);box-shadow:0 30px 60px -30px rgba(6,48,43,.8)}
        .hr-pat{position:absolute;inset:0;opacity:.09;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23fff' stroke-width='1.2'%3E%3Cpath d='M40 4l10 26 26 10-26 10-10 26-10-26L4 40l26-10z'/%3E%3Ccircle cx='40' cy='40' r='9'/%3E%3C/g%3E%3C/svg%3E");background-size:80px 80px}
        .hr-in{position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:22px;padding:28px 30px 22px;align-items:center}
        .hr-logo{position:relative;width:118px;height:118px;flex-shrink:0;animation:hrFloat 6s ease-in-out infinite}
        .hr-logo::before{content:"";position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(from 0deg,#d4a017,#2dd4bf,#fff,#d4a017);animation:hrSpin 9s linear infinite;filter:blur(.3px)}
        .hr-logo::after{content:"";position:absolute;inset:-4px;border-radius:50%;background:#0b4f45}
        .hr-logo img{position:relative;z-index:1;width:100%;height:100%;border-radius:50%;background:#fff;padding:6px;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}
        .hr-kicker{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);padding:5px 12px;border-radius:999px;font-size:12px;font-weight:800;backdrop-filter:blur(6px)}
        .hr-kicker i{width:7px;height:7px;border-radius:50%;background:#34d399;animation:hrPulse 1.6s infinite}
        .hr-title{font-size:clamp(24px,3.4vw,40px);font-weight:900;line-height:1.25;margin:10px 0 4px;letter-spacing:-.5px}
        .hr-title span{background:linear-gradient(90deg,#fde68a,#fbbf24);-webkit-background-clip:text;background-clip:text;color:transparent}
        .hr-sub{font-size:14px;font-weight:600;opacity:.85}
        .hr-tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
        .hr-tags b{font-size:12px;font-weight:800;padding:6px 12px;border-radius:12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)}
        .hr-glass{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:22px;padding:16px 18px;backdrop-filter:blur(10px);box-shadow:inset 0 1px 0 rgba(255,255,255,.15)}
        .hr-clock{font-size:clamp(34px,4vw,48px);font-weight:900;letter-spacing:1px;line-height:1;font-variant-numeric:tabular-nums}
        .hr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
        .hr-stat{background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:10px;text-align:center;cursor:pointer;transition:all .2s;font-family:inherit;color:#fff}
        .hr-stat:hover{background:rgba(255,255,255,.16);transform:translateY(-2px)}
        .hr-stat b{display:block;font-size:22px;font-weight:900}
        .hr-stat small{font-size:10.5px;font-weight:700;opacity:.85}
        .hr-quick{position:relative;display:flex;gap:10px;flex-wrap:wrap;padding:0 30px 24px}
        .hr-q{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:14px;background:#fff;color:#0b4f45;font-weight:900;font-size:13px;border:none;cursor:pointer;box-shadow:0 10px 20px -12px rgba(0,0,0,.6);transition:all .2s;font-family:inherit}
        .hr-q:hover{transform:translateY(-2px);box-shadow:0 16px 26px -14px rgba(0,0,0,.7)}
        .hr-q span{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-size:15px}
        @media (max-width:900px){.hr-in{grid-template-columns:1fr;padding:22px 18px}.hr-quick{padding:0 18px 20px}.hr-logo{width:88px;height:88px}}
        /* ═══ تصميم الواجهة الإبداعي ═══ */
        .hr-wrap{border-radius:34px;background:radial-gradient(620px 320px at 92% -8%,rgba(45,212,191,.6),transparent 62%),radial-gradient(560px 340px at 6% 104%,rgba(251,191,36,.45),transparent 60%),radial-gradient(520px 320px at 48% 125%,rgba(236,72,153,.32),transparent 62%),radial-gradient(640px 380px at -4% -6%,rgba(129,140,248,.55),transparent 60%),linear-gradient(125deg,#053d38 0%,#0f766e 36%,#1d4ed8 76%,#5b21b6 100%);background-size:150% 150%;animation:hrMesh 20s ease-in-out infinite alternate;box-shadow:0 36px 70px -34px rgba(30,64,175,.7),inset 0 1px 0 rgba(255,255,255,.18)}
        @keyframes hrMesh{0%{background-position:0% 0%}100%{background-position:100% 100%}}
        .hr-wrap::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.08),transparent 30%);pointer-events:none}
        .hr-title{font-size:clamp(30px,3.8vw,48px)!important;text-shadow:0 6px 24px rgba(0,0,0,.25)}
        .hr-glass{background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.07))!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:26px!important;box-shadow:0 20px 40px -24px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.3)!important}
        .hr-stat{background:rgba(255,255,255,.12)!important;border:1px solid rgba(255,255,255,.2)!important;border-top:3px solid var(--sc,#fde68a)!important}
        .hr-deco{position:absolute;inset:0;pointer-events:none;overflow:hidden}
        .hr-deco span{position:absolute;font-size:30px;opacity:.5;filter:drop-shadow(0 8px 10px rgba(0,0,0,.25));animation:hrBob 7s ease-in-out infinite}
        @keyframes hrBob{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-14px) rotate(8deg)}}
        .hr-ovs{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:12px;padding:4px 30px 28px}
        .hr-ov{font-family:inherit;cursor:pointer;color:#fff;border-radius:24px;padding:14px 6px 12px;display:grid;justify-items:center;gap:9px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .22s cubic-bezier(.2,1.4,.4,1),background .2s,box-shadow .2s}
        .hr-ov:hover,.hr-ov:focus-visible{transform:translateY(-6px);background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.1));box-shadow:0 18px 30px -16px var(--a);outline:none}
        .hr-ov:focus-visible{box-shadow:0 0 0 3px #fde68a}
        .hr-ov .egg{width:74px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:30px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.9) 0 9%,rgba(255,255,255,0) 42%),linear-gradient(150deg,var(--b),var(--a));box-shadow:inset 0 -7px 12px rgba(0,0,0,.22),inset 0 4px 8px rgba(255,255,255,.4),0 5px 0 var(--d),0 16px 24px -12px var(--a);transition:transform .25s}
        .hr-ov .egg i{font-style:normal;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
        .hr-ov:hover .egg{transform:scale(1.08) rotate(-4deg)}
        .hr-ov b{font-size:14px;font-weight:900;line-height:1.35;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,.3)}
        @media (max-width:900px){.hr-ovs{padding:4px 16px 22px;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.hr-ov .egg{width:62px;height:48px;font-size:25px}.hr-ov b{font-size:12.5px}.hr-deco span{font-size:22px}}
        @media (prefers-reduced-motion:reduce){.hr-wrap,.hr-deco span{animation:none!important}}
      `}</style>
      <LeadDash navigate={navigate} clock={clock} dayName={dayName} hijri={hijri} greg={greg} greet={greet} attendRate={attendRate} totalStudents={totalStudents} unreadMsgs={unreadMsgs} tN={teachers.length} tPresent={todayPresent} tAbsent={todayAbsent} tLate={todayLate} recentAnn={recentAnn} upcomingAct={upcomingAct} />
      <HdAbsAlert navigate={navigate} by={agendaUser} />
      <HyHome api={dwApi()} go={navigate} />
      <HdQAlert onGo={() => { try { localStorage.setItem("hd-tab", "ana"); } catch {} navigate("hdisc"); }} />
      <AgendaBoard uk={agendaUser} teachers={teachers} navigate={navigate} />
      <TtNowBoard navigate={navigate} />
      <DutyTodayHome navigate={navigate} />
      <AdminLiveBoard navigate={navigate} />

      <HomeHub navigate={navigate} initSel={hubSel} />

      {/* ── مهامي اليوم (المؤشرات القديمة المحسوبة من أرقام مخزنة في الكود أُزيلت — الأرقام الفعلية في لوحة القيادة أعلاه) ── */}
      <div className="grid gap-4 mb-4" style={{ maxWidth: 420 }}>
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2"><b className="text-sm font-black text-gray-800">📋 مهامي اليوم</b></div>
          {["متابعة طابور الصباح","مراجعة غياب الطلاب","الرد على الرسائل","متابعة تقارير المعلمين"].map((t,i)=>(
            <label key={i} className="flex items-center gap-2 text-sm py-1.5 text-gray-600 cursor-pointer"><input type="checkbox" defaultChecked={i===0} style={{accentColor:"#0f6b4a",width:16,height:16}} />{t}</label>
          ))}
        </div>
      </div>

      {/* ── الإعلانات + أخر العمليات + روابط سريعة ── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2"><b className="text-sm font-black text-gray-800">📢 أحدث الإعلانات</b><span onClick={()=>navigate("announcements")} className="text-xs text-blue-600 cursor-pointer">عرض الكل</span></div>
          {recentAnn.length ? recentAnn.map((a,i)=>(<div key={i} className="flex items-center gap-2 text-sm py-2 border-b border-gray-100 last:border-0 text-gray-700"><span className="w-2 h-2 rounded-full flex-shrink-0" style={{background:["#ef4444","#f59e0b","#3b82f6"][i%3]}}></span>{a.title}</div>)) : <div className="text-xs text-gray-400 py-3">لا توجد إعلانات</div>}
        </div>
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2"><b className="text-sm font-black text-gray-800">🕐 أخر العمليات</b></div>
          {recentOps.length ? recentOps.map((o,i)=>(<div key={i} className="flex items-center gap-2 text-xs py-2 border-b border-gray-100 last:border-0 text-gray-600"><span>{o.icon}</span><span className="flex-1 truncate">{o.text}</span>{o.date && <span className="text-gray-400 flex-shrink-0" style={{fontFamily:"monospace"}}>{o.date}</span>}</div>)) : <div className="text-xs text-gray-400 py-3">لا توجد عمليات حديثة</div>}
        </div>
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2"><b className="text-sm font-black text-gray-800">⚡ روابط سريعة</b></div>
          <div className="grid grid-cols-2 gap-2">
            {[["الجدول المدرسي","🗓️","timetable"],["الجدول الذكي","🧠","smarttt"],["انضباط المعلمين","🏅","staffdisc"],["التقرير الشهري","📑","monthlyreport"],["الإعدادات","🛠️","settings"]].map(([l,ic,id])=>(
              <button key={id} onClick={()=>navigate(id)} className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-3 flex items-center gap-2 text-xs font-bold text-gray-700 hover:bg-teal-50 hover:border-teal-200 transition">{ic} {l}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function useAttHd(teachers) { const [hdA, setHdA] = useState(null);
  useEffect(() => { let on = 1; Promise.all([maGet(HD_NODE), maGet(HD_T), maGet(HD_CFG)]).then(([a, n, c]) => { if (on) setHdA({ all: ptObj(a), names: ptObj(n), cfg: ptObj(c) }); }).catch(() => {}); return () => { on = 0; }; }, []);
  const hdMap = React.useMemo(() => hdA ? attHdMap(teachers, hdA.names) : {}, [hdA, teachers]);
  const HH = React.useMemo(() => hdA ? { ...hdA, up: attHdUp(hdA.all) } : null, [hdA]);
  return { HH, hdMap }; }

const RL_CSS = `.rl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.rl-box{border-radius:20px;border:1.5px solid var(--b);background:#fff;overflow:hidden}
.rl-hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--bg);color:var(--c);font-weight:900;font-size:14.5px}
.rl-body{max-height:340px;overflow:auto;padding:4px 10px 10px}
.rl-cls{position:sticky;top:0;background:#fff;z-index:1;display:flex;align-items:center;gap:6px;padding:8px 2px 4px;font-size:12.5px;font-weight:900;color:var(--lc);border-bottom:1.5px dashed #eef2f7}
.rl-cls i{font-style:normal;margin-right:auto;background:var(--bg);color:var(--c);border-radius:999px;padding:0 9px;font-size:11.5px}
.rl-row{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 2px;border-bottom:1px solid #f8fafc;font-size:13px;font-weight:800;color:#0f172a}
.rl-row .n{color:#94a3b8;font-size:11.5px;text-align:center}
.rl-row .x{font-size:11.5px;font-weight:900;border-radius:999px;padding:1px 8px;white-space:nowrap}
.rl-tg{display:flex;gap:6px;flex-wrap:wrap}.rl-tg button{border:1.5px solid #e2e8f0;background:#fff;border-radius:999px;padding:4px 12px;font-family:inherit;font-weight:900;font-size:12px;cursor:pointer;color:#475569}.rl-tg button.on{background:#0f172a;color:#fff;border-color:#0f172a}
@media (max-width:760px){.rl{grid-template-columns:minmax(0,1fr)}}`;

function RosterLists({ abs, late, navigate, off }) {
  const [mode, setMode] = useState("cls"); const [open, setOpen] = useState(true);
  const ord = ck => { const [l, s] = String(ck || "9-99").split("-").map(Number); return (l || 9) * 100 + (s || 99); };
  const byName = (a, b) => String(a.name).localeCompare(String(b.name), "ar");
  const groups = L => { const m = {}; L.forEach(x => { (m[x.ck] = m[x.ck] || []).push(x); }); return Object.entries(m).sort((a, b) => ord(a[0]) - ord(b[0])).map(([ck, A]) => [ck, A.sort(byName)]); };
  const Box = ({ t, ic, c, bg, b, L, extra, go, empty }) => { let k = 0; const flat = [...L].sort(mode === "time" && L[0] && L[0].time != null ? (x, y) => String(x.time).localeCompare(String(y.time)) : byName); return <div className="rl-box" style={{ "--c": c, "--bg": bg, "--b": b }}>
    <div className="rl-hd"><span>{ic} {t}</span><span style={{ background: "#fff", borderRadius: 999, padding: "0 10px", fontSize: 13 }}>{maAr(L.length)}</span><button onClick={() => navigate(go)} style={{ marginRight: "auto", border: "none", background: "rgba(255,255,255,.7)", color: c, borderRadius: 10, padding: "3px 10px", fontFamily: "inherit", fontWeight: 900, fontSize: 12, cursor: "pointer" }}>التفاصيل ←</button></div>
    <div className="rl-body">{!L.length ? <div style={{ textAlign: "center", padding: 18, color: "#94a3b8", fontWeight: 800 }}>{empty}</div> : mode === "cls" ? groups(L).map(([ck, A]) => { const lv = MA_LV[+String(ck)[0] - 1]; return <div key={ck}><div className="rl-cls" style={{ "--lc": lv ? lv.c : "#475569" }}>🚪 {ck ? maClassName(ck) : "بدون فصل"}<i>{maAr(A.length)}</i></div>{A.map(x => <div key={x.id + ck} className="rl-row"><span className="n">{maAr(++k)}</span><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.name}</span>{extra(x)}</div>)}</div>; })
      : flat.map(x => <div key={x.id + x.ck} className="rl-row"><span className="n">{maAr(++k)}</span><span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.name} <small style={{ color: "#94a3b8" }}>• {x.ck ? sttCk(x.ck) : ""}</small></span>{extra(x)}</div>)}</div>
  </div>; };
  return <div style={{ marginTop: 12 }}><style>{RL_CSS}</style>
    <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 14.5 }}>📋 أسماء الطلاب {off ? "(آخر يوم دوام)" : "اليوم"}</b><div className="rl-tg">{[["cls", "حسب الفصل"], ["abc", "أبجدياً"], ["time", "حسب وقت الحضور"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{l}</button>)}</div><button onClick={() => setOpen(!open)} style={{ marginRight: "auto", border: "none", background: "#f1f5f9", borderRadius: 10, padding: "4px 12px", fontFamily: "inherit", fontWeight: 900, fontSize: 12, cursor: "pointer" }}>{open ? "إخفاء ▴" : "إظهار ▾"}</button></div>
    {open && <div className="rl">
      <Box t="الغائبون — الحصة الثانية" ic="🚫" c="#b91c1c" bg="#fee2e2" b="#fecaca" L={abs} go="attendstats" empty="لا غياب مسجّل حتى الآن" extra={x => x.cnt > 1 ? <span className="x" style={{ background: "#fef2f2", color: "#b91c1c" }} title="أيام الغياب هذا الأسبوع">{maAr(x.cnt)} أيام</span> : <span />} />
      <Box t="المتأخرون صباحاً" ic="🌅" c="#c2410c" bg="#ffedd5" b="#fed7aa" L={late} go="morninglate" empty="لا متأخرين اليوم 🌟" extra={x => <span className="x" style={{ background: x.mins >= 30 ? "#fee2e2" : "#fff7ed", color: x.mins >= 30 ? "#b91c1c" : "#9a3412" }}>{x.time ? mlFmtT(x.time) : ""}{x.mins ? ` • ${mlDur(+x.mins)}` : ""}</span>} />
    </div>}
  </div>;
}

function AdminLiveBoard({ navigate }) {
  const [s, setS] = useState(null);
  useEffect(() => { const t = setTimeout(() => { bk2Auto(); maGet(SIDX_META).then(m => { if (!m || Date.now() - (+m.built || 0) > 864e5) sidxRebuild(); }); }, 4000); return () => clearTimeout(t); }, []);
  useEffect(() => {
    let alive = true;
    (async () => {
      const t = maWorkDay(); const off = t !== maKey(new Date());
      const [att, meta, late, ros, sc, ex, nt, cm, pm] = await Promise.all([maGet(`${MA_ATT}/${t}`), maGet(MA_META), maGet(`${MA_LATE}/${t}`), maGet(MA_ROSTER), maGet(SC_NODE), maGet(PT_EXC), maGet(PT_NOTES), maGet(PT_COMM), maGet(SC_META)]);
      const counts = meta && Array.isArray(meta.counts) ? meta.counts.map(n => +n || 0) : [6, 4, 4];
      const cls = maClasses(counts); const day = maNormDay(att);
      const done = cls.filter(c => day[c.ck]); const missing = cls.filter(c => !day[c.ck] && maArr(ptObj(ros)[c.ck]?.students).length);
      const absent = done.reduce((a, c) => a + day[c.ck].absent.length, 0), present = done.reduce((a, c) => a + (day[c.ck].total || 0), 0);
      let tot = 0, clsd = 0, flag = 0;
      cls.forEach(c => { const st = maArr(ptObj(ros)[c.ck]?.students).filter(Boolean); const recs = ptVals(ptObj(sc)[c.ck]); st.forEach(x => { tot++; const its = recs.map(r => r.items && r.items[x.id]).filter(Boolean); if (its.length) { clsd++; const a = scSummary(its.map(i => i.a).filter(v => v != null)), b = scSummary(its.map(i => i.b).filter(v => v != null)), tt = scSummary(its.map(i => i.t).filter(v => v != null)); if ((a != null && a >= 2) || (b != null && b >= 2) || (tt != null && tt >= 1)) flag++; } }); });
      const since = Date.now() - 86400000; let nc = 0; Object.values(ptObj(cm)).forEach(o => ptVals(o).forEach(c => { if (c.at > since) nc++; }));
      const lateL = ptVals(late).filter(x => x && x.name);
      const absL = done.flatMap(c => maArr(day[c.ck].absent).filter(x => x && x.name).map(x => ({ id: x.id || x.name, name: x.name, ck: c.ck })));
      if (alive) setS({ done: done.length, all: cls.length, missing, absent, present, late: lateL.length, lateNames: lateL.slice(0, 6), absL, lateL: lateL.map(x => ({ id: x.id || x.name, name: x.name, ck: x.ck, time: x.time, mins: +x.mins || 0 })), tot, clsd, flag, exc: ptVals(ex).filter(x => !x.status || x.status === "new").length, notes: ptVals(nt).filter(x => !x.reply).length, nc, dl: meta?.deadline || "08:30", off, t });
    })();
    return () => { alive = false; };
  }, []);
  if (!s) return null;
  const card = (c, ic, v, l, go, sub) => <button type="button" className="pt-kpi" style={{ "--c": c }} onClick={() => navigate(go)}><div style={{ fontSize: 20 }}>{ic}</div><b>{v}</b><small>{l}</small>{sub && <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", marginTop: 2 }}>{sub}</div>}</button>;
  return (
    <div className="pt" dir="rtl" style={{ margin: "14px 0" }}>
      <style>{PT_CSS}</style>
      <div className="ma-card" style={{ padding: 16, borderRadius: 22, background: "#fff", border: "1px solid #eef2f6", boxShadow: "0 14px 30px -26px rgba(15,23,42,.5)" }}>
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3"><div style={{ fontWeight: 900, fontSize: 16 }}>{s.off ? `🌙 اليوم ${maOffName(maKey(new Date()))} — ملخص آخر يوم دوام: ${maDay(maDate(s.t))} ${asmHij(maDate(s.t))}` : "🛰️ لوحة المتابعة — كل ما يجري اليوم"}</div><div className="flex gap-2 flex-wrap"><button className="ma-btn" style={{ fontSize: 12, background: "linear-gradient(135deg,#0f766e,#0c4a6e)", color: "#fff", border: "none" }} onClick={() => navigate("morningboard")}>📺 شاشة الصباح</button><button className="ma-btn" style={{ fontSize: 12, background: "linear-gradient(135deg,#b91c1c,#f97316)", color: "#fff", border: "none" }} onClick={() => navigate("insights")}>🧠 مركز المؤشرات</button><button className="ma-btn" style={{ fontSize: 12 }} onClick={() => navigate("portals")}>🔐 بوابات الدخول</button></div></div>
        <div className="pt-kpis">
          {card("#0d9488", "📋", `${maAr(s.done)} من ${maAr(s.all)}`, "فصول رصدت غياب الحصة الثانية", "attendstats", s.missing.length ? (s.off ? `لم يُرصد ذلك اليوم: ${maAr(s.missing.length)}` : `متبقٍّ ${maAr(s.missing.length)} — الموعد ${s.dl}`) : "✓ اكتمل الرصد")}
          {card("#dc2626", "🚫", maAr(s.absent), s.off ? "غائب ذلك اليوم" : "غائب اليوم", "attendstats", s.present ? `من ${maAr(s.present)} طالب (${maAr(Math.round(s.absent / s.present * 100))}٪)` : "")}
          {card("#ea580c", "🌅", maAr(s.late), "متأخر صباحاً", "morninglate", s.late ? `أول حضور ${mlFmtT([...s.lateL].sort((a, b) => String(a.time).localeCompare(String(b.time)))[0].time)}` : "✓ لا متأخرين")}
          {card("#7c3aed", "🏷️", `${maAr(s.clsd)} من ${maAr(s.tot)}`, "طالب مصنَّف", "studentclassify", s.flag ? `${maAr(s.flag)} يحتاجون متابعة` : "")}
          {card("#2563eb", "📨", maAr(s.exc + s.notes), "طلبات أولياء الأمور", "parentinbox", `${maAr(s.exc)} عذر • ${maAr(s.notes)} ملاحظة • ${maAr(s.nc)} تعليق`)}
        </div>
        <RosterLists abs={s.absL} late={s.lateL} navigate={navigate} off={s.off} />
        {s.missing.length > 0 && <div className="flex gap-1 flex-wrap mt-3" style={{ fontSize: 12, fontWeight: 800, color: "#b45309" }}>{s.off ? "لم تُرصد ذلك اليوم:" : "⏳ لم تُرصد بعد:"} {s.missing.map(c => <span key={c.ck} className="sc-badge" style={{ background: "#fef3c7", color: "#92400e" }}>{maClassName(c.ck)}</span>)}</div>}
      </div>
    </div>
  );
}

function HdAbsAlert({ navigate, by }) {
  const [S, setS] = useState(null); const [open, setOpen] = useState(false); const [busy, setBusy] = useState("");
  const load = async () => { const [a, n, f, c] = await Promise.all([maGet(HD_NODE), maGet(HD_T), maGet(HD_FARIS), maGet(HD_CFG)]); const cfg = { ...HD_DEF, ...ptObj(c) };
    if (!cfg.farisFrom) { cfg.farisFrom = maKey(new Date()); maPut(`${HD_CFG}/farisFrom`, cfg.farisFrom); }
    const y = hdYr(cfg), es = ptObj(await maGet("school-hd-esc")), now = maDate(maKey(new Date())); setS({ y, L: y.hm ? hdAbsList(a, ptObj(n), ptObj(f), cfg).filter(x => !x.f && !x.old && Math.round((now - maDate(x.dk)) / 864e5) >= y.fd && !ptObj(ptObj(es[x.hk])[x.dk]).at) : [], cfg }); };
  useEffect(() => { load(); const t = setInterval(load, 120000); return () => clearInterval(t); }, []);
  if (!S || !S.L.length) return null;
  const G = {}; S.L.forEach(x => { (G[x.hk] = G[x.hk] || { n: x.n, job: x.job, L: [] }).L.push(x); });
  const mark = async (L, t) => { setBusy(L.map(x => x.hk + x.dk).join()); for (const x of L) await hdFarisMark(x, by, t); setBusy(""); load(); };
  return <div dir="rtl" style={{ margin: "0 0 16px", borderRadius: 22, overflow: "hidden", border: "2px solid #fca5a5", boxShadow: "0 18px 34px -24px rgba(185,28,28,.7)", fontFamily: "'Cairo',sans-serif", background: "#fff" }}>
    <button type="button" onClick={() => setOpen(o => !o)} style={{ width: "100%", border: "none", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", color: "#fff", background: "linear-gradient(135deg,#7f1d1d,#b91c1c 60%,#dc2626)", textAlign: "right" }}>
      <span style={{ fontSize: 24 }}>🚫</span><b style={{ fontSize: 16, flex: 1 }}>غياب {Object.keys(G).length > 1 ? `${maAr(Object.keys(G).length)} ${Object.keys(G).length > 10 ? "موظفاً" : "موظفين"}` : "موظف"} تجاوز {maAr(S.y.fd)} أيام ولم يُدخل في «فارس» — {hdDays(S.L.length)} للرفع إلى متابعة الدوام</b>
      <span style={{ background: "#fff", color: "#b91c1c", borderRadius: 999, padding: "2px 12px", fontWeight: 900, fontSize: 13 }}>{open ? "إخفاء ▲" : "عرض ▼"}</span></button>
    {open && <div style={{ padding: 12, display: "grid", gap: 8 }}>
      {Object.entries(G).map(([hk, g]) => <div key={hk} style={{ border: "1.5px solid #fee2e2", borderRadius: 16, padding: "10px 12px", background: "#fffafa", display: "grid", gap: 6 }}>
        <div className="flex items-center gap-2 flex-wrap"><b style={{ fontSize: 15 }}>👤 {g.n}</b><span style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{g.job}</span>
          {g.L.length > 1 && <button className="ma-btn" style={{ marginInlineStart: "auto", padding: "4px 10px", fontSize: 12 }} disabled={!!busy} onClick={() => mark(g.L, "abs")}>✅ أُدخلت كلها في فارس</button>}</div>
        {g.L.map(x => <div key={x.dk} className="flex items-center gap-2 flex-wrap" style={{ fontSize: 13.5, fontWeight: 800 }}>
          <span style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: 999, padding: "2px 10px", fontWeight: 900 }}>{maDay(maDate(x.dk))} {asmHij(maDate(x.dk))}</span>
          <span style={{ marginInlineStart: "auto" }} className="flex gap-1 flex-wrap">
            {HD_FT.map(([t, l]) => <button key={t} className="ma-btn" style={{ padding: "3px 9px", fontSize: 11.5, ...(t === "abs" ? { background: "#15803d", color: "#fff", borderColor: "#15803d" } : {}) }} disabled={busy === x.hk + x.dk} onClick={() => mark([x], t)}>{t === "abs" ? "✅ أُدخل في فارس" : `فارس: ${l}`}</button>)}
            {navigate && <button className="ma-btn" style={{ padding: "3px 9px", fontSize: 11.5 }} onClick={() => { try { localStorage.setItem("mosala_prefill", JSON.stringify({ teacherName: x.n, status: "absent", timestamp: Date.now() })); } catch {} navigate("hfx"); }}>📑 مساءلة</button>}
          </span></div>)}
      </div>)}
      {navigate && <div><button className="ma-btn" onClick={() => navigate("dwm")}>🧾 فتح صفحة الحساب وطباعة بيان الرفع</button></div>}<div style={{ fontSize: 11.5, fontWeight: 800, color: "#64748b" }}>المصدر: تقرير «حضوري» المرفوع يومياً • يبقى التنبيه ظاهراً حتى يُؤشَّر على إدخال الغياب في «فارس»</div>
    </div>}
  </div>;
}

function DutyTodayHome({ navigate }) {
  const [X, setX] = useState(null); const [i, setI] = useState(0); const dk = maKey(new Date());
  const load = async () => { const [D, att, sig, P, rep] = await Promise.all([duLoad(), maGet(`${DU_AT}/${dk}`), maGet(`${DU_SIG}/${dk}`), maGet(PH_NODE), maGet(`${DU_REP}/${dk}`)]); setX({ D, att: ptObj(att), sig: ptObj(sig), P: ptObj(P), rep: ptObj(rep) }); };
  useEffect(() => { load(); const t = setInterval(load, 60000); return () => clearInterval(t); }, []);
  if (!X) return null; const due = duDue(X.D, dk);
  if (hdRemDay(dk)) return <div className="ma ma-card" style={{ padding: "12px 16px", margin: "0 0 18px", borderRadius: 22, border: "2px solid #c7d2fe", background: "linear-gradient(90deg,#eef2ff,#fff)" }} dir="rtl"><style>{MA_CSS}</style><b style={{ color: "#3730a3" }}>🏠 دوام عن بعد اليوم — الإشراف والمناوبة متوقفان، ولا تُرسل تذكيراتهما</b></div>;
  const nxM = Object.keys(ptObj(X.D.M)).sort().find(k => k > dk); const nxN = nxM ? X.D.M[nxM] : "";
  if (!due.length) return nxM ? <div className="ma ma-card" style={{ padding: "12px 16px", margin: "0 0 18px", borderRadius: 22, border: "2px solid #bfdbfe", background: "linear-gradient(90deg,#eff6ff,#fff)" }} dir="rtl"><style>{MA_CSS}</style><b style={{ color: "#1e3a8a" }}>⏱️ المناوب القادم: {nxN}</b> <span style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>— {maDay(maDate(nxM))} {asmHij(maDate(nxM))} • {duG(nxM)}م</span>{navigate && <button className="ma-btn" style={{ marginRight: 8, padding: "3px 10px" }} onClick={() => navigate("duty")}>السجل</button>}</div> : null;
  const monS = due.find(s => s.ty === "mon"); const monR = monS ? Object.entries(X.rep).find(([k]) => k.startsWith(monS.id + "_")) : null; const mr = monR ? monR[1] : null; const lateS = mr ? maArr(mr.st).filter(x => x.k === "l") : []; const violS = mr ? maArr(mr.st).filter(x => x.k === "v") : [];
  const monAck = monS ? Object.values(ptObj(X.D.ack)).find(a => duAckOk(a) && duEq(a.n, maArr(monS.tn)[0])) : null;
  const ppl = due.flatMap(s => maArr(s.tn).map(n => { const a = X.att[`${s.id}_${asmK(n)}`]; const sub = a && duAst(a.st) ? a.sub : ""; return a && duAst(a.st) && !sub ? null : { s, n: sub || n }; })).filter(Boolean);
  const signed = ppl.filter(x => duSigOf(X.sig, x.s, x.n)).length; const cur = ppl[i];
  const grp = `🛡️ الإشراف والمناوبة — ${maDay(new Date())} ${asmHij(new Date())}\n` + due.map(s => `${(DU_TY[s.ty] || DU_TY.oth).ic} ${s.ty === "mon" ? "المناوب" : s.pl}: ${maArr(s.tn).join("، ")}`).join("\n") + `\n\nللاطلاع والتوقيع: ${duLink()}`;
  return <div className="ma ma-card" style={{ padding: 14, margin: "0 0 18px", borderRadius: 24, border: "2px solid #99f6e4", background: "#fff" }} dir="rtl"><style>{MA_CSS + STT_CSS + DU_CSS}</style>
    <div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: 10 }}>
      <b style={{ fontSize: 17 }}>🛡️ الإشراف والمناوبة اليوم</b><span className="dup-sg" style={{ background: "#eff6ff", color: "#1e3a8a", fontSize: 12.5 }}>📅 {maDay(new Date())} {asmHij(new Date())} • {duG(dk)}م</span>
      <span className="dup-sg" style={{ background: signed === ppl.length ? "#dcfce7" : "#fef3c7", color: signed === ppl.length ? "#15803d" : "#92400e", fontSize: 12.5 }}>✍️ وقّع {maAr(signed)} من {maAr(ppl.length)}</span>
      <span style={{ marginRight: "auto" }} className="flex gap-2 flex-wrap">
        {cur ? <a className="ma-btn" target="_blank" rel="noreferrer" href={waUrl(phOf(X.P, cur.n), duMsg(cur.s, cur.n, "rem", dk))} onClick={() => setTimeout(() => setI(i + 1), 300)} style={{ background: "#25d366", color: "#fff", border: "none", textDecoration: "none" }}>📲 تذكير التالي ({maAr(i + 1)}/{maAr(ppl.length)}): {cur.n}</a> : <button className="ma-btn" onClick={() => setI(0)}>✅ أُرسل للجميع — إعادة</button>}
        <WaBtn txt={grp} label="للمجموعة" />
        {navigate && <button className="ma-btn" onClick={() => navigate("duty")}>فتح الصفحة ←</button>}
      </span>
    </div>
    {monS && <div className="flex gap-2 items-center flex-wrap" style={{ marginBottom: 10, padding: "8px 10px", borderRadius: 16, background: mr ? "#f0fdf4" : "#fffbeb", border: `1.5px solid ${mr ? "#86efac" : "#fde68a"}` }}>
      <b style={{ fontSize: 13.5 }}>📝 تقرير المناوب ({maArr(monS.tn).join("، ")}):</b>
      {mr ? <><span className="dup-sg" style={{ background: "#dcfce7", color: "#15803d" }}>رُفع {duHM(mr.at)} {"⭐".repeat(+mr.star || 0)}</span>{lateS.length > 0 && <span className="dup-sg" style={{ background: "#ffedd5", color: "#c2410c" }}>⏰ متأخرون {maAr(lateS.length)}: {lateS.slice(0, 6).map(x => x.name.split(" ").slice(0, 2).join(" ")).join("، ")}{lateS.length > 6 ? "…" : ""}</span>}{violS.length > 0 && <span className="dup-sg" style={{ background: "#fee2e2", color: "#b91c1c" }}>⚠️ مخالفات {maAr(violS.length)}</span>}{mr.note && <span style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", flex: "1 1 100%" }}>💬 {mr.note.slice(0, 220)}</span>}</> : <span className="dup-sg" style={{ background: "#fef3c7", color: "#92400e" }}>⏳ لم يُرفع بعد</span>}
      <span className="dup-sg" style={{ background: monAck ? "#dcfce7" : "#f1f5f9", color: monAck ? "#15803d" : "#94a3b8", marginRight: "auto" }}>{monAck ? `✍️ وقّع بالعلم ${ptWhen(monAck.at)}` : "لم يدخل لتوقيع العلم بعد"}</span>
    </div>}
    <DuDayPanel D={X.D} dk={dk} P={X.P} sig={X.sig} att={X.att} admin />
    {nxM && <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 800, color: "#475569" }}>⏭ المناوب القادم: <b style={{ color: "#1e3a8a" }}>{nxN}</b> — {maDay(maDate(nxM))} {asmHij(maDate(nxM))}</div>}
  </div>;
}





function InMonthly({ D, by }) {
  const { S, C, days } = D.R; const Ss = Object.values(S); const Cs = Object.values(C).filter(c => c.n);
  const seats = Cs.reduce((a, c) => a + c.seats, 0), absN = Cs.reduce((a, c) => a + c.absN, 0), lateN = Cs.reduce((a, c) => a + c.lateN, 0), lateM = Cs.reduce((a, c) => a + c.lateMins, 0);
  const pos = Cs.reduce((a, c) => a + c.sdPos, 0), neg = Cs.reduce((a, c) => a + c.sdNeg, 0);
  const reasons = {}; Ss.forEach(s => s.late.forEach(r => { const k = r.reason || "بدون سبب"; reasons[k] = (reasons[k] || 0) + 1; }));
  const RS = Object.entries(reasons).sort((a, b) => b[1] - a[1]);
  const topA = Ss.filter(s => s.abs.length).sort((a, b) => b.abs.length - a.abs.length).slice(0, 10);
  const topL = Ss.filter(s => s.late.length).sort((a, b) => b.late.length - a.late.length || b.lateMins - a.lateMins).slice(0, 10);
  const nR = Ss.filter(s => s.lvl === "r").length, nY = Ss.filter(s => s.lvl === "y").length;
  const scA = [0, 0, 0, 0], scB = [0, 0, 0, 0]; let scN = 0; Ss.forEach(s => { if (s.sc) { scN++; if (s.sc.a != null) scA[s.sc.a]++; if (s.sc.b != null) scB[s.sc.b]++; } });
  const [tt, setTt] = useState(null);
  useEffect(() => { (async () => { const [T, L] = await Promise.all([maGet(TT_NODE).then(ttFresh), fbRange(TT_LOG, D.f, D.t)]); const cnt = {}; Object.values(ptObj(L)).forEach(day => Object.values(ptObj(day)).forEach(v => { if (!v || !v.st) return; cnt[v.st] = (cnt[v.st] || 0) + 1; })); const byT = {}; Object.values(ptObj(L)).forEach(day => Object.values(ptObj(day)).forEach(v => { if (!v || v.ti == null || !T || !T.T) return; const n = ttClean(T.T[v.ti]); const o = byT[n] = byT[n] || { ok: 0, late: 0, absent: 0, early: 0, sub: 0 }; if (o[v.st] != null) o[v.st]++; })); setTt({ cnt, byT }); })(); }, [D.f, D.t]);
  const kp = [["📅", maAr(days.length), "أيام دراسية مرصودة"], ["✅", inPct(seats ? 1 - absN / seats : null), "نسبة الحضور"], ["🚫", maAr(absN), "حالات الغياب"], ["⏰", maAr(lateN), `حالة تأخر (${maAr(lateM)} دقيقة)`], ["📒", `${maAr(pos)} / ${maAr(neg)}`, "متابعة إيجابية / تحتاج اهتماماً"], ["🚨", `${maAr(nR)} / ${maAr(nY)}`, "إنذار 🔴 / متابعة 🟡"]];
  const print = () => {
    const ttRows = tt ? Object.entries(tt.byT).sort((a, b) => (b[1].absent + b[1].late + b[1].early) - (a[1].absent + a[1].late + a[1].early)).slice(0, 15).map(([n, o]) => `<tr><td class="r">${ptEsc(n)}</td><td>${maAr(o.ok)}</td><td>${maAr(o.late)}</td><td>${maAr(o.early)}</td><td>${maAr(o.absent)}</td><td>${maAr(o.sub)}</td></tr>`).join("") : "";
    inOpen(`<section class="pg">${inHdr("التقرير الشهري لإدارة المدرسة", `من ${maHijri(maDate(D.f))}<br>إلى ${maHijri(maDate(D.t))}`)}
      <div class="kp">${kp.slice(0, 4).map(k => `<div><b>${k[1]}</b>${k[0]} ${k[2]}</div>`).join("")}</div><div class="kp">${kp.slice(4).map(k => `<div><b>${k[1]}</b>${k[0]} ${k[2]}</div>`).join("")}<div><b>${maAr(scN)}</b>🏷️ طالب مصنَّف</div><div><b>${maAr(Ss.length)}</b>👥 إجمالي الطلاب</div></div>
      <h3>🏫 مؤشرات الفصول</h3><table><thead><tr><th>الفصل</th><th>الطلاب</th><th>الحضور</th><th>الغياب</th><th>التأخر</th><th>الإيجابية</th><th>🔴</th><th>🟡</th><th>المؤشر</th></tr></thead><tbody>${[...Cs].sort((a, b) => b.score - a.score).map(c => `<tr><td><b>${maClassName(c.ck)}</b></td><td>${maAr(c.n)}</td><td>${inPct(c.attRate)}</td><td>${maAr(c.absN)}</td><td>${maAr(c.lateN)}</td><td>${inPct(c.posRate)}</td><td>${maAr(c.r)}</td><td>${maAr(c.y)}</td><td><b>${maAr(c.score)}</b></td></tr>`).join("")}</tbody></table>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><h3>🚫 الأكثر غياباً</h3><table>${topA.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.name)}</td><td>${maClassName(s.ck)}</td><td><b>${maAr(s.abs.length)}</b></td></tr>`).join("") || "<tr><td>لا يوجد</td></tr>"}</table></div><div><h3>⏰ الأكثر تأخراً</h3><table>${topL.map((s, i) => `<tr><td>${maAr(i + 1)}</td><td class="r">${ptEsc(s.name)}</td><td>${maClassName(s.ck)}</td><td><b>${maAr(s.late.length)}</b></td></tr>`).join("") || "<tr><td>لا يوجد</td></tr>"}</table></div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><h3>🧭 أسباب التأخر</h3><table>${RS.map(([k, v]) => `<tr><td class="r">${ptEsc(k)}</td><td style="width:40%"><div class="bar"><i style="width:${Math.round(v / (RS[0][1] || 1) * 100)}%;background:#ea580c"></i></div></td><td>${maAr(v)}</td></tr>`).join("") || "<tr><td>لا يوجد</td></tr>"}</table></div><div><h3>🏷️ خلاصة تصنيف المعلمين</h3><table><tr><th>المستوى الدراسي</th><th>العدد</th><th>السلوك</th><th>العدد</th></tr>${[0, 1, 2, 3].map(i => `<tr><td>${SC_DIMS[0].lv[i][0]}</td><td>${maAr(scA[i])}</td><td>${SC_DIMS[1].lv[i][0]}</td><td>${maAr(scB[i])}</td></tr>`).join("")}</table></div></div>
      ${ttRows ? `<h3>🗓️ متابعة حصص المعلمين</h3><table><thead><tr><th>المعلم</th><th>حضر</th><th>تأخر</th><th>خروج مبكر</th><th>لم يدخل</th><th>احتياط</th></tr></thead><tbody>${ttRows}</tbody></table>` : ""}
      ${inSig(by, "وكيل شؤون الطلاب")}</section>`, "التقرير الشهري");
  };
  const excel = async () => {
    const X = await loadXLSX(); const wb = X.utils.book_new();
    X.utils.book_append_sheet(wb, X.utils.json_to_sheet([...Cs].map(c => ({ "الفصل": maClassName(c.ck), "الطلاب": c.n, "نسبة الحضور %": c.attRate == null ? "" : Math.round(c.attRate * 1000) / 10, "الغياب": c.absN, "التأخر": c.lateN, "دقائق التأخر": c.lateMins, "متابعة إيجابية": c.sdPos, "تحتاج اهتماماً": c.sdNeg, "خطر": c.r, "متابعة": c.y, "المؤشر": c.score }))), "الفصول");
    X.utils.book_append_sheet(wb, X.utils.json_to_sheet(Ss.sort((a, b) => a.ck.localeCompare(b.ck) || a.name.localeCompare(b.name, "ar")).map(s => ({ "الطالب": s.name, "الفصل": maClassName(s.ck), "الغياب": s.abs.length, "التأخر": s.late.length, "دقائق التأخر": s.lateMins, "إيجابية": s.sd.pos, "تحتاج اهتماماً": s.sd.neg, "الحالة": IN_LV[s.lvl][1], "المؤشرات": s.flags.map(x => x[1]).join(" • ") }))), "الطلاب");
    X.writeFile(wb, `التقرير-الشهري-${D.f}-${D.t}.xlsx`);
  };
  return (
    <div className="grid gap-3">
      <div className="ma-card p-3 flex gap-2 flex-wrap"><button className="ma-btn pri" onClick={print}>🖨️ طباعة التقرير (بتوقيع مدير المدرسة)</button><button className="ma-btn grn" onClick={excel}>📊 تصدير Excel</button></div>
      <div className="pt-kpis">{kp.map((k, i) => <div key={i} className="pt-kpi" style={{ "--c": ["#0f766e", "#15803d", "#dc2626", "#ea580c", "#7c3aed", "#b91c1c"][i] }}><b>{k[1]}</b><small>{k[0]} {k[2]}</small></div>)}</div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="ma-card p-4"><b>🧭 أسباب التأخر</b><div className="grid gap-2 mt-3">{RS.map(([k, v]) => <div key={k}><div className="flex justify-between" style={{ fontSize: 12.5, fontWeight: 800 }}><span>{k}</span><span>{maAr(v)}</span></div><InBar v={v} max={RS[0][1]} c="#ea580c" /></div>)}{!RS.length && <span style={{ color: "#94a3b8", fontWeight: 800 }}>لا يوجد تأخر</span>}</div></div>
        <div className="ma-card p-4"><b>🚫 الأكثر غياباً</b><div className="grid gap-1 mt-3">{topA.map((s, i) => <div key={s.sid} className="flex gap-2" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ width: 20 }}>{maAr(i + 1)}</span><span style={{ flex: 1 }}>{s.name}</span><span style={{ color: "#64748b" }}>{maClassName(s.ck)}</span><b style={{ color: "#dc2626" }}>{maAr(s.abs.length)}</b></div>)}{!topA.length && <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا غياب</span>}</div></div>
        <div className="ma-card p-4"><b>⏰ الأكثر تأخراً</b><div className="grid gap-1 mt-3">{topL.map((s, i) => <div key={s.sid} className="flex gap-2" style={{ fontSize: 12.5, fontWeight: 800 }}><span style={{ width: 20 }}>{maAr(i + 1)}</span><span style={{ flex: 1 }}>{s.name}</span><span style={{ color: "#64748b" }}>{maClassName(s.ck)}</span><b style={{ color: "#ea580c" }}>{maAr(s.late.length)}</b></div>)}{!topL.length && <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا تأخر</span>}</div></div>
        <div className="ma-card p-4"><b>🏷️ خلاصة التصنيف ({maAr(scN)} طالب)</b><div className="grid gap-2 mt-3">{[0, 1].map(di => { const dm = SC_DIMS[di]; const arr = di ? scB : scA; return <div key={di}><div style={{ fontSize: 12.5, fontWeight: 900, color: dm.ac }}>{dm.ic} {dm.t}</div><div className="flex gap-1 flex-wrap mt-1">{dm.lv.map((l, i) => <span key={i} className="sc-badge" style={{ background: l[2], color: l[1] }}>{l[0]}: {maAr(arr[i])}</span>)}</div></div>; })}</div></div>
        {tt && <div className="ma-card p-4"><b>🗓️ متابعة حصص المعلمين</b><div className="flex gap-1 flex-wrap mt-3">{Object.entries(TT_ST).map(([k, s]) => <span key={k} className="sc-badge" style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}: {maAr(tt.cnt[k] || 0)}</span>)}</div></div>}
      </div>
    </div>
  );
}


function InMorning({ go }) {
  const [d, setD] = useState(null); const [now, setNow] = useState(new Date()); const [warn, setWarn] = useState(null); const ref = useRef(null);
  const load = async () => {
    const t = maWorkDay();
    const [att, meta, late, ap, ros, T, cfg, log, ex, nt, cvp] = await Promise.all([maGet(`${MA_ATT}/${t}`), maGet(MA_META), maGet(`${MA_LATE}/${t}`), maGet(`${ML_DAY}/${t}`), maGet(MA_ROSTER), maGet(TT_NODE).then(ttFresh), maGet(TT_CFG), maGet(`${TT_LOG}/${t}`), maGet(PT_EXC), maGet(PT_NOTES), maGet(CV_PLAN)]);
    const counts = meta && Array.isArray(meta.counts) ? meta.counts.map(n => +n || 0) : [6, 4, 4]; const cls = maClasses(counts); const day = maNormDay(att);
    const done = cls.filter(c => day[c.ck]); const absent = done.reduce((a, c) => a + day[c.ck].absent.length, 0), total = done.reduce((a, c) => a + (day[c.ck].total || 0), 0);
    const allStu = cls.reduce((a, c) => a + maArr(ptObj(ros)[c.ck]?.students).length, 0);
    setD({ t, cls, day, done, absent, total, allStu, late: ptVals(late).sort((a, b) => String(a.time).localeCompare(String(b.time))), ap, T: T && T.C ? T : null, times: cfg && Array.isArray(cfg.times) ? ttFixTimes(cfg.times) : TT_DEF_TIMES, log: ptObj(log), exc: ptVals(ex).filter(x => !x.status || x.status === "new").length, notes: ptVals(nt).filter(x => !x.reply).length, cv: ptVals(cvp).map(cvFixRow).filter(r => r.date === t).sort((a, b) => a.n - b.n), at: new Date() });
  };
  useEffect(() => { load(); const a = setInterval(load, 60000), b = setInterval(() => setNow(new Date()), 15000); return () => { clearInterval(a); clearInterval(b); }; }, []);
  useEffect(() => { (async () => { const [f, t] = inPeriod("30"); const D = await inLoad(f, t); const R = inCompute(D); setWarn(Object.values(R.S).filter(s => s.lvl !== "g").sort((a, b) => b.pts - a.pts).slice(0, 8)); })(); }, []);
  if (!d) return <div className="ma-card p-10 text-center font-bold text-gray-400">⏳ جاري تجهيز شاشة الصباح…</div>;
  const toMin = s => { const [h, m] = String(s || "").split(":").map(Number); return isNaN(h) ? null : h * 60 + (m || 0); };
  const nm = now.getHours() * 60 + now.getMinutes();
  const pNow = d.times.findIndex(x => toMin(x[0]) <= nm && nm < toMin(x[1]));
  const T = d.T; const di = T ? ttDayIdx(T, new Date()) : -1; const cks = T ? Object.keys(T.C).sort() : [];
  const cells = di >= 0 ? cks.flatMap(ck => maArr(T.C[ck][di]).map((c, p) => ({ ck, p, c }))).filter(x => x.c && x.c[0] >= 0) : [];
  const L = x => d.log[ttK(di, x.p, x.ck)];
  const cnt = { ok: 0, late: 0, sub: 0, early: 0, absent: 0 }; cells.forEach(x => { const v = L(x); if (v && cnt[v.st] != null) cnt[v.st]++; });
  const rec = cells.filter(x => L(x)).length; const passed = cells.filter(x => d.times[x.p] && toMin(d.times[x.p][1]) <= nm).length;
  const rate = d.total ? 1 - d.absent / d.total : null;
  const cur = pNow >= 0 ? cks.map(ck => ({ ck, c: maArr(T.C[ck][di])[pNow] })).filter(x => x.c && x.c[0] >= 0) : [];
  const fs = () => { try { const el = ref.current; if (document.fullscreenElement) document.exitFullscreen(); else el && el.requestFullscreen && el.requestFullscreen(); } catch {} };
  const box = (c, ic, big, l, sub, onClick) => <button type="button" className="pt-kpi" style={{ "--c": c, padding: "14px 16px" }} onClick={onClick}><div style={{ fontSize: 22 }}>{ic}</div><div className="in-big" style={{ color: c }}>{big}</div><small style={{ fontSize: 13 }}>{l}</small>{sub ? <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748b", marginTop: 3 }}>{sub}</div> : null}</button>;
  return (
    <div ref={ref} className="grid gap-3" style={{ background: "#f8fafc", borderRadius: 24, padding: 4, overflow: "auto" }}>
      <div className="in-hero" style={{ background: "linear-gradient(135deg,#0c4a6e,#0f766e 60%,#f59e0b)" }}>
        <div style={{ position: "relative", zIndex: 1 }} className="flex items-center gap-3 flex-wrap">
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 800, opacity: .85 }}>{maOff(maKey(new Date())) ? `🌙 اليوم ${maOffName(maKey(new Date()))} — البيانات المعروضة لآخر يوم دوام: ${maDay(maDate(maWorkDay()))} ${asmHij(maDate(maWorkDay()))}` : `🌅 صباح الخير — ${SP.name}`}</div><div style={{ fontSize: 44, fontWeight: 900, letterSpacing: -1, lineHeight: 1.1 }}>{now.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" })}</div><div style={{ fontSize: 14, fontWeight: 800 }}>{maDay(now)} • {maHijri(now)} • {maGreg(now)}{pNow >= 0 ? ` • الحصة ${TT_ORD[pNow]} الآن` : ""}</div></div>
          <div className="flex gap-2 flex-wrap"><button className="ma-btn" onClick={load}>🔄 تحديث</button><button className="ma-btn" onClick={fs}>⛶ ملء الشاشة</button></div>
        </div>
      </div>
      <div className="pt-kpis">
        {box("#15803d", "✅", inPct(rate), "نسبة الحضور اليوم", `${maAr(d.absent)} غائب من ${maAr(d.total)} • رصد ${maAr(d.done.length)} من ${maAr(d.cls.length)} فصل`)}
        {box("#ea580c", "🌅", maAr(d.late.length), "متأخر صباحاً", d.ap ? `✓ اعتُمد ${d.ap.time || ""}` : "⏳ لم يُعتمد الحصر بعد")}
        {T && box("#b91c1c", "❌", maAr(cnt.absent), "حصص لم يدخلها معلم", `${maAr(cnt.sub)} احتياط • ${maAr(cnt.late)} تأخر • ${maAr(cnt.early)} خروج مبكر`)}
        {T && box("#0369a1", "🗓️", `${maAr(rec)}/${maAr(passed)}`, "حصص متابَعة من المنقضية", `إجمالي حصص اليوم ${maAr(cells.length)}`)}
        {box("#7c3aed", "📨", maAr(d.exc + d.notes), "طلبات أولياء الأمور", `${maAr(d.exc)} عذر • ${maAr(d.notes)} ملاحظة`)}
      </div>
      {cur.length > 0 && <div className="ma-card p-4"><b style={{ fontSize: 15 }}>📍 الحصة {TT_ORD[pNow]} الآن ({mlFmtT(d.times[pNow][0])} – {mlFmtT(d.times[pNow][1])})</b>
        <div className="in-grid mt-3">{cur.map(x => { const v = d.log[ttK(di, pNow, x.ck)]; const s = v && ttStOf(v.st); return <div key={x.ck} className="in-cell" style={{ background: s ? s.bg : "#fff", borderColor: s ? s.c + "66" : "#eef2f6" }}><div className="flex justify-between"><b>{maClassName(x.ck)}</b><span>{s ? s.ic : "⏳"}</span></div><div style={{ fontSize: 11.5, color: "#475569" }}>{T.S[x.c[0]] || ""}</div><div style={{ fontSize: 12 }}>👤 {ttClean(T.T[x.c[1]]) || "—"}</div>{v && v.st === "sub" && v.sub != null && <div style={{ fontSize: 11, color: "#1d4ed8" }}>🔄 {ttClean(T.T[v.sub])}</div>}</div>; })}</div></div>}
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div className="ma-card p-4"><div className="flex justify-between"><b>🚫 الغائبون اليوم</b><button className="ma-btn" style={{ fontSize: 11.5, padding: "3px 10px" }} onClick={() => navHash("attendstats")}>التفاصيل</button></div>
          <div className="grid gap-1 mt-2" style={{ maxHeight: 260, overflow: "auto" }}>{d.done.filter(c => d.day[c.ck].absent.length).map(c => <div key={c.ck} style={{ fontSize: 12.5, fontWeight: 700 }}><b style={{ color: MA_LV[c.lv].c }}>{maClassName(c.ck)} ({maAr(d.day[c.ck].absent.length)}):</b> {d.day[c.ck].absent.map(a => a.name.split(" ").slice(0, 2).join(" ")).join("، ")}</div>)}{!d.absent && <span style={{ color: "#15803d", fontWeight: 900 }}>{d.done.length ? "🌟 لا غياب في الفصول المرصودة" : "لم يُرصد الغياب بعد"}</span>}
            {d.cls.filter(c => !d.day[c.ck]).length > 0 && <div className="flex gap-1 flex-wrap items-center" style={{ fontSize: 11.5, fontWeight: 800, color: "#b45309", marginTop: 6 }}>⏳ لم يُرصد: {d.cls.filter(c => !d.day[c.ck]).map(c => <span key={c.ck} className="sc-badge" style={{ background: "#fef3c7", color: "#92400e" }}>{maClassName(c.ck)}</span>)}</div>}</div></div>
        <div className="ma-card p-4"><div className="flex justify-between"><b>⏰ المتأخرون صباحاً</b><button className="ma-btn" style={{ fontSize: 11.5, padding: "3px 10px" }} onClick={() => navHash("morninglate")}>السجل</button></div>
          <div className="grid gap-1 mt-2" style={{ maxHeight: 260, overflow: "auto" }}>{d.late.map(r => <div key={r.id} className="flex gap-2" style={{ fontSize: 12.5, fontWeight: 700 }}><span style={{ flex: 1 }}>{r.name}</span><span style={{ color: "#64748b" }}>{maClassName(r.ck)}</span><b style={{ color: "#c2410c" }}>{mlFmtT(r.time)}</b></div>)}{!d.late.length && <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا متأخرين</span>}</div></div>
        {T && <div className="ma-card p-4"><b>🧑‍🏫 حالات المعلمين اليوم</b><div className="grid gap-1 mt-2" style={{ maxHeight: 260, overflow: "auto" }}>{cells.filter(x => { const v = L(x); return v && v.st !== "ok"; }).map(x => { const v = L(x); const s = ttStOf(v.st); return <div key={x.ck + x.p} className="flex gap-2 items-center" style={{ fontSize: 12, fontWeight: 700 }}><span className="sc-badge" style={{ background: s.bg, color: s.c }}>{s.ic} {s.l}</span><span style={{ flex: 1 }}>{ttClean(T.T[x.c[1]])}</span><span style={{ color: "#64748b" }}>{TT_ORD[x.p]} • {maClassName(x.ck)}</span></div>; })}{!cells.some(x => { const v = L(x); return v && v.st !== "ok"; }) && <span style={{ color: "#15803d", fontWeight: 900 }}>✅ لا ملاحظات على حضور المعلمين</span>}</div></div>}
        {d.cv && d.cv.length > 0 && <div className="ma-card p-4"><div className="flex justify-between"><b>🎯 الزيارات الصفية اليوم</b><button className="ma-btn" style={{ fontSize: 11.5, padding: "3px 10px" }} onClick={() => navHash("classvisits")}>الجدول</button></div><div className="grid gap-1 mt-2">{d.cv.map(r => <div key={r.id} className="flex gap-2 items-center" style={{ fontSize: 12.5, fontWeight: 700 }}><span className="sc-badge" style={{ background: "#ccfbf1", color: "#0f766e" }}>{r.p}</span><b style={{ flex: 1 }}>{r.t}</b><span style={{ color: "#64748b" }}>{r.s} • {cvCls(r.c)}{r.tm ? ` • ${cvTm(r.tm)}` : ""}</span></div>)}</div></div>}
        <div className="ma-card p-4"><div className="flex justify-between"><b>🚨 تنبيهات الإنذار المبكر (٣٠ يوماً)</b><button className="ma-btn" style={{ fontSize: 11.5, padding: "3px 10px" }} onClick={() => go("warn")}>القائمة</button></div>
          <div className="grid gap-1 mt-2">{!warn ? <span style={{ color: "#94a3b8", fontWeight: 800 }}>⏳ جاري التحليل…</span> : warn.length ? warn.map(s => <div key={s.sid} className="flex gap-2 items-center" style={{ fontSize: 12.5, fontWeight: 700 }}><span>{IN_LV[s.lvl][0]}</span><span style={{ flex: 1 }}>{s.name}</span><span style={{ color: "#64748b", fontSize: 11.5 }}>{s.flags.map(x => x[0]).join(" ")} {maClassName(s.ck)}</span></div>) : <span style={{ color: "#15803d", fontWeight: 900 }}>🌟 لا تنبيهات</span>}</div></div>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", textAlign: "center" }}>تتحدث الشاشة تلقائياً كل دقيقة • آخر تحديث {d.at.toLocaleTimeString("ar-SA-u-nu-arab", { hour: "2-digit", minute: "2-digit" })}</div>
    </div>
  );
}

const navHash = p => { try { window.location.hash = p; } catch {} };


export { GuardianPortal, GuardianTT, GuardianWeek, HdAdminPage, HdPeriodReport, HdRepTeacherPage, HdTeacherView, HfxEditor, HfxPage, HfxTeacherPortal, HomeHub, HomePage, InMonthly, InMorning };


// ═════ ✍️ ملاحظات المعلمين: ولي الأمر يطّلع ويوقّع — ويرى المعلم ذلك في صفحته
export const BN_ACK = "school-bnack", BN_SIG = "school-bnsig";
const BN_SIGN_FROM = "2026-12-01"; // تُطلب التوقيعات على الملاحظات من هذا التاريخ فقط
export const bnNeedSign = x => x && x.id && String(x.dk || "") >= BN_SIGN_FROM && String(x.dk || "") >= maKey(new Date(Date.now() - 60 * 864e5));
function GdNotesSign({ me, d, ack, setAck, setTab, noPop }) {
  const P = maArr(d && d.bn).filter(x => bnNeedSign(x) && !ack[x.id]); const [pad, setPad] = useState(false); const [busy, setBusy] = useState(false); const [pop, setPop] = useState(false); const [all, setAll] = useState(false);
  const pk = `bnsign-pop-${me.sid}-${P.map(x => x.id).join(",").slice(0, 80)}`;
  useEffect(() => { if (!P.length || noPop) return; let seen = false; try { seen = !!sessionStorage.getItem(pk); } catch {} if (!seen) { const t = setTimeout(() => setPop(true), 1400); return () => clearTimeout(t); } }, [pk]);
  if (!P.length) return null;
  const close = () => { try { sessionStorage.setItem(pk, "1"); } catch {} setPop(false); };
  const sign = async img => { setPad(false); setBusy(true); const at = Date.now(), key = "s" + at.toString(36); const P2 = { [`${BN_SIG}/${me.sid}/${key}`]: img }; const A = {};
    P.forEach(x => { const v = { at, s: key, by: x.by || "" }; P2[`${BN_ACK}/${me.sid}/${x.id}`] = v; A[x.id] = v; });
    const ok = await fbPatch(P2); setBusy(false); if (!ok) { alert("⚠️ تعذّر حفظ التوقيع — تحقق من الاتصال"); return; }
    setAck(o => ({ ...o, ...A })); close();
    [...new Set(P.map(x => x.by).filter(Boolean))].forEach(t => pushSend({ to: { names: [t] }, title: "✍️ وقّع ولي الأمر على ملاحظتك", body: `${me.name || "الطالب"} — اطّلع ولي الأمر على الملاحظة ووقّع عليها`, url: "/#teacher:behavior", tag: "bnack-" + me.sid })); };
  const list = all ? P : P.slice(0, 4);
  const body = <div style={{ display: "grid", gap: 7 }}>{list.map(x => <div key={x.id} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "8px 10px", borderRadius: 14, background: "#fff", border: `1px solid ${x.neg ? "#fecaca" : "#bbf7d0"}`, borderRight: `5px solid ${x.neg ? "#dc2626" : "#16a34a"}` }}>
      <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: "#334155", lineHeight: 1.7 }}><b style={{ color: x.neg ? "#b91c1c" : "#15803d" }}>{x.ct}</b>{x.note ? ` — ${x.note}` : ""}<div style={{ fontSize: 11.5, color: "#64748b" }}>{maDay(maDate(x.dk))} {maHijri(maDate(x.dk))}{x.by ? ` • المعلم: ${x.by}` : ""}</div></div></div>)}
    {P.length > 4 && <button type="button" className="ma-btn" style={{ justifySelf: "start" }} onClick={() => setAll(!all)}>{all ? "▲ عرض أقل" : `▼ عرض الكل (${maAr(P.length)})`}</button>}</div>;
  const btn = <button type="button" className="ma-btn" disabled={busy} onClick={() => setPad(true)} style={{ background: "linear-gradient(135deg,#b45309,#f59e0b)", color: "#fff", border: "none", fontWeight: 900, fontSize: 15, padding: "10px 18px" }}>{busy ? "⏳" : `✍️ اطّلعت وأوقّع على ${P.length === 1 ? "الملاحظة" : `الملاحظات (${maAr(P.length)})`}`}</button>;
  return <>
    <style>{`@keyframes bnsG{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,.55)}50%{box-shadow:0 0 0 9px rgba(245,158,11,0)}}@keyframes bnsIn{from{transform:translateY(30px) scale(.95);opacity:0}to{transform:none;opacity:1}}`}</style>
    <div dir="rtl" style={{ borderRadius: 24, overflow: "hidden", border: "2px solid #f59e0b", background: "#fffbeb", animation: "bnsG 2s infinite" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", background: "linear-gradient(135deg,#92400e,#d97706)", color: "#fff" }}><span style={{ fontSize: 30 }}>✍️</span>
        <div style={{ flex: 1 }}><b style={{ fontSize: 16.5, display: "block" }}>{P.length === 1 ? "ملاحظة من المعلم تنتظر اطّلاعكم وتوقيعكم" : `${maAr(P.length)} ملاحظات من المعلمين تنتظر اطّلاعكم وتوقيعكم`}</b><span style={{ fontSize: 12.5, fontWeight: 700, opacity: .92 }}>يصل توقيعكم للمعلم مباشرة ويُحفظ في سجل الطالب</span></div></div>
      <div style={{ padding: 12, display: "grid", gap: 10 }}>{body}{btn}</div></div>
    {pop && <div style={{ position: "fixed", inset: 0, zIndex: 790, background: "rgba(15,23,42,.62)", display: "grid", placeItems: "center", padding: 14 }} onClick={close}><div dir="rtl" onClick={e => e.stopPropagation()} style={{ width: "min(520px,100%)", maxHeight: "88vh", overflow: "auto", borderRadius: 26, background: "#fffbeb", border: "3px solid #f59e0b", animation: "bnsIn .45s cubic-bezier(.2,1.2,.4,1)" }}>
      <div style={{ padding: "16px 18px", background: "linear-gradient(135deg,#92400e,#d97706)", color: "#fff", textAlign: "center" }}><div style={{ fontSize: 44 }}>✍️</div><b style={{ fontSize: 19 }}>ملاحظات من المعلمين بانتظار توقيعكم</b><div style={{ fontSize: 13, fontWeight: 700, opacity: .92 }}>الطالب: {me.name || ""}</div></div>
      <div style={{ padding: 14, display: "grid", gap: 10 }}>{body}<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{btn}<button type="button" className="ma-btn" onClick={close}>لاحقاً</button></div></div></div></div>}
    {pad && <HfxSigPad title="توقيع ولي الأمر بالاطلاع على الملاحظات" onCancel={() => setPad(false)} onDone={sign} />}
  </>;
}

// ═════ 🛡️ خطاب التحويل إلى الجهات المختصة (حماية الطفل) — يظهر لولي الأمر بعد اعتماد الإدارة والإرشاد
const CP_CAND = "school-forms/cand";
function cpLetterHtml(c, me, forPrint) {
  const hj = k => { try { return maHijri(maDate(k)); } catch { return k || ""; } }; const dt = c.accAt ? new Date(c.accAt) : new Date(); const u = +c.u || 0;
  const esc = t => String(t ?? "").replace(/[&<>"]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));
  return `<div class="cpl"><div class="cpl-hd"><div class="r">المملكة العربية السعودية<br>وزارة التعليم<br>${esc(SP.region || "الإدارة العامة للتعليم بمحافظة جدة")}<br><b>${esc(HFX_SCHOOL)}</b></div><div class="c"><img src="${MOE_LOGO}"></div><div class="l">التاريخ: ${esc(maHijri(dt))}<br>اليوم: ${esc(maDay(dt))}<br>المرفقات: بيان الغياب</div></div>
  <div class="cpl-alert">⚠️ إشعار رسمي — تحويل حالة غياب إلى الجهات المختصة</div>
  <div class="cpl-sub"><b>الموضوع:</b> إشعار بتحويل حالة الطالب إلى الجهات المختصة (حماية الطفل) لبلوغ غيابه بدون عذر ${maAr(u)} يوماً</div>
  <p class="cpl-to">المكرم ولي أمر الطالب / <b>${esc(c.name || me.name || "")}</b> — ${esc(maClassName(c.ck || me.ck || ""))} &nbsp; المحترم</p>
  <p>السلام عليكم ورحمة الله وبركاته، وبعد:</p>
  <p>نحيطكم علماً بأن ابنكم المذكور أعلاه قد بلغ غيابه <b class="red">بدون عذر مقبول (${maAr(u)}) يوماً دراسياً</b>${c.first ? ` خلال الفترة من <b>${esc(hj(c.first))}</b> إلى <b>${esc(hj(c.last))}</b>` : ""}، رغم ما سبق من تنبيهات وإجراءات متدرجة اتخذتها المدرسة وتواصلها معكم.</p>
  <p>واستناداً إلى <b>قواعد السلوك والمواظبة لطلاب التعليم العام</b>، التي تقضي عند بلوغ غياب الطالب بدون عذر عشرة أيام بـ: «مخاطبة المدرسة للجهات ذات الاختصاص حيال تطبيق نظام حماية الطفل ونظام الحماية من الإيذاء ولائحتيهما، مع إشعار إدارة التعليم بذلك ومتابعة الحالة»؛</p>
  <p class="cpl-box">فقد اعتمدت إدارة المدرسة والتوجيه الطلابي <b>تحويل حالة ابنكم إلى الجهات المختصة (حماية الطفل)</b>، وإشعار إدارة التعليم بذلك.</p>
  <p>ونؤكد أن هذا الإجراء يهدف إلى حماية حق ابنكم في التعليم ورعايته، ونأمل منكم <b>مراجعة المدرسة في أقرب وقت</b>، والحرص على انتظامه في الحضور اليومي، وتقديم أي عذر رسمي في حينه.</p>
  <p style="text-align:center;font-weight:800">وتقبلوا خالص التحية والتقدير</p>
  <div class="cpl-sig"><div>الموجّه الطلابي<br><b>${esc(c.csl && c.csl.by || "")}</b></div><div class="seal">الختم</div><div>مدير المدرسة<br><b>${esc(SP.principal || (c.adm && c.adm.by) || "")}</b></div></div></div>`; }
const CPL_CSS = `.cpl{direction:rtl;font-family:Tajawal,Cairo,sans-serif;color:#0f172a;background:#fff;border:2px solid #0f2847;border-radius:14px;padding:16px 18px;line-height:2;font-size:14.5px;position:relative;overflow:hidden}
.cpl:before{content:"";position:absolute;inset:6px;border:1px solid #c9a227;border-radius:10px;pointer-events:none}
.cpl-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:3px solid #c9a227;padding-bottom:8px;margin-bottom:8px;font-size:11.5px;font-weight:800;line-height:1.7}.cpl-hd img{height:58px}.cpl-hd .l{text-align:left}
.cpl-alert{background:linear-gradient(135deg,#7f1d1d,#dc2626);color:#fff;text-align:center;font-weight:900;font-size:16px;border-radius:10px;padding:7px;margin:6px 0 10px;letter-spacing:.3px}
.cpl-sub{background:#fef2f2;border-right:5px solid #b91c1c;border-radius:8px;padding:6px 10px;font-weight:700;margin-bottom:8px}.cpl p{margin:6px 0;text-align:justify}.cpl .red{color:#b91c1c}
.cpl-to{font-weight:800}.cpl-box{background:#fff7ed;border:1.5px dashed #ea580c;border-radius:10px;padding:8px 12px;font-weight:700}
.cpl-sig{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;text-align:center;margin-top:14px;font-weight:800}.cpl-sig .seal{width:78px;height:78px;border-radius:50%;border:3px double #1d4ed8;color:#1d4ed8;display:grid;place-items:center;font-size:12px;transform:rotate(-10deg);opacity:.75}`;
export function GdCpLetter({ me }) {
  const [c, setC] = useState(null); const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { maGet(`${CP_CAND}/${me.sid}`).then(v => setC(v && v.st === "acc" ? v : false)).catch(() => setC(false)); }, [me.sid]);
  const pk = `cpl-pop-${me.sid}`;
  useEffect(() => { if (!c || c.gack) return; let seen = false; try { seen = !!sessionStorage.getItem(pk); } catch {} if (!seen) { const t = setTimeout(() => setOpen(true), 700); return () => clearTimeout(t); } }, [!!c, c && c.gack]);
  if (!c) return null;
  const close = () => { try { sessionStorage.setItem(pk, "1"); } catch {} setOpen(false); };
  const ack = async () => { setBusy(true); const v = { at: Date.now(), n: me.name || "" }; const ok = await fbPatch({ [`${CP_CAND}/${me.sid}/gack`]: v }); setBusy(false); if (!ok) { alert("⚠️ تعذّر الحفظ — تحقق من الاتصال"); return; } setC(o => ({ ...o, gack: v }));
    pushSend({ to: { roles: ["a"], names: [c.csl && c.csl.by, c.adm && c.adm.by].filter(Boolean) }, title: "👪 اطّلع ولي الأمر على خطاب التحويل", body: `${c.name || me.name || ""} — خطاب التحويل إلى حماية الطفل`, url: "/", tag: "cpl-ack-" + me.sid }); };
  const print = () => printWindow(`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>خطاب تحويل — ${c.name || ""}</title><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet"><style>@page{size:A4;margin:12mm}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}${CPL_CSS}</style></head><body>${cpLetterHtml(c, me, true)}</body></html>`);
  const ackBtn = c.gack ? <div style={{ fontSize: 13, fontWeight: 900, color: "#15803d" }}>✅ اطّلعتم على الخطاب في {maDay(new Date(c.gack.at))} {maHijri(new Date(c.gack.at))}</div>
    : <button type="button" className="ma-btn" disabled={busy} onClick={ack} style={{ background: "linear-gradient(135deg,#7f1d1d,#dc2626)", color: "#fff", border: "none", fontWeight: 900, fontSize: 15, padding: "10px 18px" }}>{busy ? "⏳" : "✍️ اطّلعت على الخطاب وسأراجع المدرسة"}</button>;
  return <>
    <style>{`@keyframes cplG{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.7)}50%{box-shadow:0 0 0 12px rgba(220,38,38,0)}}@keyframes cplB{0%,100%{opacity:1}50%{opacity:.55}}@keyframes cplIn{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}${CPL_CSS}`}</style>
    <div dir="rtl" style={{ borderRadius: 24, overflow: "hidden", border: "3px solid #dc2626", background: "#fef2f2", animation: c.gack ? undefined : "cplG 1.6s infinite" }}>
      <div style={{ padding: "14px 16px", background: "repeating-linear-gradient(135deg,#7f1d1d 0 18px,#991b1b 18px 36px)", color: "#fff", display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ width: 62, height: 62, borderRadius: "50%", background: "#fff", color: "#dc2626", display: "grid", placeItems: "center", fontSize: 36, fontWeight: 900, flex: "none", animation: c.gack ? undefined : "cplB 1s infinite" }}>!</div>
        <div style={{ flex: 1 }}><div style={{ fontSize: 12.5, fontWeight: 900, color: "#fecaca", letterSpacing: .5 }}>🚨 إنذار رسمي عاجل</div><b style={{ fontSize: 18, lineHeight: 1.5 }}>تحويل حالة ابنكم إلى الجهات المختصة (حماية الطفل)</b>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginTop: 2 }}>السبب: غياب <span style={{ background: "#fff", color: "#b91c1c", borderRadius: 8, padding: "0 8px" }}>{maAr(c.u || 0)} يوماً</span> بدون عذر</div></div></div>
      <div style={{ padding: 12, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}><button type="button" className="ma-btn pri" onClick={() => setOpen(true)}>📜 قراءة الخطاب الرسمي</button><button type="button" className="ma-btn" onClick={print}>🖨 طباعة / حفظ</button>{ackBtn}</div></div>
    {open && <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(69,10,10,.72)", overflow: "auto", padding: 12 }} onClick={close}><div onClick={e => e.stopPropagation()} style={{ width: "min(720px,100%)", margin: "10px auto", display: "grid", gap: 10, animation: "cplIn .4s cubic-bezier(.2,1.3,.4,1)" }}>
      <div style={{ borderRadius: 18, background: "#dc2626", color: "#fff", padding: "12px 14px", textAlign: "center", fontWeight: 900, fontSize: 17 }}>🚨 خطاب رسمي من المدرسة — يرجى الاطلاع والتوقيع</div>
      <div dangerouslySetInnerHTML={{ __html: cpLetterHtml(c, me) }} />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "#fff", borderRadius: 16, padding: 10 }}>{ackBtn}<button type="button" className="ma-btn" onClick={print}>🖨 طباعة</button><button type="button" className="ma-btn" style={{ marginRight: "auto" }} onClick={close}>إغلاق</button></div></div></div>}
  </>;
}
